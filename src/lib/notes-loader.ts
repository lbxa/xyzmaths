import type { Loader } from "astro/loaders";
import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ExerciseSolution from "../components/ExerciseSolution";
import publishedPages from "../data/published-page-numbers.json";
import { books, type Book } from "./books";
import { inlineSolutionMarkdown } from "./exercise-solution";
import { compareProblems } from "./problem-order";
import { readerLinkStyle } from "./reader-links";
import { sectionExcerpts, type SectionPreview } from "./section-excerpts";
import { createNoteRenderer, marginNoteNumbers, portableMarkdown, readNote } from "./note-markdown.mjs";

const exec = promisify(execFile);

interface ExerciseSource {
  key: string; source: string; number: string; title: string;
  assignment: string | null; question: number | null;
  statementPage: string; solutionPage: string; statement: string; solution: string;
  preview?: SectionPreview;
}
interface Exercise extends ExerciseSource {
  statementMarkdown: string; solutionMarkdown: string;
}
interface Item { id: string; data: Record<string, unknown>; html?: string; body?: string }
type Kind = "pages" | "exercises" | "figures";

async function readIfPresent(path: string) {
  try {
    return await readFile(path);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
  }
}

async function verifiedFiles(directory: string) {
  const stamp = (await readIfPresent(join(directory, "checksums.sha256")))?.toString("utf8");
  if (!stamp) return;
  const outputs = /^# outputs ([a-f0-9]{64})\n/m.exec(stamp);
  if (!outputs) return;
  const inventory = stamp.slice(outputs.index + outputs[0].length);
  if (createHash("sha256").update(inventory).digest("hex") !== outputs[1]) return;
  const files = new Map<string, Buffer>();
  for (const [, digest, path] of inventory.matchAll(/^([a-f0-9]{64})  (.+)$/gm)) {
    const bytes = await readIfPresent(join(directory, path));
    if (!bytes || createHash("sha256").update(bytes).digest("hex") !== digest) return;
    files.set(path, bytes);
  }
  if (files.size) return { files, digest: outputs[1] };
}

function escape(text: string) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function exerciseTitle(ex: Pick<Exercise, "number" | "title">) {
  return `Exercise ${ex.number}` + (ex.title === "Exercise" ? "" : ` (${ex.title})`);
}

