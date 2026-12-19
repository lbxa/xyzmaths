import assert from "node:assert/strict";
import { test } from "node:test";
import { createNoteRenderer } from "../src/lib/note-markdown.mjs";
import { matchedBlocks } from "../src/lib/search/preview";
import { indexDocument, searchSections, typesetSection } from "../src/lib/search/sections";
import { correctSpelling, vocabulary } from "../src/lib/search/spelling";

const page = { title: "Chapter", collection: "Book", url: "/chapter/" };

test("search links survive unrelated insertions and distinguish repeated passages", () => {
  const render = createNoteRenderer();
  const chapter = '## Named {id="named"}\n\nSome prose.\n\nSome prose.\n\n## Unlabelled\n\nMore prose.';
  const [, named, unlabelled] = searchSections(page, render(chapter));
  assert.equal(named.url, "/chapter/#named");
  assert.match(unlabelled.url, /^\/chapter\/#heading-/);
  assert.match(named.passages[0].id!, /^passage-/);
  assert.notEqual(named.passages[0].id, named.passages[1].id);
  assert.deepEqual(searchSections(page, render("Another paragraph.\n\n" + chapter)).slice(1), [named, unlabelled]);
});

test("a proof belongs to its result and formula text occurs once", () => {
  const equation = createNoteRenderer()("$\\frac{1}{1+x^2}$");
  const [chapter, theorem] = searchSections(page,
    '<div class="result" id="thm"><p><strong>Theorem 1.</strong> Consider</p>' + equation + '</div>' +
    '<div class="proof"><p>Its proof.</p></div><p id="after">Next paragraph.</p>');
  assert.equal(theorem.title, "Theorem 1");
  assert.equal(theorem.url, "/chapter/#thm");
  assert.deepEqual(theorem.passages.map(p => p.text), ["Consider 1/(1+x^2)", "Its proof."]);
  assert.doesNotMatch(indexDocument(theorem).content, /<math|annotation/);
  const statement = typesetSection(theorem)!.blocks[0];
  assert.match(JSON.stringify(statement.words), /<mfrac>/);
  assert.deepEqual(chapter.passages, [{ id: "after", text: "Next paragraph." }]);
});

test("math previews keep multi-word formulas whole and highlight the right passage", () => {
  const render = createNoteRenderer();
  const [chapter] = searchSections(page, render(
    "First paragraph.\n\nIf $\\limsup_{n\\to\\infty}a_n<1$, use the majorant $\\sum \\rho^n$.\n\nNext paragraph."));
  const preview = typesetSection(chapter)!;
  const start = preview.blocks[1].start;
  const end = preview.blocks[2].start;
  const at = start + chapter.passages[1].text.split(" ").indexOf("majorant");
  const blocks = matchedBlocks(preview, { key: "test", start, end, locations: [start + 2, at] });
  assert.equal(blocks.length, 1);
  const hits = blocks[0].words.filter(w => w.highlighted);
  assert.equal(hits.length, 2);
  const limit = hits[0].word;
  assert.ok(typeof limit !== "string" && limit.length > 1);
  assert.match(limit.html, /<msub>/);
  assert.match(limit.html, /&lt;/);
  assert.ok(limit.html.endsWith(","));
  assert.equal(hits[1].word, "majorant");
});

test("typeset titles and clipped excerpts preserve notation and escape adjacent prose", () => {
  const [, section] = searchSections(page, createNoteRenderer()(
    "## The $p$-series\n\n" + "before ".repeat(100) + "&lt;$p^2$&gt; target " + "after ".repeat(100)));
  const preview = typesetSection(section)!;
  assert.match(preview.titleHtml!, /<math /);
  const at = preview.blocks[0].start + 101;
  const [{ words }] = matchedBlocks(preview, { key: "test", locations: [at] });
  assert.equal(words[0].word, "…");
  assert.equal(words.at(-1)?.word, "…");
  assert.equal(words.find(w => w.highlighted)?.word, "target");
  const formula = words.map(w => w.word).find(w => typeof w !== "string");
  assert.ok(formula && formula.html.includes("<msup>") && !formula.html.includes("<<span"));
});

test("search avoids duplicate exercise statements and folded solutions", () => {
  const [, exercise, solution] = searchSections(page,
    '<section class="exercise" id="ex:a"><h3>Exercise 1</h3><p>Question</p><details>Answer</details></section>' +
    '<section class="exercise" id="sol:a"><h3>Exercise 1</h3><p>Question</p><div class="solution">Answer</div></section>');
  assert.deepEqual(exercise.passages, [{ id: undefined, text: "Question" }]);
  assert.deepEqual(solution.passages, [{ id: undefined, text: "Answer" }]);
  assert.equal(solution.url, "/chapter/#sol:a");
});

test("spelling fallback corrects one edit in a heading term and leaves known words alone", () => {
  const words = vocabulary(["Uniform continuity", "Continuity at a point", "Rank and nullity"]);
  for (const term of ["continuty", "conitnuity", "continuityy", "continuety"]) {
    assert.equal(correctSpelling("uniform " + term, words), "uniform continuity");
  }
  assert.equal(correctSpelling("uniform continuity", words), undefined);
  assert.equal(correctSpelling("uniform continuit", words), undefined);
  assert.equal(correctSpelling("points", vocabulary(["Point"], ["Two points."])), undefined);
  assert.equal(correctSpelling("content", words), undefined);
});
