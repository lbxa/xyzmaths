import { correctSpelling, type vocabulary } from "./spelling";
import { excerptLength, type PreviewMatch } from "./preview";

export interface Destination {
  url: string;
  title: string;
  collection: string;
  context?: string;
  excerpt?: string;
  headingMatch?: boolean;
  preview?: PreviewMatch;
}

interface Passage {
  url: string;
  excerpt: string;
  locations: number[];
  anchor?: { location: number };
}

interface Fragment extends Passage {
  meta: { title: string; context: string; preview?: string };
  anchors: { location: number }[];
  filters: { collection: string[] };
  sub_results: Passage[];
}

interface Result {
  id: string;
  data(): Promise<Fragment>;
}

interface SearchIndex {
  search(query: string, options: { filters: Record<string, string> }): Promise<{ results: Result[] }>;
}

export interface Filters {
  collection: string;
  titlesOnly: boolean;
  exact: boolean;
}

const engines = new Map<string, Promise<SearchIndex>>();

function loadIndex(basePath: string): Promise<SearchIndex> {
  const cached = engines.get(basePath);
  if (cached) return cached;
  // Astro emits these modules as static assets after the client bundle is built.
  const path = "/pagefind/pagefind.js";
  const engine = import(/* @vite-ignore */ path).then(async ({ createInstance }) => {
    const index = createInstance({ basePath, baseUrl: "/", excerptLength, excerptEllipsis: "…" });
    await index.init();
    return index;
  }).catch(error => {
    engines.delete(basePath);
    throw error;
  });
  engines.set(basePath, engine);
  return engine;
}

async function matches(query: string, { collection, titlesOnly, exact }: Filters) {
  const engine = await loadIndex(titlesOnly ? "/pagefind/titles/" : "/pagefind/");
  const filters: Record<string, string> = collection ? { collection } : {};
  const term = query.replace(/[“”]/g, '"').replace(/\s+/g, " ").trim();
  const words = term.replace(/[–—-]/g, " ");
  const quoted = /^".+"$/.test(term);
  const phrase = quoted ? term : '"' + term + '"';
  if (exact || quoted) {
    const strict = await engine.search(phrase, { filters });
    if (strict.results.length || words === term) return strict.results;
    return (await engine.search(phrase.replace(/[–—-]/g, " "), { filters })).results;
  }
  if (!words.includes(" ")) return (await engine.search(term, { filters })).results;
  // A copied sentence should beat a loose match on the same words. Leave
  // the remaining results in Pagefind order for prefixes and inflections.
  const [direct, loose] = await Promise.all([engine.search(phrase, { filters }), engine.search(words, { filters })]);
  // Pagefind's exact results can be in document order. Preserve relevance
  // within the exact matches as well as within the remaining results.
  const matches = new Map(direct.results.map(result => [result.id, result]));
  const ranked = loose.results.filter(result => matches.has(result.id)).map(result => matches.get(result.id)!);
  const remaining = loose.results.filter(result => !matches.has(result.id));
  for (const result of ranked) matches.delete(result.id);
  return [...ranked, ...matches.values(), ...remaining];
}

let dictionary: Promise<ReturnType<typeof vocabulary>> | undefined;

async function suggest(query: string) {
  // Leave quoted searches, notation, and copied sentences alone.
  if (!/^\p{L}+(?:\s+\p{L}+){0,3}$/u.test(query) || !/\p{L}{5}/u.test(query)) return;
  try {
    dictionary ??= fetch("/pagefind/words.json").then(response => response.json());
    return correctSpelling(query, await dictionary);
  } catch {
    dictionary = undefined;
  }
}

export async function search(query: string, filters: Filters) {
  const [results, correction] = await Promise.all([matches(query, filters), filters.exact ? undefined : suggest(query)]);
  if (!correction) return { results, correction };
  const alternatives = await matches(correction, filters);
  return alternatives.length ? { results: alternatives, correction } : { results, correction: undefined };
}

function normalized(text: string) {
  return text.normalize("NFD").toLowerCase().replace(/\p{M}/gu, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

function withoutTitle(excerpt: string, title: string) {
  const plain = excerpt.replaceAll(/<\/?mark>/g, "");
  const heading = title.replace(/[–—-]/g, " ").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  if (!plain.startsWith(heading)) return excerpt;
  const words = heading.split(/\s+/).length;
  return excerpt.split(" ").slice(words).join(" ").replace(/^\.\s*/, "");
}

export async function destination(result: Result, query: string): Promise<Destination> {
  const data = await result.data();
  const { title, context } = data.meta;
  const term = normalized(query);
  const headingMatch = Boolean(term && normalized(title).includes(term));
  const best = data.sub_results.reduce<Passage | undefined>((best, part) =>
    !best || part.locations.length > best.locations.length ? part : best, undefined);
  const url = headingMatch ? data.url : best?.url ?? data.url;
  const excerpt = url === data.url ? withoutTitle(data.excerpt, title) : best!.excerpt;
  const start = headingMatch ? undefined : best?.anchor?.location;
  const preview = data.meta.preview ? {
    key: data.meta.preview,
    locations: headingMatch ? [] : best?.locations ?? data.locations,
    start,
    end: start === undefined ? undefined : data.anchors.find(anchor => anchor.location > start)?.location,
  } : undefined;
  return { url, title, context, collection: data.filters.collection[0], excerpt, headingMatch, preview };
}

export function rankTitles(items: Destination[], query: string) {
  const term = normalized(query);
  function score({ title }: Destination) {
    const words = normalized(title);
    if (!term || !words.includes(term)) return 0;
    if (words === term || normalized(title.replace(/^(Chapter )?[\d.]+\s+/, "")) === term) return 3;
    // A result's name is the part in parentheses after its book number.
    const result = title.match(/^(?:Theorem|Proposition|Lemma|Corollary|Definition|Example) \d+(?:\.\d+)* \((.+)\)$/);
    if (result && normalized(result[1]) === term) return 2;
    return 1;
  }
  return items.sort((a, b) => score(b) - score(a));
}

// Pagefind encodes angle brackets before inserting <mark>. Keep user and
// manuscript text as React text nodes, even when the passage contains code.
export function excerptParts(excerpt: string) {
  return excerpt.split(/<\/?mark>/).map((part, i) => ({
    text: part.replaceAll("&lt;", "<").replaceAll("&gt;", ">"),
    match: i % 2 === 1,
  }));
}
