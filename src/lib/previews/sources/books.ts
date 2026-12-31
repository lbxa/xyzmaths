import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ExerciseSolution from "../../../components/ExerciseSolution";
import { getBookOverview, getBookProblemSets, problemSetsTitle } from "../../book-contents";
import { books } from "../../books";
import { handoutInfo } from "../../handouts";
import { makeSectionPreview } from "../../section-excerpts";
import type { PreviewSource } from "../catalog";
import { textExcerpt } from "../html";
import type { LinkExcerpt } from "../model";

const bookPreviews: PreviewSource = async ({ add, fragments }) => {
  for (const book of books) {
    const [{ groups }, problemSets] = await Promise.all([getBookOverview(book), getBookProblemSets(book)]);
    const problemsPath = book.href + "problems/";
    const chapters = new Map<string, Map<string, LinkExcerpt>>();
    const statements = Map.groupBy(problemSets.flatMap(group => group.problems), ({ entry }) => entry.data.statementPage);
    add(book.href, "", textExcerpt(book.title, book.description));
    add("/books/" + book.slug + "/changelog/", "", textExcerpt(book.title + " changelog", "Changes and contributors for published editions of " + book.title + "."));
    for (const { id, title, entries } of groups) {
      add(book.href, id, textExcerpt(title, entries.map(({ data }) => data.title).slice(0, 3).join(" · ")));
      for (const { data, rendered } of entries) {
        const openings = { ...data.previews };
        for (const { entry } of statements.get(data.path) ?? []) {
          if (entry.data.preview) openings["ex:" + entry.data.key] = entry.data.preview;
        }
        const sections = fragments(rendered?.html ?? "", data.title, openings);
        if (!sections.has("")) {
          const first = sections.values().find(value => value.html);
          sections.set("", first ? { ...first, ...makeSectionPreview(data.title, first.html) }
            : textExcerpt(data.title, "This page currently contains only its heading."));
        }
        chapters.set(data.path, sections);
      }
    }
    add(problemsPath, "", textExcerpt(problemSetsTitle, "Browse exercises from " + book.title + " by problem set, with links to the chapters and solutions."));
    for (const { id, title, problems } of problemSets) {
      const handout = handoutInfo(book, { id, title, problems });
      add(handout.href, "", textExcerpt(title + " · " + handout.topic, handout.description));
      const first = problems[0].entry.data;
      const opening = chapters.get(first.statementPage)?.get("ex:" + first.key);
      if (opening) add(problemsPath, id, { ...opening, ...makeSectionPreview(title, opening.html) });
      for (const { entry, title } of problems) {
        const exercise = entry.data;
        const chapter = chapters.get(exercise.statementPage);
        const anchor = "ex:" + exercise.key;
        if (!chapter?.has(anchor)) throw new Error("Missing exercise target " + book.href + exercise.statementPage + "/#" + anchor);
        add(problemsPath, exercise.key, chapter.get(anchor)!);
        add(handout.href, exercise.key, chapter.get(anchor)!);
        for (const [id, value] of fragments(entry.rendered?.html ?? "", title)) add(problemsPath, id, value);
        // Solution notes have their own numbers in problem set order.
        const solution = renderToStaticMarkup(createElement(ExerciseSolution, {
          exercise, appendixPage: book.href + exercise.solutionPage + "/",
        }));
        for (const [id, value] of fragments(solution, title)) add(problemsPath, id, value);
      }
    }
    for (const [path, sections] of chapters) {
      for (const [id, value] of sections) add(book.href + path + "/", id, value);
    }
  }
};
export default bookPreviews;
