"""Render the manuscript's first page at one pixel per PDF point."""

from contextlib import contextmanager
import hashlib
import json
import os
from pathlib import Path
import subprocess
import sys

from fragments import MANIFEST, atomic_write


@contextmanager
def publication_lock():
    # make, watch and the web converter can all publish the same book.
    with Path(__file__).open("rb") as lock:
        if os.name == "nt":
            import msvcrt
            msvcrt.locking(lock.fileno(), msvcrt.LK_LOCK, 1)
        else:
            import fcntl
            fcntl.flock(lock.fileno(), fcntl.LOCK_EX)
        yield


def title_page(pdf):
    # Poppler can salvage an incomplete file while latexmk is still writing it.
    if not pdf.startswith(b"%PDF-") or not pdf[-1024:].rstrip().endswith(b"%%EOF"):
        raise ValueError("Incomplete manuscript PDF. Keeping the previous preview.")
    return subprocess.check_output(["pdftoppm", "-singlefile", "-png", "-r", "72", "-"], input=pdf)


def write_changed(path, data):
    if not path.exists() or path.read_bytes() != data:
        atomic_write(path, data)


def preview_record(pdf, image, stamp):
    return json.dumps({
        "pdf": hashlib.sha256(pdf).hexdigest(),
        "cover": hashlib.sha256(image).hexdigest(),
        "export": hashlib.sha256(stamp).hexdigest(),
    }).encode()


def publish_preview(reader, pdf, image, stamp):
    write_changed(reader, pdf)
    # Commit last. A failed write or mixed pair cannot pass the reader's checks.
    write_changed(reader.with_suffix(".json"), preview_record(pdf, image, stamp))


def preview_current(reader, directory, stamp):
    record = reader.with_suffix(".json")
    if not reader.exists() and not record.exists():
        return True  # Website-only checkouts have no local preview.
    try:
        expected = preview_record(reader.read_bytes(), (directory / "cover.png").read_bytes(), stamp)
        return record.read_bytes() == expected
    except FileNotFoundError:
        return False


if __name__ == "__main__":
    pdf, image = map(Path, sys.argv[1:3])
    with publication_lock():
        snapshot = pdf.read_bytes()
        data = title_page(snapshot)
        write_changed(image, data)
        if len(sys.argv) == 4:
            marker = image.parent / MANIFEST
            publish_preview(Path(sys.argv[3]), snapshot, data, marker.read_bytes() if marker.exists() else b"")
