import type { APIRoute, InferGetStaticPropsType } from "astro";
import { getHandoutPaths, handoutInfo, setMarkdown } from "@/lib/handouts";

export const prerender = true;
export const getStaticPaths = getHandoutPaths;

export const GET: APIRoute<InferGetStaticPropsType<typeof getStaticPaths>> = ({ props, site, url }) => {
  const { book, set } = props;
  const { topic } = handoutInfo(book, set);
  const body = setMarkdown(new URL(book.href, site ?? url).href, set);
  return new Response(`# ${book.title} · ${topic}\n\n${body}\n`, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
};
