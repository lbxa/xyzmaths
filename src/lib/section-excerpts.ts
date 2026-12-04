import katex from "katex";
import { hastToHtml, markdownToMdast, type MdastNode } from "satteri";
import { markdownFeatures } from "../../scripts/web-notes/math.mjs";

export function makeSectionPreview(title: string | MdastNode, html: string) {
  const titleHtml = typeof title === "string" ? hastToHtml({ type: "text", value: title }) : opening(title, undefined, Infinity);
  return { titleHtml, html };
}

export type SectionPreview = ReturnType<typeof makeSectionPreview>;

function* inlineContent(node: MdastNode): Generator<{ text: string; math?: "inline" | "display" }> {
  if (node.type === "text" || node.type === "inlineCode") yield { text: node.value };
  else if (node.type === "math" || node.type === "inlineMath") {
    yield { text: node.value, math: node.type === "math" ? "display" : "inline" };
  }
  else if (node.type === "break") yield { text: " " };
  else if ("children" in node) {
    for (const [index, child] of node.children.entries()) {
      if (node.type === "tableRow" && index) yield { text: " · " };
      yield* inlineContent(child);
    }
  }
}

// Keep formulas whole. Only escaped manuscript text and KaTeX's own MathML
// enter a preview, so links, note references and interactive markup stay out.
function opening(block: MdastNode, next?: MdastNode, remaining = 240) {
  const parts = [...inlineContent(block)];
  if (next?.type === "math") parts.push({ text: " " }, { text: next.value, math: "display" });
  let html = "";
  for (const part of parts) {
    const text = part.text.replace(/\s+/g, " ");
    if (text.length > remaining) {
      if (!part.math) {
        const prefix = /\s/.test(text[remaining]) ? text.slice(0, remaining) : text.slice(0, remaining).replace(/\s+\S*$/, "");
        html += hastToHtml({ type: "text", value: prefix });
      }
      return html.trim() ? html.trimEnd() + "…" : "";
    }
    html += part.math
      ? katex.renderToString(part.text, { output: "mathml", displayMode: part.math === "display", trust: false })
      : hastToHtml({ type: "text", value: text });
    remaining -= text.length;
  }
  return html.trim();
}

function* blocks(node: MdastNode): Generator<MdastNode> {
  if (node.type === "containerDirective" && ["figure", "notes"].includes(node.name)) {
    yield node;
    return;
  }
  if (node.type === "footnoteDefinition") return;
  if (node.type === "table") {
    yield* node.children.slice(1);
    return;
  }
  if (node.type === "paragraph") {
    for (const child of node.children) {
      if (child.type === "textDirective" && child.name === "anchor") yield child;
    }
  }
  if (["heading", "paragraph", "math", "leafDirective"].includes(node.type)) yield node;
  else if ("children" in node) {
    for (const child of node.children) yield* blocks(child);
  }
}

export function sectionExcerpts(
  markdown: string, pageTitle: string, exercises: ReadonlyMap<string, { preview?: SectionPreview }> = new Map(),
) {
  const result: Record<string, SectionPreview> = Object.create(null);
  type Section = { level: number; ids: string[]; title: string | MdastNode; fallback?: MdastNode };
  const active: Section[] = [{ level: 0, ids: [""], title: pageTitle }];
  function finishSection() {
    const section = active.pop()!;
    if (!section.fallback || !section.ids.length || result[section.ids[0]]) return;
    const html = opening(section.fallback);
    if (!html) return;
    const preview = makeSectionPreview(section.title, html);
    for (const id of section.ids) result[id] = preview;
  }

  // A parent can open with its first subsection. A peer starts a new excerpt.
  const source = Array.from(blocks(markdownToMdast(markdown, { features: markdownFeatures })));
  for (const [index, block] of source.entries()) {
    if (block.type === "heading") {
      while (active.at(-1)!.level >= block.depth) finishSection();
      const attributes = block.data as { hProperties?: { id?: string } } | undefined;
      const id = attributes?.hProperties?.id;
      active.push({ level: block.depth, ids: id ? [id] : [], title: block });
      continue;
    }
    if ((block.type === "textDirective" || block.type === "leafDirective") && block.name === "anchor") {
      const id = block.attributes?.id;
      if (id?.startsWith("sec:")) {
        const section = active.at(-1)!;
        const preview = result[section.ids[0]];
        section.ids.push(id);
        if (preview) result[id] = preview;
      }
      continue;
    }
    const pending = active.filter(section => section.ids.length && !result[section.ids[0]]);
    if (!pending.length) continue;
    if (block.type === "containerDirective") {
      for (const section of pending) section.fallback ??= block;
      continue;
    }
    const html = block.type === "leafDirective"
      ? exercises.get(block.attributes?.key ?? "")?.preview?.html
      : opening(block, source[index + 1]);
    if (!html) continue;
    for (const section of pending) {
      const preview = makeSectionPreview(section.title, html);
      for (const id of section.ids) result[id] = preview;
    }
  }
  while (active.length) finishSection();
  return result;
}
