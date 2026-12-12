import { createHash } from "node:crypto";
import { open, readFile } from "node:fs/promises";
import { join } from "node:path";
import { pipeline } from "node:stream/promises";

const digest = bytes => createHash("sha256").update(bytes).digest("hex");

// Only astro dev can serve unpublished PDFs. Production uses GitHub Releases.
/** @type {import("vite").Plugin} */
export const localManuscripts = {
  name: "local-manuscripts",
  configureServer(server) {
    const root = server.config.root;
    const verified = new Map();
    server.middlewares.use(async (req, res, next) => {
      const url = new URL(req.url ?? "/", "http://localhost");
      const slug = /^\/books\/([a-z0-9-]+)\/manuscript\.pdf$/.exec(url.pathname)?.[1];
      if (!slug || (req.method !== "GET" && req.method !== "HEAD")) return next();

      let file;
      try {
        const build = join(root, "books", slug, "build");
        const notes = join(root, "src/generated/notes", slug);
        file = await open(join(build, "reader.pdf"));
        const record = JSON.parse(await readFile(join(build, "reader.json"), "utf8"));
        const stamp = await readFile(join(notes, "checksums.sha256"));
        const cover = await readFile(join(notes, "cover.png"));
        if (record?.export !== digest(stamp) || record.cover !== digest(cover)) return next();

        // Check the large file once per replacement. Keep using the same open
        // handle if another successful build replaces its path mid-request.
        const { size, ctimeMs, ino } = await file.stat();
        const key = `${ino}:${ctimeMs}:${size}:${record.pdf}`;
        if (verified.get(slug) !== key) {
          const hash = createHash("sha256");
          for await (const chunk of file.createReadStream({ start: 0, autoClose: false })) hash.update(chunk);
          if (hash.digest("hex") !== record.pdf) return next();
          verified.set(slug, key);
        }

        const edition = `local-${record.pdf}`;
        const view = url.searchParams.get("view");
        res.setHeader("Cache-Control", "no-store");
        if (view === "edition") {
          res.setHeader("Content-Type", "application/json");
          return res.end(JSON.stringify({ edition }));
        }
        if (view === "inline" && url.searchParams.has("edition") && url.searchParams.get("edition") !== edition) {
          res.statusCode = 409;
          return res.end("The manuscript changed. Reopen the preview.");
        }
        res.setHeader("Content-Type", "application/pdf");
        res.setHeader("Content-Length", size);
        if (view !== "inline") res.setHeader("Content-Disposition", `attachment; filename="${slug}.pdf"`);
        if (req.method === "HEAD") return res.end();
        await pipeline(file.createReadStream({ start: 0 }), res);
      } catch (error) {
        if (!res.headersSent) next(error.code === "ENOENT" || error instanceof SyntaxError ? undefined : error);
      } finally {
        await file?.close();
      }
    });
  },
};
