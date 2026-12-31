"""Check the published site, weekly problems and both manuscript reading editions."""

from collections import Counter, defaultdict
from contextlib import contextmanager
from functools import cache, partial
from html.parser import HTMLParser
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import errno
import json
import os
from pathlib import Path
from queue import Queue
import re
import shutil
import subprocess
import sys
import tempfile
from threading import Thread
from time import sleep
import unittest
from urllib.parse import unquote, urljoin, urlsplit
from unittest.mock import patch
from xml.etree import ElementTree


ROOT = Path(__file__).resolve().parents[1]
BOOK = ROOT / "books/linear-algebra"
SITE = ROOT / "dist/client"
BASE = "/notes/linear-algebra/"
BOOK_TITLES = {"linear-algebra": "Linear Algebra", "maths-analysis": "Mathematical Analysis"}
WEEKLY_SOURCE = ROOT / "src/content/pow"
WEEKLY_PROBLEMS = {
    "disc-game-prize-fund": ("2026-07-08", "https://projecteuler.net/problem=121", "£1", "£2,269"),
    "k-tree": ("2026-07-07", "https://codeforces.com/problemset/problem/431/C", "10^9+7", "4-1=3"),
}
INPUT = re.compile(r"\\input\{([^{}]+)\}")
sys.path.insert(0, str(ROOT / "scripts/web-notes"))
from fragments import ARTWORK, MANIFEST, atomic_write, inventory, manifest, publish


def source(name, book=BOOK):
    path = str(name).removeprefix(r"\analysisroot/")
    tex = (book / Path(path).with_suffix(".tex")).read_text()
    return re.sub(r"(?<!\\)%[^\n]*", "", tex)


def expand(tex, book=BOOK):
    return INPUT.sub(lambda m: expand(source(m[1], book), book), tex)


def markdown_parts(text):
    if not text.startswith("---\n"):
        return {}, text
    head, body = text[4:].split("\n---\n", 1)
    return {key: json.loads(value) for key, value in (line.split(": ", 1) for line in head.splitlines())}, body


def inspect_markdown(bodies, mode="render"):
    result = subprocess.run(["node", ROOT / "tests/read-web-markdown.mjs", mode], input=json.dumps(bodies),
                            text=True, capture_output=True, check=True)
    return json.loads(result.stdout)


