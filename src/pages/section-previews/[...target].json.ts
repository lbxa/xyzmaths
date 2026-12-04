import type { APIRoute } from "astro";
import { generatePreviews } from "../../lib/previews/generate";

export const prerender = true;

export async function getStaticPaths() {
  return Array.from(await generatePreviews(), ([target, props]) => ({ params: { target }, props }));
}

export const GET: APIRoute = ({ props }) => Response.json(props);
