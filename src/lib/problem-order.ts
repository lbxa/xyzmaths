interface ProblemOrder {
  assignment: string | null;
  question: number | null;
  number: string;
}

// The contents and margin notes must follow the same handout order.
// Additional exercises come last, in their order in the book.
export function compareProblems(a: ProblemOrder, b: ProblemOrder) {
  if (a.assignment !== b.assignment) {
    if (a.assignment === null) return 1;
    if (b.assignment === null) return -1;
    return a.assignment.localeCompare(b.assignment);
  }
  return a.assignment === null
    ? a.number.localeCompare(b.number, "en", { numeric: true })
    : (a.question ?? 0) - (b.question ?? 0);
}
