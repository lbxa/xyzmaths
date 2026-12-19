import type { APIRoute } from "astro";
import { searchFiles } from "@/lib/search/generate";

// Use the same collection snapshot as the reader, including in astro dev.
export const prerender = true;

export async function getStaticPaths() {
  const files = await searchFiles();
  return files.map(({ path, content }) => ({ params: { file: path }, props: { content } }));
}

export const GET: APIRoute = ({ params, props }) => {
  const type = params.file?.endsWith(".js") ? "text/javascript"
    : params.file?.endsWith(".json") ? "application/json" : "application/octet-stream";
  return new Response(props.content, { headers: { "Content-Type": type } });
};