function exercisePlacement(ex: Exercise, solution: boolean, origin: string, base: string) {
  const key = escape(ex.key);
  const title = exerciseTitle(ex);
  const label = `<header><strong>${escape(title)}</strong></header>`;
  const original = `${base}${ex.statementPage}/#ex:${ex.key}`;
  const appendixPage = `${base}${ex.solutionPage}/`;
  if (solution) {
    const restatement = ex.statement.replace(/(\s(?:id="|href="#))([^"]+)"/g, '$1restated-$2"');
    return {
      html: `<section class="exercise" id="sol:${key}">${label}${restatement}<p><a class="${readerLinkStyle}" href="${escape(original)}">Original exercise</a></p><div class="solution">${ex.solution}</div></section>`,
      markdown: `**${title}**\n\n${ex.statementMarkdown.trimEnd()}\n\n[Original exercise](${origin}${original})\n\n${ex.solutionMarkdown.trimEnd()}`,
    };
  }
  return {
    get html() {
      const disclosure = renderToStaticMarkup(createElement(ExerciseSolution, { exercise: ex, appendixPage }));
      return `<section class="exercise" id="ex:${key}">${label}${ex.statement}${disclosure}</section>`;
    },
    markdown: `**${title}**\n\n${ex.statementMarkdown.trimEnd()}\n\n${inlineSolutionMarkdown(ex.solutionMarkdown)}`,
  };
}

function collections(files: Map<string, Buffer>, origin: string, base: string): Record<Kind, Item[]> {
  const pages: (Item & { body: string })[] = [];
  const figures: Item[] = [];
  const exercises = new Map<string, ExerciseSource>();
  const renderExercise = createNoteRenderer({ linkParagraphs: false });
  const renderPage = createNoteRenderer();
  for (const [path, bytes] of files) {
    if (path.startsWith("figures/")) {
      const content = bytes.toString(path.endsWith(".svg") ? "utf8" : "base64");
      const asset = path.slice("figures/".length);
      figures.push({ id: asset, data: { asset, content } });
    } else if (path.startsWith("pages/") && path.endsWith(".md")) {
      const { attrs, markdown } = readNote(path, bytes.toString("utf8"));
      const pagePath = path.slice("pages/".length, -".md".length);
      pages.push({
        id: pagePath,
        data: {
          path: pagePath, title: attrs.title, group: attrs.group, order: Number(attrs.order),
          part: attrs.part, chapter: attrs.chapter, printPage: attrs.page, outline: attrs.outline ?? [],
        },
        body: markdown,
      });
    } else if (path.endsWith("/statement.md")) {
      const { attrs, markdown } = readNote(path, bytes.toString("utf8"));
      const solution = files.get(path.replace(/statement\.md$/, "solution.md"))?.toString("utf8");
      if (!solution || exercises.has(attrs.key)) throw new Error(`Invalid exercise pair in ${path}`);
      exercises.set(attrs.key, {
        key: attrs.key, source: attrs.source, title: attrs.title, number: attrs.number,
        assignment: attrs.assignment ?? null, question: attrs.question ? Number(attrs.question) : null,
        statementPage: attrs["statement-page"], solutionPage: attrs["solution-page"],
        statement: markdown, solution,
        preview: sectionExcerpts(markdown, exerciseTitle({ number: attrs.number, title: attrs.title }))[""],
      });
    }
  }
  // A solution appears in three different reading orders. Only fragments
  // without notes can reuse the same rendering across all three.
  const shared = new Map<string, Exercise>();
  function placeExercise(ex: ExerciseSource, noteNumber: ReturnType<typeof marginNoteNumbers>) {
    const saved = shared.get(ex.key);
    if (saved) return saved;
    const result = {
      ...ex,
      statement: renderExercise(ex.statement, undefined, noteNumber),
      solution: renderExercise(ex.solution, undefined, noteNumber),
      statementMarkdown: portableMarkdown(ex.statement, origin + base + ex.statementPage + "/", undefined, noteNumber),
      solutionMarkdown: portableMarkdown(ex.solution, origin + base + ex.solutionPage + "/", undefined, noteNumber),
    };
    if (!ex.statement.includes("[^") && !ex.solution.includes("[^")) shared.set(ex.key, result);
    return result;
  }
  for (const page of pages) {
    page.data.previews = sectionExcerpts(page.body, String(page.data.title), exercises);
    const noteNumber = marginNoteNumbers();
    const placed = new Map<string, ReturnType<typeof exercisePlacement>>();
    function placement(kind: string, key: string) {
      const saved = placed.get(key);
      if (saved) return saved;
      const exercise = exercises.get(key);
      if (!exercise) throw new Error(`Missing exercise ${key} in ${page.id}`);
      const result = exercisePlacement(placeExercise(exercise, noteNumber), kind === "solution", origin, base);
      placed.set(key, result);
      return result;
    }
    page.html = renderPage(page.body, placement, noteNumber);
    page.body = portableMarkdown(page.body, origin + base + page.id + "/", placement, noteNumber);
  }
  const problemNoteNumber = marginNoteNumbers();
  return {
    pages, figures,
    exercises: [...exercises.values()].sort(compareProblems).map(ex => {
      const { statement, statementMarkdown, ...data } = placeExercise(ex, problemNoteNumber);
      return { id: data.key, data, html: statement, body: statementMarkdown };
    }),
  };
}

// Each book's three collections share the same verified manuscript snapshot.
interface Snapshot {
  digest: string;
  records: () => Record<Kind, Item[]>;
}
const pending = new Map<string, Promise<Snapshot | undefined>>();
const reported = new WeakSet<Error>();

function loadBook(root: string, origin: string, book: Book, cachedOnly: boolean) {
  const directory = join(root, "src/generated/notes", book.slug);
  const key = JSON.stringify([directory, origin, cachedOnly]);
  const current = pending.get(key);
  if (current) return current;
  const read = (async () => {
    for (let attempt = 0; attempt < 2; attempt++) {
      if (!cachedOnly) {
        await exec("python3", ["-B", "scripts/web-notes/build.py", "--book", book.slug], { cwd: root });
      }
      const snapshot = await verifiedFiles(directory);
      if (snapshot) {
        // The initial background check and our own manifest write often find identical output.
        let records: Record<Kind, Item[]> | undefined;
        return {
          digest: snapshot.digest,
          records: () => records ??= collections(snapshot.files, origin, book.href),
        };
      }
      if (cachedOnly) return;
      // Another process published while this loader was reading. Reopen the new inventory.
    }
    throw new Error(`${book.title} fragments changed during both reads.`);
  })().finally(() => pending.delete(key));
  pending.set(key, read);
  return read;
}

export function notesLoader(kind: Kind): Loader {
  return {
    name: `book-${kind}`,
    async load({ config, store, parseData, generateDigest, watcher, logger }) {
      const root = fileURLToPath(config.root);
      const origin = config.site ? new URL(config.site).origin : "";
      const digests = new Map<string, string>();
      async function sync(book: Book, cachedOnly = false) {
        const snapshot = await loadBook(root, origin, book, cachedOnly);
        if (!snapshot) {
          if (kind === "pages") logger.warn(`Waiting for a verified ${book.title} export.`);
          return;
        }
        if (digests.get(book.slug) === snapshot.digest) return;
        const prefix = book.slug + "/";
        const records = snapshot.records()[kind];
        // Dev serves the local PDF. Release builds can paginate differently.
        const printPages: Record<string, string> | undefined = !watcher && kind === "pages"
          ? publishedPages.find(entry => entry.book === book.slug && entry.outputs === snapshot.digest)?.pages
          : undefined;
        const entries = await Promise.all(records.map(async item => {
          const id = prefix + item.id;
          const page = printPages?.[item.id];
          const data = { ...item.data, book: book.slug, ...(page && { printPage: page }) };
          const { html, body } = item;
          return {
            id, data: await parseData({ id, data }), digest: generateDigest({ data, html, body }), body,
            ...(html === undefined ? {} : { rendered: { html } }),
          };
        }));
        const stale = new Set(store.keys().filter(id => id.startsWith(prefix)));
        for (const entry of entries) {
          stale.delete(entry.id);
          if (store.get(entry.id)?.digest !== entry.digest) store.set(entry);
        }
        for (const id of stale) store.delete(id);
        digests.set(book.slug, snapshot.digest);
      }
      // Astro waits for this load before listening. A TeX conversion can outlast
      // the background launch timeout. Only dev has a watcher to refresh later.
      await Promise.all(books.map(book => sync(book, !!watcher)));
      // Clear entries from the old single-book store and any book removed from the catalogue.
      const prefixes = books.map(book => book.slug + "/");
      for (const id of store.keys()) {
        if (!prefixes.some(prefix => id.startsWith(prefix))) store.delete(id);
      }
      if (!watcher) return;
      watcher.add([join(root, "scripts/web-notes"), join(root, "package.json")]);
      const watched = books.map(book => {
        const directory = `books/${book.slug}/`;
        const inventory = `src/generated/notes/${book.slug}/checksums.sha256`;
        watcher.add([join(root, directory), join(root, inventory)]);
        let timer: ReturnType<typeof setTimeout>;
        let running = false;
        let requested = false;
        function schedule() {
          // A burst of saves during a long conversion needs just one follow-up.
          requested = true;
          if (running) return;
          clearTimeout(timer);
          timer = setTimeout(async () => {
            running = true;
            requested = false;
            try {
              await sync(book);
            } catch (error) {
              // All three collections receive the same rejected conversion.
              if (error instanceof Error && reported.has(error)) return;
              if (error instanceof Error) reported.add(error);
              logger.error(`${book.title} could not refresh. Keeping the last verified edition.\n${error}`);
            } finally {
              running = false;
              if (requested) schedule();
            }
          }, 150);
        }
        return { directory, inventory, schedule };
      });
      watcher.on("all", (event, path) => {
        if (!["add", "change", "unlink"].includes(event)) return;
        const file = relative(root, path).replaceAll("\\", "/");
        const shared = file === "package.json" || /^scripts\/web-notes\/(?:[^/]+\.py|math\.mjs|figures\.tex)$/.test(file);
        const source = !/\/(build|images|output|\.git)\//.test(file) &&
          (/\.(tex|bib|bbx|cbx|cls|sty|svg|png|jpe?g|webp)$/.test(file) ||
           (file.includes("/figures/") && file.endsWith(".pdf")));
        for (const { directory, inventory, schedule } of watched) {
          if (shared || file === inventory || (source && file.startsWith(directory))) schedule();
        }
      });
      // Include edits made while the server was stopped or loading the snapshots.
      for (const { schedule } of watched) schedule();
    },
  };
}
