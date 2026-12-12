"""Exercise the release decision with real Git, pdfLaTeX, and Biber in a temporary repo."""

from contextlib import chdir
from importlib import import_module
import os
from pathlib import Path
import shutil
import subprocess
import tempfile
import unittest
from unittest.mock import patch


ROOT = Path(__file__).resolve().parents[1]
release = import_module("scripts.prepare-book-release")


class BookReleaseTest(unittest.TestCase):
    def setUp(self):
        directory = self.enterContext(tempfile.TemporaryDirectory())
        self.enterContext(chdir(directory))
        self.book = Path("books/sample")
        shutil.copytree(ROOT / "tests/book-release", self.book)
        shutil.copyfile(ROOT / "books/maths-analysis/Makefile", self.book / "Makefile")
        shutil.copytree(ROOT / "mk", "mk")
        shutil.copyfile(ROOT / ".gitignore", ".gitignore")
        subprocess.run(["git", "init", "--quiet"], check=True)
        self.enterContext(patch.dict(os.environ, {
            "GITHUB_REPOSITORY": "test/books", "GITHUB_OUTPUT": "outputs", "PUSH_BEFORE": "",
        }))
        self.release_notes = {}
        real_check_output = subprocess.check_output

        def check_output(args, **kwargs):
            if args[:2] == ["gh", "api"]:
                return "\n".join(self.release_notes)
            if args[:3] == ["gh", "release", "view"]:
                return self.release_notes[args[3]]
            return real_check_output(args, **kwargs)

        self.enterContext(patch.object(subprocess, "check_output", check_output))

    def commit_book(self, subject="Change fixture", author="Test", email="test@example.org"):
        subprocess.run(["git", "add", "--", self.book], check=True)
        subprocess.run(["git", "-c", "user.name=Test", "-c", "user.email=test@example.org",
                        "-c", "commit.gpgsign=false", "commit", "--author", f"{author} <{email}>",
                        "-qm", subject], check=True)
        os.environ["GITHUB_SHA"] = subprocess.check_output(["git", "rev-parse", "HEAD"], text=True).strip()
        return os.environ["GITHUB_SHA"]

    def edition(self, *commit_args):
        self.commit_book(*commit_args)
        outputs = Path(os.environ["GITHUB_OUTPUT"])
        outputs.unlink(missing_ok=True)
        release.prepare("sample")
        if not outputs.exists():
            return None
        values = dict(line.split("=", 1) for line in outputs.read_text().splitlines())
        tag = values["tag"]
        artifacts = self.book / "build/release"
        notes = (artifacts / "release-notes.md").read_text()
        self.assertRegex(notes, r"(?m)^<!-- xyzmaths-inputs-v1: [0-9a-f]{64} -->$")
        self.assertIn(f"Built from commit {os.environ['GITHUB_SHA']} on main.", notes)
        self.assertTrue((artifacts / values["filename"]).read_bytes().startswith(b"%PDF"))
        self.assertEqual(values["cover"], Path(values["filename"]).with_suffix(".png").name)
        rendered = subprocess.check_output(["pdftoppm", "-png", "-r", "72", "-singlefile",
                                            artifacts / values["filename"]])
        self.assertEqual((artifacts / values["cover"]).read_bytes(), rendered)
        subprocess.run(["git", "-c", "tag.gpgsign=false", "tag", tag], check=True)
        self.release_notes[tag] = notes
        return tag

    def replace(self, name, old, new):
        path = self.book / name
        content = path.read_text()
        self.assertIn(old, content)
        path.write_text(content.replace(old, new))

    def test_editions_across_the_book_directory_move(self):
        current = self.book
        legacy = Path("content") / current.name
        legacy.parent.mkdir()
        current.rename(legacy)
        self.book = legacy
        before_move = self.commit_book("Original manuscript")
        self.replace("main.tex", "\\begin{document}", "% legacy note\n\\begin{document}")
        os.environ["PUSH_BEFORE"] = self.commit_book("Annotate the manuscript before moving it")

        subprocess.run(["git", "mv", legacy, current], check=True)
        self.book = current
        self.assertIsNone(self.edition("Move the book"))

        subprocess.run(["git", "-c", "tag.gpgsign=false", "tag", "sample-v1", before_move], check=True)
        self.release_notes["sample-v1"] = "Edition published before the move."
        self.replace("main.tex", "\\begin{document}", "% editorial note\n\\begin{document}")
        self.assertIsNone(self.edition())
        self.replace("main.tex", "example.org/first", "example.org/second")
        self.assertEqual(self.edition("Update the exercise link"), "sample-v2")
        notes = self.release_notes["sample-v2"]
        self.assertIn("Annotate the manuscript before moving it", notes)
        self.assertIn("Update the exercise link", notes)
        self.assertNotIn("Original manuscript", notes)

    def test_first_release_uses_push_baseline(self):
        os.environ["PUSH_BEFORE"] = self.commit_book("Earlier work")
        self.replace("main.tex", "example.org/first", "example.org/new")
        self.assertEqual(self.edition("Update the link"), "sample-v1")
        self.assertIn("Update the link", self.release_notes["sample-v1"])
        self.assertNotIn("Earlier work", self.release_notes["sample-v1"])

    def test_editions_follow_the_published_manuscript(self):
        self.assertEqual(self.edition("Import the book"), "sample-v1")
        self.assertIn("Import the book", self.release_notes["sample-v1"])
        (self.book / "handout.tex").write_text("Standalone handout.")
        with patch.object(release, "render", wraps=release.render) as render:
            self.assertIsNone(self.edition("Change a standalone handout"))
            self.assertEqual(render.call_count, 1)

        self.replace("sections/first topic.tex", "rectangle", "rect% nonprinting comment\nangle")
        self.replace("references.bib", "Uncited notes", "Other uncited notes")
        self.assertIsNone(self.edition("Clarify the source", "Ada Lovelace"))
        first_change = os.environ["GITHUB_SHA"]

        other = Path("books/other")
        other.mkdir()
        shutil.copyfile(self.book / "main.tex", other / "main.tex")
        subprocess.run(["git", "add", "--", other], check=True)
        os.environ["PUSH_BEFORE"] = self.commit_book("Import the other book")
        self.replace("main.tex", "example.org/first", "example.org/second")
        message = ("Fix [exercise] link\n\n"
                   "Co-authored-by: Katherine Johnson <kj@example.org>\n"
                   "Co-authored-by: Grace Hopper <123+grace@users.noreply.github.com>")
        self.assertEqual(self.edition(message, "Grace Hopper", "123+grace@users.noreply.github.com"), "sample-v2")
        notes = self.release_notes["sample-v2"]
        self.assertIn(f"[Clarify the source](https://github.com/test/books/commit/{first_change}) by Ada Lovelace", notes)
        self.assertIn(r"[Fix \[exercise\] link]", notes)
        self.assertIn("by @grace, Katherine Johnson\n", notes)
        for excluded in ("Import the book", "Change a standalone handout", "Import the other book", "@example.org"):
            self.assertNotIn(excluded, notes)
        self.release_notes["sample-v2"] = "An older release without a checksum."
        self.replace("main.tex", "\\begin{document}", "% editorial note\n\\begin{document}")
        self.assertIsNone(self.edition())

        self.replace("references.bib", "Cited notes", "Revised notes")
        self.assertEqual(self.edition(), "sample-v3")
        (self.book / "supplement.tex").write_text("\\rule{3em}{1em}")
        self.assertEqual(self.edition("Add the supplement"), "sample-v4")
        self.assertIn("Add the supplement", self.release_notes["sample-v4"])
        (self.book / "supplement.tex").unlink()
        self.assertEqual(self.edition("Remove the supplement"), "sample-v5")
        self.assertIn("Remove the supplement", self.release_notes["sample-v5"])

        self.replace("main.tex", "\\begin{document}", r"\undefinedFixtureCommand\begin{document}")
        with self.assertRaises(subprocess.CalledProcessError):
            self.edition()
        self.assertFalse(Path(os.environ["GITHUB_OUTPUT"]).exists())
