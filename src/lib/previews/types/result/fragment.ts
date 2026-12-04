import type { FragmentProvider } from "../../fragments";
import { excerpt, first, hasClass, isElement } from "../../html";

export default {
  order: 60,
  resolve({ node, parent, headingHtml }) {
    const result = hasClass(node, "result") ? node : parent && hasClass(parent, "result") ? parent : undefined;
    if (!result) return;
    const p = first(result, "p");
    const label = p?.children.find(child => isElement(child) && child.tagName === "strong");
    return {
      titleHtml: label && isElement(label) ? excerpt(label.children, 140) : headingHtml,
      html: (p && excerpt(p.children.filter(child => child !== label))) || excerpt(node.children),
    };
  },
} satisfies FragmentProvider;
