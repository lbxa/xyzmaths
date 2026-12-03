import type { APIRoute } from "astro";
import { books } from "@/lib/books";
import { publishedEditions, releaseCacheSeconds } from "@/lib/book-releases";

export const prerender = false;

export const GET: APIRoute = async ({ params }) => {
  const book = books.find(entry => entry.slug === params.slug);
  if (!book) return new Response("Book not found.", { status: 404 });

  let href = book.manuscript.archivedPdf;
  try {
    href = (await publishedEditions(book))[0]?.pdf ?? href;
  } catch {
    if (!href) return new Response("GitHub Releases is temporarily unavailable.", {
      status: 503, headers: { "Retry-After": "60" },
    });
  }
  if (!href) return new Response("A manuscript has yet to be published for this book.", { status: 404 });
  return new Response(null, {
    status: 302, headers: { Location: href, "Cache-Control": `public, max-age=${releaseCacheSeconds}` },
  });
};

export const HEAD = GET;
