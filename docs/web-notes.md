# XYZ Books on the web

The XYZ Books catalog at `/books/` links to *Linear Algebra* at
`/notes/linear-algebra/` and *Mathematical Analysis* at
`/notes/maths-analysis/`. Each reading edition follows the active inputs in
its manuscript’s `main.tex`. Chapters, appendices and front matter have static
HTML and Markdown editions. Each book’s `problems/` page collects its problem sets.

Numbered parts use `\part{}` followed by a stable label such as
`\label{part:analysis-i}`. The label supplies the URL segment and the
overview anchor. The TeX counters supply the visible part and chapter
numbers. The overview, sidebar and Markdown directory use the same chapter
number even when a new part begins. Print page numbers remain separate.

The contents menu, set index, previews and Markdown share the grouping in
[`getBookProblemSets`](../src/lib/book-contents.ts). Within Problem Set 9,
Problem 7 links to Exercise 7.4.2 in the Linear Algebra chapter and its
solution in the appendix. Exercises outside a set appear under **Additional
exercises** in book order. Set anchors match the handout stems, such as
`#ps06`. The same key identifies a problem in the index and its exercise
and solution in the book. The reader redirects earlier `#hwNN` bookmarks,
including nested figure links, to the matching destinations. Additional
exercises retain the `#lecture` anchor.

The catalog and reader link to `/books/<book>/manuscript.pdf`, which resolves
the highest public `<book>-vN` GitHub Release with that book’s uploaded PDF.
Until then each link uses the last public edition from the original repository,
v3 for Linear Algebra and v6 for Analysis. Publishing a new PDF takes effect
independently of the website build.

The [homepage](homepage.png) opens with a daily quotation and a link to its
source. The drawings come from `src/assets/books/` and the chapter and
exercise counts come from the web edition. Each new
release pairs its PDF with a PNG of the first page. The catalog and
overview request `/books/<book>.png` from the same release feed.
For older editions or an unavailable image the site serves the fingerprinted
title page from the web export. The reader renders thumbnails and full pages
from one pinned PDF per session. Reopen Thumbnails to pick up a newer edition
after the release cache refreshes.

The [reading controls](reading-settings.png) stay in the header from the
moment a chapter opens. On narrow screens the site links move into the
**Site menu**, leaving room to change the text settings and width or copy
the page as Markdown.

Open [Search](passage-search.jpg) with **⌘ K** or **Ctrl K**. Search both
books and the weekly problems, or narrow the results to one collection.
On wider screens the arrow keys move between results and show the matching
passage with its equations. Press **Enter** to follow the link. Reopening
search after a chapter change restores the query, selection and scroll
position. A full page reload clears the last search.

Astro builds the Pagefind index from the same rendered Markdown it uses
for the reader. Each result links to a section, numbered statement or
paragraph. The search island loads the selected passage’s typeset math
only when the preview pane is visible.

If GitHub’s API is unavailable, the site serves its last successful listing.
A newly started Worker uses the public release metadata bundled in
[`published-book-releases.json`](../src/data/published-book-releases.json)
and retries the live feed after one minute. The snapshot records published
tags, dates, release notes and uploaded PDF and PNG assets.

To refresh that snapshot after an edition is published, run the following
from the repository root and review the resulting diff.

```sh
gh api --paginate --slurp 'repos/lbxa/xyzmaths/releases?per_page=100' |
  jq -e 'add | map(select(.draft == false and .prerelease == false) |
    {tag_name, draft, prerelease, published_at, body,
     assets: [.assets[] | select(.state == "uploaded" and (.name | test("\\.(pdf|png)$"))) |
       {name, state, browser_download_url}]}) | sort_by(.tag_name) | select(length > 0)' \
    > src/data/published-book-releases.json.tmp &&
  mv src/data/published-book-releases.json.tmp src/data/published-book-releases.json
```

Compare the published PDF contents with the exported page numbers. If a
chapter or appendix starts on a different page, record just those differences
in [published-page-numbers.json](../src/data/published-page-numbers.json).
Use the release tag and the `# outputs` digest from the corresponding book’s
`checksums.sha256`. The production reader uses these numbers for that export
only. Development follows the local PDF. Remove obsolete entries when
refreshing the snapshot for the next edition.

Each catalog entry and book overview links to `/books/<book>/changelog/`.
It reads the same public GitHub Releases feed as the PDF download and lists
editions newest first. Itemized notes link changes to their commits and
credit the authors recorded by the release workflow. Older editions link
to their original release. The site caches the feed for five minutes.

