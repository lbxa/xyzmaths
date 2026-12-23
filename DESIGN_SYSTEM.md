# XYZ Maths Design System

## Design thesis

XYZ uses a **Web 1.0 hacker-academic aesthetic** with restrained **digital brutalism**. The interface should feel technical, institutional, archival, and highly credible—closer to a university research page, GNU documentation, an early personal website, or an open-source project homepage than a contemporary product site.

> A Web 1.0 research-lab website with raw HTML structure, monochrome typography, blue underlined links, dense technical content and restrained digital brutalism on an edge-to-edge document canvas.

## Core traits

- Document-first layout
- Near-default semantic HTML styling
- White document canvas that fills the viewport
- Dense text balanced by generous unused space
- Inter navigation and controls, with a separate typeface choice for book text
- Blue underlined manuscript references and purple visited references
- Simple lists and narrow navigation
- Minimal imagery
- Little animation or decoration
- Hierarchy created through headings, lists, tables, and spacing

## Foundations

### Structure

Use semantic headings, paragraphs, lists, definitions, tables, blockquotes and figures. Navigation should read like an index or table of contents. Prefer one strong reading column over cards, dashboards, or modular marketing sections.

### Typography

Set the three letters of the XYZ name in the KaTeX AMS blackboard-bold face, including in navigation and headings. Keep the surrounding text in its local typeface. The logo uses the matching blackboard-bold Z.

Use `font-serif` for the wordmark around XYZ, headings, captions and prose. Links in content inherit the surrounding typeface. Use `font-interface` for navigation, the contents tree, menus and controls. It loads Inter Variable from the local Fontsource package. The [Inter licence](public/fonts/inter-OFL.txt) ships with the site.

Book text starts in `font-serif`, which prefers the reader’s local Times New Roman. With **Auto** selected, Bold and Focus switch the manuscript to the system sans-serif face. An explicit Sans, Serif or Mono choice persists across themes. Only the manuscript, its excerpts and the type samples follow the reading preferences. The margin rail stays serif.

Inline and display equations inherit the surrounding text’s font size, including in captions and footnotes. KaTeX supplies the math fonts and scales subscripts, superscripts, and fraction components. Wide display equations scroll horizontally inside the reading column.

The reader scales manuscript text, headings, inline notes and equations from 80% to 150% in ten-point steps. Bold adds a 1.5× multiplier. The default 100% uses the book’s `leading-copy` line height of 1.618 and one text unit between paragraphs. The surrounding controls, navigation and separate margin rail keep their usual type sizes.

Use a shared scale for document headings in the book reader and Problem of the Week. Chapter and page titles use `title`, sections use `heading`, subsections use `subsection`, and nested topics use `lede`. Deeper headings use `minor-heading`, with italics distinguishing the sixth level. All document headings are bold, with a compact line height of 1.25 and progressively smaller space above them as their rank deepens. The scale follows the reader's selected text size.

Map the manuscript's section hierarchy to consecutive HTML heading levels. A LaTeX paragraph heading directly under a subsection becomes a fourth-level heading. Keep exercise labels, including those in the solutions appendices and Problem sets, bold at the body text size, matching the labels of definitions, propositions and theorems. These labels identify mathematical blocks and their anchors within the surrounding section.

### Color

Original in light appearance uses the following palette.

- `canvas`: white document surface
- `ink`: black text and icons
- `frame`: near-black backdrop for overlays and the opening splash
- `rule`: subdued page numbers, chevrons and the resize handle
- `link`: classic hyperlink blue
- `link-visited`: classic visited-link purple

Original, Quiet, Paper, Bold, Calm and Focus each provide a light and a dark palette for the entire site. Automatic follows the device’s appearance. Keep both palettes and their previews in `src/styles/tokens.css`. Manuscript figures with dark line work get a light backing in dark appearance.

Do not introduce gradients, soft brand palettes, tinted cards, or decorative accent colors without a functional need.

### Spacing

The `phi-*` spacing scale in `src/styles/tokens.css` runs through 2, 4, 6, 10, 16, 26, 42, 68, 110, 178, and 288px at the default root size. Use `phi-fine` (2px) and `phi-tight` (4px) for control padding.

Use smaller intervals inside text and controls, middle intervals between related sections, and larger intervals for panels or layout regions. Generous space should surround dense content; it should not be inserted as empty decoration between every element.

### Surfaces and framing

The reading surface fills the viewport edge to edge at every screen size. The document's spacing comes from its reading column, header and sidebar.

Give popups and the exposed corners of floating drawers the panel radius (10px). Keep the header, sidebar, menus and controls free of borders and horizontal rules. Leave a short resize handle between the sidebar and manuscript.

