# XYZ Maths Design System

## Design thesis

XYZ uses a **Web 1.0 hacker-academic aesthetic** with restrained **digital brutalism**. The interface should feel technical, institutional, archival, and highly credible—closer to a university research page, GNU documentation, an early personal website, or an open-source project homepage than a contemporary product site.

> A Web 1.0 research-lab website with raw HTML structure, monochrome typography, blue underlined links, dense technical content and restrained digital brutalism, presented inside a dark rounded computer-display frame.

## Core traits

- Document-first layout
- Near-default semantic HTML styling
- White document canvas on a black surround
- Dense text balanced by generous unused space
- Browser-default serif text with selective system monospace
- Blue underlined manuscript references and purple visited references
- Simple lists and narrow navigation
- Minimal imagery
- Little animation or decoration
- Hierarchy created through headings, lists, tables, and rules
- A rounded dark frame resembling an old terminal or computer display

## Foundations

### Structure

Start with semantic document elements: headings, paragraphs, lists, definitions, tables, blockquotes, figures, and horizontal rules. Navigation should read like an index or table of contents. Prefer one strong reading column over cards, dashboards, or modular marketing sections.

### Typography

Set the three letters of the XYZ name in the KaTeX AMS blackboard-bold face, including in navigation and headings. Keep the surrounding text in its local typeface. The logo uses the matching blackboard-bold Z.

Book notes, their contents lists and the margin rail use `font-serif`, which prefers the reader’s local Times New Roman. With **Auto** selected, Bold and Focus switch the manuscript to the system sans-serif face. An explicit Sans, Serif or Mono choice persists across themes. Unstyled text uses the browser's generic `serif` family.

Inline and display equations inherit the surrounding text’s font size, including in captions and footnotes. KaTeX supplies the math fonts and scales subscripts, superscripts, and fraction components. Wide display equations scroll horizontally inside the reading column.

The reader scales manuscript text, headings, inline notes and equations from 80% to 150% in ten-point steps. Bold adds a 1.5× multiplier. The default 100% uses the book’s `leading-copy` line height of 1.618 and one text unit between paragraphs. The surrounding controls, navigation and separate margin rail keep their usual type sizes.

Use the named `meta`, `lede`, `heading`, and `title` tokens to create hierarchy. Typography should remain matter-of-fact and readable rather than editorially decorative.

### Color

Original in light appearance uses the following palette.

- `canvas`: white document surface
- `ink`: black text and strong rules
- `frame`: near-black outer display
- `rule`: neutral structural lines
- `link`: classic hyperlink blue
- `link-visited`: classic visited-link purple

Original, Quiet, Paper, Bold, Calm and Focus each provide a light and a dark palette for the entire site. Automatic follows the device’s appearance. Keep both palettes and their previews in `src/styles/tokens.css`. Manuscript figures with dark line work get a light backing in dark appearance.

Do not introduce gradients, soft brand palettes, tinted cards, or decorative accent colors without a functional need.

### Spacing

The `phi-*` spacing scale in `src/styles/tokens.css` runs through 2, 4, 6, 10, 16, 26, 42, 68, 110, 178, and 288px at the default root size. Use `phi-fine` (2px) and `phi-tight` (4px) for control padding.

Use smaller intervals inside text and controls, middle intervals between related sections, and larger intervals for panels or layout regions. Generous space should surround dense content; it should not be inserted as empty decoration between every element.

### Surfaces and framing

Below the `lg` breakpoint (64rem), the reading surface fills the viewport edge to edge. On larger screens, leave a 10px dark gutter around the viewport and round the reading surface to the display radius (26px). A single pool starts near the upper-left corner and follows the gutter as the manuscript scrolls. A two-dimensional fluid simulation carries teal, cobalt, violet, coral and amber dye through the pool. A flick stirs counter-rotating eddies that fold the ribbons of dye. The wake coasts after release and dissipates through viscosity and drag. A gentle circulation and a 14-second breath continue at rest. Reduced motion shows a still pool.

Give popups and the exposed corners of floating drawers the panel radius (10px). Docked sidebars share a straight divider with the manuscript.

On tablets and larger screens, readers resize the contents sidebar by dragging its divider or focusing it and using the arrow keys. Double-click the divider or press Enter while it has focus to restore the responsive default. Keep at least half the pane for the manuscript. Remember the preferred width across chapters and restore it when the window grows.

### Links and controls

Reader navigation uses plain ink text before and after a visit. Apply this to the overview, chapter directory, contents panels, reading tools, and links to exercises and solutions. Bold marks the current contents entry. Give navigation controls a subtle neutral background on hover and an ink outline on keyboard focus.

References in manuscript prose, including figures, theorems, and citations, use blue underlined text and turn purple after a visit.

Use the control radius (6px) on buttons, selectors, menu items, and navigation highlights. Give controls a thin inset, typically 2px vertically and 4px horizontally. On touchscreens, centre a touch target of at least 44px around each toolbar button and the book selector, with space between adjacent targets. Joined controls round their outer corners.

Use monochrome Hugeicons Stroke Rounded for interface actions. Copy and Close can stand alone as icons. Keep panel names and chapter destinations visible beside their icons. Use the same checkmark for a selected option or a successful copy, with an accessible name or announcement that identifies its meaning.