The [Whats new timeline](whats-new-timeline.png) combines these editions
with dated website announcements in `src/data/website-updates/`. From
the [book overview](book-overview.png), open the sidebar menu and choose
[Thumbnails](book-reader-thumbnails.png) to browse the printed edition.
Select **Book contents** to return to the web edition. The menu lists the
keyboard shortcuts for both views and the overview. Use the top-left button
to hide or show the sidebar. On larger screens the reader remembers that
choice and the width you set by dragging the divider or using the arrow keys.

Hover or focus a figure reference to see its illustration and caption in place.
[Figure 9.4 in the reader](reader-figure-preview.webp) · [Projection and Newton iteration in print](projection-and-newton-pages.webp)

In *Mathematical Analysis*, compare the printed pages on
[oscillatory integrals](analysis-oscillatory-integrals.webp) and
[Fourier coefficients](analysis-fourier-projection.webp). The first places
the two graphs in the main column. The second fits the projection diagram
in the margin beside the proof.

**Copy for LLM** copies the current page as Markdown with its exercises,
footnotes, captions, links and original TeX equations. The first chapter’s
Markdown file is available at
`/notes/linear-algebra/linear-algebra-i/vector-spaces-and-bases.md`.
`index.md` contains the book overview and `problems.md` contains all statements
in problem set order.

Figures appear in the main reading column with their captions, including those
printed in the book’s margin. If a print figure separates a sentence from the
equation it introduces, the web edition places the figure after the equation.
Both books place [numbered notes beside their references](book-reader-contents.png)
when the reading pane has at least 42rem of usable width. Notes take up a third
of the pane, up to 18rem. Centred mode keeps the two columns together.
Opening a solution shows its notes beside their references too. Closing it
hides them with the solution. In a narrower pane, in print, or with JavaScript
disabled, each note follows its source passage. The note number and return
link work in both layouts. Pages without text notes use the full pane.

The books align unnumbered margin notes with the relevant passage. The web
reader adds linked numbers from 1 in each chapter and appendix. The problem
sets page has its own sequence in handout order. Each solution reserves its
numbers while closed, so opening it leaves later notes unchanged. The HTML,
link previews and public Markdown use the same numbers for a given page.
The manuscript export keeps book-wide note identifiers for links and return
links. A note copied from the appendix can therefore keep its existing
anchor while taking its place in the chapter’s sequence.

In Analysis, paired portraits follow the left-to-right order in their shared
caption, which links to the image credits. The subject index uses the manuscript’s
index entries. Each print page number links to the corresponding passage online.

## Build and verify

Use the repository’s Node 26 environment, Bun and Python 3.10 or later.
Install the website dependencies with `bun install --frozen-lockfile`.
The repository includes the generated Markdown and artwork. A website-only
build can use these files on a machine without the manuscript conversion tools.

```sh
bun run notes:check
bun run build
```

After changing the manuscript or the converter, make Pandoc, latexmk, Biber,
pdfLaTeX, and Poppler’s `pdftocairo` and `pdftoppm` available. The TeX installation needs the book’s
ordinary packages, TikZ and the `standalone` class. The first export used
Pandoc 3.6.4 and TeX Live 2025. The converter looks for Pandoc on `PATH` or
at `.tools/pandoc`. Set `PANDOC` to use a different executable.

```sh
bun run notes:generate
bun run notes:test
```

To regenerate or check one edition, pass its book directory name, for example
`bun run notes:generate --book maths-analysis` or
`bun run notes:check --book linear-algebra`.

The test builds the website and checks the reading editions against their manuscripts.
It checks chapter and problem set order, repeated statements, solutions and
pending notices, internal destinations, figure order, image assets, margin-note
backlinks and selective file writes. It also compares the TeX and display mode
of each equation in each public Markdown file with its rendered MathML annotation.
With Chrome or Chromium installed, it checks where the reader places figures
and notes on a wide screen. Set `CHROME_BIN` to select a specific executable.
To repeat the checks after building, run `python3 -B tests/verify_web_notes.py`.

Run `bun run notes:test:changes` with the full conversion toolchain to test
changes in temporary copies of the books. The suite checks that a shared
exercise key resolves independently in each book. It also builds
Astro pages after moving exercises, adding nested lists and margin notes,
filling a pending solution, changing shared notation or citations, and
replacing artwork. It compares a moved exercise’s number and the starting
pages of its chapter and appendix to an independent print build. It also
checks failed conversions, concurrent repairs, and reuse without TeX.