class Document(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.ids = Counter()
        self.tags = Counter()
        self.links = []
        self.reader_links = []
        self.native_links = []
        self.in_main = False
        self.main_links = []
        self.main_text = []
        self.dates = []
        self.document_title = ""
        self.search_metadata = defaultdict(list)
        self.in_schema = False
        self.in_document_title = False
        self.home_link = None
        self.primary_links = []
        self.main_navs = []
        self.nav_links = None
        self.nav_link = None
        self.cpp_blocks = []
        self.cpp_block = None
        self.inline_notes = {}
        self.margin_visible = None
        self.note_references = {}
        self.note_numbers = []
        self.in_note_reference = False
        self.note_returns = set()
        self.copy_markdown_url = None
        self.reading_controls = []
        self.in_book_selector = False
        self.book_selector_text = []
        self.in_copy_control = False
        self.reading_button = None
        self.stylesheets = []
        self.document_links = {}
        self.images = []
        self.equations = []
        self.annotation = None
        self.display_math = False
        self.section_text = defaultdict(list)
        self.section_headers = set()
        self.disclosures = defaultdict(list)
        self.disclosure = None
        self.article_headings = []
        self.article_figures = []
        self.in_article = False
        self.in_article_header_or_footer = False
        self.in_article_paragraph = False
        self.article_prose = []
        self.metadata = {}
        self.placements = defaultdict(list)
        self.stack = []
        self.text = []
        self.feed(html)
        self.close()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        self.tags[tag] += 1
        key = attrs.get("id")
        if key:
            self.ids[key] += 1
        if tag == "title" and not self.document_title:
            self.in_document_title = True
        if tag == "meta" and "content" in attrs:
            self.search_metadata[attrs.get("name") or attrs.get("property")].append(attrs["content"])
        if tag == "link" and attrs.get("rel") in {"canonical", "sitemap"}:
            self.search_metadata[attrs["rel"]].append(attrs["href"])
        if tag == "script" and attrs.get("type") == "application/ld+json":
            self.in_schema = True
        if tag == "main":
            self.in_main = True
        if tag == "nav":
            if attrs.get("aria-label") == "Primary":
                self.tags["primary-nav"] += 1
                self.nav_links = self.primary_links
            elif self.in_main:
                self.nav_links = []
                self.main_navs.append(self.nav_links)
        if tag == "time" and self.in_main:
            self.dates.append(attrs.get("datetime"))
        if attrs.get("role") == "combobox" and attrs.get("aria-label") == "Book":
            self.tags["book-selector"] += 1
            self.in_book_selector = True
        if tag == "code" and "language-cpp" in attrs.get("class", "").split():
            self.cpp_block = []
        if tag == "article":
            self.in_article = True
        if self.in_article and tag in {"header", "footer"}:
            self.in_article_header_or_footer = True
        if tag == "p":
            self.in_article_paragraph = self.in_article and not self.in_article_header_or_footer
        if tag == "copy-markdown":
            self.copy_markdown_url = attrs.get("data-markdown-url")
            self.in_copy_control = True
        if tag == "button" and (self.in_copy_control or attrs.get("aria-controls") == "reading-column"):
            self.reading_button = ElementTree.Element("button", attrs)
            self.reading_controls.append(self.reading_button)
        if tag == "svg" and self.reading_button is not None:
            ElementTree.SubElement(self.reading_button, "svg", attrs)
        if self.in_article and tag in {"h2", "h3", "h4", "h5", "h6"} and key:
            self.article_headings.append((int(tag[1]), key))
        if self.in_article and tag == "figure":
            self.article_figures.append(key)
        if self.in_article and tag == "li" and "data-margin-note" in attrs:
            self.inline_notes[key] = int(attrs["value"])
        if tag == "aside" and key == "right-aside":
            self.margin_visible = "hidden" not in attrs
        if tag == "div" and "margin-figure" in attrs.get("class", "").split():
            self.tags["margin-figure"] += 1
        if tag == "section":
            self.stack.append(key or attrs.get("aria-labelledby"))
        if tag == "header" and self.stack and self.stack[-1]:
            self.section_headers.add(self.stack[-1])
        if tag == "details" and self.in_article and self.stack:
            self.disclosure = {"open": "open" in attrs, "text": [], "links": []}
            self.disclosures[self.stack[-1]].append(self.disclosure)
        if tag == "template":
            if "data-title" in attrs:
                self.metadata = {k.removeprefix("data-"): v for k, v in attrs.items()}
            for role in ("statement", "solution"):
                if "data-" + role in attrs:
                    self.placements[role].append(attrs["data-" + role])
        if tag == "a" and "href" in attrs:
            self.links.append(attrs["href"])
            if self.disclosure is not None:
                self.disclosure["links"].append(attrs["href"])
            if self.in_main:
                self.main_links.append(attrs["href"])
            if self.nav_links is not None:
                self.nav_link = ElementTree.Element("a", attrs)
                self.nav_links.append(self.nav_link)
            elif attrs["href"] == "/" and not self.tags["main"]:
                self.home_link = self.nav_link = ElementTree.Element("a", attrs)
            if "data-astro-reload" in attrs or "download" in attrs:
                self.native_links.append(attrs["href"])
            if attrs.get("role") == "doc-noteref":
                self.note_references[urlsplit(attrs["href"]).fragment] = key
                self.in_note_reference = True
            if attrs.get("role") == "doc-backlink":
                self.note_returns.add(urlsplit(attrs["href"]).fragment)
            if "reader-link" in attrs.get("class", "").split():
                self.reader_links.append(attrs["href"])
        if tag == "link" and "stylesheet" in attrs.get("rel", "").split():
            self.stylesheets.append(attrs["href"])
        if tag == "link" and attrs.get("rel") in {"describedby", "alternate"}:
            self.document_links[attrs["rel"], attrs.get("type")] = attrs["href"]
        if tag == "span" and "katex-html" in attrs.get("class", "").split() and attrs.get("aria-hidden") == "true":
            self.tags["typeset-equation"] += 1
        if tag == "img":
            self.images.append((attrs["src"], attrs.get("alt", "")))
        if tag == "math":
            self.display_math = attrs.get("display") == "block"
        if tag == "annotation" and attrs.get("encoding") == "application/x-tex":
            self.tags["annotated-equation"] += 1
            self.annotation = []

    def handle_endtag(self, tag):
        if tag == "script":
            self.in_schema = False
        if tag == "details":
            self.disclosure = None
        if tag == "title":
            self.in_document_title = False
        if tag == "main":
            self.in_main = False
        if tag == "nav":
            self.nav_links = None
        if tag == "a":
            self.nav_link = None
            self.in_note_reference = False
        if tag == "code" and self.cpp_block is not None:
            self.cpp_blocks.append("".join(self.cpp_block).rstrip("\n"))
            self.cpp_block = None
        if tag == "button":
            self.reading_button = None
            self.in_book_selector = False
        if tag == "copy-markdown":
            self.in_copy_control = False
        if tag == "annotation" and self.annotation is not None:
            self.equations.append([self.display_math, "".join(self.annotation)])
            self.annotation = None
        if tag == "section":
            self.stack.pop()
        if tag == "article":
            self.in_article = False
        if tag in {"header", "footer"}:
            self.in_article_header_or_footer = False
        if tag == "p":
            self.in_article_paragraph = False

    def handle_data(self, data):
        if self.in_schema:
            self.search_metadata["schema"].append(json.loads(data))
        if self.in_note_reference:
            # Compare the same passage across placements, checking the
            # position of each marker here and its local number separately.
            self.note_numbers.append(int(data))
            data = "[^note]"
        if self.disclosure is not None:
            self.disclosure["text"].append(data)
        if self.in_document_title:
            self.document_title += data
        if self.in_main:
            self.main_text.append(data)
        if self.in_book_selector:
            self.book_selector_text.append(data)
        if self.in_article_paragraph:
            self.article_prose.append(data)
        if self.nav_link is not None:
            self.nav_link.text = (self.nav_link.text or "") + data
        if self.cpp_block is not None:
            self.cpp_block.append(data)
        if self.reading_button is not None:
            self.reading_button.text = (self.reading_button.text or "") + data
        if self.annotation is not None:
            self.annotation.append(data)
        self.text.append(data)
        for key in self.stack:
            if key:
                self.section_text[key].append(data)


def compact(parts):
    return "".join("".join(parts).split())


def weekly_views(slug):
    base = f"/pow/{slug}/"
    return {"Problem": base, "Solution": base + "solution/", "Editorial": base + "editorial/"}


@cache
def reader_pages(slug):
    directory = SITE / "notes" / slug
    if not (directory / "index.html").is_file():
        raise AssertionError(f"Build the {slug} reading edition first with bun run build.")
    return {"/" + file.parent.relative_to(SITE).as_posix() + "/": Document(file.read_text())
            for file in directory.rglob("index.html")}


class WebNotes(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.docs = {route: doc for slug in BOOK_TITLES for route, doc in reader_pages(slug).items()}
        routes = ["/", "/books/", "/pow/"]
        cls.weekly_slugs = sorted(file.stem for file in WEEKLY_SOURCE.glob("*.md"))
        for slug in cls.weekly_slugs:
            routes.extend(weekly_views(slug).values())
        cls.collections = {route: Document((SITE / route.strip("/") / "index.html").read_text()) for route in routes}

    def test_primary_navigation_and_book_controls(self):
        for route, doc in (self.collections | self.docs).items():
            with self.subTest(route=route):
                self.assertEqual(doc.tags["primary-nav"], 1)
                links = {urljoin(route, link.get("href")): (link.get("aria-label") or link.text).strip()
                         for link in doc.primary_links}
                self.assertEqual(links.get("/books/"), "Books")
                self.assertEqual(links.get("/pow/"), "Problem of the Week")
                self.assertEqual(links.get("/whats-new/"), "Whats new")
                if route in self.collections:
                    self.assertGreaterEqual(doc.tags["footer"], 1)
                    self.assertEqual(doc.tags["book-selector"], 0)
                    self.assertEqual(doc.ids["left-aside"], 0)
                    self.assertEqual(doc.reading_controls, [])
                    self.assertIsNone(doc.copy_markdown_url)
                else:
                    self.assertEqual(doc.tags["footer"], 0)
                    self.assertEqual(doc.tags["book-selector"], 1)
                    self.assertEqual("".join(doc.book_selector_text).strip(), BOOK_TITLES[route.split("/")[2]])

    def test_section_brand_in_header_and_site_name_in_browser_title(self):
        brands = {"": "XYZ Maths", "books": "XYZ Books", "notes": "XYZ Books", "pow": "XYZ PoW"}
        for route, doc in (self.collections | self.docs).items():
            with self.subTest(route=route):
                brand = brands[route.split("/")[1]]
                self.assertIsNotNone(doc.home_link)
                self.assertEqual((doc.home_link.text or "").strip(), brand)
                if route == "/":
                    self.assertTrue(doc.document_title.startswith("XYZ Maths — "), doc.document_title)
                else:
                    self.assertTrue(doc.document_title.endswith(" | XYZ Maths"), doc.document_title)
                    self.assertTrue(doc.document_title.removesuffix(" | XYZ Maths").strip())

    def test_homepage_links_to_registered_books_and_weekly_archive(self):
        origin = "https://xyzmaths.org"
        home = self.collections["/"]
        site, = home.search_metadata["schema"]
        pages = self.collections | self.docs
        expected = {"/books/": "Books", "/pow/": "Problem of the Week"}
        for file in SITE.glob("notes/*/index.html"):
            path = "/" + file.parent.relative_to(SITE).as_posix() + "/"
            schema, = pages[path].search_metadata["schema"]
            self.assertEqual(schema["mainEntity"]["@type"], "Book")
            expected[path] = schema["mainEntity"]["name"]
            counts = re.search(r"(\d+ chapters?) and (\d+ exercises?)", schema["description"])
            self.assertIsNotNone(counts, path)
            self.assertIn(compact([expected[path], " · ".join(counts.groups())]), compact(home.main_text))
        parts = site["hasPart"]
        self.assertCountEqual([part["@id"] for part in parts], [origin + path for path in expected])
        for part in parts:
            path = urlsplit(part["@id"]).path
            self.assertEqual(part["name"], expected[path])
            self.assertIn(path, home.main_links)
            page, = pages[path].search_metadata["schema"]
            self.assertEqual(page["@id"], part["@id"])
            self.assertEqual(page["isPartOf"]["@id"], site["@id"])

    def test_search_metadata_and_sitemap(self):
        origin = "https://xyzmaths.org"
        index = "sitemap-index.xml"
        self.assertIn(f"Sitemap: {origin}/{index}", (SITE / "robots.txt").read_text())
        locations = []
        for sitemap in ElementTree.parse(SITE / index).iterfind(".//{*}loc"):
            self.assertTrue(sitemap.text.startswith(origin + "/"))
            path = SITE / sitemap.text.removeprefix(origin + "/")
            locations.extend(item.text for item in ElementTree.parse(path).iterfind(".//{*}loc"))
        pages = self.collections | self.docs
        for file in SITE.glob("books/*/problems/*/index.html"):
            pages["/" + file.parent.relative_to(SITE).as_posix() + "/"] = Document(file.read_text())
        self.assertCountEqual(locations, [origin + path for path in [*pages, "/whats-new/"]])
        titles, descriptions = set(), set()
        for route, doc in pages.items():
            with self.subTest(route=route):
                fields = doc.search_metadata
                self.assertEqual(fields["canonical"], [origin + route])
                self.assertEqual(fields["sitemap"], ["/" + index])
                self.assertEqual(fields["og:url"], fields["canonical"])
                self.assertEqual(fields["og:title"], [doc.document_title])
                self.assertTrue(fields["robots"][0].startswith("index, follow"))
                self.assertEqual(fields["og:site_name"], ["XYZ Maths"])
                self.assertEqual(fields["twitter:title"], [doc.document_title])
                self.assertEqual(fields["og:description"], fields["description"])
                self.assertEqual(fields["twitter:description"], fields["description"])
                self.assertNotIn(doc.document_title, titles)
                titles.add(doc.document_title)
                description, = fields["description"]
                self.assertTrue(description.strip())
                self.assertNotIn(description, descriptions)
                descriptions.add(description)
                schema, = fields["schema"]
                self.assertEqual(schema["url"], origin + route)
                self.assertEqual(schema["description"], description)
                if route == "/":
                    self.assertEqual((schema["@type"], schema["name"]), ("WebSite", "XYZ Maths"))
                    continue
                self.assertEqual(schema["@type"], "WebPage")
                trail = schema["breadcrumb"]["itemListElement"]
                self.assertEqual(trail[0]["item"], origin + "/")
                self.assertEqual(trail[-1]["item"], origin + route)
                for position, item in enumerate(trail, 1):
                    self.assertEqual(item["position"], position)
                    self.assertIn(item["item"], locations)
                    self.assertTrue(item["name"].strip())
        error = Document((SITE / "404.html").read_text()).search_metadata
        self.assertIn("noindex", error["robots"][0])
        self.assertFalse(error["schema"] or error["canonical"])

    def test_standalone_problem_sets(self):
        for slug in BOOK_TITLES:
            combined = self.docs[f"/notes/{slug}/problems/"]
            seen = []
            for page in (SITE / "books" / slug / "problems").glob("*/index.html"):
                route = "/" + page.parent.relative_to(SITE).as_posix() + "/"
                with self.subTest(route=route):
                    self.assertIn(route, combined.main_links)
                    self.assertLess(page.stat().st_size, 2_000_000)
                    doc = Document(page.read_text())
                    self.assertEqual(doc.copy_markdown_url, route[:-1] + ".md")
                    self.assertTrue((SITE / doc.copy_markdown_url.lstrip("/")).is_file())
                    self.assertTrue(doc.section_headers)
                    for key in doc.section_headers:
                        self.assertEqual(compact(doc.section_text[key]), compact(combined.section_text[key]))
                        seen.append(key)
                    for link in doc.main_links:
                        target = urlsplit(urljoin(route, link))
                        if target.netloc or not target.fragment:
                            continue
                        other = doc if target.path == route else self.docs[target.path]
                        self.assertIn(unquote(target.fragment), other.ids, link)
            self.assertCountEqual(seen, combined.section_headers)

    def test_publisher_typesets_only_xyz_in_the_web_edition(self):
        for slug in BOOK_TITLES:
            with self.subTest(book=slug):
                page = SITE / "notes" / slug / "front-matter/copyright"
                self.assertRegex((page / "index.html").read_text(),
                                 r'Published by <span class="[^"]*\bfont-blackboard\b[^"]*">XYZ</span> Maths')
                self.assertIn("Published by XYZ Maths", page.with_suffix(".md").read_text())

    def test_homepage_headings_and_footer_credit(self):
        home = self.collections["/"]
        self.assertEqual(home.tags["h1"], 1)
        self.assertTrue(compact(home.section_text["books"]).startswith("Books"))
        self.assertTrue(compact(home.section_text["pow"]).startswith("ProblemoftheWeek"))
        self.assertEqual(compact(home.main_text).count("LucasBarbosa"), 1)
        self.assertTrue(compact(home.main_text).endswith("XYZMathsbyLucasBarbosa"))

    def test_directories_link_to_the_collections_and_manuscript(self):
        home, books = self.collections["/"], self.collections["/books/"]
        self.assertIn("/books/", home.main_links)
        self.assertIn("/pow/", home.main_links)
        diagrams = {
            "linear-algebra": ("linear-map-grid-overview.svg", "linear-algebra-i/vector-spaces-and-bases/#fig:linear-algebra-i:shear-grid-overview"),
            "maths-analysis": ("number-systems.svg", "analysis-i/sets-and-foundations/#fig:number-systems"),
        }
        for slug, title in BOOK_TITLES.items():
            base = f"/notes/{slug}/"
            manuscript = f"/books/{slug}/manuscript.pdf"
            overview = self.docs[base]
            with self.subTest(book=slug):
                self.assertIn(base, books.main_links)
                self.assertIn(base, home.main_links)
                self.assertIn(title, books.main_text)
                self.assertNotIn(f"/books/{slug}.png", [src for src, _ in home.images])
                for doc in (books, overview):
                    self.assertIn(f"/books/{slug}.png", [src for src, _ in doc.images])
                for doc in (home, books, overview):
                    self.assertIn(manuscript, doc.main_links)
                    self.assertIn(manuscript, doc.native_links)
                    self.assertIn(f"/books/{slug}/changelog/", doc.main_links)
                self.assertIn(base + "problems/", overview.main_links)
                image, target = diagrams[slug]
                self.assertNotIn(base + "figures/" + image, [src for src, _ in home.images])
                self.assertIn(base + "figures/" + image, [src for src, _ in overview.images])
                self.assertIn(base + target, overview.main_links)
                chapter, anchor = (base + target).split("#")
                self.assertIn(chapter, overview.main_links)
                self.assertIn(anchor, self.docs[chapter].article_figures)

    def test_weekly_problem_navigation(self):
        home = self.collections["/"]
        def listed_problems(page):
            return [link.get("href") for nav in page.main_navs for link in nav
                    if (link.text or "").strip() in {"Problem", "Read problem"}]

        archive = listed_problems(self.collections["/pow/"])
        self.assertEqual(listed_problems(home), archive[:4])
        for slug in self.weekly_slugs:
            views = weekly_views(slug)
            routes = ["/pow/", *views.values()]
            if views["Problem"] in home.main_links:
                routes.append("/")
            for route in routes:
                with self.subTest(slug=slug, page=route):
                    navs = ({urljoin(route, link.get("href")): link for link in nav}
                            for nav in self.collections[route].main_navs)
                    links = next((nav for nav in navs if set(views.values()) <= nav.keys()), None)
                    self.assertIsNotNone(links, "Missing direct navigation between the three problem views")
                    for label, href in views.items():
                        expected = "Read problem" if route == "/" and href == archive[0] else label
                        self.assertEqual((links[href].text or "").strip(), expected)
                        self.assertEqual(links[href].get("aria-current") == "page", href == route, href)

    def test_llms_index_and_markdown_navigation(self):
        index = (SITE / "llms.txt").read_text()
        self.assertTrue(index.startswith("# XYZ Maths\n\n> "))
        links = re.findall(r"^- \[.+?\]\(([^)]+)\)", index, re.MULTILINE)
        self.assertTrue(all(url.startswith("https://xyzmaths.org/") for url in links))
        paths = {urlsplit(url).path for url in links}
        self.assertTrue({"/books/", "/pow/"} <= paths)
        for slug in BOOK_TITLES:
            self.assertTrue({f"/notes/{slug}/index.md", f"/notes/{slug}/problems.md",
                             f"/books/{slug}/manuscript.pdf"} <= paths)
        for route, doc in (self.collections | self.docs).items():
            self.assertEqual(doc.document_links["describedby", "text/plain"], "/llms.txt", route)
        markdown_views = {}
        for slug in self.weekly_slugs:
            views = weekly_views(slug)
            self.assertIn(views["Problem"] + "index.md", paths)
            for view, route in views.items():
                with self.subTest(problem=slug, view=view):
                    doc = self.collections[route]
                    resource = doc.document_links["alternate", "text/markdown"]
                    self.assertEqual(resource, route + "index.md")
                    body = (SITE / resource.lstrip("/")).read_text()
                    markdown_views[route] = body
                    for label, other in views.items():
                        if other != route:
                            self.assertIn(f"[{label}](https://xyzmaths.org{other}index.md)", body)
                    code = re.findall(r"```cpp\n(.*?)\n```", body, re.DOTALL)
                    self.assertEqual([block.rstrip("\n") for block in code], doc.cpp_blocks)
        equations = inspect_markdown(list(markdown_views.values()), "equations")
        for route, math in zip(markdown_views, equations, strict=True):
            self.assertEqual(math, self.collections[route].equations, route)

    def test_worked_pages_publish_the_canonical_cpp(self):
        for slug in self.weekly_slugs:
            views = weekly_views(slug)
            source_file = WEEKLY_SOURCE / f"{slug}.cpp"
            if slug in WEEKLY_PROBLEMS:
                self.assertTrue(source_file.is_file(), f"Missing the supplied implementation for {slug}")
            if not source_file.is_file():
                continue
            implementation = source_file.read_text().rstrip("\n")
            with self.subTest(slug=slug):
                self.assertTrue(implementation.strip())
                self.assertNotIn(implementation, self.collections[views["Problem"]].cpp_blocks)
            for view in ("Solution", "Editorial"):
                with self.subTest(slug=slug, view=view):
                    doc = self.collections[views[view]]
                    self.assertEqual(doc.cpp_blocks.count(implementation), 1)

    def test_weekly_statements_and_worked_answers(self):
        archive = self.collections["/pow/"]
        for slug, (date, source_url, statement_fact, answer) in WEEKLY_PROBLEMS.items():
            views = weekly_views(slug)
            problem, solution, editorial = (self.collections[views[view]] for view in ("Problem", "Solution", "Editorial"))
            with self.subTest(problem=slug):
                self.assertIn(date, archive.dates)
                for doc in (problem, solution, editorial):
                    self.assertIn(date, doc.dates)
                    self.assertIn(source_url, doc.main_links)
                self.assertIn(statement_fact, compact(problem.main_text))
                self.assertNotIn(answer, compact(problem.main_text))
                self.assertIn(answer, compact(editorial.main_text))
                self.assertNotEqual(compact(solution.article_prose), compact(editorial.article_prose),
                                    "The solution and editorial must each have their own explanation")
                for worked in (solution, editorial):
                    self.assertTrue(worked.equations, "Missing typeset mathematics")
                    self.assertEqual(worked.tags["typeset-equation"], len(worked.equations))
                    self.assertNotIn(compact(worked.article_prose), compact(problem.article_prose),
                                     "The problem statement contains its worked explanation")
                if slug == "k-tree":
                    math = {compact([tex]) for _, tex in solution.equations}
                    for parameter in ("n=3", "k=3", "d=2"):
                        self.assertTrue(any(parameter in tex for tex in math), parameter)
                    self.assertTrue(any(re.fullmatch(r"(?:[0-9+()*/−-]+=)?3", tex) for tex in math),
                                    "The worked example has three qualifying paths")
                else:
                    self.assertIn(answer, compact(solution.main_text))

    def test_reader_pages_offer_both_widths_before_copy(self):
        for route, doc in self.docs.items():
            with self.subTest(route=route):
                self.assertEqual(doc.ids["reading-column"], 1)
                labels = [(button.get("aria-label") or (button.text or "").strip(), button.get("aria-pressed"))
                          for button in doc.reading_controls]
                self.assertEqual(labels, [
                    ("Centred text", "true"), ("Wide text", "false"), ("Copy for LLM", None),
                ])
                for button in doc.reading_controls:
                    self.assertTrue(button.get("aria-description"))
                    icons = button.findall("svg")
                    self.assertTrue(icons)
                    for icon in icons:
                        self.assertEqual(icon.get("aria-hidden"), "true")
                        self.assertEqual(icon.get("focusable"), "false")

    def test_overview_and_part_links_use_reader_navigation_styles(self):
        cases = [("linear-algebra", "linear-algebra-i/vector-spaces-and-bases/", "fig:linear-algebra-i:vector-addition", "ps01:axiom-consequences"),
                 ("maths-analysis", "analysis-i/sets-and-foundations/", "fig:number-systems", "ps01:de-morgan")]
        for slug, path, label, exercise in cases:
            base = f"/notes/{slug}/"
            overview = self.docs[base]
            chapter = base + path
            appendix = base + "appendices/exercise-solutions/"
            with self.subTest(book=slug):
                self.assertIn(base + "#" + path.split("/")[0], overview.reader_links)
                self.assertEqual(overview.reader_links, overview.links)
                self.assertIn(chapter + "#" + label, self.docs[chapter].links)
                self.assertNotIn(chapter + "#" + label, self.docs[chapter].reader_links)
                self.assertNotIn(appendix + "#sol:" + exercise, self.docs[chapter].reader_links)
                self.assertIn(chapter + "#ex:" + exercise, self.docs[appendix].reader_links)

    def test_plain_markdown_table_has_its_own_scroll_area(self):
        source = "| n | Square |\n| :--- | ---: |\n| 2 | 4 |\n| 3 | 9 |\n"
        [(html, portable)] = inspect_markdown([source])
        area = ElementTree.fromstring(html)
        self.assertEqual(area.get("tabindex"), "0")
        self.assertIn("overflow-x-auto", area.get("class").split())
        self.assertIsNone(area.find("table/caption"))
        headers = area.findall("table/thead/tr/th")
        self.assertEqual([cell.get("scope") for cell in headers], ["col", "col"])
        self.assertEqual([cell.get("style") for cell in headers], ["text-align: left", "text-align: right"])
        self.assertEqual(portable, source)

    def test_published_math_uses_katex(self):
        styles = {"/" + css.relative_to(SITE).as_posix() for css in SITE.rglob("*.css")
                  if ".katex-mathml" in css.read_text()}
        for page, doc in (self.collections | self.docs).items():
            if doc.tags["math"]:
                with self.subTest(page=page):
                    self.assertEqual(doc.tags["typeset-equation"], doc.tags["math"])
                    self.assertEqual(doc.tags["annotated-equation"], doc.tags["math"])
                    linked = {urlsplit(urljoin(page, href)).path for href in doc.stylesheets}
                    self.assertTrue(linked & styles or ".katex-mathml" in "".join(doc.text))


class ReadingEditionChecks:
    @classmethod
    def setUpClass(cls):
        cls.book = ROOT / "books" / cls.slug
        cls.fragments = ROOT / "src/generated/notes" / cls.slug
        cls.base = f"/notes/{cls.slug}/"
        cls.docs = reader_pages(cls.slug)
        files = sorted(cls.fragments.rglob("*.md"))
        parts = [markdown_parts(file.read_text()) for file in files]
        documents = {}
        for file, (metadata, body), (html, portable) in zip(files, parts, inspect_markdown([b for _, b in parts])):
            doc = Document(html)
            doc.metadata = metadata
            doc.markdown = portable
            for kind, key in re.findall(r'^::(statement|solution)\{key="([^"]+)"\}$', body, re.M):
                doc.placements[kind].append(key)
            documents[file] = doc
        pages = cls.fragments / "pages"
        cls.pages = {file.relative_to(pages).with_suffix("").as_posix(): documents[file] for file in pages.rglob("*.md")}
        cls.exercises = {}
        for file in (cls.fragments / "exercises").rglob("statement.md"):
            statement = documents[file]
            data = statement.metadata
            cls.exercises[data["key"]] = {**data, "statement": statement, "solution": documents[file.with_name("solution.md")]}
        body = source("main", cls.book).split(r"\begin{document}")[1].split(r"\end{document}")[0]
        cls.tex = expand(body, cls.book)

    def test_homepage_book_counts(self):
        home = Document((SITE / "index.html").read_text())
        chapters = sum("chapter" in page.metadata for page in self.pages.values())
        summary = f"{BOOK_TITLES[self.slug]} {chapters} chapters · {len(self.exercises)} exercises"
        self.assertIn(compact([summary]), compact(home.section_text["books"]))

    def test_book_order_and_repeated_placements(self):
        pages = sorted(self.pages.values(), key=lambda p: int(p.metadata["order"]))
        chapters = [p.metadata["title"] for p in pages if p.metadata["group"] not in ("Front matter", "References", "Back matter")]
        self.assertEqual(chapters, re.findall(r"\\chapter\{([^{}]+)\}", self.tex))
        self.assertEqual(set(self.docs), {self.base, self.base + "problems/", *(self.base + key + "/" for key in self.pages)})
        body = self.tex.split(r"\appendix")[0]
        expected = re.findall(r"\\solutionlink\{([^{}]+)\}", body)
        statements = [key for p in pages for key in p.placements["statement"]]
        solutions = [key for p in pages for key in p.placements["solution"]]
        self.assertEqual(statements, expected)
        self.assertEqual(solutions, re.findall(r"\\solutionheading\{([^{}]+)\}", self.tex))
        self.assertCountEqual(statements, self.exercises)
        self.assertCountEqual(solutions, self.exercises)

    def test_definitions_have_names(self):
        titles = []
        for match in re.finditer(r"\\begin\{definition\}(?:\s*\[([^\]]*)\])?", self.tex):
            title = (match[1] or "").strip()
            self.assertTrue(title, f"Missing definition name near {self.tex[match.end():match.end() + 100].strip()}")
            titles.append(title)

        pages = sorted(self.pages, key=lambda slug: int(self.pages[slug].metadata["order"]))
        rendered = []
        for slug in pages:
            article = self.docs[self.base + slug + "/"]
            rendered.extend(re.findall(r"Definition \d+(?:\.\d+)+ \(([^)]+)\)\.", "".join(article.article_prose)))
        self.assertEqual(rendered, titles)

    def test_reader_contents_match_the_exported_pages(self):
        numbered_pages = []
        exported_levels = []
        for slug, page in sorted(self.pages.items(), key=lambda item: int(item[1].metadata["order"])):
            with self.subTest(slug=slug):
                meta = page.metadata
                headings = meta.get("outline", [])
                exported_levels.extend(h["level"] for h in headings)
                article = self.docs[self.base + slug + "/"]
                self.assertEqual([(h["level"], h["id"]) for h in headings], article.article_headings)
                self.assertTrue(all(type(h["level"]) is int and h["title"].strip() for h in headings))
                if meta["group"] != "Front matter":
                    numbered_pages.append(int(meta["page"]))
                if meta.get("part"):
                    self.assertRegex(meta["part"], r"^Part [IVXLCDM]+$")
        self.assertEqual(numbered_pages, sorted(numbered_pages))
        levels = {"chapter": 1, "section": 2, "subsection": 3, "subsubsection": 4, "paragraph": 5, "subparagraph": 6}
        commands = re.findall(r"\\(chapter|section|subsection|subsubsection|paragraph|subparagraph)\*?\s*(?=[{\[])", self.tex)
        ancestors = []
        expected = []
        for command in commands:
            rank = levels[command]
            while ancestors and ancestors[-1] >= rank:
                ancestors.pop()
            ancestors.append(rank)
            if rank > 1:
                expected.append(len(ancestors))
        self.assertEqual(exported_levels, expected)

    def test_chapter_numbers_and_part_labels_match_in_both_contents_views(self):
        directory = SITE / self.base.strip("/")
        overview = (directory / "index.html").read_text()
        listing = ContentsList(overview, "article").root
        markdown = (directory / "index.md").read_text()
        sidebars = {}
        for path, page in self.pages.items():
            meta = page.metadata
            heading = re.search(r"^# Chapter (\d+)\. ", page.markdown, re.M)
            if not heading:
                self.assertNotIn("chapter", meta)
                continue
            number, title = int(heading[1]), meta["title"]
            part, anchor = meta["part"], path.split("/")[0]
            if part not in sidebars:
                sidebars[part] = ContentsList((directory / path / "index.html").read_text()).root
                link = sidebars[part].find(f".//a[@href='{self.base}#{anchor}']")
                self.assertEqual(link.text, part)
                self.assertEqual(meta["group"], part)
                self.assertIn(f"## {part}\n", markdown)
            href = self.base + path + "/"
            with self.subTest(chapter=number):
                self.assertEqual(meta["chapter"], number)
                sections = [h["title"] for h in meta["outline"] if h["level"] == 2]
                for index, section in enumerate(sections, 1):
                    self.assertTrue(section.startswith(f"{number}.{index} "), section)
                row = listing.find(f".//li/a[@href='{href}']/..")
                self.assertEqual(row.get("value"), str(number))
                self.assertIn(f"{number}. [{title}](", markdown)
                entry = sidebars[part].find(f".//a[@href='{href}']")
                self.assertEqual(entry.text, f"{number}. {title}{meta['page']}")
                self.assertEqual(entry.get("aria-description"), f"Print page {meta['page']}")
        self.assertTrue(sidebars)

    def test_problem_set_titles_and_exercise_numbers(self):
        index = self.docs[self.base + "problems/"]
        markdown = (SITE / self.base.lstrip("/") / "problems.md").read_text()
        self.assertIn("Problem sets", index.document_title)
        self.assertIn("Problem sets", [text.strip() for text in self.docs[self.base].main_text])
        self.assertTrue(markdown.startswith("# Problem sets\n"))
        sets = sorted((self.book / "problems").glob("ps[0-9][0-9].tex"))
        titles = []
        for handout in sets:
            number = int(handout.stem[2:])
            self.assertIn(r"\problemset{" + str(number) + "}", source(handout, self.book))
            title = f"Problem Set {number}"
            titles.append(title)
            self.assertIn(title, index.section_text[handout.stem])
        if any(not ex.get("assignment") for ex in self.exercises.values()):
            titles.append("Additional exercises")
            self.assertIn("Additional exercises", index.section_text["lecture"])
        self.assertEqual(re.findall(r"^## (.+)$", markdown, re.M), titles)
        for key, ex in self.exercises.items():
            with self.subTest(key=key):
                label = "Exercise " + ex["number"]
                local = "Problem " + str(ex["question"]) if ex.get("assignment") else label
                title = ex["title"]
                self.assertTrue(title.strip())
                self.assertNotEqual(title, "Exercise")
                self.assertIn(key, index.section_headers)
                self.assertIn(f"**{local} · {title}**", markdown)
                self.assertTrue("".join(index.section_text[key]).strip().startswith(f"{local} · {title}"))
                for field, prefix in (("statement-page", "ex:"), ("solution-page", "sol:")):
                    page = self.docs[self.base + ex[field] + "/"]
                    self.assertIn(prefix + key, page.section_headers)
                    self.assertTrue("".join(page.section_text[prefix + key]).strip().startswith(label))

    def test_handout_order_and_solution_text(self):
        index = self.docs[self.base + "problems/"]
        for handout in sorted((self.book / "problems").glob("ps[0-9][0-9].tex")):
            assignment = handout.stem
            inputs = map(Path, INPUT.findall(source(handout.relative_to(self.book), self.book)))
            paths = [p.with_suffix("").as_posix() for p in inputs if p.stem == "problem"]
            exercises = sorted((e for e in self.exercises.values() if e.get("assignment") == assignment),
                               key=lambda ex: int(ex["question"]))
            self.assertEqual([ex["source"] for ex in exercises], paths)
            for ex in exercises:
                self.assertTrue(ex["key"].startswith(assignment + ":"), ex["key"])
            self.assertEqual([key for key in index.section_text if key.startswith(assignment + ":")],
                             [ex["key"] for ex in exercises])
        for key, ex in self.exercises.items():
            with self.subTest(exercise=key):
                chapter = self.docs[self.base + ex["statement-page"] + "/"]
                appendix = self.docs[self.base + ex["solution-page"] + "/"]
                statement = compact(ex["statement"].text)
                solution = compact(ex["solution"].text)
                self.assertTrue(statement and solution)
                for doc, placement in ((chapter, "ex:" + key), (appendix, "sol:" + key), (index, key)):
                    self.assertIn(statement, compact(doc.section_text[placement]))
                self.assertIn(solution, compact(appendix.section_text["sol:" + key]))
                self.assertFalse(appendix.disclosures["sol:" + key])
                appendix_link = self.base + ex["solution-page"] + "/#sol:" + key
                for doc, placement in ((chapter, "ex:" + key), (index, key)):
                    self.assertNotIn(appendix_link, doc.reader_links)
                    disclosures = doc.disclosures[placement]
                    if solution in ("Awaitingsolution.", "Awaitingsolution.Asolutionhasnotyetbeensupplied."):
                        self.assertFalse(disclosures)
                        self.assertIn(solution, compact(doc.section_text[placement]))
                    else:
                        self.assertEqual(len(disclosures), 1)
                        self.assertFalse(disclosures[0]["open"])
                        self.assertIn(solution, compact(disclosures[0]["text"]))
                        self.assertNotIn(appendix_link, disclosures[0]["links"])
                self.assertEqual("Awaitingsolution." in solution,
                                 "Awaiting solution." in source(Path(ex["source"]).with_name("solution"), self.book))
                self.assertIn(self.base + ex["statement-page"] + "/#ex:" + key, appendix.links)
                self.assertIn(self.base + ex["statement-page"] + "/#ex:" + key, index.reader_links)

    def test_internal_destinations_and_artwork(self):
        images = set()
        for path, doc in self.docs.items():
            self.assertFalse([key for key, count in doc.ids.items() if count != 1], path)
            for link in doc.links:
                url = urlsplit(urljoin(path, link))
                if url.netloc or url.scheme or not url.path.startswith(self.base):
                    continue
                if url.path.startswith(self.base + "figures/") or url.path.endswith(".md"):
                    self.assertTrue((SITE / url.path.lstrip("/")).is_file(), link)
                    continue
                target = self.docs[url.path]
                if url.fragment:
                    self.assertIn(unquote(url.fragment), target.ids, f"{path} -> {link}")
            for src, alt in doc.images:
                self.assertTrue(alt.strip() and alt != "image", (path, src))
                if path == self.base and src == f"/books/{self.slug}.png":
                    cover = (self.fragments / "cover.png").read_bytes()
                    self.assertTrue(cover.startswith(b"\x89PNG\r\n\x1a\n"))
                    self.assertTrue(any(asset.read_bytes() == cover for asset in (SITE / "_astro").glob("cover.*.png")))
                    continue
                self.assertTrue((SITE / src.lstrip("/")).is_file(), src)
                self.assertTrue(src.startswith(self.base + "figures/"), (path, src))
                images.add(Path(src).name)
        self.assertEqual(images, {f.name for f in (self.fragments / "figures").glob("*") if f.suffix in ARTWORK})
        for name in images:
            data = (SITE / self.base.strip("/") / "figures" / name).read_bytes()
            self.assertTrue(data == (self.fragments / "figures" / name).read_bytes(), f"Altered figure: {name}")
            if name.endswith(".svg"):
                svg = ElementTree.fromstring(data)
                _, _, width, height = map(float, svg.attrib["viewBox"].split())
                self.assertGreater(min(width, height), 0, name)
                self.assertTrue(any(e.tag.endswith(("path", "image", "use")) for e in svg.iter()), name)

    def test_citations_resolve_to_this_books_bibliography(self):
        references = self.base + "references/"
        cited = {key.strip() for group in re.findall(r"\\cite(?:\[[^\]]*\]){0,2}\{([^{}]+)\}", self.tex)
                 for key in group.split(",")}
        self.assertTrue(cited)
        targets = {urljoin(route, href) for route, doc in self.docs.items()
                   for href in doc.main_links if urlsplit(href).fragment.startswith("ref-")}
        self.assertTrue(all(target.startswith(references + "#") for target in targets))
        previews = {unquote(file.stem[3:].replace("~", "%")): json.loads(file.read_text())
                    for file in (SITE / "section-previews" / references.strip("/")).glob("id-ref-*.json")}
        self.assertEqual(previews.keys(), {id for id in self.docs[references].ids if id.startswith("ref-")})
        for key in cited:
            with self.subTest(citation=key):
                self.assertIn(references + "#ref-" + key, targets)
                self.assertIn("ref-" + key, self.docs[references].ids)
                preview = previews["ref-" + key]
                self.assertTrue(preview["titleHtml"] and preview["html"])
                self.assertFalse(preview["titleHtml"].startswith("—"))
                self.assertFalse(preview["html"].startswith("———."))

    def test_math_and_margin_notes(self):
        original = list(self.pages.items())
        original.extend((ex[field + "-page"], ex[field]) for ex in self.exercises.values()
                        for field in ("statement", "solution"))
        notes = [urljoin(self.base + page + "/", link) for page, doc in original for link in doc.links
                 if re.search(r"#fn\d+$", link)]
        primary = re.sub(r"\\begin\{restatedproblem\}.*?\\end\{restatedproblem\}", "", self.tex, flags=re.S)
        self.assertEqual(len(notes), len(re.findall(r"\\(?:marginnote|sidenote|footnote|historynote)\b", primary)))
        for link in notes:
            target, anchor = link.split("#")
            self.assertIn(target + "#" + anchor.replace("fn", "fnref"),
                          {urljoin(target, href) for href in self.docs[target].links})
        totals = sum((doc.tags for _, doc in original), Counter())
        portraits = re.findall(r"\\historyportrait(?:pair)?\b", primary)
        self.assertEqual(totals["margin-figure"], primary.count(r"\begin{marginfigure}") + len(portraits))
        self.assertGreater(totals["math"], 0)
        self.assertGreater(totals["mtable"], 0)
        self.assertEqual(totals["math"], totals["annotated-equation"])
        for doc in self.docs.values():
            self.assertFalse(doc.placements)
            self.assertNotIn("tufte@stored@", "".join(doc.text))
            self.assertNotIn(r"\xyzweb", "".join(doc.text))

    def test_all_figures_follow_manuscript_order_in_the_articles(self):
        figures = re.finditer(r"\\begin\{(marginfigure|figure\*?)\}(.*?)\\end\{\1\}", self.tex, re.S)
        for figure in figures:
            kind, body = figure.groups()
            self.assertRegex(body, r"\\label\{fig:[^{}]+\}", f"Missing figure label for {kind}: {body[:100]}")
        # A captionof{figure} inside a minipage has the same label as a figure float.
        labelled = [(label.start(), label[1]) for label in re.finditer(r"\\label\{(fig:[^{}]+)\}", self.tex)]
        for portrait in re.finditer(r"\\historyportrait\*?\s*\{([^{}]+)\}", self.tex):
            labelled.append((portrait.start(), "fig:portrait:" + portrait[1]))
        for pair in re.finditer(r"\\historyportraitpair\*?(?:\s*\{[^{}]*\}){6}\s*\{([^{}]+)\}", self.tex):
            labelled.append((pair.start(), "fig:portrait:" + pair[1]))
        manuscript = [label for _, label in sorted(labelled)]
        pages = sorted(self.pages, key=lambda slug: int(self.pages[slug].metadata["order"]))
        # The appendix restates the exercise. Disclosures add secondary copies of solution figures.
        articles = [figure.removeprefix("restated-") if figure else figure
                    for slug in pages for figure in self.docs[self.base + slug + "/"].article_figures
                    if not (figure or "").startswith("inline-")]
        self.assertEqual(articles, manuscript)

    def test_margin_notes_keep_an_inline_copy_and_a_link_back_to_the_passage(self):
        for path, doc in self.docs.items():
            with self.subTest(page=path):
                self.assertEqual(set(doc.inline_notes), set(doc.note_references))
                self.assertEqual(doc.note_returns, set(doc.note_references.values()))
                for note, number in doc.inline_notes.items():
                    self.assertGreater(number, 0)
                    self.assertEqual(doc.ids[note], 1)
                if doc.inline_notes:
                    self.assertEqual(doc.ids["right-aside"], 1)
                    self.assertIs(doc.margin_visible, False)

    def test_margin_notes_follow_each_pages_reading_order(self):
        for route, doc in self.docs.items():
            if not doc.note_references:
                continue
            with self.subTest(page=route):
                numbers = list(range(1, len(doc.note_references) + 1))
                self.assertEqual(doc.note_numbers, numbers)
                self.assertEqual([doc.inline_notes[key] for key in doc.note_references], numbers)
                markdown = (SITE / (route.strip("/") + ".md")).read_text()
                labels = re.findall(r"\[\^(\d+)\](:?)", markdown)
                self.assertEqual([int(n) for n, colon in labels if not colon], numbers)
                self.assertEqual([int(n) for n, colon in labels if colon], numbers)
                folder = SITE / "section-previews" / route.strip("/")
                previews = {unquote(p.stem[3:].replace("~", "%")): p for p in folder.glob("id-*fn*.json")}
                for key, number in doc.inline_notes.items():
                    preview = json.loads(previews[key].read_bytes())
                    self.assertEqual(preview["titleHtml"], f"Margin note {number}")

    def test_public_markdown_matches_reader_and_expands_shared_exercises(self):
        self.assertFalse(list(self.fragments.rglob("*.html")))
        copies = {}
        for route, doc in self.docs.items():
            resource = self.base + "index.md" if route == self.base else route.rstrip("/") + ".md"
            self.assertEqual(doc.copy_markdown_url, resource)
            self.assertEqual(doc.document_links["alternate", "text/markdown"], resource)
            self.assertNotIn(resource, doc.reader_links)
            self.assertIn("Copy for LLM", doc.text)
            text = (SITE / resource.lstrip("/")).read_text()
            self.assertTrue(text.startswith("# "), resource)
            self.assertNotRegex(text, r'(?m)^::|:span\[|\{id="|<template|<span class="katex|\]\(/notes/')
            for src, _ in doc.images:
                if route == self.base and src == f"/books/{self.slug}.png":
                    continue
                self.assertIn("https://xyzmaths.org" + src, text, resource)
            copies[route] = text
        math = inspect_markdown(list(copies.values()), "equations")
        for (route, doc), equations in zip(self.docs.items(), math):
            with self.subTest(route=route):
                self.assertEqual(equations, doc.equations)
        # Shared notes retain their location and text, with a number for each page.
        def shared_text(text):
            return re.sub(r"\[\^\d+\]", "[^note]", text)
        copies = {route: shared_text(text) for route, text in copies.items()}
        for key, ex in self.exercises.items():
            statement = shared_text(ex["statement"].markdown.strip())
            appendix = copies[self.base + ex["solution-page"] + "/"]
            chapter = copies[self.base + ex["statement-page"] + "/"]
            problems = copies[self.base + "problems/"]
            self.assertIn(statement, chapter)
            self.assertIn(statement, problems)
            self.assertIn(statement, appendix)
            label = "Exercise " + ex["number"] + (f" ({ex['title']})" if ex["title"] != "Exercise" else "")
            self.assertIn(f"**{label}**", chapter)
            self.assertIn(f"**{label}**", appendix)
            solution = shared_text(ex["solution"].markdown.strip())
            for copy in (appendix, chapter, problems):
                self.assertIn(solution, copy)
            destination = f"https://xyzmaths.org{self.base}{ex['solution-page']}/#sol:{key}"
            self.assertNotIn(f"[Solution in the appendix]({destination})", chapter)
            self.assertNotIn(f"[Appendix solution]({destination})", problems)


class LinearAlgebraEdition(ReadingEditionChecks, unittest.TestCase):
    slug = "linear-algebra"


class AnalysisEdition(ReadingEditionChecks, unittest.TestCase):
    slug = "maths-analysis"

    def test_historical_note_and_paired_portrait(self):
        portrait = "fig:portrait:bolzano-weierstrass"
        route = self.base + "analysis-i/sequences-of-real-numbers/"
        self.assertIn(portrait, self.docs[route].article_figures)
        html = (SITE / route.strip("/") / "index.html").read_text()
        match = re.search(r'<figure\b[^>]*\bid="' + re.escape(portrait) + r'"[^>]*>.*?</figure>', html, re.S)
        self.assertIsNotNone(match)
        figure = Document(match[0])
        files = [("bolzano.jpg", "Bernard Bolzano"), ("weierstrass.jpg", "Karl Weierstrass")]
        self.assertEqual(figure.images, [(self.base + "figures/" + file, name) for file, name in files])
        self.assertIn("Bernard Bolzano (left) and Karl Weierstrass (right)", "".join(figure.text))
        for file, _ in files:
            self.assertEqual((SITE / self.base.strip("/") / "figures" / file).read_bytes(),
                             (self.book / "figures/portraits" / file).read_bytes())
        for citation in ("PortraitBolzano", "PortraitWeierstrass", "BookofproofsPortraits"):
            self.assertIn(self.base + "references/#ref-" + citation, {urljoin(route, href) for href in figure.links})
        notes = [Document(note) for note in re.findall(r'<li\b[^>]*\bdata-margin-note[^>]*>.*?</li>', html, re.S)]
        self.assertTrue(any({route + "#" + portrait, self.base + "references/#ref-Bolzano1817"}
                            <= {urljoin(route, href) for href in note.links} for note in notes))

    def test_subject_index_links_each_term_to_its_manuscript_occurrences(self):
        routes = {page.metadata["title"]: self.base + slug + "/" for slug, page in self.pages.items()}
        index = routes["Index"]
        self.assertIn(index, self.docs[self.base].main_links)
        html = (SITE / index.strip("/") / "index.html").read_text()
        listing = ContentsList(html, container="article").root
        chapter = "Copyright"
        expected = Counter()
        for match in re.finditer(r"\\(?:chapter\*?\{(?P<chapter>[^{}]+)\}|index\{(?P<term>[^{}]+)\})", self.tex):
            if match["chapter"]:
                chapter = match["chapter"]
            else:
                expected[(match["term"], routes[chapter])] += 1
        actual, destinations = Counter(), []

        def read_terms(parent, ancestors):
            for item in parent.findall("li"):
                term = (item.text or "").strip(" ,\t\n").replace("’", "'")
                parts = [*ancestors, term]
                for link in item.findall("a"):
                    self.assertRegex((link.text or "").strip(), r"^\d+$")
                    url = urlsplit(urljoin(index, link.get("href")))
                    self.assertIn(url.fragment, self.docs[url.path].ids)
                    actual[("!".join(parts), url.path)] += 1
                    destinations.append((url.path, url.fragment))
                read_terms(item, parts)

        read_terms(listing, [])
        self.assertEqual(actual, expected)
        self.assertEqual(len(destinations), len(set(destinations)))


@contextmanager
def chrome_profile():
    profile = tempfile.TemporaryDirectory()
    try:
        yield profile.name
    finally:
        # Chrome helpers can finish writing the profile just after the parent exits.
        for attempt in range(5):
            try:
                profile.cleanup()
                break
            except OSError as error:
                if error.errno != errno.ENOTEMPTY or attempt == 4:
                    raise
                sleep(0.1 * (attempt + 1))


class ReaderBrowser(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        browsers = [os.environ.get("CHROME_BIN"), "chromium", "chromium-browser", "google-chrome", "google-chrome-stable",
                    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"]
        cls.chrome = next((path for name in browsers if name and (path := shutil.which(name))), None)
        if not cls.chrome:
            raise unittest.SkipTest("Headless Chromium is unavailable")

    def dump_dom(self, url, folder, *options):
        result = subprocess.run([
            self.chrome, "--headless", "--no-first-run", "--disable-background-networking",
            f"--user-data-dir={folder / 'profile'}", *options, "--dump-dom", url,
        ], capture_output=True, text=True, timeout=30)
        self.assertEqual(result.returncode, 0, result.stderr)
        return result.stdout

    @staticmethod
    @contextmanager
    def reader_site(result=None, site_root=SITE):
        class ReaderFiles(SimpleHTTPRequestHandler):
            def translate_path(self, path):
                if path in ("/copy-markdown.html", "/book-switcher.html", "/reading-settings.html", "/reading-controls.html",
                            "/contents-width.html", "/margin-notes.html", "/document-tables.html", "/page-transitions.html", "/prefetch.html",
                            "/section-preview.html", "/link-preview.html", "/splash.html", "/bookmarks.html", "/search.html"):
                    return str(ROOT / "tests/web-notes" / path.lstrip("/"))
                return super().translate_path(path)

            def log_message(self, *args):
                pass

            def do_POST(self):
                if self.path != "/fixture-result" or result is None:
                    self.send_error(404)
                    return
                message = self.rfile.read(int(self.headers["Content-Length"])).decode()
                self.send_response(204)
                self.end_headers()
                result.put(message)

        with ThreadingHTTPServer(("127.0.0.1", 0), partial(ReaderFiles, directory=site_root)) as server:
            thread = Thread(target=server.serve_forever)
            thread.start()
            try:
                yield f"http://127.0.0.1:{server.server_port}"
            finally:
                server.shutdown()
                thread.join()

    def test_copy_after_tooltip_hydrates(self):
        with self.reader_site() as site, tempfile.TemporaryDirectory() as tmp:
            html = self.dump_dom(site + "/copy-markdown.html", Path(tmp), "--virtual-time-budget=8000")
        result = re.search(r"<output>([^<]*)</output>", html)
        self.assertIsNotNone(result, "The browser did not run the copy fixture")
        self.assertEqual(result[1], "Copied the chapter")

    def test_reading_settings_scale_math_and_theme_the_site(self):
        with self.reader_site() as site, tempfile.TemporaryDirectory() as tmp:
            html = self.dump_dom(site + "/reading-settings.html", Path(tmp), "--virtual-time-budget=10000")
        result = re.search(r"<output>([^<]*)</output>", html)
        self.assertIsNotNone(result)
        self.assertEqual(result[1], "Reader scale and site appearance verified")

    @classmethod
    def run_animated_fixture(cls, path, *options, site_root=SITE):
        # Use real animation frames for layout observers and native view transitions.
        result = Queue()
        with chrome_profile() as tmp, cls.reader_site(result, site_root) as site:
            with subprocess.Popen([cls.chrome, "--headless", "--no-first-run", "--disable-background-networking",
                                   "--disable-background-timer-throttling", "--disable-renderer-backgrounding",
                                   f"--user-data-dir={tmp}", *options, site + path],
                                  stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL) as browser:
                try:
                    return result.get(timeout=30)
                finally:
                    browser.terminate()

    def test_resizing_contents_with_reader_settings_and_mobile_drawer(self):
        self.assertEqual(self.run_animated_fixture("/contents-width.html"), "Contents resizing verified")

    def test_site_tables_follow_the_palette_and_scroll_locally(self):
        self.assertEqual(self.run_animated_fixture("/document-tables.html"), "Site tables verified")

    def test_reading_controls_follow_the_header(self):
        self.assertEqual(self.run_animated_fixture("/reading-controls.html"), "Reading controls verified")
        touch = "--blink-settings=primaryPointerType=2,availablePointerTypes=2"
        self.assertEqual(self.run_animated_fixture("/reading-controls.html#touch", touch), "Reading controls verified")

    def test_bookmarks_after_chapter_and_problem_set_changes(self):
        self.assertEqual(self.run_animated_fixture("/bookmarks.html"), "Chapter bookmarks verified")

    def test_search_and_passage_navigation(self):
        self.assertEqual(self.run_animated_fixture("/search.html"), "Search verified")

    def test_page_transitions_and_reduced_motion(self):
        for option, expected in [("--force-prefers-no-reduced-motion", "Page fade verified"),
                                 ("--force-prefers-reduced-motion", "Reduced motion verified")]:
            with self.subTest(option=option):
                self.assertEqual(self.run_animated_fixture("/page-transitions.html", option), expected)

    def test_prefetches_navigation_pages_before_click(self):
        self.assertEqual(self.run_animated_fixture("/prefetch.html"), "Navigation pages prefetched")

    def test_section_previews_load_on_intent_and_discard_stale_requests(self):
        self.assertEqual(self.run_animated_fixture("/section-preview.html"), "Section previews verified")

    def test_site_wide_previews_handle_media_and_non_document_links(self):
        self.assertEqual(self.run_animated_fixture("/link-preview.html"), "Site-wide link previews verified")

    def test_splash_dismisses_when_the_page_loads(self):
        self.assertEqual(self.run_animated_fixture("/splash.html", "--force-prefers-no-reduced-motion"),
                         "Splash timing verified")

    def test_book_selector_targets_the_other_published_edition(self):
        with self.reader_site() as site, tempfile.TemporaryDirectory() as tmp:
            for slug, title in BOOK_TITLES.items():
                with self.subTest(destination=slug):
                    html = self.dump_dom(site + "/book-switcher.html#" + slug, Path(tmp), "--virtual-time-budget=8000")
                    result = re.search(r"<output>([^<]*)</output>", html)
                    self.assertIsNotNone(result)
                    self.assertEqual(result[1], "Selected " + title)

    def test_margin_tracks_references_and_open_solutions_across_books(self):
        self.assertEqual(self.run_animated_fixture("/margin-notes.html"), "Book margins verified")

    def test_wide_layout_only_moves_illustration_free_notes(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = Path(tmp)
            page = folder / "book-margin.html"
            shutil.copyfile(ROOT / "tests/web-notes/book-margin.html", page)
            subprocess.run(["bun", "build", ROOT / "src/lib/book-margin.ts", "--target=browser",
                            "--outfile", folder / "book-margin.js"], check=True, capture_output=True)
            html = self.dump_dom(page.as_uri(), folder, "--allow-file-access-from-files", "--window-size=1600,900")
        output = re.search(r"<output>([^<]+)</output>", html)
        self.assertIsNotNone(output, "The browser did not run the margin fixture")
        placement = json.loads(output[1])
        for mode in ("inline", "wide", "restored"):
            with self.subTest(mode=mode):
                self.assertEqual(placement[mode]["passages"],
                                 ["first", "ordinary", "middle", "margin-figure", "last"])
                self.assertEqual(placement[mode]["figures"], ["ordinary", "margin-figure", "nested-figure"])
                self.assertEqual(placement[mode]["asideFiguresAndImages"], 0)
        self.assertEqual(placement["wide"]["rail"], ["math-note"])
        self.assertEqual(placement["wide"]["inlineNotes"], ["figure-note", "image-note"])
        self.assertEqual(placement["inline"]["inlineNotes"], ["math-note", "figure-note", "image-note"])
        self.assertEqual(placement["restored"], placement["inline"])


class FragmentPublication(unittest.TestCase):
    def test_generator_rejects_missing_duplicate_or_reclassified_math(self):
        original = [["DisplayMath", "x+1", 1]]
        for changed in ("No equation.", "$x+1$", "$$\nx+1\n$$\n\n$$\nx+1\n$$"):
            with self.subTest(markdown=changed):
                result = subprocess.run(["node", ROOT / "scripts/web-notes/math.mjs"], text=True,
                                        input=json.dumps({"equations": original, "bodies": [changed]}),
                                        capture_output=True)
                self.assertNotEqual(result.returncode, 0)
                self.assertIn("Markdown math parity failed", result.stderr)

    def test_interrupted_publication_is_detected_and_retry_completes(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            old = {"pages/a.md": b"before", "pages/b.md": b"before", "pages/retired.html": b"retire"}
            new = {"pages/a.md": b"after", "pages/b.md": b"after"}
            metadata = {"inputs": "original"}
            publish(root, old, metadata)
            stamp = (root / MANIFEST).read_bytes()

            def interrupt_second_write(path, data):
                if path.name == "b.md":
                    raise OSError("interrupted publication")
                atomic_write(path, data)

            with patch("fragments.atomic_write", side_effect=interrupt_second_write):
                with self.assertRaisesRegex(OSError, "interrupted publication"):
                    publish(root, new, {"inputs": "edited"})
            self.assertEqual((root / MANIFEST).read_bytes(), stamp)
            self.assertNotEqual(manifest(metadata, inventory(root)), stamp)
            self.assertEqual(publish(root, new, {"inputs": "edited"}), (1, 1))
            self.assertEqual((root / MANIFEST).read_bytes(), manifest({"inputs": "edited"}, inventory(root)))

    def test_reuse_repair_and_pruning(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            files = {"pages/chapter.md": b"one", "pages/retired/topic.md": b"old",
                     "exercises/ps04/statement.md": b"two", "figures/test.svg": b"svg"}
            meta = {"inputs": "first"}
            self.assertEqual(publish(root, files, meta), (4, 0))
            for name in (*files, MANIFEST):
                os.utime(root / name, (1000, 1000))
            self.assertEqual(publish(root, files, meta), (0, 0))
            self.assertTrue(all((root / name).stat().st_mtime == 1000 for name in (*files, MANIFEST)))

            files["pages/chapter.md"] = b"changed"
            del files["pages/retired/topic.md"]
            del files["figures/test.svg"]
            self.assertEqual(publish(root, files, {"inputs": "second"}), (1, 2))
            self.assertEqual((root / "exercises/ps04/statement.md").stat().st_mtime, 1000)
            self.assertFalse((root / "figures/test.svg").exists())
            self.assertFalse((root / "pages/retired").exists())

            (root / "pages/chapter.md").unlink()
            (root / "exercises/ps04/statement.md").write_bytes(b"damaged")
            stamp = (root / MANIFEST).read_bytes()
            self.assertNotEqual(manifest({"inputs": "second"}, inventory(root)), stamp)
            self.assertEqual(publish(root, files, {"inputs": "second"}), (2, 0))
            self.assertEqual(manifest({"inputs": "second"}, inventory(root)), stamp)


class ContentsList(HTMLParser):
    """Keep a landmark's list hierarchy, labels, links and disclosure controls."""

    def __init__(self, html, container="aside"):
        super().__init__()
        self.container = container
        self.in_contents = False
        self.root = ElementTree.Element("nav")
        self.stack = [self.root]
        self.feed(html)
        self.close()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == self.container:
            self.in_contents = tag == "article" or attrs.get("aria-label") == "Book contents"
        if self.in_contents and tag in {"li", "a", "button", "svg"}:
            self.stack.append(ElementTree.SubElement(self.stack[-1], tag, attrs))

    def handle_endtag(self, tag):
        if tag == self.container:
            self.in_contents = False
        elif self.in_contents and tag in {"li", "a", "button", "svg"}:
            self.stack.pop()

    def handle_data(self, data):
        node = self.stack[-1]
        if node.tag in {"li", "a", "button"}:
            node.text = (node.text or "") + data


class PublishedBookContents(unittest.TestCase):
    def test_published_print_pages_match_the_release(self):
        records = json.loads((ROOT / "src/data/published-page-numbers.json").read_text())
        for record in records:
            book = record["book"]
            stamp = (ROOT / "src/generated/notes" / book / "checksums.sha256").read_text()
            if "# outputs " + record["outputs"] not in stamp.splitlines():
                continue
            for path, number in record["pages"].items():
                with self.subTest(edition=record["edition"], page=path):
                    href = f"/notes/{book}/{path}/"
                    nav = ContentsList((SITE / href.strip("/") / "index.html").read_text()).root
                    link = nav.find(f".//a[@href='{href}']")
                    self.assertEqual(link.get("aria-description"), f"Print page {number}")

    def test_contents_labels_use_icons_only_for_disclosure(self):
        for slug in ("linear-algebra-i/vector-spaces-and-bases", "front-matter/copyright",
                     "appendices/notation", "problems"):
            route = BASE + slug + "/"
            nav = ContentsList((SITE / route.strip("/") / "index.html").read_text()).root
            self.assertIsNotNone(nav.find(f".//a[@href='{route}'][@aria-current='page']"), route)
            for item in nav.iter("li"):
                label = item.find("a")
                expected = "group"
                if label is None:
                    label = item.find("button")
                else:
                    target = urlsplit(urljoin(route, label.get("href")))
                    if not target.fragment:
                        expected = "page"
                    elif target.path != BASE:
                        expected = "section"
                self.assertIsNotNone(label, route)
                with self.subTest(route=route, label=label.text):
                    self.assertEqual(item.get("data-entry-kind"), expected)
                    self.assertEqual(item.findall("a/svg"), [])
                    for button in item.findall("button"):
                        self.assertIsNotNone(button.get("aria-expanded"))
                        icon, = button.findall("svg")
                        self.assertEqual(icon.get("aria-hidden"), "true")
                        self.assertEqual(icon.get("focusable"), "false")

    def test_chapter_contents_follow_the_manuscript_hierarchy(self):
        for base, part, chapter in [(BASE, "linear-algebra-i", "vector-spaces-and-bases"),
                                    ("/notes/maths-analysis/", "analysis-i", "sets-and-foundations")]:
            with self.subTest(book=base):
                self.check_chapter_hierarchy(base, part, chapter)

    def check_chapter_hierarchy(self, base, part, chapter):
        route = base + part + "/" + chapter + "/"
        html = (SITE / route.strip("/") / "index.html").read_text()
        nav = ContentsList(html).root

        def linked_children(parent):
            return {urljoin(route, link.get("href")): item for item in parent.findall("li")
                    for link in item.findall("a")}

        labels = [button.get("aria-label") or button.text for button in nav.iter("button")]
        self.assertNotIn("Chapters", labels)
        for link in nav.iter("a"):
            self.assertTrue(urljoin(route, link.get("href")).startswith(base), link.get("href"))
        parts = linked_children(nav)
        self.assertIn(base + "#" + part, parts)
        chapters = linked_children(parts[base + "#" + part])
        self.assertIn(route, chapters)
        topics = linked_children(chapters[route])

        expected = {}
        for level, anchor in Document(html).article_headings:
            href = route + "#" + anchor
            if level == 2:
                section = href
                expected[section] = []
            elif level == 3:
                expected[section].append(href)
        self.assertTrue(any(expected.values()), "The sample chapter must have sections and subsections.")
        self.assertEqual(list(topics), list(expected))
        for href, subsections in expected.items():
            with self.subTest(section=href):
                toggle = topics[href].find("button[@aria-expanded]")
                self.assertEqual(toggle is not None, bool(subsections))
                rendered = linked_children(topics[href])
                if rendered or (toggle is not None and toggle.get("aria-expanded") == "true"):
                    self.assertEqual(list(rendered), subsections)


if __name__ == "__main__":
    unittest.main()
