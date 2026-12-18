import { describeLink, createExcerptReader, resolveLink, type LinkProvider, type ReadExcerpt } from "./links";
import { isExcerpt, ordered } from "./model";
import { renderEmbed, type EmbedRenderer } from "./embeds";

const providers = ordered(import.meta.glob<LinkProvider>("./types/*/link.ts", { eager: true, import: "default" }));
const modules = import.meta.glob<EmbedRenderer>("./types/*/embed.ts", { import: "default" });
const embeds = new Map(Object.keys(modules).sort().map(path => [path.split("/").at(-2)!, modules[path]]));

interface CardContent {
  title: HTMLElement; excerpt: HTMLElement; media: HTMLElement; detail: HTMLElement;
}

export type PreviewPresenter = (link: Element, signal: AbortSignal, nativeTitle: string | null) => Promise<void>;

export function createPreviewPresenter(card: CardContent): PreviewPresenter {
  // A newly navigated document gets a fresh cache, including after an edition changes.
  const read = createExcerptReader((url, options) => fetch(url, options), card.title.ownerDocument.location.origin);
  return (link, signal, nativeTitle) => showLinkPreview(link, signal, nativeTitle, card, read);
}

async function showLinkPreview(link: Element, signal: AbortSignal, nativeTitle: string | null, card: CardContent, read: ReadExcerpt) {
  signal.throwIfAborted();
  const context = describeLink(link, signal, read, nativeTitle);
  const preview = context ? await resolveLink(context, providers) : { title: "Link", text: "This address could not be read." };
  signal.throwIfAborted();
  const excerpt = isExcerpt(preview);
  card.excerpt.classList.toggle("reader-prose", excerpt && context?.local && context.path.startsWith("/notes/"));
  if (excerpt) {
    card.title.innerHTML = preview.titleHtml;
    card.excerpt.innerHTML = preview.html;
  } else {
    card.title.textContent = preview.title;
    card.excerpt.textContent = preview.text;
  }
  card.detail.textContent = preview.detail ?? "";
  const element = await renderEmbed(preview, embeds, {
    document: link.ownerDocument, baseUrl: typeof preview.baseUrl === "string" ? preview.baseUrl : link.baseURI, signal,
    failed(message) {
      if (signal.aborted) return;
      card.media.hidden = true;
      card.detail.textContent = [preview.detail, message].filter(Boolean).join(" · ");
    },
  });
  if (element && !signal.aborted) {
    card.media.replaceChildren(element);
    card.media.hidden = false;
  }
}
