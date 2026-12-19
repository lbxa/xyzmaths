import { books } from "../books";
import type { Destination } from "./client";

const historyKey = "xyzmaths:recent-pages";
type Visit = Destination & { time: number };

export const shortcuts: Destination[] = [
  ...books.map(book => ({ title: book.title, collection: book.title, url: book.href })),
  ...books.map(book => ({ title: "Problem sets", collection: book.title, url: book.href + "problems/" })),
  { title: "Problem of the Week", collection: "Problem of the Week", url: "/pow/" },
  { title: "Whats new", collection: "XYZ Maths", url: "/whats-new/" },
];

function visits(): Visit[] {
  try {
    const entries = JSON.parse(localStorage.getItem(historyKey) || "[]");
    return entries.filter((item: Visit) => typeof item.title === "string" && typeof item.collection === "string"
      && typeof item.url === "string" && item.url.startsWith("/") && new URL(item.url, location.href).origin === location.origin
      && Number.isFinite(item.time));
  } catch {
    return [];
  }
}

export function rememberPage(title: string, url: string) {
  const book = books.find(book => url.startsWith(book.href));
  if (url === "/") return;
  const collection = book?.title ?? (url.startsWith("/pow/") ? "Problem of the Week" : "XYZ Maths");
  if (book) title = title.replace(" · " + book.title, "");
  if (url.endsWith("/solution/")) title += " · Solution";
  if (url.endsWith("/editorial/")) title += " · Editorial";
  const pages = visits().filter(page => page.url !== url);
  pages.unshift({ title, collection, url, time: Date.now() });
  try { localStorage.setItem(historyKey, JSON.stringify(pages.slice(0, 12))); } catch {}
}

export function clearRecent() {
  try { localStorage.removeItem(historyKey); } catch {}
}

export function recentGroups(collection: string) {
  const included = (page: Destination) => !collection || page.collection === collection;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);
  const pages = visits().filter(included);
  const groups = new Map<string, Destination[]>();
  for (const item of pages) {
    const label = item.time >= +today ? "Today" : item.time >= +yesterday ? "Yesterday" : "Earlier";
    if (!groups.has(label)) groups.set(label, []);
    groups.get(label)!.push(item);
  }
  const links = shortcuts.filter(item => included(item) && !pages.some(page => page.url === item.url));
  if (links.length) groups.set("Jump to", links);
  return groups;
}
