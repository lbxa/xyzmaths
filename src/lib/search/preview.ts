export type PreviewWord = string | { html: string; length: number };

export interface TypesetSection {
  titleHtml?: string;
  blocks: { start: number; words: PreviewWord[] }[];
  end: number;
}

export interface PreviewMatch {
  key: string;
  locations: number[];
  start?: number;
  end?: number;
}

export const excerptLength = 90;

// Keep a whole formula when a match or the excerpt boundary falls inside it.
export function matchedBlocks(section: TypesetSection, match: PreviewMatch) {
  const hits = new Set(match.locations);
  const from = match.start ?? section.blocks[0]?.start ?? 0;
  const to = match.end ?? section.end;
  const first = match.locations.find(at => at >= from && at < to) ?? from;
  const start = Math.max(from, Math.min(first - Math.floor(excerptLength / 3), to - excerptLength));
  const end = Math.min(to, start + excerptLength);
  const blocks = section.blocks.flatMap((block, index) => {
    if (block.start >= end || (section.blocks[index + 1]?.start ?? section.end) <= start) return [];
    let at = block.start;
    const words = [];
    for (const word of block.words) {
      if (at >= end) break;
      const next = at + (typeof word === "string" ? 1 : word.length);
      if (next > start) {
        const highlighted = hits.has(at) || (next > at + 1 && match.locations.some(i => i > at && i < next));
        words.push({ word, highlighted });
      }
      at = next;
    }
    return words.length ? [{ start: block.start, words }] : [];
  });
  if (start > from) blocks[0]?.words.unshift({ word: "…", highlighted: false });
  if (end < to) blocks.at(-1)?.words.push({ word: "…", highlighted: false });
  return blocks;
}

export async function readTypesetSection(key: string, signal: AbortSignal): Promise<TypesetSection | undefined> {
  if (!/^[a-f0-9]{20}$/.test(key)) return;
  const response = await fetch("/pagefind/previews/" + key + ".json", { signal, mode: "same-origin", redirect: "error" });
  if (!response.ok || !response.headers.get("content-type")?.includes("json")) return;
  const section: TypesetSection = await response.json();
  if (Array.isArray(section.blocks) && Number.isInteger(section.end)) return section;
}
