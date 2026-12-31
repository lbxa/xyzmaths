import { getCollection } from "astro:content";
import { books, type Book } from "./books";
import { compareProblems } from "./problem-order";

export interface ContentsEntry {
  kind: "group" | "page" | "section";
  title: string;
  href?: string;
  chapter?: number;
  page?: string;
  children?: ContentsEntry[];
}

export interface HeadingLink extends ContentsEntry {
  href: string;
  children?: HeadingLink[];
}

type Heading = { id: string; title: string; level: number };

export async function getBookPages(book: Book) {
  const pages = await getCollection("bookPages", ({ data }) => data.book === book.slug);
  return pages.sort((a, b) => a.data.order - b.data.order);
}

export async function getBookCounts(book: Book) {
  const [chapters, exercises] = await Promise.all([
    getCollection("bookPages", ({ data }) => data.book === book.slug && data.chapter !== undefined),
    getCollection("bookExercises", ({ data }) => data.book === book.slug),
  ]);
  return {
    chapters: `${chapters.length} chapter${chapters.length === 1 ? "" : "s"}`,
    exercises: `${exercises.length} exercise${exercises.length === 1 ? "" : "s"}`,
  };
}

export function getBookPaths() {
  return books.map(book => ({ params: { book: book.slug }, props: { book } }));
}

export async function getBookPagePaths() {
  const paths = await Promise.all(books.map(async book => {
    const pages = await getBookPages(book);
    return pages.map(entry => ({
      params: { book: book.slug, page: entry.data.path }, props: { book, entry },
    }));
  }));
  return paths.flat();
}

export async function getBookOverview(book: Book) {
  const groups = Array.from(Map.groupBy(await getBookPages(book), ({ data }) => data.group), ([title, entries]) => ({
    id: entries[0].data.path.split("/")[0], title, entries,
    numbered: entries[0].data.chapter !== undefined,
  }));
  // Both editions open with the chapters. The reader sidebar follows print order.
  return {
    groups: [...groups.filter(group => group.numbered), ...groups.filter(group => !group.numbered)],
    firstChapter: groups.find(group => group.numbered)?.entries[0],
  };
}

export const problemSetsTitle = "Problem sets";

export function handoutHref(book: Book, id: string) {
  return `/books/${book.slug}/problems/${id}/`;
}

export async function getBookProblemSets(book: Book) {
  const exercises = await getCollection("bookExercises", ({ data }) => data.book === book.slug);
  exercises.sort((a, b) => compareProblems(a.data, b.data));
  const sets = Map.groupBy(exercises, ({ data }) => data.assignment ?? "lecture");
  return [...sets].map(([id, entries]) => ({
    id,
    title: id === "lecture" ? "Additional exercises" : `Problem Set ${Number(id.slice(2))}`,
    problems: entries.map(entry => {
      const { question, number, title } = entry.data;
      const label = question === null ? `Exercise ${number}` : `Problem ${question}`;
      return { entry, title: title === "Exercise" ? label : `${label} · ${title}` };
    }),
  }));
}

function nestHeadings(headings: Heading[], pageHref: string) {
  const roots: HeadingLink[] = [];
  const ancestors: { level: number; entry: HeadingLink }[] = [];
  for (const { level, id, title } of headings) {
    while (ancestors.length && ancestors[ancestors.length - 1].level >= level) {
      ancestors.pop();
    }
    const entry: HeadingLink = { kind: "section", title, href: pageHref + "#" + id };
    const parent = ancestors.at(-1)?.entry;
    if (parent) {
      parent.children ??= [];
      parent.children.push(entry);
    } else {
      roots.push(entry);
    }
    ancestors.push({ level, entry });
  }
  return roots;
}

export async function getBookContents(book: Book, individualSets = false) {
  const [pages, problemSets] = await Promise.all([getBookPages(book), getBookProblemSets(book)]);
  const groups = new Map<string, ContentsEntry & { children: ContentsEntry[] }>();
  const readingOrder: HeadingLink[] = [];
  for (const { data } of pages) {
    const title = data.part ?? data.group;
    let group = groups.get(title);
    if (!group) {
      group = { kind: "group", title, children: [] };
      if (data.part) group.href = book.href + "#" + data.path.split("/")[0];
      groups.set(title, group);
    }
    const href = book.href + data.path + "/";
    const page: HeadingLink = {
      kind: "page", title: data.title, href, chapter: data.chapter, page: data.printPage,
      children: nestHeadings(data.outline, href),
    };
    group.children.push(page);
    readingOrder.push(page);
  }

  const problemsHref = book.href + "problems/";
  const problems: HeadingLink = {
    kind: "page", title: problemSetsTitle, href: problemsHref,
    children: problemSets.map(({ id, title, problems }) => {
      const page = individualSets ? handoutHref(book, id) : problemsHref;
      return {
        kind: individualSets ? "page" : "section", title, href: individualSets ? page : page + "#" + id,
        children: problems.map(({ entry, title }) => ({ kind: "section", title, href: page + "#" + entry.data.key })),
      };
    }),
  };
  const entries = Array.from(groups.values(), group =>
    !group.href && group.children.length === 1 && group.children[0].title === group.title
      ? group.children[0] : group);
  entries.push(problems);
  readingOrder.push(problems);
  return { entries, readingOrder };
}