Preview the site with `bun run dev --background`. Astro opens the last
verified web edition and checks each manuscript in the background. A full
TeX conversion can take longer than the server’s 30-second startup limit.
Save again after fixing a TeX error and the reader will refresh when the
conversion succeeds. Use `bun run dev status` and `bun run dev logs` to check
progress. A production build waits for a current, verified export before
writing the static notes and graphics under `dist/client/notes/<book>/`.

Successful `make book` and `make watch` builds and fresh web conversions save
the finished PDF to the book’s ignored `build/reader.pdf`. The adjacent
`reader.json` records SHA-256 hashes of the PDF, title image and web export
manifest. The development server verifies the set before serving downloads,
thumbnails and full pages. Identical rebuilds keep the same preview URL.
If a preview is missing or inconsistent, the server falls back to the release
endpoint. Run `bun run notes:check` to detect damage to an existing set or
`bun run notes:generate --book linear-algebra --force` to recreate a missing
local preview even when the committed export is current. Production never
bundles these draft PDFs.

## How the manuscript becomes a collection

1. For each book the converter fingerprints its manuscript inputs, converter sources,
   pinned KaTeX and Satteri versions and the Pandoc, latexmk, Biber,
   pdfLaTeX and Poppler versions. It
   checks the generated files against their SHA-256 hashes. A matching export
   skips conversion. With a complete local toolchain it also checks the
   installed versions. A website-only checkout uses the recorded versions.
2. A clean latexmk build in a temporary copy supplies chapter and appendix
   page numbers and the section numbers in each chapter and appendix.
   The converter reads these from the finished table of contents, including
   sections without explicit labels. It checks labelled sections against
   the same list and reports missing or extra sections before publication.
   Poppler renders the title page from this same PDF before instrumentation.
   The subsequent draft pdfLaTeX pass supplies counters for unlabelled results
   and the lists of figures, tables and theorems. Active TeX inputs supply the
   reading order. The adapter recognizes the book’s Tufte commands, theorem
   environments and shared exercise conventions.
3. Pandoc reads the assembled document, resolves citations and writes
   Markdown. Inline math uses `$…$` and display math uses `$$` fences,
   with manuscript equation numbers retained. The converter checks the TeX
   with KaTeX before publishing. It parses the generated Markdown and fails
   the conversion if a formula goes missing, gains a copy, or changes display
   mode. TikZ drawings compile to SVG using the book’s notation and libraries.
   Diagrams display at 150% of their print dimensions, up to the width of the
   reading column. Select a diagram to open the original SVG for closer inspection.
4. The converter writes the generated files under
   that book’s directory under [src/generated/notes](../src/generated/notes).
   Include the changed fragments, assets and `checksums.sha256` with manuscript
   changes. A changed input triggers a whole-book conversion to resolve counters,
   citations and cross-chapter links. Only files with new bytes are written.
   Retired pages, exercises and figures are removed. Use
   `bun run notes:generate --force` to repeat the conversion with current inputs.
5. Astro’s loader reads the files into `bookPages`, `bookExercises` and
   `bookFigures`. Satteri parses the Markdown, including the book’s directives
   for numbered results, captions and exercise placements. KaTeX renders
   accessible HTML and MathML at build time. The chapter, appendix and problem
   sets use the same exercise statements. Chapters and the problem sets
   put each supplied solution in a disclosure that starts closed, with a
   separate link to the open solution in the appendix. Pending exercises show
   the manuscript’s notice. The Markdown editions preserve the same disclosures.
   The standalone handouts supply the problem order within each set.
   The loader also expands each page as portable Markdown
   with absolute reader and figure links for the public `.md` route.

### Generated files

| File within the generated book | Contents |
| --- | --- |
| `pages/<page-id>.md` | YAML frontmatter records title, group, order, part, chapter number when present, print page and the manuscript’s heading hierarchy and stable anchors. The body holds the chapter or appendix. The directives `::statement{key="…"}` and `::solution{key="…"}` mark exercise placements. |
| `exercises/<source-id>/<problem>/statement.md` | One canonical Markdown statement with its manuscript key, source, number and placements in frontmatter. |
| `exercises/<source-id>/<problem>/solution.md` | The supplied Markdown solution or the manuscript’s pending notice. |
| `figures/<asset>` | Individual SVGs and any original raster image files, ready to serve at the existing figure URLs. |
| `cover.png` | The first PDF page at 72 dpi. The export checksum detects a missing or modified image. |
| `checksums.sha256` | The inputs fingerprint, rendering date, tool versions and a checksum of the entire file list, followed by a SHA-256 checksum and relative path per file. |

