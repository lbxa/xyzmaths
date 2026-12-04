import assert from "node:assert/strict";
import { test } from "node:test";
import { previewPath } from "../src/lib/link-preview-path";
import { collectPreviews, type PreviewSource } from "../src/lib/previews/catalog";
import { renderEmbed, type EmbedContext, type EmbedRenderer } from "../src/lib/previews/embeds";
import { fragmentExcerpts } from "../src/lib/previews/fragments";
import { createExcerptReader } from "../src/lib/previews/links";
import { ordered, type LinkExcerpt } from "../src/lib/previews/model";
import { excerptSchema } from "../src/lib/previews/schema";

test("collection openings preserve new embed fields through validation and static publication", async () => {
  const opening = { titleHtml: "Chapter", html: "Convergence.", graph: { points: [[1, 2], [2, 3]] } };
  const validated = excerptSchema.parse(opening);
  const values = await collectPreviews({ chapter: ({ fragments, add }) => {
    for (const [id, record] of fragments('<h2 id="limits">Limits</h2>', "Chapter", { limits: validated })) add("/chapter/", id, record);
  } }, []);
  assert.deepEqual(values.get(previewPath("/chapter/", "limits")), opening);
});

test("a fresh snapshot prunes retired anchors, preserves unknown markup and rejects conflicting routes", async () => {
  let markup = '<section id="old"><p>First edition.</p></section>';
  const source: PreviewSource = ({ fragments, add }) => {
    for (const [id, value] of fragments(markup, "Édition")) add("/café/", id, value);
  };
  const first = await collectPreviews({ source }, []);
  markup = '<aside id="new"><p>Second edition.</p></aside>';
  const second = await collectPreviews({ source }, []);
  assert.deepEqual([...first.keys()], [previewPath("/caf%C3%A9/", "old")]);
  assert.deepEqual([...second.values()], [{ titleHtml: "Édition", html: "Second edition." }]);
  const alias: PreviewSource = ({ add }) => add("/caf%C3%A9/index.html", "new", { html: "Second edition.", titleHtml: "Édition" });
  assert.equal((await collectPreviews({ source, alias }, [])).size, 1);
  await assert.rejects(collectPreviews({ source, other: ({ add }) => add("/café", "new", { html: "Conflict", titleHtml: "Édition" }) }, []),
    /Conflicting previews.*café\/#new.*other and source/);
  assert.throws(() => fragmentExcerpts(markup + markup, "Weekly problem", []), /Duplicate preview anchor "new" in Weekly problem/);
  assert.equal(fragmentExcerpts("", "Empty", [], { deleted: { titleHtml: "Gone", html: "" } }).size, 0);
});

test("invalid generated data and page paths fail with the source and destination", async () => {
  for (const data of [Infinity, { value: undefined }, new Date()]) {
    const value = { titleHtml: "Figure", html: "", graph: data } as LinkExcerpt;
    await assert.rejects(collectPreviews({ weekly: ({ add }) => add("/pow/", "figure", value) }, []), /weekly.*Invalid preview record for \/pow\/#figure/);
  }
  const cycle: Record<string, unknown> = {};
  cycle.child = cycle;
  await assert.rejects(collectPreviews({ book: ({ add }) => add("/book/", "", { titleHtml: "Book", html: "", data: cycle } as LinkExcerpt) }, []), /Invalid preview record/);
  for (const path of ["/%2e%2e/private", "//elsewhere", "/chapter?query", "/chapter#id"]) {
    await assert.rejects(collectPreviews({ bad: ({ add }) => add(path, "", { titleHtml: "", html: "" }) }, []), /Invalid preview page path/);
  }
  await assert.rejects(collectPreviews({ book: ({ add }) => {
    for (const id of ["Figure", "figure"]) add("/book/", id, { titleHtml: id, html: "Caption." });
  } }, []), /filenames differ only by case/);
});

test("generated paths distinguish long, escaped, and Unicode fragments from nested pages", () => {
  const id = "∑/λ~".repeat(140);
  const key = previewPath("/t/", id);
  assert.ok(key.split("/").every(segment => segment.length + ".json".length <= 255));
  assert.notEqual(key, previewPath("/t/~id/", id));
  assert.notEqual(key, previewPath("/t/", id + "a"));
  assert.notEqual(previewPath("/a%2Fb/", "n"), previewPath("/a/b/", "n"));
  assert.equal(previewPath("/t/%CE%BB/", "n"), previewPath("/t/λ/index.html", "n"));
  assert.ok(previewPath("/" + "λ".repeat(100) + "/").split("/").every(s => s.length <= 240));
  assert.notEqual(previewPath("/t/page.json/").split("/")[1], "page.json");
});

test("providers run by priority with stable tie breaking", () => {
  const a = { order: 20, name: "a" }, b = { order: 20, name: "b" }, variant = { order: 5, name: "variant" };
  assert.deepEqual(ordered({ b, variant, a }), [variant, a, b]);
});

test("only matching renderers are loaded, and stale or invalid media leaves the text available", async () => {
  const calls: string[] = [];
  const controller = new AbortController();
  const context = { signal: controller.signal } as EmbedContext;
  const marker = {} as Element;
  const load = (name: string, renderer: EmbedRenderer) => async () => { calls.push(name); return renderer; };
  const loaders = new Map([
    ["graph", load("graph", () => undefined)],
    ["image", load("image", () => marker)],
    ["unrelated", load("unrelated", () => { throw Error(); })],
  ]);
  const text = { titleHtml: "Graph", html: "The graph is connected." };
  assert.equal(await renderEmbed({ ...text, unknown: {} }, loaders, context), undefined);
  assert.deepEqual(calls, []);
  assert.equal(await renderEmbed({ ...text, preferredEmbed: "graph", image: true, graph: {} }, loaders, context), marker);
  assert.deepEqual(calls, ["graph", "image"]);
  loaders.set("graph", async () => {
    controller.abort();
    return () => { assert.fail("Rendered after dismissal"); };
  });
  await assert.rejects(renderEmbed({ ...text, graph: {} }, loaders, context), { name: "AbortError" });
});

test("the reader retries broken records and aborted requests, then caches the complete successful record", async () => {
  let requests = 0;
  const cancelled = new AbortController();
  const record = { titleHtml: "Study", html: "Opening.", chart: { values: [3, 7] } };
  const read = createExcerptReader(async () => {
    requests++;
    if (requests === 1) return new Response("Missing", { status: 404 });
    if (requests === 2) return Response.json({ titleHtml: false, html: "" });
    if (requests === 3) cancelled.abort();
    return Response.json(record);
  }, "https://example.org");
  const signal = new AbortController().signal;
  assert.equal(await read("/edition/", "section", signal), undefined);
  assert.equal(await read("/edition/", "section", signal), undefined);
  await assert.rejects(read("/edition/", "section", cancelled.signal), { name: "AbortError" });
  const result = await read("/edition", "section", signal);
  assert.deepEqual(result, { ...record, baseUrl: "https://example.org/edition/" });
  assert.equal(await read("/edition/index.html", "section", signal), result);
  assert.equal(requests, 4);
});
