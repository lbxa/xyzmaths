# Linear Algebra

Use the [XYZ Maths book conventions and skills](../../AGENTS.md#books) along
with this guide. Paths below are relative to `books/linear-algebra/`.
Consult the book and chapter README changelogs before structural edits.

## Authoritative Content and Course Scope

This book contains Lucas Barbosa's graduate **Linear Algebra I** and
**Linear Algebra II** notes. Lucas dictates the mathematical content. Agents
manage transcription, organization, LaTeX, diagrams, exercise reuse, and builds.

- Add mathematical notes, definitions, statements, proofs, examples, questions,
  exercises, and solutions only from material Lucas supplies or explicitly
  authorizes. Do not invent material or silently fill gaps in arguments.
- Preserve supplied content and the lecturer's progression. Flag ambiguous
  notation, missing hypotheses, and incomplete proofs for the author. Routine
  grammar and typesetting corrections are allowed; substantive mathematical
  additions require the author's direction.
- The [course calendar](https://math.nyu.edu/~dy444/MA-GY7033Fall2026/MA-GY7033Fall2026Calendar.html)
  supplies headings only. Chapters 1--4 cover September 3, 10, 17, and
  24, 2026, as verified on September 29, 2026. Chapter 5 covers October 1
  from the author's supplied Week 5 photos and PDF, imported October 5.
  Chapters 6--7 use the supplied LEC06/LEC07 photos and October 8/15 PDFs,
  imported October 22; the eigenvalue lead-in at the end of LEC06 is in Chapter 7.
  The six-page October 22 handwritten continuation, imported October 28,
  completes the Chapter 7 transversality arguments and supplies Chapter 8.
  Do not infer future topics or
  import linked lectures or problem sets without a request to do so.
- Part I topic files contain supplied lecture photos, quiz-prep material, and
  the September 17, September 24, October 1, October 8, and October 15
  professor handouts.
  Chapter 5, Multilinear algebra and determinants, contains oriented area and
  volume, permutations, antisymmetric multilinear functions, and determinants.
  Chapter 6 covers pullbacks, determinants of linear maps, multiplicativity,
  singularity, transposes, and square systems. Chapter 7 covers eigenvalues,
  characteristic polynomials, similarity, complex eigenvalues, diagonalization,
  and direct sums. Chapter 8 covers real and Hermitian inner products,
  integral and matrix examples, nondegeneracy, induced norms and angles,
  and orthogonality.
  Its shared Pythagorean exercise has the proof supplied in IMG_9530.
  The Lecture 8 photographs also develop the Gram–Schmidt and Legendre
  polynomial material in Chapter 9. Its weighted-pairing exercise has a
  pending solution. Lectures 9–12 extend Chapters 8–9 through finite
  Fourier sums. Chapter 10 connects adjoints to symmetry in orthonormal
  coordinates and distinguishes self-adjoint maps from isometries. Chapter 11 covers
  the real spectral theorem and Chapter 12 singular value decomposition
  and least squares. The README maps the photographs to their sections.
  The energy critical-point claim in IMG_9267 remains flagged
  at Lucas's explicit request; do not insert a symmetry hypothesis or its proof.
  Unfilled topics remain
  empty until corresponding material is supplied. Part II has no planned
  topics and remains disabled until its course material is available.
- The copied Mathematical Analysis notes, problem sets, source images, specimen
  graphics, and bibliography entries have been removed. Do not reuse them as
  Linear Algebra content, including old exercises that happen to mention
  linear independence.

## Project Structure & Organization

- `main.tex` assembles the book; `preamble.tex` holds packages and layout;
  `macros.tex` defines shared notation, theorem environments, and exercise links.
- `formula-sheet.tex` is a standalone entry that inputs the existing shared
  formula appendix. Keep formulas authored once, in book topic order.
- `sections/linear-algebra-i/part.tex` explicitly orders the current chapters.
  Each numbered chapter directory contains `chapter.tex` and one numbered
  `.tex` file per topic, for example
  `01-vector-spaces-and-bases/01-vector-spaces.tex`.
- `sections/linear-algebra-ii/part.tex` is reserved and excluded until needed.
- `sections/front-matter/` holds copyright, introduction, and acknowledgements;
  `sections/appendices/` contains notation, assumed knowledge, exercise solutions,
  and a formula sheet summarizing material already supplied for this book.
- `problems/psNN.tex` are standalone problem sets. Problem Sets 1--3 are
  imported as `ps01.tex`, `ps02.tex`, and `ps03.tex`, with 10, 12, and 6
  questions respectively, shared book statements, complete appendix
  restatements, and pending solutions. Their original source discrepancies
  and Lucas's approved corrections are recorded in the README.
  Problem Set 4 is imported
  as `problems/ps04.tex`, with supplied solutions.
  `problems/ps04-questions.tex` is its questions-only variant, using the
  same shared statements and set identity.
  Problem Set 5 is imported as `problems/ps05.tex`, with eight shared questions
  in §§5.1 and 5.4 and complete appendix restatements; Problems 1--6 have Lucas's
  supplied solutions, Problem 7 has a solution written at his explicit request,
  and Problem 8 has Lucas's complete supplied solution (a)--(e), reviewed
  in red at his request.
  Problem Set 6 is imported as `problems/ps06.tex`, with six shared questions
  in §§7.1, 7.3--7.5, complete appendix restatements, and pending solutions.
  Keep its four-part true-or-false question intact in §7.4. Its implicit
  linearity and nonzero-space hypotheses remain flagged in the README.
  Problem Set 7 is imported as `problems/ps07.tex`, with four shared questions
  in §7.6 and §§8.1, 8.4, complete appendix restatements, and Lucas's supplied
  solutions. The converse for w=sv in 4.3 includes his authorized completion.
  Its supplied Linear Algebra II header is a typo confirmed by Lucas; use
  Linear Algebra I in the standalone handout. Its topic placements are in
  Part I, with Part II still disabled.
  Problem Set 8 is imported as `problems/ps08.tex`. The seven questions
  are in §§10.2–10.3 with pending solutions. Keep the four parts of
  Problem 7 together and retain the explicit-summation instruction in
  Problem 5.
  Problem Set 9 uses `problems/ps09.tex` and eleven shared questions.
  All eleven solutions draw on Lucas's review. Keep the approved additions
  in review blue. Lucas confirmed the Linear Algebra I heading and
  approved the changes in Problems 4, 5.1, 9 and 10 in review blue.
  The README records the original header and the notation in Problem 6.
  `problems/template.tex` remains an empty template.
- `problems/psNN/NN-topic/problem.tex` holds a shared exercise statement; the
  adjacent `solution.tex` holds its supplied solution. Do not add an
  `exercises/` subdirectory.
- Supplied lecture exercises use `problems/lecNN/NN-topic/` with the same
  statement/solution pair and a globally unique `lecNN:topic` key. They do
  not require a handout and appear under “Additional exercises” online.
- The [review exercise placement map](README.md#review-exercise-placement-map)
  distinguishes Lucas's review questions from the numbered sets. Unmatched
  questions use `problems/review/NN-topic/` and a `review:topic` key.
  Where the statements match, use the existing problem set files.
- `figures/` holds editable diagrams. `bibliography.bib` records sources used
  in the book. Local supplied lecture images and PDFs belong in ignored `images/`;
  the [shared JPEG helper](../../scripts/jpeg.sh) is available for conversion.
  `build/` is ignored output.
- Keep handout basenames and label keys globally unique across the two parts.
  The README map records the original course and assignment number; do not
  overwrite earlier files when a second course restarts numbering.

## Building this book

Run the [shared book commands](../../docs/book-tooling.md#build-commands) in
this directory. For the questions-only Problem Set 4 handout, use
`make problem SET=ps04-questions`. Both it and the full handout support
`make export-problem` with the same `SET` value. Compile a portable export in isolation.
Uncited sets and the standalone formula sheet omit the bibliography.
The standalone sheet also omits links to book sections.

Every handout and the empty template use TeXShop's `pdflatexmk` and set
`\bookroot` for shared inputs and graphics. Nested problem set fragments point
to their handout. Additional exercises belong to the book. See the
[TeXShop preview guide](CUSTOMISATION.md#texshop-problem-set-previews).

## Problem sets and exercise placement

Maintain the [problem set placement map](README.md#problem-set-placement-map).
Follow the [shared terminology](../../AGENTS.md#problem-sets-and-exercises).
Use `\problemset{N}` for the local title and numbering. In the book, use
`\autoref{ex:psNN:topic}` to cite the corresponding exercise.
Keep the source record for all 24 solution photos and the calculations
resolved using the author's final formulas and choices.

Use the [problem set workflow](../../.agents/skills/problem-set-to-book-exercises/SKILL.md)
for question identity, reuse and validation. Use the
[solutions workflow](../../.agents/skills/problem-set-solutions-to-book/SKILL.md)
for the author's supplied work. Keep multipart questions intact
and record every pending solution both in the map and beside its statement.
The solutions appendix interleaves set and additional exercises in main-text
order. Let questions and solution subparts flow naturally in both outputs.

## Editorial and LaTeX Conventions

Write reader-facing material as a self-contained mathematical book, with
direct exposition rather than lecture-slide narration. Do not mention, cite,
or link lecture handouts or slides in the chapters, front matter, appendices,
or bibliography. Keep their provenance, page coverage, and source issues in
the README and source comments. Use internal book references where needed;
readers should not need to consult separate slides to follow the text.
Missing arguments still require the author's input; do not invent them.

Keep semester dates, import progress, and source provenance in repository
records and comments. Order front matter as title, copyright, contents,
figure/table/theorem lists, Acknowledgements, About this book, and Introduction.
The unnumbered Introduction is reserved for Lucas's own mathematical orientation.
The automatic theorem list uses the existing numbered theorem blocks and their
descriptive optional titles; adding a title must not change a statement.
Historical additions require a separate request.

Do not cite supplied problem set PDFs in reader-facing text or include them in
the bibliography. Keep assignment provenance in the README and source comments.

Maintain the README **Lecture exercise placement map** for supplied lecture
questions, separately from the problem set map. Apply the same one-statement,
one-main-text-input, complete appendix restatement, stable labels, pending
solution notice, and bidirectional link checks. A proof request in a handout
is source content to preserve as an exercise; it is not authorization to
invent its missing solution. Record PDF page/slide coverage, date discrepancies,
and unresolved mathematical source issues in the README source record.

For each lecture PDF being imported or audited, maintain a page-by-page
coverage table in the README. Give every page an actual book destination or
an explicit metadata, repetition, deferred, or source-issue status. Distinguish content
placed in other chapters from missing content, and record proof gaps even
when the corresponding stated result is included. Update the table when
material moves.

Work in the smallest relevant topic file. Use two-space indentation, lowercase
hyphenated filenames, and explicit `\input` lists. Number files for reading order;
keep labels independent of numeric prefixes, for example
`sec:linear-algebra-i:vector-spaces`. Use `ch:`, `sec:`, `thm:`, `eq:`, `fig:`,
`tab:`, `ex:`, and `sol:` prefixes. Keep shared notation in `macros.tex` and figure
names topic-specific. Add notation only as needed by supplied material.

Use the shared mathematical environments and styles. Reusing an exercise in
the appendix must preserve its identity and presentation as an exercise.
Wrap each supplied or explicitly authorized shared solution in one
`\begin{proof}[Solution]` / `\end{proof}` environment, including all its
subparts. Let the environment supply the heading, spacing, and final end
marker rather than adding a manual solution heading or `\qed`. Keep pending
solution notices outside proof environments.

Within multipart solutions, begin each subpart with its Roman label in
bold inline text, such as `\textbf{(i)}`, followed by ordinary proof prose. Do not indent entire
solution subparts as list items or introduce them with “For part …”. Preserve
the statement's labels and order, and keep all subparts in one Solution proof.

Use the shared `pendingreview` environment and `\pendingreviewtext` for future
authorised passages awaiting review, in muted slate blue (`#486581`). Retain
the explicitly requested red Problem Set 5 Problem 8 review marks. Review wrappers
do not authorise mathematical additions or the removal of pending notices.

Box outlines are strictly prohibited throughout the book and handouts,
including equations, statements, examples, exercises, prose, tables, and
margin notes. Do not use `\boxed`, `\fbox`, `\framebox`, `\fcolorbox`,
framed or boxed environments, bordered callouts, or TikZ rectangles around
text. Use headings, bold labels, and spacing for emphasis.

Set list labels before the list computes its indentation. For an exercise
with four subquestions, use `\begin{enumerate}[(i)][3]`. The second argument
measures (iii) so that wrapped lines align under the text. Choose the widest
label in the list when the range changes.

Do not use colons as punctuation anywhere in reader-facing book or handout
material. This applies to exposition, definitions, statements, examples,
proofs, exercises, solutions, headings, captions, diagram and table text,
margin notes, front matter, and appendices. The rule is not limited to proofs.
Never end an equation's introduction with a full stop or a colon and leave
the display detached. Give the formula a grammatical role in the sentence.
For example, “Subtracting the second identity from the first gives” takes
the displayed result as its object. Use a comma only when the syntax requires it, or no
punctuation before the display when it completes the sentence. Punctuate the
display's ending according to that sentence. Rewrite awkward wording instead
of mechanically replacing colons with commas or creating comma splices.
Use a full stop or connected phrasing for headings and bold lead-in labels.
Technical colon characters in LaTeX commands, internal label and citation keys,
paths, and link targets are not prose punctuation and must not be corrupted.

Write proofs in clear English with complete sentences, proper grammar and
punctuation. Preserve every essential hypothesis,
result invocation, logical step, and conclusion in the body. Read it without
the margin to check that it remains a complete proof. Margin notes contain
visual guides, optional reminders, or secondary observations, never necessary
justifications. Avoid repeating the same reminder throughout a handout.

Align unnumbered `\marginnote` notes with the relevant passage; do not use
footnote-style markers. Configure captions with the `caption` package in
`preamble.tex`: bold labels, a full-stop separator, and regular serif text at
the ordinary Tufte margin-note size. Keep captions flush left with no first-line
indent and preserve Tufte's figure placement. Do not restore manual caption
punctuation or font patches.
Use margin figures for compact TikZ diagrams and full-width figures when needed.
The shared marginfix scheduler keeps complete notes and margin figures apart
with a 12pt gap and 6pt bottom reserve. Offsets are preferred positions; do not
hide occupied height with negative space. Keep Tufte's standard height handling
for ordinary and full-width floats. Give an oversized margin figure more width
rather than shrinking its labels or separating its caption.
Every figure needs a caption, stable label, and explicit nearby body reference
using `\autoref{fig:...}`. A caption alone is insufficient.

Every table must have a numbered caption, a stable `tab:` label, and an explicit
nearby in-text reference using `\autoref{tab:...}`. Tables without captions or
in-text references are strictly prohibited. Follow the same caption process
as figures: use native Tufte environments with `\caption` followed by `\label`,
and retain the shared caption styling in `preamble.tex`. Use `table` for a
text-width table with its caption in the margin, `margintable` for a compact
table wholly in the margin, and `table*` for a wide table spanning the text
and margin. Let Tufte place full-width captions as it does for `figure*`;
do not add custom caption-placement wrappers.

Use `\autoref{...}` for all numbered cross-references, including chapters,
appendices, sections, equations, results, figures, tables, and exercises.
The shared macros render sections as `§ 1.2` and equations as `Equation (1.2)`.
Use `\autopageref{...}` for page references, with its starred form inside an
existing hyperlink. Keep capitalized object names and the alias counters in
`macros.tex`, so shared numbering still distinguishes lemmas, propositions,
and exercises correctly. Complete appendix restatements use the linked
`\autoref` of the original exercise. Handouts use Tufte's optional plain-text
title and author arguments so formatted titles do not break PDF metadata.

Use black and gray by default; reserve color for a specific distinction. Use
explicit physical radii such as `circle[radius=1.6pt]` so unequal TikZ coordinate
units do not distort circular markers. Keep line weights, marker diameters,
arrowheads, fonts, and spacing consistent across diagrams. Lead each caption
with the mathematical point of the figure. Avoid generic descriptions of
the drawing. If the scale or a visual convention could mislead readers,
explain that specific limitation.

If interval diagrams are supplied later, distinguish open and closed
endpoints by fill only. Use arrows for unbounded intervals and ellipses
for sequences that continue indefinitely.

For function plots, label axes with arrowheads, mark relevant intercepts, plot
the stated function, and use arrows on continued branches. Check label clearance
at the final margin size. Do not add diagrams that introduce unsupplied examples.

Preserve the documented `nohyper` contents workaround and the late book
`hyperref` load unless testing an authorized layout revision. The shared caption
configuration must keep captions the same size as margin notes. Keep the list
of figures and list of tables immediately after the contents, followed by the
automatic List of Theorems, using Tufte's native list
commands and formatting. Use concise optional figure captions for list entries
while preserving full captions and attribution beside the figures. The index
remains disabled in `main.tex` until supplied content contains index entries.

Use the same alphabetic AMS style as Maths Analysis, with the book's no-colon
punctuation overrides in the local wrapper and author-based labels
such as `[Can83]`, and an author/year/title-ordered bibliography after the course
content and before the appendices. Preserve the bundled styles, structured
metadata, and Biber-generated labels in [styles/](styles/README.md). Resolve
stable citation keys; do not render raw keys or margin-footnote citations.
Uncited handouts and the standalone formula sheet deliberately omit BibLaTeX
so portable exports remain independent of the book database and Biber.

Original text and illustrations, including editable sources, use CC BY-NC-ND
4.0; infrastructure and retained Tufte layout retain Apache 2.0. Preserve
existing third-party terms, including CC BY 4.0 for the adapted kernel/image
diagrams and LPPL for the bibliography styles. Keep the copyright page,
licence file, official badge, README, and contributor guidance consistent.
Do not restore unused specimen assets or helpers.

## Validation Guidelines

Check source and rendered reader-facing text for colon punctuation throughout
the book and handouts, including headings, captions, margin notes, and every
lead-in to displayed mathematics. Check sentence structure as well as the
punctuation mark. Distinguish prose punctuation from technical identifiers
and syntax when searching or editing.

Run the shared book checks after TeX edits. Empty course headings and pending
solutions are deliberate until content is supplied.
