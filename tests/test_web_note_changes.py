"""Run manuscript-change and recovery scenarios against isolated copies of the real book."""

from concurrent.futures import ThreadPoolExecutor
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tempfile
from time import monotonic, sleep
from types import SimpleNamespace
import unittest
from urllib.parse import quote, urljoin
from urllib.request import urlopen

from verify_web_notes import BASE, BOOK, Document, ROOT, compact, inspect_markdown, markdown_parts
from build import sources
from cover import preview_current
from fragments import MANIFEST, fragments, inventory
from render import render


KEY = "ps04:rank-nullity"
SOURCE = "problems/ps04/02-rank-nullity"
RANK = "sections/linear-algebra-i/04-kernel-image-and-rank/03-rank.tex"
OTHER_CHAPTER = "sections/linear-algebra-i/03-linear-equations-and-maps/chapter.tex"


def link_or_copy(source, target):
    try:
        os.link(source, target)
    except OSError:
        shutil.copy2(source, target)


class StructuralOutline(unittest.TestCase):
    def test_display_lead_in_precedes_inline_print_figures(self):
        figure = (":::::div{.margin-figure}\n\n::::figure\n\n![Diagram](/diagram.svg)\n\n"
                  ":::figcaption\n\nCaption $a$.\n\n:::\n\n::::\n\n:::::")
        display = "$$\nx=y.\n$$"
        blocks = "\n\n".join
        cases = [
            (blocks(["With these coordinates,", figure, figure.replace("$a$", "$b$"), display]), ["x=y.", "a", "b"]),
            (blocks(["A complete sentence.", figure, display]), ["a", "x=y."]),
            (blocks(["We obtain:", figure.replace("{.margin-figure}", ""), display]), ["a", "x=y."]),
            (blocks(["We obtain:", figure, blocks([":::div", display, ":::"])]), ["a", "x=y."]),
        ]
        outputs = inspect_markdown([source for source, _ in cases])
        copy_equations = inspect_markdown([copy for _, copy in outputs], "equations")
        for (_, expected), (html, _), copied in zip(cases, outputs, copy_equations):
            with self.subTest(order=expected):
                self.assertEqual([tex for _, tex in Document(html).equations], expected)
                self.assertEqual(copied, Document(html).equations)
        html, copy = outputs[0]
        self.assertRegex(html, r'With these coordinates,</p>\s*<span class="katex-display">')
        self.assertIn(blocks(["With these coordinates,", display]), copy)

    def test_markdown_math_figures_and_grouped_notes(self):
        fixture = ROOT / "tests/web-notes/markdown-fidelity.tex"
        book = SimpleNamespace(book=BOOK, base=BASE, prepare=fixture.read_text, markers=[], figures={}, problems={}, labels={})
        binary = os.environ.get("PANDOC") or shutil.which("pandoc") or ROOT / ".tools/pandoc"
        (fragment,) = fragments(render(book, binary, {}), [], {}).values()
        _, markdown = markdown_parts(fragment.decode())
        html, portable = inspect_markdown([markdown])[0]
        reader = Document(html)
        self.assertEqual(reader.images, [(BASE + "figures/fixture.svg", r"The set \{0\} under L:V\to W.")])
        self.assertIn("costs $5", "".join(reader.text))
        self.assertEqual(reader.tags["aside"], 1)
        self.assertTrue(all(reader.ids[anchor] == 1 for anchor in ("fn1", "fn2", "fnref1", "fnref2")))
        for number in (1, 2):
            self.assertIn(f'<li id="fn{number}" value="{number}" data-margin-note="">', html)
            self.assertIn(f'aria-label="Read margin note {number}"', html)
            self.assertIn(f'aria-label="Return to reference {number}"', html)
            for target in (f"#fn{number}", f"#fnref{number}"):
                self.assertIn(target, reader.reader_links)
            self.assertIn(f'[^{number}]:', portable)
        self.assertEqual([equation for display, equation in reader.equations if not display],
                         ["|x|", "x+1", r"\{0\}", r"L:V\to W", "|a|", r"\Vert v\Vert"])
        displays = [tex for display, tex in reader.equations if display]
        self.assertEqual(len(displays), 1)
        self.assertIn(r"\begin{aligned}", displays[0])
        self.assertEqual(inspect_markdown([portable], "equations")[0], reader.equations)
        self.assertIn("https://xyzmaths.org/notes/linear-algebra/figures/fixture.svg", portable)

    def test_all_structural_heading_levels(self):
        # The Tufte class omits subsubsection and subparagraph in print. Exercise
        # those HTML levels at the Pandoc boundary without changing the manuscript.
        fixture = ROOT / "tests/web-notes/structural-headings.tex"
        book = SimpleNamespace(book=BOOK, base=BASE, prepare=fixture.read_text, markers=[], figures={}, problems={},
                               labels={"ch:fixture:outline": ("1", "Outline fixture chapter", "chapter"),
                                       "sec:fixture:outline": ("1.1", "Outline fixture section", "section")})
        binary = os.environ.get("PANDOC") or shutil.which("pandoc") or ROOT / ".tools/pandoc"
        # Only the first section has a label. The print contents supply the
        # second number, even when a starred heading intervenes.
        pages = render(book, binary, {}, {"chapter.1": ["1.1", "1.4"]})
        (markdown,) = fragments(pages, [], {}).values()
        meta, body = markdown_parts(markdown.decode())
        page = Document(inspect_markdown([body])[0][0])
        headings = meta["outline"]
        self.assertEqual([h["level"] for h in headings], [2, 3, 4, 5, 6, 3, 4, 4, 2, 2, 3])
        self.assertEqual([h["id"] for h in headings], [
            "sec:fixture:outline", "outline-fixture-subsection", "outline-fixture-subsubsection",
            "outline-fixture-paragraph", "outline-fixture-subparagraph",
            "outline-fixture-next-subsection", "outline-fixture-nested-paragraph", "outline-fixture-peer-paragraph",
            "unnumbered-interlude", "outline-fixture-next-section", "outline-fixture-section-paragraph",
        ])
        self.assertEqual([h["title"] for h in headings], [
            "1.1 Outline fixture section", "Outline fixture subsection", "Outline fixture subsubsection",
            "Outline fixture paragraph", "Outline fixture subparagraph",
            "Outline fixture next subsection", "Outline fixture nested paragraph", "Outline fixture peer paragraph",
            "Unnumbered interlude", "1.4 Outline fixture next section", "Outline fixture section paragraph",
        ])
        for heading in headings:
            self.assertEqual(page.ids[heading["id"]], 1)
        for numbers, error in [
            (["1.2", "1.4"], "print contents give 1.2"),
            (["1.1"], "Section missing from print contents"),
            (["1.1", "1.4", "1.5"], "Printed sections missing from the web edition"),
        ]:
            with self.subTest(numbers=numbers), self.assertRaisesRegex(ValueError, error):
                render(book, binary, {}, {"chapter.1": numbers})


