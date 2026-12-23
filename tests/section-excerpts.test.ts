import assert from "node:assert/strict";
import { test } from "node:test";
import { sectionExcerpts } from "../src/lib/section-excerpts";
import { fragmentExcerpts } from "../src/lib/previews/fragments";
import bibliography from "../src/lib/previews/types/bibliography/fragment";
import figure from "../src/lib/previews/types/image/fragment";
import result from "../src/lib/previews/types/result/fragment";
import table from "../src/lib/previews/types/table/fragment";
import exercise from "../src/lib/previews/types/exercise/fragment";
import { previewPath } from "../src/lib/link-preview-path";

test("section openings follow the heading hierarchy and stay inside their section", () => {
  const previews = sectionExcerpts(`
## Parent {id="parent"}
### Child {id="child"}

:anchor[]{id="sec:alias"}

:::figure
A portrait caption.
:::

The opening [passage](https://example.org) with $x^2$.

## Empty {id="empty"}
## Notes only {id="note"}

:::notes
[^1]: The only passage in this section.
:::
`, "Chapter");
  assert.equal(previews.parent.html, previews.child.html);
  assert.deepEqual(previews["sec:alias"], previews.child);
  assert.match(previews.child.html, /The opening passage with/);
  assert.match(previews.child.html, /<math/);
  assert.doesNotMatch(previews.child.html, /href=/);
  assert.equal(previews.empty, undefined);
  assert.equal(previews.note.html, "The only passage in this section.");
});

test("fragment filenames distinguish literal escapes, Unicode and slashes", () => {
  const values = ["a/b", "a~2Fb", "a%2Fb", "a:b", "a?b", "a#b", "α"];
  const paths = values.map(id => previewPath("/notes/book/", id));
  assert.equal(new Set(paths).size, values.length);
  assert.ok(paths.every(path => /^notes\/book\/id-[^/%?#]+$/.test(path)));
  assert.equal(previewPath("/"), "page");
  assert.equal(previewPath("/notes/book"), previewPath("/notes/book/"));
});

test("figures, numbered results, citations and tables preview their own content", () => {
  const fragments = fragmentExcerpts(`
    <h2 id="section">First section</h2>
    <figure id="fig:first"><img src="/first.svg" alt="Two vectors"><figcaption>Figure 1.2. Two vectors &amp; their sum.</figcaption></figure>
    <div id="thm:first" class="result theorem"><p><strong>Theorem 1.</strong> Every <em>vector</em> has an inverse.</p></div>
    <div id="tab:first"><table><caption>Table 1. Coordinates</caption><tbody><tr><td>x</td><td>2</td></tr></tbody></table></div>
    <div id="ref-book" class="csl-entry"><p>An author. A title. <a href="https://example.org">https://example.org</a>.</p></div>
    <section id="sol:a" class="exercise"><header><strong>Exercise 2</strong></header><p>Original problem.</p><div class="solution"><p id="solution-passage">The solution opens here.</p></div></section>`, "Page", [figure, result, table, exercise, bibliography]);
  assert.deepEqual(fragments.get("fig:first"), { titleHtml: "Figure 1.2", html: "Two vectors &amp; their sum.", image: { src: "/first.svg", alt: "Two vectors" } });
  assert.deepEqual(fragments.get("thm:first"), { titleHtml: "Theorem 1.", html: "Every vector has an inverse." });
  assert.equal(fragments.get("tab:first")?.html, "x · 2");
  assert.equal(fragments.get("ref-book")?.html, "An author. A title.");
  assert.deepEqual(fragments.get("sol:a"), { titleHtml: "Solution · Exercise 2", html: "The solution opens here." });
  assert.deepEqual(fragments.get("solution-passage"), { titleHtml: "Exercise 2", html: "The solution opens here." });
});

test("standalone bibliography cards credit repeated authors and retain complete, formatted references", () => {
  const longTitle = "A study of " + "the history of mathematics ".repeat(10).trim();
  const records = fragmentExcerpts(`<div class="csl-bib-body">
    <div id="ref-first" class="csl-entry"><p>Example, A. B., and C. Editor. (1866) 1895. <em>First work</em>.</p></div>
    <div id="ref-second" class="csl-entry"><p>———. 2019b. “${longTitle}.” <em>Journal</em> 9: 42–47. <a href="https://dx.doi.org/10.1234/work">https://dx.doi.org/10.1234/work</a>.</p></div>
    <div id="ref-third" class="csl-entry"><p>———. n.d.aa. <a href="https://example.org"><em>Collected works</em></a>. University Press.</p></div>
    <div id="ref-fourth" class="csl-entry"><p>Institute of Mathematics. n.d. <em>Archive</em>.</p></div>
    <div id="ref-fifth" class="csl-entry"><p>———. 2024. Catalogue.</p></div>
  </div>`, "References", [bibliography]);
  assert.equal(records.get("ref-first")?.titleHtml, "Example, A. B., and C. Editor. (1866) 1895");
  assert.deepEqual(records.get("ref-second"), {
    titleHtml: "Example, A. B., and C. Editor. 2019b",
    html: `“${longTitle}.” <em>Journal</em> 9: 42–47.`, detail: "DOI 10.1234/work",
  });
  assert.deepEqual(records.get("ref-third"), {
    titleHtml: "Example, A. B., and C. Editor. n.d.aa", html: "<em>Collected works</em>. University Press.",
  });
  assert.equal(records.get("ref-fifth")?.titleHtml, "Institute of Mathematics. 2024");
});

test("math headings and numbered display equations retain their notation", () => {
  const previews = sectionExcerpts(String.raw`
## Powers of $x$ {id="powers"}

The equation is

$$
x^2 = 4. \tag{1}
$$
`, "Powers");
  assert.match(previews.powers.titleHtml, /<math/);
  assert.match(previews.powers.html, /display="block"/);
  assert.match(previews.powers.html, /<msup>/);
});
