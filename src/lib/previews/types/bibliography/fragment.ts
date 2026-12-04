import type { FragmentProvider } from "../../fragments";
import { excerpt, first, hasClass, type HtmlElement } from "../../html";

// Citeproc abbreviates consecutive authors. Siblings are unique to each
// bibliography and each traversal, including when multiple books build at once.
const authors = new WeakMap<readonly HtmlElement[], string>();

export default {
  order: 10,
  resolve({ node, siblings }) {
    if (!hasClass(node, "csl-entry") && node.properties.role !== "doc-biblioentry") return;
    const citation = excerpt(node.children, Infinity, true);
    const prefix = /^([^<>]+?)\.\s+((?:\([^()<>]+\)\s+)?(?:\d{3,4}(?:[–-]\d{1,4})?|n\.d\.)[a-z]*)\.?\s+/i.exec(citation);
    const name = prefix?.[1] ?? "";
    const author = /^(?:—{1,3}|⸻)$/.test(name) ? authors.get(siblings) || name : name;
    authors.set(siblings, author);
    const doiUrl = /^https?:\/\/(?:dx\.)?doi\.org\/(10\.\d{4,9}\/[^?#]+)/i;
    const doiLink = first(node, "a", el => doiUrl.test(String(el.properties.href)));
    const doi = doiLink && doiUrl.exec(String(doiLink.properties.href))?.[1];
    return {
      titleHtml: prefix ? author + ". " + prefix[2] : "Reference",
      html: prefix ? citation.slice(prefix[0].length) : citation,
      ...(doi && { detail: "DOI " + doi }),
    };
  },
} satisfies FragmentProvider;
