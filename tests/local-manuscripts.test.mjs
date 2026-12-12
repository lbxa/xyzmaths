import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Writable } from "node:stream";
import { test } from "node:test";
import { localManuscripts } from "../src/lib/local-manuscripts.mjs";

const sha = data => createHash("sha256").update(data).digest("hex");

test("the local reader only serves a matching PDF, title page and web export", async t => {
  const root = await mkdtemp(join(tmpdir(), "xyz-reader-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  const build = join(root, "books/sample/build");
  const notes = join(root, "src/generated/notes/sample");
  await mkdir(build, { recursive: true });
  await mkdir(notes, { recursive: true });
  const pdf = join(build, "reader.pdf");
  const record = join(build, "reader.json");
  const image = join(notes, "cover.png");
  const stamp = join(notes, "checksums.sha256");
  const cover = await readFile(new URL("../src/generated/notes/linear-algebra/cover.png", import.meta.url));
  const marker = sha(cover) + "  cover.png\n";
  const bytes = Buffer.from("%PDF-1.7\npreview\n%%EOF\n");
  const metadata = JSON.stringify({ pdf: sha(bytes), cover: sha(cover), export: sha(marker) });
  let middleware;
  localManuscripts.configureServer({
    config: { root }, middlewares: { use(handler) { middleware = handler; } },
  });
  async function request(query, method = "GET") {
    const chunks = [];
    const res = new Writable({ write(chunk, _, done) { chunks.push(chunk); done(); } });
    const headers = new Map();
    res.setHeader = (name, value) => headers.set(name, value);
    let fallback = false;
    await middleware({ method, url: "/books/sample/manuscript.pdf" + query }, res, error => {
      assert.ifError(error);
      fallback = true;
    });
    if (fallback) return null;
    assert.equal(headers.get("Cache-Control"), "no-store");
    return { body: Buffer.concat(chunks), headers, status: res.statusCode ?? 200 };
  }

  assert.equal(await request("?view=edition"), null);
  await Promise.all([writeFile(pdf, bytes), writeFile(record, metadata), writeFile(image, cover), writeFile(stamp, marker)]);
  const edition = JSON.parse((await request("?view=edition")).body).edition;
  assert.equal(edition, "local-" + sha(bytes));
  const pinned = "?view=inline&edition=" + edition;
  assert.deepEqual((await request(pinned)).body, bytes);
  assert.equal((await request(pinned, "HEAD")).body.length, 0);
  assert.equal((await request("?view=inline&edition=local-old")).status, 409);
  assert.match((await request("")).headers.get("Content-Disposition"), /attachment/);
  for (const [path, original] of [[image, cover], [stamp, marker], [record, metadata], [pdf, bytes]]) {
    await writeFile(path, Buffer.alloc(original.length));
    assert.equal(await request("?view=edition"), null, path);
    await writeFile(path, original);
    assert.deepEqual((await request(pinned)).body, bytes);
  }
});
