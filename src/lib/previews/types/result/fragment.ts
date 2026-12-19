import type { FragmentProvider } from "../../fragments";
import { excerpt, first, hasClass, isElement } from "../../html";

export default {
  order: 60,
  resolve({ node, parent, headingHtml }) {
    const result = hasClass(node, "result") ? node : parent && hasClass(parent, "result") ? parent : undefined;
    if (!result) return;
    const p = first(result, "p");
    const label = p?.children.find(child => isElement(child) && child.tagName === "strong");
    // A displayed equation following the opening sentence often completes it.
    const statement = result.children.map(child => child === p
      ? { ...p, children: p.children.filter(part => part !== label) } : child);
    return {
      titleHtml: label && isElement(label) ? excerpt(label.children, 140) : headingHtml,
      html: excerpt(statement, 480) || excerpt(node.children),
    };
  },
} satisfies FragmentProvider;