Use shadcn’s `scroll-fade` on scrolling panes and lists to show where more content is available. Keep panel backgrounds, fixed headings and docked controls outside the fade. Scope the changing mask to the scrolling pane so its contents keep their styles during a scroll.

On tablets and larger screens, the sidebar button shows or hides the contents pane. Remember visibility and width across chapters. The phone drawer opens and closes independently.

Readers resize the sidebar by dragging its divider or focusing it and using the arrow keys. Double-click the divider or press Enter while it has focus to restore the responsive default. Keep at least half the pane for the manuscript and restore the preferred sidebar width when the window grows.

### Links and controls

Reader navigation uses plain ink text before and after a visit. Apply this to the overview, chapter directory, contents panels, reading tools, and links to exercises and solutions. Bold marks the current contents entry. Give navigation controls a subtle neutral background on hover and an ink outline on keyboard focus.

Display each available exercise solution in its inline Solution toggle and each missing solution as an awaiting-solution notice. Set the toggle label in semibold interface type at the `meta` size so it sits below the exercise title in the visual hierarchy. Its size follows the manuscript's reading scale. Problem sets link to the exercise in its chapter, and the solutions appendix links each restatement to its original exercise.

References in manuscript prose, including figures, theorems, and citations, use blue underlined text and turn purple after a visit.

Use the control radius (6px) on buttons, selectors, menu items, and navigation highlights. Match the **Books** link’s padding of 2px vertically and 4px horizontally on toolbar controls. On touchscreens, centre a touch target of at least 44px around each toolbar button and the book selector, with space between adjacent targets.

Use monochrome Hugeicons Stroke Rounded for interface actions. Copy and Close can stand alone as icons. Keep panel names and chapter destinations visible beside their icons. Use the same checkmark for a selected option or a successful copy, with an accessible name or announcement that identifies its meaning.

Give reader buttons a short action description with the shared Base UI tooltip. Use `ControlTooltip` inside React and the hydrated `TooltipButton` in Astro. Keep each control’s accessible name available on touch and before hydration. Tooltips open on hover or keyboard focus. Escape dismisses the tooltip first when its control is inside an open panel.

Site links share one preview after a brief hover or keyboard focus. Show a short passage for a page or manuscript reference, a thumbnail and caption for a figure, and the filename and format for a download. External links identify their destination and use available citation or source text. Load a preview only when a reader pauses on its link. Use the reader’s type size and theme, including for mathematics. Readers can move the pointer onto the card or dismiss it with Escape. Touch taps follow links immediately.

A bibliography preview gives the author and date, followed by the formatted reference and its DOI when available. Expand repeated-author dashes so each citation stands on its own. Links to a source within the References page show the same citation.

Give controls immediate feedback. Use a 100ms ease-out for short movements such as switching settings panels. Crossfade the main content over 100ms during navigation and keep the header and sidebar steady. Readers who prefer reduced motion get an immediate swap.

### Imagery

Use imagery sparingly. Appropriate assets include mathematical diagrams, archival scans, research-handout graphics, and functional illustrations. Avoid stock photography, ornamental hero art, lifestyle imagery, and decorative icon clouds.

## Composition rules