class PrintPreview(unittest.TestCase):
    """Exercise the print and watch post-build hook without a running site."""

    def setUp(self):
        tmp = tempfile.TemporaryDirectory(prefix="xyz preview ")
        self.addCleanup(tmp.cleanup)
        root = Path(tmp.name)
        self.pdf = root / "build/main.pdf"
        self.cover = root / "export/cover.png"
        self.reader = root / "build/reader.pdf"
        self.command = [sys.executable, "-B", ROOT / "scripts/web-notes/cover.py",
                        self.pdf, self.cover, self.reader]
        shutil.copytree(ROOT / "tests/book-release", root / "source")
        self.pdf.parent.mkdir()
        subprocess.run(["pdflatex", "-halt-on-error", "-interaction=nonstopmode", "-output-directory=../build", "main.tex"],
                       cwd=root / "source", stdout=subprocess.PIPE, check=True)
        subprocess.run(self.command, check=True)

    def test_identical_rebuild_keeps_the_open_edition(self):
        identity = self.reader.stat()
        subprocess.run(self.command, check=True)
        self.assertEqual(self.reader.stat().st_ino, identity.st_ino)
        self.assertEqual(self.reader.stat().st_mtime_ns, identity.st_mtime_ns)
        self.assertEqual(self.reader.read_bytes(), self.pdf.read_bytes())

    def test_interrupted_pdf_does_not_replace_either_good_asset(self):
        original = self.reader.read_bytes()
        image = self.cover.read_bytes()
        # Poppler can salvage a PDF whose trailer is missing during a rebuild.
        self.pdf.write_bytes(original[:original.rindex(b"startxref")])
        attempt = subprocess.run(self.command, capture_output=True)
        self.assertNotEqual(attempt.returncode, 0)
        self.assertEqual(self.reader.read_bytes(), original)
        self.assertEqual(self.cover.read_bytes(), image)

    def test_partial_preview_publication_and_same_size_corruption(self):
        record = self.reader.with_suffix(".json")
        self.assertTrue(preview_current(self.reader, self.cover.parent, b""))
        for path in (self.reader, record, self.cover):
            with self.subTest(path=path.name):
                original = path.read_bytes()
                path.write_bytes(original[:-1] + b"!")
                self.assertFalse(preview_current(self.reader, self.cover.parent, b""))
                path.unlink()
                self.assertFalse(preview_current(self.reader, self.cover.parent, b""))
                subprocess.run(self.command, check=True)
                self.assertEqual(path.read_bytes(), original)
                self.assertTrue(preview_current(self.reader, self.cover.parent, b""))
        self.assertFalse(preview_current(self.reader, self.cover.parent, b"changed checkout"))


