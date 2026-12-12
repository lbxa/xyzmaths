import type { APIRoute } from "astro";
import { books } from "@/lib/books";
import { publishedCover, releaseCacheSeconds } from "@/lib/book-releases";

export const prerender = false;

const covers = import.meta.glob<string>("/src/generated/notes/*/cover.png", {
  eager: true, query: "?url", import: "default",
});

export const GET: APIRoute = async ({ params, request }) => {
  const book = books.find(entry => entry.slug === params.slug);
  if (!book) return new Response("Book not found.", { status: 404 });

  if (!import.meta.env.DEV) {
    const image = await publishedCover(book, request.signal);
    if (image) return new Response(image, { headers: {
      "Content-Type": "image/png", "X-Content-Type-Options": "nosniff",
      "Cache-Control": `public, max-age=${releaseCacheSeconds}`,
    } });
  }

  // Local previews and older releases use the verified, fingerprinted web export.
  const fallback = covers[`/src/generated/notes/${book.slug}/cover.png`];
  return new Response(null, { status: 302, headers: {
    Location: fallback, "Cache-Control": import.meta.env.DEV ? "no-store" : "public, max-age=60",
  } });
};
