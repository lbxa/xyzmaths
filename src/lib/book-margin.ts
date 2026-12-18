/** Extra space before each item in a column that already has a regular gap. */
export function marginOffsets(items: readonly { top: number; height: number }[], gap: number) {
  let bottom = 0;
  return items.map(({ top, height }, index) => {
    const earliest = bottom + (index === 0 ? 0 : gap);
    const extra = Math.max(0, top - earliest);
    bottom = earliest + extra + height;
    return extra;
  });
}

interface MarginNote {
  note: HTMLLIElement;
  reference: HTMLElement;
  placeholder: Comment;
}

const closedDisclosure = "details:not([open])";

function fragmentId(hash: string) {
  try {
    return decodeURIComponent(hash.slice(1));
  } catch {
    return hash.slice(1);
  }
}

function findMarginNotes(body: HTMLElement): MarginNote[] {
  const doc = body.ownerDocument;
  const notes: MarginNote[] = [];
  for (const note of body.querySelectorAll<HTMLLIElement>("li[data-margin-note]:not(:has(figure, img))")) {
    const back = note.querySelector<HTMLAnchorElement>("a.footnote-back[href]");
    const reference = back && doc.getElementById(fragmentId(back.hash));
    if (!reference || !body.contains(reference)) continue;
    notes.push({ note, reference, placeholder: doc.createComment("Manuscript margin note") });
  }
  return notes.sort((a, b) => {
    if (a.reference === b.reference) return 0;
    return a.reference.compareDocumentPosition(b.reference) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
  });
}

export function mountBookMargin(spread: HTMLElement) {
  const body = spread.querySelector<HTMLElement>("[data-reading-body]");
  const rail = spread.querySelector<HTMLElement>("#right-aside");
  const list = rail?.querySelector<HTMLOListElement>("[data-margin-items]");
  if (!body || !rail || !list) return;
  const notes = findMarginNotes(body);
  if (!notes.length) return;

  const listeners = new AbortController();
  const { signal } = listeners;
  let marginNotes: MarginNote[] = [];
  let wideMode: boolean | undefined;
  let printing = false;
  let frame = 0;

  function position() {
    const top = list!.getBoundingClientRect().top;
    const gap = parseFloat(getComputedStyle(list!).rowGap) || 0;
    // Read every box before writing. The list stays in normal flow even when
    // several notes must extend below the final lines of the manuscript.
    const measurements = marginNotes.map(({ reference, note }) => ({
      top: reference.getBoundingClientRect().top - top,
      height: note.getBoundingClientRect().height,
    }));
    marginOffsets(measurements, gap).forEach((offset, index) => {
      const style = marginNotes[index].note.style;
      const value = `${offset}px`;
      if (style.getPropertyValue("--margin-offset") !== value) style.setProperty("--margin-offset", value);
    });
  }

  function schedule() {
    if (frame || signal.aborted) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      layout();
    });
  }

  function placeNotes(wide: boolean) {
    wideMode = wide;
    const focus = spread.ownerDocument.activeElement;
    let movedFocus = false;
    marginNotes = [];
    for (const entry of notes) {
      const { note, reference, placeholder } = entry;
      // The placeholder preserves the note's disclosure ancestry while it is in the margin.
      const source = placeholder.parentElement ?? note;
      const show = wide && !source.closest(closedDisclosure) && !reference.closest(closedDisclosure);
      if (show !== (note.parentElement === list)) {
        movedFocus ||= note.contains(focus);
        if (show) {
          note.replaceWith(placeholder);
          list!.insertBefore(note, list!.children.item(marginNotes.length));
        } else {
          placeholder.replaceWith(note);
          note.style.removeProperty("--margin-offset");
        }
      }
      if (show) marginNotes.push(entry);
    }
    rail!.hidden = marginNotes.length === 0;
    spread.toggleAttribute("data-margin-active", marginNotes.length > 0);
    if (movedFocus && focus instanceof HTMLElement && focus.isConnected && !focus.closest(closedDisclosure)) {
      focus.focus({ preventScroll: true });
    }
  }

  function layout() {
    // The reader's container query decides whether the manuscript and notes fit side by side.
    const wide = !printing && getComputedStyle(spread).display === "grid";
    if (wide !== wideMode) placeNotes(wide);
    if (marginNotes.length) position();
  }

  const sizes = new ResizeObserver(schedule);
  sizes.observe(spread);
  sizes.observe(body);
  const column = body.querySelector("#reading-column");
  if (column) sizes.observe(column);
  for (const { note } of notes) sizes.observe(note);
  const readerLayout = new MutationObserver(changes => {
    // Typography affects positions. Only opening or closing a solution can
    // change which notes belong in the margin without a breakpoint change.
    if (changes.some(change => change.attributeName === "open")) wideMode = undefined;
    schedule();
  });
  readerLayout.observe(document.documentElement, {
    attributes: true,
    attributeFilter: [
      "data-reading-width", "data-reader-size", "data-reader-theme",
      "data-reader-face", "data-reader-leading", "data-reader-flow",
    ],
  });
  readerLayout.observe(body, { attributes: true, subtree: true, attributeFilter: ["open"] });
  spread.addEventListener("load", schedule, { capture: true, signal });
  spread.addEventListener("error", schedule, { capture: true, signal });
  document.fonts?.addEventListener("loadingdone", schedule, { signal });
  document.fonts?.ready.then(schedule);
  window.addEventListener("resize", schedule, { signal });
  window.addEventListener("beforeprint", () => { printing = true; placeNotes(false); }, { signal });
  window.addEventListener("afterprint", () => { printing = false; schedule(); }, { signal });
  layout();

  return () => {
    listeners.abort();
    sizes.disconnect();
    readerLayout.disconnect();
    cancelAnimationFrame(frame);
    placeNotes(false);
  };
}
