import Toggle from "./Toggle";
import { manuscriptLinkStyles } from "../lib/reader-links";
import { hasSuppliedSolution } from "../lib/exercise-solution";

interface Props {
  exercise: { key: string; number: string; solution: string; solutionMarkdown: string };
  appendixPage: string;
}

export default function ExerciseSolution({ exercise, appendixPage }: Props) {
  const { key, number, solution, solutionMarkdown } = exercise;
  if (!hasSuppliedSolution(solutionMarkdown)) {
    return <div dangerouslySetInnerHTML={{ __html: solution }} />;
  }

  // Give copied figures and footnotes local targets, including their return links.
  const prefix = `inline-${key.replaceAll("&", "&amp;").replaceAll('"', "&quot;")}-`;
  const ids = new Set(Array.from(solution.matchAll(/\sid="([^"]+)"/g), match => match[1]));
  const html = solution.replace(/\s(id|href)="([^"]+)"/g, (attr, name, value: string) => {
    if (name === "id") return ` id="${prefix}${value}"`;
    const target = value.startsWith(appendixPage + "#") ? value.slice(appendixPage.length) : value;
    if (target.startsWith("#") && ids.has(target.slice(1))) return ` href="#${prefix}${target.slice(1)}"`;
    if (value.startsWith("#")) return ` href="${appendixPage}${value}"`;
    return attr;
  });

  return (
    <Toggle summary={<>Solution<span className="sr-only"> to Exercise {number}</span></>}>
      <div className={`solution ${manuscriptLinkStyles}`} dangerouslySetInnerHTML={{ __html: html }} />
    </Toggle>
  );
}
