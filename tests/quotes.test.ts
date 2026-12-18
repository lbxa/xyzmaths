import assert from "node:assert/strict";
import { test } from "node:test";
import { dailyQuote, quotes } from "../src/lib/quotes";

test("each quote has a dated attribution and a link to its page or exact wording", () => {
  for (const [day, { text, author, work, year, url }] of quotes.entries()) {
    assert.ok(text.trim() && author.trim() && work.trim());
    assert.match(String(year), /^\d{4}$/);
    assert.equal(new URL(url).protocol, "https:");
    const { source } = dailyQuote(day * 86_400_000);
    if (new URL(url).hash) {
      assert.equal(source, url);
    } else {
      assert.equal(decodeURIComponent(source), `${decodeURIComponent(url)}#:~:text=${text}`);
    }
  }
});

test("the daily quote changes at UTC midnight, including on leap day and New Year’s Day", () => {
  for (const date of ["2028-02-29", "2028-03-01", "2029-01-01"]) {
    const midnight = Date.parse(date + "T00:00:00Z");
    const before = dailyQuote(midnight - 1);
    const after = dailyQuote(midnight);
    assert.equal(before.refreshIn, 1);
    assert.equal(after.refreshIn, 86_400_000);
    assert.notEqual(before.quote.text, after.quote.text);
    assert.equal(dailyQuote(midnight + after.refreshIn - 1).quote, after.quote);
  }
});

test("a full cycle visits every quote once before starting over", () => {
  const start = Date.UTC(2026, 0, 1);
  const cycle = quotes.map((_, day) => dailyQuote(start + day * 86_400_000).quote.text);
  assert.equal(new Set(cycle).size, quotes.length);
  assert.equal(dailyQuote(start + quotes.length * 86_400_000).quote.text, cycle[0]);
});
