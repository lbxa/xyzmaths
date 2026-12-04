export type Json = string | number | boolean | null | readonly Json[] | { readonly [key: string]: Json };

// A renderer owns its named field (e.g. "image") and validates its payload.
// Every record has a readable text representation, even for unknown embeds.
interface Fields {
  readonly [field: string]: Json | undefined;
  detail?: string;
  preferredEmbed?: string;
}

export interface LinkExcerpt extends Fields { titleHtml: string; html: string }
export interface TextPreview extends Fields { title: string; text: string }
export type Preview = LinkExcerpt | TextPreview;

export function isObject(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

export function isExcerpt(value: unknown): value is LinkExcerpt {
  return isObject(value) && typeof value.titleHtml === "string" && typeof value.html === "string"
    && (value.detail === undefined || typeof value.detail === "string")
    && (value.preferredEmbed === undefined || typeof value.preferredEmbed === "string");
}

// Lower orders run first. The module path breaks ties across builds and hosts.
export function ordered<T extends { order: number }>(modules: Readonly<Record<string, T>>): T[] {
  return Object.keys(modules).sort().map(path => modules[path]).sort((a, b) => a.order - b.order);
}
