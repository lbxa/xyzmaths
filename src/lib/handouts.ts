import { books, type Book } from "./books";
import { getBookProblemSets, handoutHref } from "./book-contents";
import { hasSuppliedSolution, inlineSolutionMarkdown } from "./exercise-solution";

type ProblemSet = Awaited<ReturnType<typeof getBookProblemSets>>[number];

const topics: Record<string, Record<string, string>> = {
  "linear-algebra": {
    ps01: "Span and linear independence",
    ps02: "Matrix products and inverses",
    ps03: "Change of basis and matrix powers",
    ps04: "Kernel, image and rank–nullity",
    ps05: "Multilinear forms and determinants",
    ps06: "Eigenvalues and eigenvectors",
    ps07: "Inner products and Cauchy–Schwarz",
    ps08: "Adjoints and Hermitian matrices",
    ps09: "Orthogonal maps and the spectral theorem",
    lecture: "Linear maps and orthogonality",
  },
  "maths-analysis": {
    ps01: "Sets, bijections and cardinality",
    ps02: "Nested intervals and limits",
    ps03: "Dedekind cuts and limit points",
    ps04: "Series and convergence tests",
    ps05: "Continuity and uniform convergence",
    ps06: "Exponentials, logarithms and limits",
    ps07: "Derivatives and limits",
    ps08: "Taylor series and convexity",
    ps09: "Riemann sums and integrals",
    ps10: "Integration and variable limits",
    ps11: "Improper integrals and convergence",
    ps12: "Fourier series and metric spaces",
    ps13: "Equivalent metrics and norms",
  },
};

export function handoutInfo(book: Book, { id, title, problems }: ProblemSet) {
  const topic = topics[book.slug]?.[id] ?? problems[0].entry.data.title;
  const count = problems.length;
  const solved = problems.filter(({ entry }) => hasSuppliedSolution(entry.data.solutionMarkdown)).length;
  const solutions = solved ? ` and ${solved} worked solution${solved === 1 ? "" : "s"}` : "";
  return {
    href: handoutHref(book, id),
    topic,
    description: `${topic} · ${book.title}, ${title}. Work through ${count} exercises with links to the relevant chapters${solutions}.`,
  };
}

export async function getHandoutPaths() {
  const groups = await Promise.all(books.map(async book => {
    const sets = await getBookProblemSets(book);
    return sets.map(set => ({ params: { slug: book.slug, set: set.id }, props: { book, set } }));
  }));
  return groups.flat();
}

export function setMarkdown(bookURL: string, { title, problems }: ProblemSet) {
  const items = problems.map(({ title, entry }) => {
    const { key, number, statementPage } = entry.data;
    const chapterLink = `[Exercise ${number} in the chapter](${bookURL}${statementPage}/#ex:${key})`;
    return [`**${title}**`, entry.body!.trimEnd(), inlineSolutionMarkdown(entry.data.solutionMarkdown),
      chapterLink].join("\n\n");
  });
  return [`## ${title}`, ...items].join("\n\n");
}
