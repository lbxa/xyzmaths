import type { FragmentProvider } from "../../fragments";
import { excerpt, first, isElement } from "../../html";

export default {
  order: 50,
  resolve({ id, node }) {
    if (node.tagName !== "table" && !id.startsWith("tab:")) return;
    const caption = first(node, "caption");
    const row = first(first(node, "tbody") ?? node, "tr");
    return {
      titleHtml: caption ? excerpt(caption.children, 160) : "Table",
      html: row ? row.children.filter(isElement).map(cell => excerpt(cell.children, 120)).filter(Boolean).join(" · ") : "",
    };
  },
} satisfies FragmentProvider;
