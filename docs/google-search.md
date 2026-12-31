# Measuring XYZ Maths in Google Search

The first target is the homepage for **XYZ Maths**. Measure discovery separately
with searches that name a theorem, an exercise or a programming problem. A
reader who already knows the site and a reader looking for a proof are taking
different routes into the books.

## Baseline on 31 December 2026

In a US desktop Google search, the first page for
[XYZ Maths](https://www.google.com/search?q=XYZ+Maths) showed the updates
page with personalization on. With personalization off, no xyzmaths.org
result appeared on the first page. XYZ Homework and XYZ Textbooks appeared
in both searches. This is one observation in one location.

For [rank nullity theorem exercises with solutions](https://www.google.com/search?q=rank+nullity+theorem+exercises+with+solutions),
the nonpersonalized first page included exercise sheets from Colorado State
and Louisiana State. XYZ Maths did not appear. Use this query for the first
handout comparison. [Linear Algebra Problem Set 4](individual-problem-set.png) has five exercises and five
worked solutions, so readers can practise the theorem and check each answer.

The [domain search](https://www.google.com/search?q=site%3Axyzmaths.org)
returned the homepage, books, problem archive and other pages. One book
snippet listed reader controls. Use this search to spot presentation problems.
Use Search Console to check coverage and measure changes.

## Release checks

1. Before deployment, save the last 28 complete days of Web results from the
   [Search Console Performance report](https://support.google.com/webmasters/answer/7576553?hl=en)
   if a verified owner has data. Otherwise verify the domain and record the
   first date with data. Leave unknown values blank.
2. Run `bun run notes:test` with Node 26. The suite checks the sitemap, canonical
   URLs, titles, descriptions, breadcrumbs and handouts against the built HTML.
   Keep the host and protocol consistent across those files.
3. Check the [Cloudflare redirect](#canonical-host) for HTTP and www requests.
4. After deployment, submit the [sitemap index](https://xyzmaths.org/sitemap-index.xml)
   in [Search Console](https://search.google.com/search-console). Inspect the
   homepage, both books, a chapter, a handout and a weekly solution. Compare
   the selected canonical with the declared URL after recrawling.
   [Request a recrawl](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)
   of the homepage and main directories. Test a handout and editorial with
   the [Rich Results Test](https://search.google.com/test/rich-results).
5. Check the HTML, Markdown and preview response headers on the deployed
   host. HTML should remain indexable. The Markdown and preview responses
   should carry `X-Robots-Tag: noindex`. Keep crawlers free to fetch them.

## Canonical host

All four combinations of HTTP, HTTPS, www and the bare domain served
`/books/?a=1` with status 200 in the audit. Cloudflare’s
[`_redirects` file](https://developers.cloudflare.com/workers/static-assets/redirects/)
cannot match the source hostname. Configure a
[Single Redirect](https://developers.cloudflare.com/rules/url-forwarding/single-redirects/settings/)
on the `xyzmaths.org` zone with both hostnames proxied.

| Setting | Value |
| --- | --- |
| Custom filter expression | `(http.host eq "www.xyzmaths.org") or (http.host eq "xyzmaths.org" and not ssl)` |
| Dynamic target expression | `concat("https://xyzmaths.org", http.request.uri.path)` |
| Status code | 301 |
| Preserve query string | Enabled |

Check that `http://www.xyzmaths.org/books/?a=1`, `https://www.xyzmaths.org/books/?a=1`
and `http://xyzmaths.org/books/?a=1` all reach `https://xyzmaths.org/books/?a=1`.
The HTTPS destination should return 200 directly. Keep each book, the weekly
archive and the updates page at its own canonical URL.

## Homepage and sitelinks

Google [chooses sitelinks automatically](https://developers.google.com/search/docs/appearance/sitelinks).
Look for the book overviews and Problem of the Week under the homepage.
[Breadcrumbs](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb)
describe where a result sits in the site.
For the query **XYZ Maths**, record the leading URL and any sitelinks alongside
the date, location and device. In Search Console, filter to the exact query
and compare the homepage and `/whats-new/` in the Pages tab.

The homepage links and structured data use the same book catalogue. Set a
book’s optional `subject` only when readers know the course by a different name.
Chapter and exercise counts come from the generated LaTeX collections.

## Queries to track

Use the links for spot checks after release. The target is the intended
landing page. The table makes no claim about current positions or demand.

| Google query | Target on XYZ Maths |
| --- | --- |
| [XYZ Maths](https://www.google.com/search?q=XYZ+Maths) | [Homepage](https://xyzmaths.org/) |
| [Lucas Barbosa linear algebra notes](https://www.google.com/search?q=Lucas+Barbosa+linear+algebra+notes) | [Linear Algebra](https://xyzmaths.org/notes/linear-algebra/) |
| [Lucas Barbosa real analysis notes](https://www.google.com/search?q=Lucas+Barbosa+real+analysis+notes) | [Mathematical Analysis](https://xyzmaths.org/notes/maths-analysis/) |
| [rank nullity theorem exercises with solutions](https://www.google.com/search?q=rank+nullity+theorem+exercises+with+solutions) | [Linear Algebra Problem Set 4](https://xyzmaths.org/books/linear-algebra/problems/ps04/) |
| [real spectral theorem proof Rayleigh quotient](https://www.google.com/search?q=real+spectral+theorem+proof+Rayleigh+quotient) | [The real spectral theorem](https://xyzmaths.org/notes/linear-algebra/linear-algebra-i/real-spectral-theorem/) |
| [linear algebra formula sheet singular value decomposition](https://www.google.com/search?q=linear+algebra+formula+sheet+singular+value+decomposition) | [Linear Algebra formula sheet](https://xyzmaths.org/notes/linear-algebra/appendices/formula-sheet/) |
| [nested intervals real analysis problems with solutions](https://www.google.com/search?q=nested+intervals+real+analysis+problems+with+solutions) | [Mathematical Analysis Problem Set 2](https://xyzmaths.org/books/maths-analysis/problems/ps02/) |
| [series convergence tests exercises with solutions](https://www.google.com/search?q=series+convergence+tests+exercises+with+solutions) | [Mathematical Analysis Problem Set 4](https://xyzmaths.org/books/maths-analysis/problems/ps04/) |
| [Riemann criterion upper and lower sums proof](https://www.google.com/search?q=Riemann+criterion+upper+and+lower+sums+proof) | [Riemann integration](https://xyzmaths.org/notes/maths-analysis/analysis-i/riemann-integration/) |
| [Parseval identity Basel sum Fourier series](https://www.google.com/search?q=Parseval+identity+Basel+sum+Fourier+series) | [Fourier analysis](https://xyzmaths.org/notes/maths-analysis/analysis-i/fourier-analysis/) |
| [Project Euler 121 disc game prize fund C++ solution](https://www.google.com/search?q=Project+Euler+121+disc+game+prize+fund+C%2B%2B+solution) | [Disc Game Prize Fund solution](https://xyzmaths.org/pow/disc-game-prize-fund/solution/) |
| [Codeforces 431C k tree dynamic programming explanation](https://www.google.com/search?q=Codeforces+431C+k+tree+dynamic+programming+explanation) | [k-Tree editorial](https://xyzmaths.org/pow/k-tree/editorial/) |

## Deciding what to improve next

Compare equal 28-day windows after recrawling. Keep country, device and
search type fixed. For each query, record impressions, clicks, click-through
rate, average position and the page shown. Track the number of nonbrand
queries with impressions and average position at or above third place
(position ≤ 3). An average can hide variation between searches. Check actual
clicks before calling a change a win.

- **No impressions.** Check indexing and the selected canonical first. Look
  for other wording in the page’s Queries tab before rewriting it.
- **Positions 4–15.** Start with pages that already earn impressions. Link
  directly to the relevant proof or set from related material. For example,
  a rank–nullity exercise belongs beside the proof as well as in the set.
- **Good position, few clicks.** Compare the displayed title and snippet with
  the question. Check whether Google picked a directory or changelog instead
  of the page that answers it.
- **Few independent links.** Review the Links report. An instructor teaching
  linear algebra could link directly to Problem Set 4 from a course reading
  list. Prioritise resources that instructors and students can cite by topic.

## Large chapters

[Googlebot reads the first 2 MB of uncompressed HTML](https://developers.google.com/search/docs/crawling-indexing/googlebot).
Both combined exercise collections and both solution appendices exceed
that size. The release build put 183 exercises and 95 available solutions on
23 pages under 1 MB each, covering 22 numbered sets and one collection of
additional exercises. Their topic names live in [handouts.ts](../src/lib/handouts.ts).
Check these names when a set changes.

Three analysis chapters also exceed 2 MB. Check the end of *Sets and
foundations of real analysis*, *Differentiation and its applications* and
*Sequences and series of functions* in URL Inspection. If later topics
remain absent, prioritise section-level reading pages for the material on
cardinality, L’Hôpital’s rules and polynomial approximation. Preserve incoming
fragment links and server-rendered mathematics when splitting a chapter.
