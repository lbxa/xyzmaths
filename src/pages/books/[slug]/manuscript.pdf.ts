import type { APIRoute } from "astro";
import { books } from "@/lib/books";
import { publishedEditions, releaseCacheSeconds } from "@/lib/book-releases";

export const prerender = false;

export const GET: APIRoute = async ({ params, url, request }) => {
  const book = books.find(entry => entry.slug === params.slug);
  if (!book) return new Response("Book not found.", { status: 404 });

  const view = url.searchParams.get("view");
  const version = view === "inline" ? url.searchParams.get("edition") : null;
  const editions = await publishedEditions(book).catch(() => null);
  if (!editions && (version || !book.manuscript.archivedPdf)) {
    return new Response("GitHub Releases is temporarily unavailable.", {
      status: 503, headers: { "Retry-After": "60" },
    });
  }
  const edition = version ? editions?.find(item => String(item.version) === version) : editions?.[0];
  if (version && version !== "archive" && !edition) {
    return new Response("Edition not found.", { status: 404 });
  }
  const href = edition?.pdf ?? book.manuscript.archivedPdf;
  if (!href) return new Response("A manuscript has yet to be published for this book.", { status: 404 });
  // Every byte range in a session must come from the same release, even
  // after a new edition is published and the release feed refreshes.
  if (view === "edition") {
    return Response.json({ edition: edition?.version ?? "archive" }, {
      headers: { "Cache-Control": `public, max-age=${releaseCacheSeconds}` },
    });
  }
  // GitHub serves release assets as cross-origin attachments. Stream the same
  // edition from this origin for the reader's PDF worker.
  if (view === "inline") {
    try {
      const headers = new Headers({ "User-Agent": "XYZ-Maths-Books" });
      const range = request.headers.get("Range");
      if (range && /^bytes=\d+-\d*$/.test(range)) headers.set("Range", range);
      const pdf = await fetch(href, {
        headers,
        signal: AbortSignal.any([request.signal, AbortSignal.timeout(30_000)]),
      });
      if (pdf.status === 416) {
        const contentRange = pdf.headers.get("Content-Range");
        return new Response(null, { status: 416, headers: contentRange ? { "Content-Range": contentRange } : {} });
      }
      // Never cache an upstream error page as an edition or a partial PDF.
      const type = pdf.headers.get("Content-Type")?.split(";")[0].trim().toLowerCase();
      const validBody = !type || type === "application/pdf" || type === "application/octet-stream";
      const validStatus = pdf.status === 200 || (pdf.status === 206 && pdf.headers.has("Content-Range"));
      if (validStatus && validBody && pdf.body && pdf.headers.get("Content-Length") !== "0") {
        const responseHeaders = new Headers({
          "Content-Type": "application/pdf",
          "Cache-Control": version ? "public, max-age=86400" : `public, max-age=${releaseCacheSeconds}`,
          "X-Content-Type-Options": "nosniff",
        });
        for (const name of ["Accept-Ranges", "Content-Length", "Content-Range", "ETag"]) {
          const value = pdf.headers.get(name);
          if (value) responseHeaders.set(name, value);
        }
        return new Response(pdf.body, { status: pdf.status, headers: responseHeaders });
      }
    } catch {
      // Use the same retryable response for network and upstream failures.
    }
    return new Response("The PDF is temporarily unavailable.", {
      status: 502, headers: { "Cache-Control": "no-store", "Retry-After": "60" },
    });
  }
  return new Response(null, {
    status: 302, headers: { Location: href, "Cache-Control": `public, max-age=${releaseCacheSeconds}` },
  });
};

export const HEAD = GET;
