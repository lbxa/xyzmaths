import type { FragmentProvider } from "../../fragments";
import { escape, excerpt, first } from "../../html";

export default {
  order: 20,
  resolve({ node }) {
    if (node.tagName !== "figure" && node.tagName !== "img") return;
    const caption = first(node, "figcaption");
    const img = first(node, "img");
    const image = img && typeof img.properties.src === "string"
      ? { src: img.properties.src, alt: String(img.properties.alt ?? "") } : undefined;
    const html = caption ? excerpt(caption.children) : escape(image?.alt ?? "");
    const number = /^Figure\s+[\w.-]+?\.(?=\s|$)\s*/i.exec(html)?.[0];
    return {
      titleHtml: number?.trim().replace(/\.$/, "") || "Figure",
      html: number ? html.slice(number.length) : html,
      ...(image && { image }),
    };
  },
} satisfies FragmentProvider;
