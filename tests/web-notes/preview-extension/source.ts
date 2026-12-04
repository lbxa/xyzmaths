import { readFile } from "node:fs/promises";
import type { PreviewSource } from "@/lib/previews/catalog";

const source: PreviewSource = async ({ add }) => {
  const value = Number(await readFile("public/rating.score", "utf8"));
  add("/rating.score", "", { titleHtml: "Problem rating", html: "Rating out of ten.", score: value });
};
export default source;
