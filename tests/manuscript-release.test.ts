import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { createContext } from "astro/middleware";
import { GET } from "../src/pages/books/[slug]/manuscript.pdf";
import { manuscriptChanges, publishedCover, publishedEditions } from "../src/lib/book-releases";
import { linearAlgebra, mathematicalAnalysis } from "../src/lib/books";

function download(slug: string, query = "", headers?: HeadersInit) {
  return GET(createContext({
    request: new Request(`https://xyzmaths.org/books/${slug}/manuscript.pdf${query}`, { headers }),
    params: { slug }, defaultLocale: "en",
  }));
}

function release(tag: string, filename: string, state = "uploaded") {
  const url = `https://github.com/lbxa/xyzmaths/releases/download/${tag}/${filename}`;
  return { tag_name: tag, draft: false, prerelease: false, assets: [{ name: filename, state, browser_download_url: url }] };
}

test("a cold feed outage serves published editions and a recovered feed selects each book's newest PDF", async () => {
  let unavailable = true;
  let published = false;
  let now = Date.now();
  const originalClock = Date.now;
  const originalFetch = globalThis.fetch;
  const pages: string[] = [];
  const newest = release("linear-algebra-v11", "linear-algebra-v11.pdf");
  const analysis = release("maths-analysis-v7", "introduction-to-mathematical-analysis-v7.pdf");
  const renamed = release("maths-analysis-v8", "mathematical-analysis-v8.pdf");
  renamed.assets.push(...release("maths-analysis-v8", "mathematical-analysis-v8.png").assets);
  const commit = "https://github.com/lbxa/xyzmaths/commit/" + "a".repeat(40);
  const body = [
    "## Changes", "",
    String.raw`- [Correct \[4\] and \<x\>](${commit}) by @ada, Alan Turing`,
    "", "Built from commit abc on main.", "", "<!-- xyzmaths-inputs-v1: checksum -->",
  ].join("\r\n");
  Date.now = () => now;
  globalThis.fetch = async input => {
    const page = new URL(input instanceof Request ? input.url : input).searchParams.get("page")!;
    pages.push(page);
    if (unavailable) return new Response(null, { status: 503 });
    if (!published) return new Response(null, { status: 404 });
    if (page === "2") return Response.json([
      { ...newest, body, published_at: "2026-12-01T00:00:00Z" },
      { ...analysis, published_at: "2026-12-02T00:00:00Z" },
      { ...renamed, published_at: "2026-12-03T00:00:00Z" },
    ]);
    assert.deepEqual(pages, ["1"]);
    return Response.json([
      { tag_name: "linear-algebra-v17", draft: false, prerelease: false },
      { ...release("linear-algebra-v16", "linear-algebra-v16.pdf"), draft: true },
      release("maths-analysis-v15", "linear-algebra-v15.pdf"),
      release("linear-algebra-v14", "assignment-v14.pdf"),
      release("linear-algebra-v13", "linear-algebra-v13.pdf", "open"),
      { ...release("linear-algebra-v12", "linear-algebra-v12.pdf"), prerelease: true },
      release("linear-algebra-v9", "linear-algebra-v9.pdf"),
    ], { headers: { Link: '<https://api.github.com/repos/lbxa/xyzmaths/releases?per_page=100&page=2>; rel="next"' } });
  };

  try {
    for (const book of [linearAlgebra, mathematicalAnalysis]) {
      const editions = await publishedEditions(book);
      assert.ok(editions.length && editions[0].version >= 3);
      assert.ok(manuscriptChanges(editions.find(edition => edition.version === 3)!.notes).length);
      const response = await download(book.slug);
      assert.equal(response.headers.get("Location"), editions[0].pdf);
      assert.ok(editions[0].pdf.startsWith("https://github.com/lbxa/xyzmaths/releases/download/"));
    }
    assert.deepEqual(pages, ["1"]);
    unavailable = false;
    now += 60_001;
    pages.length = 0;

    const archived = await download("linear-algebra");
    assert.equal(archived.status, 302);
    assert.equal(archived.headers.get("Location"), "https://github.com/lbxa/linear-algebra/releases/download/v3/linear-algebra-v3.pdf");
    assert.deepEqual(pages, ["1"]);
    const archivedAnalysis = await download("maths-analysis");
    assert.equal(archivedAnalysis.status, 302);
    assert.equal(archivedAnalysis.headers.get("Location"), "https://github.com/lbxa/maths-analysis/releases/download/v6/introduction-to-mathematical-analysis-v6.pdf");

    pages.length = 0;
    published = true;
    now += 60 * 60 * 1000;
    const current = await download("linear-algebra");
    assert.equal(current.status, 302);
    assert.equal(current.headers.get("Location"), newest.assets[0].browser_download_url);
    assert.deepEqual(pages, ["1", "2"]);
    pages.length = 0;
    const currentAnalysis = await download("maths-analysis");
    assert.equal(currentAnalysis.status, 302);
    assert.equal(currentAnalysis.headers.get("Location"), renamed.assets[0].browser_download_url);
    const history = await publishedEditions(linearAlgebra);
    assert.deepEqual(history.map(edition => edition.version), [11, 9]);
    assert.equal(history[0].publishedAt, "2026-12-01T00:00:00Z");
    assert.deepEqual(manuscriptChanges(history[0].notes), [
      { subject: "Correct [4] and <x>", href: commit, authors: "@ada, Alan Turing" },
    ]);
    assert.deepEqual(manuscriptChanges(history[1].notes), []);
    const editions = await publishedEditions(mathematicalAnalysis);
    assert.deepEqual(editions.map(edition => edition.version), [8, 7]);
    assert.equal(editions[0].cover, renamed.assets[1].browser_download_url);
    assert.equal(editions[1].cover, undefined);
    assert.equal(editions[1].pdf, analysis.assets[0].browser_download_url);
    const latest = await publishedEditions();
    assert.deepEqual(latest.map(edition => [edition.book.slug, edition.version]), [
      ["maths-analysis", 8], ["maths-analysis", 7], ["linear-algebra", 11], ["linear-algebra", 9],
    ]);
    assert.deepEqual(pages, []);

    const cover = readFileSync(new URL("../src/generated/notes/maths-analysis/cover.png", import.meta.url));
    const signal = new AbortController().signal;
    globalThis.fetch = async input => {
      assert.equal(input, renamed.assets[1].browser_download_url);
      return new Response(cover);
    };
    assert.deepEqual(Buffer.from((await publishedCover(mathematicalAnalysis, signal))!), cover);
    assert.equal(await publishedCover(linearAlgebra, signal), undefined);
    for (const response of [new Response(cover.subarray(0, -1)), new Response("<html>Maintenance</html>"),
                            new Response(null, { status: 503 })]) {
      globalThis.fetch = async () => response;
      assert.equal(await publishedCover(mathematicalAnalysis, signal), undefined);
    }

    const pdf = "%PDF-1.7";
    globalThis.fetch = async input => {
      assert.equal(input, newest.assets[0].browser_download_url);
      return new Response(pdf, { headers: { "Content-Disposition": "attachment", "Content-Type": "application/pdf" } });
    };
    const inline = await download("linear-algebra", "?view=inline");
    assert.equal(inline.status, 200);
    assert.equal(inline.headers.get("Content-Type"), "application/pdf");
    assert.equal(inline.headers.get("Content-Disposition"), null);
    assert.equal(inline.headers.get("Cache-Control"), current.headers.get("Cache-Control"));
    assert.equal(await inline.text(), pdf);
    assert.deepEqual(await (await download("linear-algebra", "?view=edition")).json(), { edition: 11 });
    let rangeRequest;
    globalThis.fetch = async (input, init) => {
      rangeRequest = [input, new Headers(init?.headers).get("Range")];
      return new Response("PDF", {
        status: 206,
        headers: { "Content-Type": "application/octet-stream", "Accept-Ranges": "bytes", "Content-Range": "bytes 1-3/8", "Content-Length": "3" },
      });
    };
    const chunk = await download("linear-algebra", "?view=inline&edition=9", { Range: "bytes=1-3" });
    assert.deepEqual(rangeRequest, [history[1].pdf, "bytes=1-3"]);
    assert.equal(chunk.status, 206);
    assert.equal(chunk.headers.get("Content-Range"), "bytes 1-3/8");
    assert.equal(chunk.headers.get("Content-Length"), "3");
    assert.equal(chunk.headers.get("Accept-Ranges"), "bytes");
    assert.equal(await chunk.text(), "PDF");
    assert.equal((await download("linear-algebra", "?view=inline&edition=10")).status, 404);
    globalThis.fetch = async () => new Response("Upstream gateway", { headers: { "Content-Type": "text/html" } });
    assert.equal((await download("linear-algebra", "?view=inline&edition=11")).status, 502);
    globalThis.fetch = async () => new Response(null, { status: 416, headers: { "Content-Range": "bytes */8" } });
    const invalid = await download("linear-algebra", "?view=inline&edition=11", { Range: "bytes=99-" });
    assert.equal(invalid.status, 416);
    assert.equal(invalid.headers.get("Content-Range"), "bytes */8");
    globalThis.fetch = async () => new Response(null, { status: 503 });
    const failed = await download("maths-analysis", "?view=inline");
    assert.equal(failed.status, 502);
    assert.equal(failed.headers.get("Cache-Control"), "no-store");

    now += 60 * 60 * 1000;
    globalThis.fetch = async () => new Response(null, { status: 403 });
    assert.deepEqual(await publishedEditions(linearAlgebra), history);
  } finally {
    globalThis.fetch = originalFetch;
    Date.now = originalClock;
  }
});

test("release prose and off-repository links stay out of the commit list", () => {
  assert.deepEqual(manuscriptChanges("Built from commit abc on main.\n\n<!-- checksum -->"), []);
  assert.deepEqual(manuscriptChanges("- [Other](https://example.org/commit/abc) by @someone"), []);
});

test("an unknown book returns 404 without requesting a release", async () => {
  let called = false;
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => {
    called = true;
    return new Response(null, { status: 404 });
  };
  try {
    assert.equal((await download("unknown-book")).status, 404);
    assert.equal(called, false);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
