import type { FragmentProvider } from "../../fragments";
import { excerpt, first, hasClass, isElement } from "../../html";

export default {
  order: 30,
  resolve({ node, headingHtml, opening }) {
    if (!hasClass(node, "exercise")) return;
    if (opening) return opening;
    const title = first(node, "header");
    const solution = node.children.filter(isElement).find(child => hasClass(child, "solution"));
    const passage = solution ?? first(node, "p");
    return {
      titleHtml: title ? (solution ? "Solution · " : "") + excerpt(title.children, 140) : headingHtml,
      html: passage ? excerpt(passage.children).replace(/^Solution\.\s*/, "") : "",
    };
  },
} satisfies FragmentProvider;
