import { createHash } from "node:crypto";
import * as pagefind from "pagefind";
import { getBookPages, getBookProblemSets, problemSetsTitle } from "../book-contents";
import { books } from "../books";
import { handoutInfo } from "../handouts";
import { sitePages } from "../site-pages";
import { getWeeklyProblems, problemHref, problemViews } from "../weekly-problems";
import { indexDocument, searchSections, typesetSection, type SearchSection } from "./sections";
import { vocabulary } from "./spelling";

async function* documents(): AsyncGenerator<SearchSection> {
  for (const [url, { title, description }] of Object.entries(sitePages)) {
    const collection = url === "/pow/" ? "Problem of the Week" : "XYZ Maths";
    yield { url, title: url === "/pow/" ? collection : title, collection, passages: [{ text: description }] };
  }
  for (const book of books) {
    const collection = book.title;
    yield { url: book.href, title: book.title, collection, passages: [{ text: book.description }] };
    for (const { data, rendered } of await getBookPages(book)) {
      const url = book.href + data.path + "/";
      yield* searchSections({ url, title: data.title, collection }, rendered!.html);
    }
    const url = book.href + "problems/";
    yield { url, title: problemSetsTitle, collection, passages: [] };
    for (const set of await getBookProblemSets(book)) {
      const { title, problems } = set;
      const { href, topic } = handoutInfo(book, set);
      yield { url: href, title, collection, context: problemSetsTitle, passages: [{ text: topic }] };
      for (const { entry, title: problem } of problems) {
        if (entry.data.question === null) continue;
        yield {
          url: href + "#" + entry.data.key, title: title + " · " + problem,
          collection, context: problemSetsTitle, passages: [{ text: "Exercise " + entry.data.number }],
        };
      }
    }
  }
  for (const { id, data, rendered } of await getWeeklyProblems()) {
    for (const { segment, label } of problemViews) {
      const url = problemHref(id, segment);
      const title = segment ? data.title + " · " + label : data.title;
      const collection = "Problem of the Week";
      const html = segment === "editorial" ? rendered!.html : segment === "solution" ? data.solutionHtml : data.statementHtml;
      const sections = searchSections({ url, title, collection }, html);
      if (!segment) sections[0].passages.push({ text: data.topic + " · " + data.sourceLabel });
      yield* sections;
      if (segment === "editorial" && data.referenceCode) {
        yield { url: url + "#implementation", title: "C++ implementation", context: title, collection,
          passages: [{ text: data.referenceCode }] };
      }
    }
  }
}

async function buildIndex(sections: SearchSection[], previews: Map<SearchSection, string>, titlesOnly: boolean) {
  const { index, errors } = await pagefind.createIndex({ maxFragments: 256 });
  if (!index) throw new Error(errors.join("\n"));
  try {
    for (const section of sections) {
      const document = indexDocument(titlesOnly ? { ...section, passages: [] } : section, previews.get(section));
      const { errors } = await index.addHTMLFile(document);
      if (errors.length) throw new Error(section.url + " " + errors.join("\n"));
    }
    const result = await index.getFiles();
    if (result.errors.length) throw new Error(result.errors.join("\n"));
    return result.files.filter(file => !file.path.includes("ui.") && !file.path.startsWith("pagefind-highlight."))
      .map(({ path, content }) => ({ path: titlesOnly ? "titles/" + path : path, content }));
  } finally {
    await index.deleteIndex();
  }
}

export async function searchFiles() {
  // A separate, lazy title index keeps title-only searches complete without
  // downloading every possible body match to filter it in the browser.
  const sections = await Array.fromAsync(documents());
  // Keep the typeset content out of Pagefind's result batches. Only the active
  // desktop preview needs the MathML for its section.
  const previews = new Map<SearchSection, string>();
  const files = new Map<string, Uint8Array>();
  for (const section of sections) {
    const preview = typesetSection(section);
    if (!preview) continue;
    const content = new TextEncoder().encode(JSON.stringify(preview));
    const key = createHash("sha256").update(content).digest("hex").slice(0, 20);
    previews.set(section, key);
    files.set("previews/" + key + ".json", content);
  }
  const [all, titles] = await Promise.all([buildIndex(sections, previews, false), buildIndex(sections, previews, true)]);
  const words = vocabulary(sections.map(section => section.title), sections.flatMap(section => section.passages.map(p => p.text)));
  files.set("words.json", new TextEncoder().encode(JSON.stringify(words)));
  return [...all, ...titles, ...Array.from(files, ([path, content]) => ({ path, content }))];
}