class BookChanges(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory(prefix="xyzmaths-note-changes-")
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name).resolve()
        self.book = self.root / "books/linear-algebra"
        self.export = self.root / "src/generated/notes/linear-algebra"
        self.marker = self.export / MANIFEST
        # Local TeX runs can leave a main.bbl beside the manuscript. Start
        # the independent print build from the same clean inputs as the export.
        for book in (ROOT / "books").iterdir():
            if book.is_dir():
                for source in sources(book):
                    target = self.root / source.relative_to(ROOT)
                    target.parent.mkdir(parents=True, exist_ok=True)
                    shutil.copy2(source, target)
        for folder in ("src", "public", "scripts/web-notes"):
            shutil.copytree(ROOT / folder, self.root / folder)
        for name in ("astro.config.mjs", "tsconfig.json", "wrangler.jsonc", "package.json", "bun.lock"):
            shutil.copy2(ROOT / name, self.root / name)
        # Astro compiles its own .astro components by real path. Keep package paths
        # inside this project and leave all build caches private to the fixture.
        shutil.copytree(ROOT / "node_modules", self.root / "node_modules", symlinks=True, copy_function=link_or_copy,
                        ignore=shutil.ignore_patterns(".vite", ".astro", ".mf", ".cache"))
        self.env = {**os.environ, "ASTRO_TELEMETRY_DISABLED": "1", "WRANGLER_SEND_METRICS": "false",
                    "WRANGLER_LOG_PATH": str(self.root / "logs/wrangler.log")}
        if not self.env.get("PANDOC") and not shutil.which("pandoc") and (ROOT / ".tools/pandoc").is_file():
            self.env["PANDOC"] = str(ROOT / ".tools/pandoc")
        self.generate()
        self.env["SOURCE_DATE_EPOCH"] = re.search(r"^# epoch (\d+)$", self.marker.read_text(), re.M)[1]

    def command(self, args, *, success=True, env=None, cwd=None):
        result = subprocess.run(args, cwd=cwd or self.root, env=env or self.env, stdout=subprocess.PIPE,
                                stderr=subprocess.STDOUT, text=True, timeout=180)
        self.assertEqual(result.returncode == 0, success, result.stdout[-5000:])
        return result.stdout

    def generate(self, *args, book="linear-algebra", **kwargs):
        scope = ["--book", book] if book else []
        return self.command([sys.executable, "-B", "scripts/web-notes/build.py", *scope, *args], **kwargs)

    def replace(self, file, old, new):
        text = file.read_text()
        self.assertEqual(text.count(old), 1, file)
        file.write_text(text.replace(old, new))

    def page(self, slug):
        return (self.root / "dist/client" / BASE.strip("/") / slug / "index.html").read_text()

    def preview_file(self, slug, anchor):
        filename = "id-" + quote(anchor, safe="!'()*-._~").replace("~", "~7E").replace("%", "~") + ".json"
        return self.root / "dist/client/section-previews" / BASE.strip("/") / slug / filename

    def test_new_preview_type_and_source_follow_a_regenerated_weekly_problem(self):
        from verify_web_notes import ReaderBrowser
        fixture = ROOT / "tests/web-notes/preview-extension"
        previews = self.root / "src/lib/previews"
        shutil.copytree(fixture / "score", previews / "types/score")
        shutil.copy2(fixture / "source.ts", previews / "sources/rating.ts")
        rating = self.root / "public/rating.score"
        shutil.copy2(fixture / "rating.score", rating)
        shutil.copy2(fixture / "browser.html", self.root / "public/preview-extension.html")
        weekly = self.root / "src/content/pow/k-tree.md"
        weekly.write_bytes(weekly.read_bytes() + b"\n" + (fixture / "section.md").read_bytes())
        self.command(["bun", "run", "build"])
        site = self.root / "dist/client"
        output = site / "section-previews"
        route = output / "pow/k-tree/editorial"
        record = json.loads((route / "id-scored-figure.json").read_bytes())
        self.assertEqual((record["score"], record["preferredEmbed"], record["image"]["alt"]), (8, "score", "Example figure"))
        self.assertEqual(record["html"], "A figure with a rating.")
        (renderer,) = [p.name for p in (site / "_astro").glob("*.js") if b"Fixture score gauge" in p.read_bytes()]
        ReaderBrowser.setUpClass()
        self.assertEqual(ReaderBrowser.run_animated_fixture("/preview-extension.html?renderer=" + renderer, site_root=site),
                         "Drop-in score verified")

        moved = weekly.rename(weekly.with_name("renamed-k-tree.md"))
        moved.write_bytes(moved.read_bytes().replace(b"scored-figure", b"revised-figure").replace(b'data-score="8"', b'data-score="2"'))
        rating.write_bytes(b"3\n")
        self.command(["bun", "run", "build"])
        self.assertFalse(route.exists())
        current = output / "pow/renamed-k-tree/editorial"
        self.assertFalse((current / "id-scored-figure.json").exists())
        self.assertEqual(json.loads((current / "id-revised-figure.json").read_bytes())["score"], 2)
        self.assertEqual(json.loads((output / "rating.score/page.json").read_bytes())["score"], 3)

    def test_identical_exercise_keys_stay_in_their_books(self):
        common_key = "ps04:polynomial-root-limit"
        analysis_export = self.export.with_name("maths-analysis")
        analysis_stamp = (analysis_export / MANIFEST).read_bytes()
        self.env.pop("SOURCE_DATE_EPOCH", None)
        statement = self.book / SOURCE / "problem.tex"
        self.replace(statement, rf"\label{{ex:{KEY}}}", rf"\label{{ex:{common_key}}}")
        self.replace(statement, rf"\solutionlink{{{KEY}}}", rf"\solutionlink{{{common_key}}}")
        appendix = self.book / "sections/appendices/exercise-solutions.tex"
        self.replace(appendix, rf"\solutionheading{{{KEY}}}", rf"\solutionheading{{{common_key}}}")
        offline = {**self.env, "PATH": str(self.root / "empty-path"), "PANDOC": "absent-pandoc"}
        self.generate("--check", book="maths-analysis", env=offline)
        self.assertIn("linear-algebra", self.generate("--check", book=None, env=offline, success=False))
        self.command(["bun", "run", "build"])
        self.assertEqual((analysis_export / MANIFEST).read_bytes(), analysis_stamp)

        statements = {}
        solutions = {}
        for slug, folder in (("linear-algebra", "ps04/02-rank-nullity"), ("maths-analysis", "ps04/01-polynomial-root-limit")):
            exercise = self.export.with_name(slug) / "exercises" / folder
            metadata, body = markdown_parts((exercise / "statement.md").read_text())
            self.assertEqual(metadata["key"], common_key)
            (html, _), (answer, _) = inspect_markdown([body, (exercise / "solution.md").read_text()])
            statements[slug] = compact(Document(html).text)
            solutions[slug] = compact(Document(answer).text)
            base = f"/notes/{slug}/"
            for page, anchor in ((metadata["statement-page"], "ex:"), (metadata["solution-page"], "sol:"), ("problems", "")):
                with self.subTest(book=slug, page=page):
                    reader = Document((self.root / "dist/client" / base.strip("/") / page / "index.html").read_text())
                    placement = anchor + common_key
                    self.assertIn(statements[slug], compact(reader.section_text[placement]))
                    self.assertEqual(reader.ids[placement], 1)
                    if anchor == "sol:":
                        self.assertIn(solutions[slug], compact(reader.section_text[placement]))
                        self.assertIn(base + metadata["statement-page"] + "/#ex:" + common_key, reader.links)
                    else:
                        self.assertNotIn(base + metadata["solution-page"] + "/#sol:" + common_key, reader.reader_links)
                        self.assertEqual(len(reader.disclosures[placement]), 1)
                        self.assertIn(solutions[slug], compact(reader.disclosures[placement][0]["text"]))
        self.assertNotEqual(statements["linear-algebra"], statements["maths-analysis"])
        self.assertNotEqual(solutions["linear-algebra"], solutions["maths-analysis"])

    def test_move_rename_and_reorder_exercise(self):
        old_output = self.export / "exercises" / Path(SOURCE).relative_to("problems")
        original, _ = markdown_parts((old_output / "statement.md").read_text())
        new_source = SOURCE + "-moved"
        (self.book / SOURCE).rename(self.book / new_source)
        statement = rf"\input{{{SOURCE}/problem}}"
        self.replace(self.book / RANK, statement, rf"\autoref{{ex:{KEY}}}")
        dest = self.book / OTHER_CHAPTER
        dest.write_text(dest.read_text() + rf"\input{{{new_source}/problem}}" + "\n")
        appendix = self.book / "sections/appendices/exercise-solutions.tex"
        appendix.write_text(appendix.read_text().replace(SOURCE + "/", new_source + "/"))

        handout = self.book / "problems/ps04.tex"
        text = handout.read_text()
        pairs = list(re.finditer(r"\\input\{problems/ps04/[^}]+/problem\}\s*\\input\{[^}]+/solution\}", text))
        first, second = pairs[:2]
        self.assertIn(SOURCE, second[0])
        moved = second[0].replace(SOURCE, "./" + new_source).replace("}", ".tex}")
        handout.write_text(text[:first.start()] + moved + text[first.end():second.start()] +
                           first[0] + text[second.end():])
        self.command(["bun", "run", "build"])
        new_output = old_output.with_name(old_output.name + "-moved")
        meta, _ = markdown_parts((new_output / "statement.md").read_text())
        self.assertFalse(old_output.exists())
        self.assertEqual((meta["key"], meta["assignment"], meta["question"]), (KEY, "ps04", 1))
        self.assertNotEqual(meta["statement-page"], original["statement-page"])
        self.assertNotEqual(meta["number"], original["number"])
        print_build = self.root / "print"
        print_build.mkdir()
        self.command(["latexmk", "-pdf", "-no-shell-escape", "-interaction=nonstopmode", "-halt-on-error",
                      f"-outdir={print_build}", "main.tex"], cwd=self.book)
        aux = (print_build / "main.aux").read_text()
        printed = re.search(r"\\newlabel\{ex:" + re.escape(KEY) + r"\}\{\{([^{}]+)\}", aux)
        self.assertIsNotNone(printed)
        self.assertEqual(meta["number"], printed[1])
        for path in (meta["statement-page"], meta["solution-page"]):
            metadata, fragment = markdown_parts((self.export / "pages" / (path + ".md")).read_text())
            label = re.search(r'^# .*?\{id="([^"]+)"', fragment, re.M)[1]
            printed_page = re.search(r"\\newlabel\{" + re.escape(label) + r"\}\{\{[^{}]*\}\{([^{}]+)\}", aux)
            self.assertEqual(metadata["page"], printed_page[1])
        number = "Exercise " + meta["number"]
        chapter = Document(self.page(meta["statement-page"]))
        old = Document(self.page(original["statement-page"]))
        appendix = Document(self.page(meta["solution-page"]))
        index = Document(self.page("problems"))
        chapter_target = BASE + meta["statement-page"] + "/#ex:" + KEY
        self.assertNotIn("ex:" + KEY, old.ids)
        self.assertFalse(self.preview_file(original["statement-page"], "ex:" + KEY).exists())
        chapter_preview = json.loads(self.preview_file(meta["statement-page"], "ex:" + KEY).read_bytes())
        self.assertIn(number, chapter_preview["titleHtml"])
        self.assertEqual(chapter_preview, json.loads(self.preview_file("problems", KEY).read_bytes()))
        self.assertIn(number, "".join(chapter.section_text["ex:" + KEY]))
        self.assertIn(number, "".join(appendix.section_text["sol:" + KEY]))
        self.assertIn("Problem 1", "".join(index.section_text[KEY]))
        for doc in (old, appendix, index):
            self.assertIn(chapter_target, doc.links)
        self.assertIn(f'href="{chapter_target}">{number}</a>', self.page(original["statement-page"]))

    def test_nested_list_and_margin_note_in_three_views(self):
        statement = self.book / SOURCE / "problem.tex"
        insert = (ROOT / "tests/web-notes/exercise-insert.tex").read_text()
        link = rf"\solutionlink{{{KEY}}}"
        self.replace(statement, link, insert + "\n" + link)
        self.command(["bun", "run", "build"])
        artifact = self.export / "exercises" / Path(SOURCE).relative_to("problems") / "statement.md"
        meta, _ = markdown_parts(artifact.read_text())
        other = self.export / "exercises/ps04/01-kernel-image-and-rank/statement.md"
        other_meta, _ = markdown_parts(other.read_text())
        other_url = BASE + other_meta["statement-page"] + "/#ex:" + other_meta["key"]
        for slug in (meta["statement-page"], meta["solution-page"], "problems"):
            html = self.page(slug)
            with self.subTest(page=slug, feature="nested list"):
                start = html.index("First fixture case.")
                end = html.index("Second fixture case.", start)
                self.assertRegex(html[start:end], r"(?s)<ul[^>]*>\s*<li>.*?Inner fixture one.*?</li>\s*<li>.*?Inner fixture two.*?</li>\s*</ul>")
                self.assertRegex(html[start:end], r"\(b\)</strong>\s*$")
            with self.subTest(page=slug, feature="local footnote and backlink"):
                doc = Document(html)
                note = re.search(r'(<li id="([^"]+)"[^>]*>)\s*(?:<p>)?Fixture margin note', html)
                self.assertIsNotNone(note)
                target = note[2]
                self.assertRegex(target, r'^(?:restated-)?fn\d+$')
                number = list(doc.note_references).index(target) + 1
                self.assertIn(f'value="{number}"', note[1])
                self.assertIn("data-margin-note", note[1])
                page_url = BASE + slug + "/"
                urls = {urljoin(page_url, href) for href in doc.links}
                for anchor in (target, target.replace("fn", "fnref")):
                    self.assertEqual(doc.ids[anchor], 1, anchor)
                    self.assertTrue(page_url + "#" + anchor in urls, f"Missing local link to {anchor} on {slug}")
                self.assertIn(other_url, doc.links)

    def test_renamed_tikz_and_new_raster_keep_their_bytes(self):
        name = "vector-basis-coordinates"
        new = name + "-renamed"
        published = self.root / "dist/client" / BASE.strip("/") / "figures"
        self.command(["bun", "run", "build"])
        svg = (published / f"{name}.svg").read_bytes()
        (self.book / f"figures/{name}.tex").rename(self.book / f"figures/{new}.tex")
        topic = self.book / "sections/linear-algebra-i/02-matrices-and-vector-coordinates/02-change-of-basis-for-vectors.tex"
        self.replace(topic, rf"\input{{figures/{name}}}", rf"\input{{figures/{new}}}")
        png = (self.root / "public/favicon-32.png").read_bytes()
        (self.book / "figures/fixture-raster.png").write_bytes(png)
        topic.write_text(topic.read_text() + "\n" + r"\begin{figure}\includegraphics{figures/fixture-raster.png}"
                         r"\caption{Raster figure fixture.}\label{fig:fixture-raster}\end{figure}" + "\n")
        self.command(["bun", "run", "build"])
        for folder in (published, self.export / "figures"):
            self.assertFalse((folder / f"{name}.svg").exists())
            self.assertTrue((folder / f"{new}.svg").read_bytes() == svg, "SVG changed during rename")
            self.assertEqual((folder / "fixture-raster.png").read_bytes(), png)
        page = Document(self.page("linear-algebra-i/matrices-and-vector-coordinates"))
        url = BASE + f"figures/{new}.svg"
        self.assertIn(url, page.links)
        self.assertIn(url, [src for src, alt in page.images])
        self.assertIn(BASE + "figures/fixture-raster.png", [src for src, alt in page.images])
        raster = json.loads(self.preview_file("linear-algebra-i/matrices-and-vector-coordinates", "fig:fixture-raster").read_bytes())
        self.assertEqual(raster["image"]["src"], BASE + "figures/fixture-raster.png")
        self.assertIn("Raster figure fixture.", raster["html"])

    def test_pending_solution_updates_only_its_fragment(self):
        solution = self.book / "problems/ps01/01-axiom-consequences/solution.tex"
        if "Awaiting solution." not in solution.read_text():
            solution.write_text(r"\noindent\emph{Awaiting solution.}" + "\n")
            self.generate()
        before = inventory(self.export)
        solution.write_text(r"\begin{proof}[Solution]Fixture solution with \(1+1=2\).\end{proof}" + "\n")
        self.command(["bun", "run", "build"])
        after = inventory(self.export)
        folder = "exercises/ps01/01-axiom-consequences"
        self.assertEqual(before.keys(), after.keys())
        self.assertEqual([name for name in before if before[name] != after[name]], [folder + "/solution.md"])
        meta, _ = markdown_parts((self.export / folder / "statement.md").read_text())
        appendix = Document(self.page(meta["solution-page"]))
        section = "".join(appendix.section_text["sol:" + meta["key"]])
        self.assertIn("Fixture solution with", section)
        self.assertNotIn("Awaiting solution.", section)
        card = json.loads(self.preview_file(meta["solution-page"], "sol:" + meta["key"]).read_bytes())
        self.assertIn("Fixture solution with", card["html"])
        self.assertIn("<math", card["html"])

    def test_shared_notation_and_bibliography_reach_the_site(self):
        drawing = self.export / "figures/span-and-dependence.svg"
        original = drawing.read_bytes()
        self.replace(self.book / "macros.tex", r"\newcommand{\R}{\mathbb{R}}", r"\newcommand{\R}{\mathbf{R}}")
        bibliography = self.book / "bibliography.bib"
        entry = re.search(r"@online\{OpenCVLinearFilters,.*?^}", bibliography.read_text(), re.M | re.S)
        self.assertIsNotNone(entry)
        fixture_url = "https://example.org/fixture-reference"
        revised, count = re.subn(r"url = \{[^{}]+\}", "url = {" + fixture_url + "}", entry[0])
        self.assertEqual(count, 1)
        revised = revised.replace("Making your own linear filters!", "Revised filter experiments")
        self.replace(bibliography, entry[0], revised)
        self.command(["bun", "run", "build"])
        statement = self.export / "exercises" / Path(SOURCE).relative_to("problems") / "statement.md"
        meta, _ = markdown_parts(statement.read_text())
        for slug in (meta["statement-page"], meta["solution-page"], "problems"):
            self.assertIn(r"\mathbf{R}", self.page(slug))
        self.assertTrue(drawing.read_bytes() != original, "The TikZ label did not pick up the new notation")
        served = self.root / "dist/client" / BASE.strip("/") / "figures" / drawing.name
        self.assertTrue(served.read_bytes() == drawing.read_bytes())
        self.assertIn(fixture_url, Document(self.page("references")).links)
        citation = json.loads(self.preview_file("references", "ref-OpenCVLinearFilters").read_bytes())
        self.assertIn("Revised Filter Experiments", citation["html"].title())
        self.assertIn(BASE + "references/#ref-OpenCVLinearFilters", Document(self.page(meta["statement-page"])).links)

    def test_crlf_and_website_edits_can_reuse_export_offline(self):
        stamp = self.marker.read_bytes()
        offline = {**self.env, "PATH": str(self.root / "empty-path"), "PANDOC": "absent-pandoc"}
        offline.pop("SOURCE_DATE_EPOCH", None)
        chapter = self.book / RANK
        chapter.write_bytes(chapter.read_bytes().replace(b"\r\n", b"\n").replace(b"\n", b"\r\n"))
        layout = self.root / "src/layouts/BookNotes.astro"
        layout.write_bytes(layout.read_bytes() + b"\n")
        self.generate(env=offline)
        self.generate("--check", env=offline)
        self.assertEqual(self.marker.read_bytes(), stamp)
        chapter.write_bytes(chapter.read_bytes() + b"\r\nEdited fixture paragraph.\r\n")
        self.assertIn("stale", self.generate("--check", env=offline, success=False))
        self.assertIn("Missing", self.generate(env=offline, success=False))
        self.assertEqual(self.marker.read_bytes(), stamp)

    def test_dev_starts_with_an_incomplete_manuscript_and_recovers_on_save(self):
        self.env.pop("SOURCE_DATE_EPOCH", None)
        chapter = self.book / RANK
        hidden = chapter.rename(chapter.with_suffix(".pending"))
        stamp = self.marker.read_bytes()
        self.command(["bun", "run", "dev", "--background"])
        self.addCleanup(self.command, ["bun", "run", "dev", "stop"])
        server = json.loads((self.root / ".astro/dev.json").read_text())
        url = urljoin(server["url"], BASE + "linear-algebra-i/kernel-image-and-rank/")
        log = self.root / ".astro/dev.log"

        def wait_for(condition):
            deadline = monotonic() + 180
            while not condition():
                if monotonic() >= deadline:
                    self.fail(log.read_text()[-2500:])
                sleep(0.5)

        def page():
            with urlopen(url, timeout=45) as response:
                return response.read().decode()

        wait_for(lambda: "Linear Algebra could not refresh" in log.read_text())
        self.assertEqual(log.read_text().count("Linear Algebra could not refresh"), 1)
        self.assertEqual(self.marker.read_bytes(), stamp)
        self.assertIn("The rank of a linear map", page())

        self.replace(hidden, "The rank of a linear map", "The revised rank of a linear map")
        hidden.rename(chapter)
        wait_for(lambda: self.marker.read_bytes() != stamp)
        wait_for(lambda: "The revised rank of a linear map" in page())
        self.generate("--check")

    def test_invalid_edits_preserve_last_good_export(self):
        self.generate("--force")
        preview = self.book / "build/reader.pdf"
        last_good = preview.read_bytes()
        before = {file: file.stat().st_mtime_ns for file in self.export.rglob("*") if file.is_file()}
        hashes = inventory(self.export)
        chapter = self.book / RANK
        original = chapter.read_text()
        for label, edit, error in (
            ("unknown reference", r"\autoref{sec:absent-fixture}", "Unresolved manuscript reference"),
            ("duplicate placement", rf"\input{{{SOURCE}/problem}}", "Expected one chapter placement"),
            ("missing input", r"\input{missing-fixture}", "missing-fixture"),
            ("unresolved citation", r"\cite{absent-fixture}", "absent-fixture"),
        ):
            with self.subTest(label):
                chapter.write_text(original + "\n" + edit + "\n")
                self.assertIn(error, self.generate(success=False))
                self.assertEqual(inventory(self.export), hashes)
                self.assertEqual(preview.read_bytes(), last_good)
                self.assertTrue(preview_current(preview, self.export, self.marker.read_bytes()))
                self.assertEqual({file: file.stat().st_mtime_ns for file in before}, before)
        chapter.write_text(original)
        self.generate("--check")

    def test_title_page_tracks_the_manuscript_and_repairs_damage(self):
        cover = self.export / "cover.png"
        original = cover.read_bytes()
        self.replace(self.book / "main.tex", r"\date{Class notes}", r"\date{Revised notes}")
        self.generate("--check", success=False)
        self.generate()
        revised = cover.read_bytes()
        self.assertNotEqual(original, revised)
        preview = self.book / "build/reader.pdf"
        self.assertEqual(revised, subprocess.check_output(["pdftoppm", "-singlefile", "-png", "-r", "72", preview]))
        self.assertIn("  cover.png\n", self.marker.read_text())
        cover.write_bytes(original)
        self.generate("--check", success=False)
        cover.unlink()
        self.generate("--check", success=False)
        preview.write_bytes(b"%PDF-1.7\ntruncated")
        self.generate()
        self.assertEqual(cover.read_bytes(), revised)
        self.assertTrue(preview_current(preview, self.export, self.marker.read_bytes()))
        self.assertEqual(revised, subprocess.check_output(["pdftoppm", "-singlefile", "-png", "-r", "72", preview]))
        preview.unlink()
        self.generate("--check", success=False)
        preview.with_suffix(".json").unlink()
        self.generate("--check")

    def test_incomplete_export_and_competing_repairs(self):
        before = inventory(self.export)
        stamp = self.marker.read_bytes()
        dropped = "pages/references.md"
        (self.export / dropped).unlink()
        # An incomplete copy can lose both an artifact and its line in the inventory.
        self.marker.write_bytes(b"".join(line for line in stamp.splitlines(keepends=True)
                                         if not line.endswith(f"  {dropped}\n".encode())))
        self.generate("--check", success=False)
        (self.export / "figures/orphan.svg").write_bytes(b"<svg/>")
        with ThreadPoolExecutor(max_workers=2) as pool:
            logs = list(pool.map(lambda _: self.generate("--force"), range(2)))
        self.assertEqual(sum(int(re.search(r"(\d+) written", log)[1]) for log in logs), 1)
        self.assertEqual(sum(int(re.search(r"(\d+) removed", log)[1]) for log in logs), 1)
        self.assertEqual(inventory(self.export), before)
        self.assertEqual(self.marker.read_bytes(), stamp)
        self.assertTrue(preview_current(self.book / "build/reader.pdf", self.export, stamp))
        self.generate("--check", env={**self.env, "PANDOC": str(self.root / "uninstalled-pandoc")})


if __name__ == "__main__":
    unittest.main(verbosity=2)
