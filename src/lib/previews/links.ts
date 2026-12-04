import type { LinkExcerpt, Preview } from "./model";
import { isExcerpt } from "./model";
import { previewPath } from "../link-preview-path";

export type LoadedExcerpt = LinkExcerpt & { baseUrl: string };
export type ReadExcerpt = (path: string, id: string, signal: AbortSignal) => Promise<LoadedExcerpt | undefined>;

export interface LinkContext {
  link: Element;
  raw: string;
  url: URL;
  page: URL;
  path: string;
  id: string;
  directives?: string;
  name: string;
  local: boolean;
  signal: AbortSignal;
  read: ReadExcerpt;
}

export interface LinkProvider {
  order: number;
  resolve(context: LinkContext): Preview | undefined | Promise<Preview | undefined>;
}

export function decode(value: string) {
  try { return decodeURIComponent(value); } catch { return value; }
}

export function linkUrl(value: string, base: string) {
  try { return new URL(value, base); } catch { return null; }
}

export function shortText(value: string, limit = 240) {
  const text = value.replace(/\s+/g, " ").trim();
  return text.length <= limit ? text : text.slice(0, limit).replace(/\s+\S*$/, "").trimEnd() + "…";
}

export function readableText(element: Element | null, limit = 240) {
  if (!element) return "";
  const walker = element.ownerDocument.createTreeWalker(element, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, node => {
    if (node.nodeType === Node.TEXT_NODE) return NodeFilter.FILTER_ACCEPT;
    return (node as Element).matches("script,style,annotation,svg,button,[hidden],[aria-hidden=true],.katex-html,.footnote-back,.footnote-ref")
      ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP;
  });
  let value = "";
  while (value.length <= limit && walker.nextNode()) value += walker.currentNode.nodeValue;
  return shortText(value, limit);
}

export function createExcerptReader(request: typeof fetch, origin: string): ReadExcerpt {
  const cache = new Map<string, LoadedExcerpt>();
  return async (path, id, signal) => {
    signal.throwIfAborted();
    const key = previewPath(path, id);
    const cached = cache.get(key);
    if (cached) return cached;
    try {
      const response = await request("/section-previews/" + key + ".json", { signal, mode: "same-origin", redirect: "error" });
      if (!response.ok || !response.headers.get("content-type")?.includes("json")) return;
      const record: unknown = await response.json();
      signal.throwIfAborted();
      if (!isExcerpt(record)) return;
      const base = new URL(path, origin);
      // Directory pages redirect to their trailing slash. Their relative
      // assets have the same base even when a link omits it.
      if (!base.pathname.endsWith("/") && !base.pathname.split("/").at(-1)?.includes(".")) base.pathname += "/";
      const preview = { ...record, baseUrl: base.href };
      if (cache.size >= 48) cache.delete(cache.keys().next().value!);
      cache.set(key, preview);
      return preview;
    } catch { signal.throwIfAborted(); }
  };
}

export async function resolveLink(context: LinkContext, providers: readonly LinkProvider[]): Promise<Preview> {
  for (const provider of providers) {
    context.signal.throwIfAborted();
    let preview: Preview | undefined;
    try {
      preview = await provider.resolve(context);
    } catch {
      context.signal.throwIfAborted();
      continue;
    }
    context.signal.throwIfAborted();
    if (preview) return preview;
  }
  return { title: context.name || context.url.host || "Link", text: "Preview unavailable. Follow the link to open the destination." };
}

export function describeLink(link: Element, signal: AbortSignal, read: ReadExcerpt, nativeTitle?: string | null): LinkContext | undefined {
  const raw = link.getAttribute("href") ?? link.getAttribute("xlink:href") ?? "";
  const url = linkUrl(raw, link.baseURI);
  if (!url) return;
  const page = new URL(link.ownerDocument.URL);
  const label = shortText(link.getAttribute("data-preview-title") || link.getAttribute("aria-label") || readableText(link, 110)
    || link.querySelector("img")?.alt || link.getAttribute("alt") || nativeTitle || "", 110);
  const [fragment, directives] = url.hash.slice(1).split(":~:");
  return { link, raw, url, page, path: url.pathname.replace(/\/index\.html?$/i, "/"), id: decode(fragment),
    directives, name: /^(?:[a-z][\w+.-]*:|[/?#])/i.test(label) ? "" : label, local: url.origin === page.origin, signal, read };
}
