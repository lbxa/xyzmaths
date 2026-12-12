import { books, type Book } from "./books";
import bundledReleases from "../data/published-book-releases.json";

const repository = "lbxa/xyzmaths";
export const repositoryUrl = `https://github.com/${repository}`;
export const releaseCacheSeconds = 300;

interface Release {
  tag_name: string;
  draft: boolean;
  prerelease: boolean;
  body?: string | null;
  published_at: string | null;
  assets: { name: string; state: string; browser_download_url: string }[];
}

let cached: { releases: Release[]; expires: number } | undefined;

async function publicReleases() {
  if (cached && cached.expires > Date.now()) return cached.releases;

  const releases: Release[] = [];
  try {
    const signal = AbortSignal.timeout(5000);
    for (let page = 1; ; page++) {
      const response = await fetch(`https://api.github.com/repos/${repository}/releases?per_page=100&page=${page}`, {
        headers: { Accept: "application/vnd.github+json", "User-Agent": "XYZ-Maths-Books" },
        signal,
      });
      // A private repository has no public release listing.
      if (page === 1 && response.status === 404) break;
      if (!response.ok) throw new Error(`GitHub releases returned HTTP ${response.status}`);
      const batch: Release[] = await response.json();
      releases.push(...batch.filter(release => release && !release.draft && !release.prerelease
        && typeof release.tag_name === "string" && Array.isArray(release.assets)));
      if (!response.headers.get("Link")?.includes('rel="next"')) break;
    }
  } catch {
    // A fresh worker can still serve the published PDFs during a feed outage.
    const releases = cached?.releases ?? bundledReleases;
    cached = { releases, expires: Date.now() + 60_000 };
    return releases;
  }
  cached = { releases, expires: Date.now() + releaseCacheSeconds * 1000 };
  return releases;
}

export async function publishedEditions(book?: Book) {
  const selected = book ? [book] : books;
  const editions = [];
  for (const release of await publicReleases()) {
    const tag = /^(.+)-v([1-9]\d*)$/.exec(release.tag_name);
    if (!tag) continue;
    const editionBook = selected.find(entry => entry.slug === tag[1]);
    if (!editionBook) continue;
    const version = Number(tag[2]);
    const uploaded = new Map(release.assets.filter(item => item?.state === "uploaded" && item.browser_download_url)
      .map(item => [item.name, item.browser_download_url]));
    const asset = editionBook.manuscript.assetStems.map(stem => `${stem}-v${tag[2]}`)
      .find(name => uploaded.has(name + ".pdf"));
    if (asset) editions.push({
      book: editionBook, version, pdf: uploaded.get(asset + ".pdf")!, cover: uploaded.get(asset + ".png"),
      publishedAt: release.published_at,
      href: `${repositoryUrl}/releases/tag/${release.tag_name}`, notes: release.body ?? "",
    });
  }
  if (book) return editions.sort((a, b) => b.version - a.version);
  return editions.sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""));
}

// Only accept complete title images. A proxy can return an HTML error page
// with status 200, or drop the connection partway through a successful fetch.
export async function publishedCover(book: Book, signal: AbortSignal) {
  const [edition] = await publishedEditions(book);
  if (!edition?.cover) return;
  try {
    const image = await fetch(edition.cover, {
      headers: { "User-Agent": "XYZ-Maths-Books" },
      signal: AbortSignal.any([signal, AbortSignal.timeout(5000)]),
    });
    if (image.status !== 200) return;
    const bytes = await image.arrayBuffer();
    if (bytes.byteLength < 45) return;
    const png = new DataView(bytes);
    if (png.getUint32(0) === 0x89504e47 && png.getUint32(4) === 0x0d0a1a0a &&
        png.getUint32(bytes.byteLength - 8) === 0x49454e44 && png.getUint32(bytes.byteLength - 4) === 0xae426082) {
      return bytes;
    }
  } catch {
    // The route falls back to the verified web export.
  }
}

// Read the linked bullets written by prepare-book-release.py. Astro renders their
// labels and bylines as text, so commit subjects cannot introduce page markup.
export function manuscriptChanges(notes: string) {
  const changes = [];
  for (const line of notes.split(/\r?\n/)) {
    const entry = /^- \[((?:\\.|[^\\\]])*)\]\(([^\s)]+)\) by (.+)$/.exec(line);
    if (!entry || !entry[2].startsWith(repositoryUrl + "/commit/")) continue;
    const unescape = (text: string) => text.replace(/\\([\\`*_\[\]<>~|&])/g, "$1");
    changes.push({ subject: unescape(entry[1]), href: entry[2], authors: unescape(entry[3]) });
  }
  return changes;
}
