import type { FragmentProvider } from "../../fragments";
import { escape, excerpt, first, hasClass } from "../../html";

export default {
  order: 55,
  resolve({ node, paragraph }) {
    const note = node.properties.dataMarginNote !== undefined;
    if (!note && !hasClass(node, "footnote-ref")) return;
    return {
      titleHtml: note ? "Margin note " + escape(String(node.properties.value ?? "")) : "Passage in the text",
      html: excerpt((paragraph ?? first(node, "p") ?? node).children) || excerpt(node.children),
    };
  },
} satisfies FragmentProvider;
