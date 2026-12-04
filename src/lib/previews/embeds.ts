import type { Preview } from "./model";

export interface EmbedContext {
  document: Document;
  baseUrl: string;
  signal: AbortSignal;
  failed(message: string): void;
}

// Return a detached element after checking the payload. The signal owns any
// requests, observers or listeners attached to it.
export type EmbedRenderer = (payload: unknown, context: EmbedContext) => Element | undefined;
export type EmbedLoaders = ReadonlyMap<string, () => Promise<EmbedRenderer>>;

export async function renderEmbed(preview: Preview, loaders: EmbedLoaders, context: EmbedContext) {
  // A richer variant can keep its original payload as a fallback. Inspect
  // only fields on this record, regardless of how many renderers exist.
  const fields = new Set([preview.preferredEmbed, ...Object.keys(preview)]);
  for (const field of fields) {
    if (!field || !Object.hasOwn(preview, field) || preview[field] == null) continue;
    const load = loaders.get(field);
    if (!load) continue;
    try {
      context.signal.throwIfAborted();
      const render = await load();
      context.signal.throwIfAborted();
      const element = render(preview[field], context);
      if (element) return element;
    } catch {
      context.signal.throwIfAborted();
      continue;
    }
  }
}
