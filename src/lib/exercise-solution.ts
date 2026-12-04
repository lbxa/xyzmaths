export function hasSuppliedSolution(markdown: string) {
  return !/^\*Awaiting solution\.\*(?: A solution has not yet been supplied\.)?$/.test(markdown.trim());
}

export function inlineSolutionMarkdown(markdown: string) {
  const body = markdown.trim();
  return hasSuppliedSolution(body)
    ? `<details>\n<summary>Solution</summary>\n\n${body}\n\n</details>`
    : body;
}