- The header title reads **XYZ Maths** on the homepage, **XYZ Books** in the catalog and book reader, and **XYZ PoW** in the problem archive and its entries. It links to the homepage. Use the full names in browser titles and the short labels **Books**, **PoW**, and **Whats new** in primary navigation. Give each collection a document-style index. Only the book reader has a book selector, contents tree, reading controls and manuscript margin.
- On the homepage, keep the wordmark in the header and the author credit in the footer. Align **Books** and **Problem of the Week** in two columns where space allows. Pair each book with a small mathematical drawing and its chapter and exercise counts. Keep the title pages in the catalog and book overviews. Stack the collections on narrow screens and let descriptions span the full width on phones.
- Link each weekly problem, its solution and its editorial from the archive and the top of all three pages. Keep the statement spoiler-free. Give the direct answer and calculation in the solution, and explain how to find and justify the method in the editorial. Show the publication date and credit the problem source.
- Centre the manuscript and its reading-order links together in a column up to 72ch wide. Wide mode fills the main pane within its 16px phone and 26px desktop gutters. Keep prose left-aligned in both modes.
- In the reader, put the sidebar toggle in the boxed Z’s place, just left of **XYZ Books**. Keep both the button and wordmark in place during scrolling and when the sidebar opens or closes. Give the button a light tint while the sidebar is open.
- Keep the header on one line. Place site links to the right of the title. When space runs short, replace the links with a hamburger button at the right edge and align its menu with the button.
- Keep **Reading settings**, both text-width buttons and **Copy for LLM** in the title row from page load and throughout scrolling. Give the selected width a neutral background. On narrow phones, move Home and any book choices that no longer fit into the site menu.
- Place **Reading settings** beside the width control. Centre the heading and leave the close button at the top right. On opening, focus the panel itself. Use the manuscript’s paper and ink with Inter labels. On phones, centre the panel near the bottom of the screen.
- Show the percentage between a small A and a large A on a shared, rounded background. Give dark mode its own button alongside them. Show six square theme previews in two rows. Mark the selection with a check and a semibold label. Keep the full-width **Customise** action below the previews.
- Keep the panel the same size when switching views. **Customise** shows typeface samples and two rows of spacing icons. Vary the distance between lines and paragraphs to preview each choice. Name the choices Tight, Normal and Loose in tooltips and for screen readers. Apply and save changes immediately. **Done** returns to the theme grid. **Reset** restores Original, Auto, 100% and both Normal spacings while preserving appearance. Other pages offer Automatic, Light and Dark in the header’s Appearance menu.
- Separate sections with headings and spacing.
- Preserve real whitespace around the document while allowing the document itself to be information-dense.
- Place the book selector beside the header title. Show the current book in the control and list books that have a web edition.
- Label numbered parts **Part I**, **Part II** and so on in the overview and the contents tree. Use the manuscript's chapter numbers before the titles in both views. Keep print page numbers aligned on the right. Give wrapped chapter headings 1.25 line spacing and balance their lines.
- Chapters sit directly beneath their part in the contents tree. Use `leading-copy` for their titles and indent continuation lines under the title when the column allows. Each heading sits beneath its nearest parent. Open the branch leading to the current destination. A chevron toggles the branch independently of its title link.
- Keep the view picker above the list inside the sidebar. On larger screens, the whole row opens the menu, with the active view at the left and its arrow at the right. On phones, leave room for Close at the right. Give the navigation region the active view’s accessible name. Fade the top and bottom edges of the list wherever more entries are available.
- The sidebar menu marks **Book contents** or **Thumbnails** with a check and leaves a small gap before **Book overview**. The Thumbnails view shows numbered pages from the current published PDF, starting at the chapter’s print page. Selecting a thumbnail opens that page in the reading pane. Closing the preview or returning to Book contents restores the web edition at its previous position.
- Keep every figure and its caption in manuscript order in the main reading column, including figures printed in the LaTeX margin. Place a figure after a displayed equation when it would otherwise separate the equation from its introduction.
- Use the same table style throughout the site, including every book and Problem of the Week. Give tables strong horizontal rules above and below the data and a finer rule beneath the column headings. Keep the sides open and preserve the author's column alignment. Place captions above the table in meta type and set table numbers in bold. Use a faint alternating row tint and highlight the row under the pointer with the current theme's ink.
- In narrow columns, reduce cell padding and keep individual formulas together. Let readers scroll wide tables sideways with touch or a keyboard while the caption stays in view.
- Centre the manuscript and its numbered notes together. Give the notes a third of the reading pane up to 18rem, with a 26px gap between columns. In wide mode, let the manuscript fill the remaining width.
- Start margin notes at 1 in each chapter, appendix and standalone reader page. Count notes in reading order, including those inside solutions. Keep the numbers fixed when readers open or close a solution.
- Keep a standalone note number with the preceding paragraph when possible. Align each note with its reference and stack nearby notes so they stay readable. The manuscript and notes scroll together. Pages without text notes use the full reading pane.
- Show the margin when the reading pane has at least 42rem of usable width. In narrower panes, show notes inline beside their source passages. Show the contents by default on tablets and larger screens. Preserve linked note numbers and return links in either layout.

## Avoid

- SaaS-style cards, pills, badges, dashboards, and feature grids
- Large decorative gradients, glows, glass effects, or soft shadows
- Excessive border radii inside the document
- Applying the book’s typeface to interface labels
- Manuscript references that are hard to distinguish from surrounding text
- Animation added only for polish
- Large imagery that displaces useful content
- Generic marketing copy and glossy futurism

## Implementation contract

- `src/styles/tokens.css` is the source of truth for design tokens.
- `src/styles/global.css` contains only Tailwind and global token imports or truly global base behavior.
- Components use Tailwind utilities backed by named tokens.
- Arbitrary values require a genuine one-off structural need; spacing must always use `phi-*` tokens.
- Accessibility and semantic HTML take precedence over visual imitation of old websites.