Give reader buttons a short action description with the shared Base UI tooltip. Use `ControlTooltip` inside React and the hydrated `TooltipButton` in Astro. Keep each control’s accessible name available on touch and before hydration. Tooltips open on hover or keyboard focus. Escape dismisses the tooltip first when its control is inside an open panel.

Site links share one preview after a brief hover or keyboard focus. Show a short passage for a page or manuscript reference, a thumbnail and caption for a figure, and the filename and format for a download. External links identify their destination and use available citation or source text. Load a preview only when a reader pauses on its link. Use the reader’s type size and theme, including for mathematics. Readers can move the pointer onto the card or dismiss it with Escape. Touch taps follow links immediately.

A bibliography preview gives the author and date, followed by the formatted reference and its DOI when available. Expand repeated-author dashes so each citation stands on its own. Links to a source within the References page show the same citation.

Interaction should be immediate and restrained. Add motion only when it materially explains a spatial change, and respect reduced-motion preferences. For page navigation, crossfade the main content over 160ms and keep the surrounding frame steady. Readers who prefer reduced motion get an immediate swap.

### Imagery

Use imagery sparingly. Appropriate assets include mathematical diagrams, archival scans, research-handout graphics, and functional illustrations. Avoid stock photography, ornamental hero art, lifestyle imagery, and decorative icon clouds.

## Composition rules

- The header title reads **XYZ Maths** on the homepage, **XYZ Books** in the catalog and book reader, and **XYZ PoW** in the problem archive and its entries. It links to the homepage. Use the full names in browser titles and the short labels **Books**, **PoW**, and **Whats new** in primary navigation. Give each collection a document-style index. Only the book reader has a book selector, contents tree, reading controls and manuscript margin.
- On the homepage, keep the wordmark in the header and the author credit in the footer. Align **Books** and **Problem of the Week** in two columns where space allows. Pair each book with a small mathematical drawing and its chapter and exercise counts. Keep the title pages in the catalog and book overviews. Stack the collections on narrow screens and let descriptions span the full width on phones.
- Link each weekly problem, its solution and its editorial from the archive and the top of all three pages. Keep the statement spoiler-free. Give the direct answer and calculation in the solution, and explain how to find and justify the method in the editorial. Show the publication date and credit the problem source.
- Centre the manuscript and its reading-order links together in a column up to 72ch wide. Wide mode fills the main pane within its 16px phone and 26px desktop gutters. Keep prose left-aligned in both modes.
- Align the reading controls to the right edge of the main pane. Place the two Hugeicons text-width buttons immediately before **Copy for LLM** and show the selected width in reverse contrast.
- When scrolling would hide the reading controls, dock them at the right end of the header. Slide the site links left to make room. If both groups cannot fit, put the links under **Menu** and keep all four reading buttons visible. Restore the original layout when the reader scrolls back to the top.
- Place **Reading settings** beside the width control. Use the manuscript’s paper and ink, a left-aligned serif heading, a thin rule and the same monospace controls as the toolbar. Keep the percentage visible between the size buttons. Place the dark mode toggle alongside them. Show six square theme previews in two rows, with a check and a strong outline on the selection. On phones, centre the panel near the bottom of the screen.
- **Customise** opens the typeface, line height and paragraph spacing controls. Apply and save each change immediately. **Done** returns to the theme grid. **Reset** restores Original, Auto, 100% and both Normal spacings while preserving appearance. Other pages offer Automatic, Light and Dark in the header’s Appearance menu.
- Let headings and rules carry hierarchy before adding containers.
- Preserve real whitespace around the document while allowing the document itself to be information-dense.
- Place the book selector beside the header title. Show the current book in the control and list books that have a web edition.
- Label numbered parts **Part I**, **Part II** and so on in the overview and the contents tree. Use the manuscript's chapter numbers before the titles in both views. Keep print page numbers aligned on the right. Give wrapped chapter headings 1.25 line spacing and balance their lines.
- Chapters sit directly beneath their part in the contents tree. Use `leading-copy` for their titles and indent continuation lines under the title when the column allows. Each heading sits beneath its nearest parent. Open the branch leading to the current destination. A chevron toggles the branch independently of its title link.
- Above the scrolling list, show the active view’s title and one sidebar menu button with an open book and chevron. The menu marks **Book contents** or **Thumbnails** with a check and places **Book overview** below a divider. The Thumbnails view shows numbered pages from the current published PDF, starting at the chapter’s print page. Selecting a thumbnail opens that page in the reading pane. Closing the preview or returning to Book contents restores the web edition at its previous position.
- Keep every figure and its caption in manuscript order in the main reading column, including figures printed in the LaTeX margin. Place a figure after a displayed equation when it would otherwise separate the equation from its introduction.
- Use the right margin for numbered text notes. Align each with its reference and stack nearby notes so they stay readable. The manuscript and notes scroll together. Pages without text notes use the full reading pane.
- Show the margin when the reading pane has at least 42rem of usable width. In narrower panes, show notes inline beside their source passages. Keep the contents visible on tablets and accessible from the header on phones. Preserve linked note numbers and return links in either layout.

## Avoid

- SaaS-style cards, pills, badges, dashboards, and feature grids
- Large decorative gradients, glows, glass effects, or soft shadows
- Excessive border radii inside the document
- Sans-serif product typography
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
