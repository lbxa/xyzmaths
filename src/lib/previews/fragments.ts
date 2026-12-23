import { htmlToHast, type HastNode } from "satteri";
import { escape, excerpt, first, hasClass, isElement, type HtmlElement } from "./html";
import type { LinkExcerpt } from "./model";

export interface FragmentContext {
  id: string;
  node: HtmlElement;
  parent?: HtmlElement;
  paragraph?: HtmlElement;
  siblings: readonly HtmlElement[];
  index: number;
  headingHtml: string;
  opening?: LinkExcerpt;
}

export interface FragmentProvider {
  order: number;
  resolve(context: FragmentContext): LinkExcerpt | undefined;
}

export type Openings = Readonly<Record<string, LinkExcerpt>>;
const isHeading = (node: HtmlElement) => /^h[1-6]$/.test(node.tagName);

function passage({ id, node, paragraph, siblings, index, headingHtml }: FragmentContext): LinkExcerpt {
  let html = "";
  if (isHeading(node)) {
    const next = siblings[index + 1];
    if (next && !isHeading(next)) html = excerpt((first(next, "p") ?? next).children);
  } else {
    const p = paragraph ?? first(node, "p");
    if (p) html = excerpt(p.children);
    if (!html) html = excerpt(node.children);
    if (!html) {
      // Empty index markers can immediately follow the definition they name.
      const near = (id.startsWith("index:") && siblings.slice(0, index).findLast(el => el.children.length)) || siblings[index + 1];
      if (near) html = excerpt((first(near, "p") ?? near).children);
    }
  }
  return { titleHtml: headingHtml, html };
}

export function fragmentExcerpts(markup: string, pageTitle: string, providers: readonly FragmentProvider[], openings: Openings = {}) {
  const previews = new Map<string, LinkExcerpt>();
  if (openings[""]) previews.set("", openings[""]);
  const root = htmlToHast(markup, { fragment: true });

  function visit(children: readonly HastNode[], headingHtml: string, parent?: HtmlElement, paragraph?: HtmlElement) {
    const siblings = children.filter(isElement);
    for (const [index, node] of siblings.entries()) {
      if (hasClass(node, "katex") || ["script", "style", "svg"].includes(node.tagName)) continue;
      if (isHeading(node) || (node.tagName === "header" && parent && hasClass(parent, "exercise"))) {
        headingHtml = excerpt(node.children, 140) || headingHtml;
      }
      const id = node.properties.id;
      // Search supplies its own matched excerpt for paragraph anchors.
      if (typeof id === "string" && id && !id.startsWith("passage-")) {
        if (previews.has(id)) throw new Error('Duplicate preview anchor "' + id + '" in ' + pageTitle);
        const opening = Object.hasOwn(openings, id) ? openings[id] : undefined;
        const context = { id, node, parent, paragraph, siblings, index, headingHtml, opening };
        let value: LinkExcerpt | undefined;
        for (const provider of providers) {
          try {
            value = provider.resolve(context);
          } catch (cause) {
            throw new Error('Preview anchor "' + id + '" in ' + pageTitle + ': ' + String(cause), { cause });
          }
          if (value) break;
        }
        previews.set(id, value ?? opening ?? passage(context));
      }
      visit(node.children, headingHtml, node, node.tagName === "p" ? node : paragraph);
    }
  }
  if (root.type === "root") visit(root.children, escape(pageTitle));
  return previews;
}
