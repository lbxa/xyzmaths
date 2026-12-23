import { htmlToHast, type HastNode } from "satteri";
import { escape, excerpt, first, hasClass, isElement, type HtmlElement } from "../previews/html";
import type { PreviewWord, TypesetSection } from "./preview";

export interface SearchPage {
  url: string;
  title: string;
  collection: string;
  context?: string;
}

export interface SearchSection extends SearchPage {
  passages: { id?: string; text: string; words?: PreviewWord[] }[];
  titleHtml?: string;
}

const operand = (value: string) => /^[\p{L}\p{N}]+$/u.test(value) ? value : "(" + value + ")";

// Keep the MathML reading of each formula, without its TeX annotation or
// KaTeX's second copy for visual layout. Preserve boundaries around blocks.
function text(node: HastNode, math?: HtmlElement[], omit?: HtmlElement): string {
  if (node === omit) return "";
  if (node.type === "text") return node.value;
  if (!isElement(node) || ["annotation", "details", "script", "style", "svg", "button"].includes(node.tagName)
    || node.properties.ariaHidden === "true" || hasClass(node, "katex-html") || hasClass(node, "footnote-ref")
    || hasClass(node, "footnote-back") || hasClass(node, "reader-link")) return "";
  if (node.tagName === "math" && math) {
    math.push(node);
    // HTML cannot contain a literal NUL. Keep formulas intact while normalizing prose.
    return "\0";
  }
  const parts = node.children.map(child => text(child, math, omit));
  if (hasClass(node, "katex-display")) return " " + parts.join("") + " ";
  switch (node.tagName) {
    case "mfrac": return parts.map(operand).join("/");
    case "msup": return parts[1] === "′" ? parts.join("") : parts[0] + "^" + operand(parts[1]);
    case "msub": return parts[0] + "_" + operand(parts[1]);
    case "msubsup": return parts[0] + "_" + operand(parts[1]) + "^" + operand(parts[2]);
    case "msqrt": return "√(" + parts.join("") + ")";
    case "p": case "li": case "div": case "td": case "th": case "br":
      return parts.join("") + " ";
    default: return parts.join("");
  }
}

const normalize = (value: string) => value.replace(/[\s\u2061]+/g, " ").trim();
const clean = (node: HtmlElement) => normalize(text(node));

function addPassage(section: SearchSection, node: HtmlElement, id?: string, omit?: HtmlElement) {
  const math: HtmlElement[] = [];
  const body = normalize(text(node, math, omit));
  if (!body) return;
  if (!math.length) {
    section.passages.push({ id, text: body });
    return;
  }
  // One Pagefind word can include punctuation or several inline formulas.
  // Conversely, an expression like lim sup can occupy several search positions.
  let index = 0;
  const words: PreviewWord[] = [];
  const plain = body.split(" ").map(word => {
    if (!word.includes("\0")) {
      words.push(word);
      return word;
    }
    const [prefix, ...suffixes] = word.split("\0");
    let value = prefix;
    let html = escape(prefix);
    for (const suffix of suffixes) {
      const formula = math[index++];
      value += clean(formula) + suffix;
      html += excerpt([formula], Infinity) + escape(suffix);
    }
    words.push({ html, length: value.split(" ").length });
    return value;
  });
  section.passages.push({ id, text: plain.join(" "), words });
}

// Each section competes independently in Pagefind. A long chapter shouldn't
// match a phrase just because its individual words occur many pages apart.
export function searchSections(page: SearchPage, html: string): SearchSection[] {
  const root = htmlToHast(html, { fragment: true });
  const sections: SearchSection[] = [];
  function start(title: string, id?: string) {
    const section: SearchSection = {
      ...page, title, passages: [],
      url: id ? page.url + "#" + id : page.url,
      context: id ? page.title : page.context,
    };
    sections.push(section);
    return section;
  }
  let section = start(page.title);
  let result: SearchSection | undefined;
  if (root.type !== "root") return sections;
  // Treat a review wrapper like its eventual approved contents, including
  // the paragraph anchors and any named results inside it.
  const blocks = root.children.filter(isElement).flatMap(node =>
    node.tagName === "div" && hasClass(node, "pending-review") ? node.children.filter(isElement) : [node]);
  for (const node of blocks) {
    const id = typeof node.properties.id === "string" ? node.properties.id : undefined;
    if (node.tagName === "h1" || (id && /^h[2-6]$/.test(node.tagName))) {
      if (node.tagName === "h1") section.title = clean(node);
      else section = start(clean(node), id);
      if (first(node, "math")) section.titleHtml = excerpt(node.children, Infinity);
    } else if (id && hasClass(node, "exercise")) {
      // The appendix restates the question. Only index the answer there,
      // and skip the collapsed copy of that answer in the chapter.
      const label = first(node, "header")!;
      const solution = node.children.filter(isElement).find(child => hasClass(child, "solution"));
      const title = clean(label);
      const exercise = start(solution ? "Solution · " + title : title, id);
      addPassage(exercise, solution ?? node, undefined, label);
    } else if (id && hasClass(node, "result")) {
      const label = first(node, "strong");
      const content = clean(node);
      const title = label && content.startsWith(clean(label)) ? clean(label) : "";
      result = start(title.replace(/\.$/, "") || section.title, id);
      if (title && label && first(label, "math")) result.titleHtml = excerpt(label.children, Infinity).replace(/\.$/, "");
      addPassage(result, node, undefined, title ? label : undefined);
      continue;
    } else if (hasClass(node, "references") || hasClass(node, "footnotes")) {
      const items = hasClass(node, "footnotes") ? first(node, "ol") : node;
      for (const entry of items?.children.filter(isElement) ?? []) {
        const id = typeof entry.properties.id === "string" ? entry.properties.id : undefined;
        addPassage(section, entry, id);
      }
    } else {
      const target = result && hasClass(node, "proof") ? result : section;
      addPassage(target, node, id);
    }
    result = undefined;
  }
  return sections;
}

const attribute = (s: string) => escape(s).replaceAll('"', "&quot;");
const indexTitle = (title: string) => title.replace(/[–—-]/g, " ");

export function typesetSection({ title, titleHtml, passages }: SearchSection): TypesetSection | undefined {
  if (!titleHtml && !passages.some(p => p.words)) return;
  // Pagefind locations count whitespace-separated words, including the heading.
  let position = indexTitle(title).trim().split(/\s+/).length;
  const blocks = passages.map(({ text, words }) => {
    const start = position;
    position += text.split(" ").length;
    return { start, words: words ?? text.split(" ") };
  });
  return { titleHtml, blocks, end: position };
}

// Project just the searchable parts into HTML for Pagefind's heading weights
// and sub-results. Its fragments then point at the real reader's anchors.
export function indexDocument(section: SearchSection, preview?: string) {
  const { url, title, collection, context, passages } = section;
  const content = [
    '<html lang="en"><head>',
    `<meta data-pagefind-filter="collection[content]" content="${attribute(collection)}">`,
    `<meta data-pagefind-meta="context[content]" content="${attribute(context || "")}">`,
    `<meta data-pagefind-meta="title[content]" content="${attribute(title)}">`,
    preview ? `<meta data-pagefind-meta="preview[content]" content="${attribute(preview)}">` : "",
    `</head><body><h1 data-pagefind-weight="12">${escape(indexTitle(title))}</h1>`,
    ...passages.map(({ id, text }) => id
      ? `<p id="${attribute(id)}" data-pagefind-title="Passage">${escape(text)}</p>`
      : `<p>${escape(text)}</p>`),
    "</body></html>",
  ].join("");
  return { url, content };
}