Use `getCollection("bookExercises", ({ data }) => data.book === book.slug)`
for a book-specific problem view. Each entry has its source path, print
number, chapter and appendix. The `assignment` and `question` fields hold the
stable set ID and local problem number, or null for additional exercises.
Astro’s `render(entry)` supplies the typeset statement and
`entry.body` supplies the portable Markdown. The solution is available as
`entry.data.solutionMarkdown` and as rendered HTML in `entry.data.solution`.
Canonical chapter and appendix anchors use
the manuscript’s `ex:` and `sol:` labels.

## Extending link previews

Astro builds a small JSON record for each previewable page and anchor. The
browser requests the selected record after hover or keyboard focus. It
loads the matching media renderer on demand. Every record has a readable
title and passage, including when an embed is unavailable.

Add a directory under `src/lib/previews/types/` named for the type, such as
`image`. Vite discovers these default exports by filename. Supply whichever
parts the type needs.

| Module | Contribution |
| --- | --- |
| `fragment.ts` | A build-time `FragmentProvider` matches a rendered element and its actual anchor. Return `titleHtml` and `html`, with an optional JSON field named for the type. Use the helpers in `previews/html.ts` for escaped text, formatted citations, and math. |
| `link.ts` | A `LinkProvider` recognizes a direct link by its URL, attributes, or surrounding markup. Return plain `title` and `text`, or use `context.read(path, id, signal)` to retrieve a generated record. |
| `embed.ts` | An `EmbedRenderer` checks its field’s payload and returns a detached element. Resolve relative assets against `baseUrl`, attach cleanup to `signal`, and use `failed` for a media load error. Keep the card’s text readable on failure. |

Link matchers share the first-hover bundle. Keep them small and import media
dependencies in `embed.ts`, which loads when a record requests that renderer.
The card is a tooltip. Use a passive representation such as a thumbnail or a
plot. The original hyperlink takes the reader to the interactive content.

Fragment and link providers run in ascending `order`, with the module path
breaking ties. Return `undefined` to pass to the next provider. To specialize
figures, a narrower provider can run before the standard figure provider,
call its `resolve(context)`, and extend the returned caption and image.
Set `preferredEmbed` to the new field’s name to try that renderer first.
The test fixture demonstrates this by adding a score to a generated figure.
[Image preview modules](../src/lib/previews/types/image/) · [Score extension fixture](../tests/web-notes/preview-extension/score/)

For a new collection or page family, add a default `PreviewSource` under
`src/lib/previews/sources/`. Use its route’s existing path builder and pass
the same rendered content through `fragments`. Publish each result with
`add(path, id, record)`. An empty ID describes the page. Collection validation
preserves additional JSON fields supplied by a generator. The build starts
from the current collection on every run and reports duplicate anchors,
conflicting records, and invalid JSON with their source.

Run `bun run notes:test` for preview selection, loading, and browser behavior.
`bun run notes:test:changes` installs an example type in a temporary checkout,
opens it in Chrome, and rebuilds after its source moves. It also checks
previews against changes to the books’ exercises, figures, and citations.

## Extending the converter

Book-specific TeX commands are adapted in `scripts/web-notes/manuscript.py`.
Pandoc document handling and link resolution live in
`scripts/web-notes/render.py`. Markdown serialization and publication
live in `scripts/web-notes/fragments.py`. The web renderer and portable
Markdown export share the directive vocabulary in `src/lib/note-markdown.mjs`.
Unknown raw TeX, an unsupported equation,
missing artwork, or inconsistent exercise placement fails generation before
the previous collection is replaced. Add a mapping and exercise it against
the rendered pages when introducing a new manuscript convention.

To add a book, check its notation, environments, figures, and exercise
conventions against a print build, then add its metadata to the
[book list](../src/lib/books.ts). The catalog, reader selector, and static
routes all use this list. Page IDs, exercise keys and figure filenames are
scoped to their book.

The upstream references describe the document and loader interfaces.
[Pandoc manual](https://pandoc.org/MANUAL.html) ·
[Astro Content Loader API](https://docs.astro.build/en/reference/content-loader-reference/) ·
[KaTeX rendering options](https://katex.org/docs/options)
