// Limit suggestions to vocabulary from the site's own headings. A transposed
// pair of letters counts as a single typo, as does adding or omitting a letter.
function oneTypo(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 1 || a === b) return false;
  let i = 0;
  while (a[i] === b[i]) i++;
  if (a.length > b.length) return a.slice(i + 1) === b.slice(i);
  if (a.length < b.length) return a.slice(i) === b.slice(i + 1);
  return a.slice(i + 1) === b.slice(i + 1)
    || (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
}

export function vocabulary(titles: string[], passages: string[] = []) {
  const counts = new Map<string, number>();
  for (const title of titles) {
    for (const word of title.toLowerCase().match(/\p{L}{4,}/gu) ?? []) {
      counts.set(word, (counts.get(word) ?? 0) + 1);
    }
  }
  const headings = [...counts.keys()].sort((a, b) => counts.get(b)! - counts.get(a)!);
  // Pagefind can return a shorter prefix for a misspelling. Protect genuine
  // manuscript terms and their prefixes even if they never appear in a title.
  const known = new Set(headings);
  for (const text of passages) {
    for (const word of text.toLowerCase().match(/\p{L}{5,}/gu) ?? []) known.add(word);
  }
  return { headings, known: [...known] };
}

export function correctSpelling(query: string, { headings, known }: ReturnType<typeof vocabulary>) {
  const parts = query.toLowerCase().split(/\s+/);
  const index = parts.findIndex(word => /^\p{L}{5,}$/u.test(word) && !known.some(term => term.startsWith(word)));
  if (index < 0) return;
  const correction = headings.find(word => oneTypo(word, parts[index]));
  if (!correction) return;
  parts[index] = correction;
  return parts.join(" ");
}
