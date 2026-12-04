import type { FragmentProvider } from "../../fragments";
import { excerpt, first, hasClass } from "../../html";

export default {
  order: 40,
  resolve({ node }) {
    if (!hasClass(node, "equation")) return;
    const math = first(node, "math");
    return { titleHtml: "Equation", html: math ? excerpt([math]) : "" };
  },
} satisfies FragmentProvider;
