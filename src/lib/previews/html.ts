import katex from "katex";
import { hastToHtml, type HastNode } from "satteri";
import type { LinkExcerpt } from "./model";

export type HtmlElement = Extract<HastNode, { type: "element" }>;
export const isElement = (node: HastNode): node is HtmlElement => node.type === "element";
export const hasClass = (node: HtmlElement, name: string) => (node.properties.className as string[] | undefined)?.includes(name);
export const escape = (value: string) => hastToHtml({ type: "text", value });
export const textExcerpt = (title: string, text: string): LinkExcerpt => ({ titleHtml: escape(title), html: escape(text) });

export function first(node: HtmlElement, tag: string, matches?: (element: HtmlElement) => boolean): HtmlElement | undefined {
  if (node.tagName === tag && (!matches || matches(node))) return node;
  for (const child of node.children) {
    if (!isElement(child)) continue;
    const match = first(child, tag, matches);
    if (match) return match;
  }
}

// Copy text and typeset formulas only. The full document also contains links,
// hidden accessibility duplicates, footnote controls and solution disclosures.
export function excerpt(nodes: readonly HastNode[], limit = 240, preserveFormatting = false) {
  let html = "";
  let clipped = false;
  function visit(node: HastNode) {
    if (clipped) return;
    if (node.type === "text") {
      const text = node.value.replace(/\s+/g, " ");
      if (text.length > limit) {
        const prefix = text.slice(0, limit);
        html += escape(/\s/.test(text[limit]) ? prefix : prefix.replace(/\s+\S*$/, ""));
        clipped = true;
      } else html += escape(text);
      limit -= text.length;
      return;
    }
    if (!isElement(node) || node.properties.ariaHidden === "true"
      || ["script", "style", "button", "details", "annotation"].includes(node.tagName)
      || hasClass(node, "footnote-ref") || hasClass(node, "footnote-back")) return;
    if (node.tagName === "math") {
      const source = first(node, "annotation")?.children[0];
      if (source?.type !== "text") return;
      const tex = source.value;
      if (tex.length > Math.max(limit, html.trim() ? 0 : 1000)) { clipped = true; return; }
      html += katex.renderToString(tex, { output: "mathml", displayMode: node.properties.display === "block", trust: false });
      limit -= Math.min(tex.length, limit);
      return;
    }
    if (node.tagName === "a" && node.children[0]?.type === "text" && /^https?:\/\//i.test(node.children[0].value)) return;
    if (node.tagName === "br") html += " ";
    const formatted = preserveFormatting && ["em", "i", "strong", "b", "sub", "sup"].includes(node.tagName);
    if (formatted) html += "<" + node.tagName + ">";
    node.children.forEach(visit);
    if (formatted) html += "</" + node.tagName + ">";
    if (["p", "li", "div"].includes(node.tagName) && html && !html.endsWith(" ")) html += " ";
  }
  nodes.forEach(visit);
  return html.trim().replace(/\.\s+\.$/, ".").replace(/\s+\.$/, ".") + (clipped ? "…" : "");
}
