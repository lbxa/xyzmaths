import { sectionExcerpts } from "../../section-excerpts";
import { getWeeklyProblems, problemHref, problemViews } from "../../weekly-problems";
import type { PreviewSource } from "../catalog";
import { textExcerpt } from "../html";

const weekly: PreviewSource = async ({ add, fragments }) => {
  for (const { id, data, body, rendered } of await getWeeklyProblems()) {
    for (const { segment, label } of problemViews) {
      const path = problemHref(id, segment);
      const title = segment ? data.title + " · " + label : data.title;
      const markdown = segment === "editorial" ? body : segment === "solution" ? data.solution : data.statement;
      const markup = segment === "editorial" ? rendered?.html : segment === "solution" ? data.solutionHtml : data.statementHtml;
      const openings = sectionExcerpts(markdown ?? "", title);
      openings[""] ??= textExcerpt(title, data.description);
      for (const [id, value] of fragments(markup ?? "", title, openings)) add(path, id, value);
      if (segment && data.referenceCode) {
        add(path, "implementation", textExcerpt("C++ implementation", data.referenceCode.split("\n").slice(0, 4).join("\n")));
      }
    }
  }
};
export default weekly;
