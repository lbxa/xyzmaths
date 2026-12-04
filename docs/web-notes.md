# XYZ Books on the web

The XYZ Books catalog at `/books/` links to *Linear Algebra* at
`/notes/linear-algebra/` and *Introduction to Mathematical Analysis* at
`/notes/maths-analysis/`. Each reading edition follows the active inputs in
its manuscript’s `main.tex`. Chapters, appendices and front matter have static
HTML and Markdown editions. Each book’s `problems/` page collects its assignments.

The catalog and reader link to `/books/<book>/manuscript.pdf`, which resolves
the highest public `<book>-vN` GitHub Release with that book’s uploaded PDF.
Until then each link uses the last public edition from the original repository,
v3 for Linear Algebra and v6 for Analysis. Publishing a new PDF takes effect
independently of the website build.

If GitHub’s API is unavailable, the site serves its last successful listing.
A newly started Worker uses the public release metadata bundled in
[`published-book-releases.json`](../src/data/published-book-releases.json)
and retries the live feed after one minute. The snapshot records published
tags, dates, release notes and uploaded PDF assets.

To refresh that snapshot after an edition is published, run the following
from the repository root and review the resulting diff.

```sh
gh api --paginate --slurp 'repos/lbxa/xyzmaths/releases?per_page=100' |
  jq -e 'add | map(select(.draft == false and .prerelease == false) |
    {tag_name, draft, prerelease, published_at, body,
     assets: [.assets[] | select(.state == "uploaded" and (.name | endswith(".pdf"))) |
       {name, state, browser_download_url}]}) | sort_by(.tag_name) | select(length > 0)' \
    > src/data/published-book-releases.json.tmp &&
  mv src/data/published-book-releases.json.tmp src/data/published-book-releases.json
```

Each catalog entry and book overview links to `/books/<book>/changelog/`.
It reads the same public GitHub Releases feed as the PDF download and lists
editions newest first. Itemized notes link changes to their commits and
credit the authors recorded by the release workflow. Older editions link
to their original release. The site caches the feed for five minutes.

The [Whats new timeline](whats-new-timeline.png) combines these editions
with dated website announcements in `src/data/website-updates/`. In the
[desktop reader](book-reader-contents.png), the divider resizes the
contents with the mouse or arrow keys.

Hover or focus a figure reference to see its illustration and caption in place.
[Figure 9.4 in the reader](reader-figure-preview.webp) · [Projection and Newton iteration in print](projection-and-newton-pages.webp)

**Copy for LLM** copies the current page as Markdown with its exercises,
footnotes, captions, links and original TeX equations. The first chapter’s
Markdown file is available at
`/notes/linear-algebra/linear-algebra-i/vector-spaces-and-bases.md`.
`index.md` contains the book overview and `problems.md` contains all statements
in assignment order.

Figures appear in the main reading column with their captions, including those
printed in the book’s margin. If a print figure separates a sentence from the
equation it introduces, the web edition places the figure after the equation.
Every book places numbered text notes beside their references when the reading
pane has at least 42rem of usable width. Opening a solution shows its notes
beside their references too. Closing it hides them with the solution.
In a narrower pane, in print, or with
JavaScript disabled, each note follows its source passage. The note number
and return link work in both layouts. Pages without text notes use the full pane.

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
pdfLaTeX, and Poppler’s `pdftocairo` available. The TeX installation needs the book’s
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
It checks chapter and assignment order, repeated statements, solutions and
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

Preview the site with `bun run dev --background`. Astro also requests a
fresh export on a build or when a manuscript input changes in development.
The static notes and graphics are written under
`dist/client/notes/<book>/`.

## How the manuscript becomes a collection

1. For each book the converter fingerprints its manuscript inputs, converter sources,
   pinned KaTeX and Satteri versions and the Pandoc, latexmk, Biber,
   pdfLaTeX and Poppler versions. It
   checks the generated files against their SHA-256 hashes. A matching export
   skips conversion. With a complete local toolchain it also checks the
   installed versions. A website-only checkout uses the recorded versions.
2. A clean latexmk build in a temporary copy supplies the sidebar’s printed
   chapter and appendix page numbers from the finished table of contents.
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
   index each use the same exercise statements. Chapters and the problem index
   put each supplied solution in a disclosure that starts closed, with a
   separate link to the open solution in the appendix. Pending exercises show
   the manuscript’s notice. The Markdown editions preserve the same disclosures.
   The standalone handouts supply
   assignment order. The loader also expands each page as portable Markdown
   with absolute reader and figure links for the public `.md` route.

### Generated files

| File within the generated book | Contents |
| --- | --- |
| `pages/<page-id>.md` | YAML frontmatter records title, group, order, part, print page and the manuscript’s heading hierarchy and stable anchors. The body holds the chapter or appendix. The directives `::statement{key="…"}` and `::solution{key="…"}` mark exercise placements. |
| `exercises/<assignment-or-lecture>/<problem>/statement.md` | One canonical Markdown statement with its manuscript key, source, number and placements in frontmatter. |
| `exercises/<assignment-or-lecture>/<problem>/solution.md` | The supplied Markdown solution or the manuscript’s pending notice. |
| `figures/<asset>` | Individual SVGs and any original raster image files, ready to serve at the existing figure URLs. |
| `checksums.sha256` | The inputs fingerprint, rendering date, tool versions and a checksum of the entire file list, followed by a SHA-256 checksum and relative path per file. |

Use `getCollection("bookExercises", ({ data }) => data.book === book.slug)`
for a book-specific problem view. Each entry
has its source path, print number, chapter, appendix, assignment and question
number. Astro’s `render(entry)` supplies the typeset statement and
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
