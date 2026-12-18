export const contentsWidthStorageKey = "xyzmaths:contents-width";
export const contentsHiddenStorageKey = "xyzmaths:contents-hidden";
export const contentsWidthProperty = "--reader-contents-width";
const dragWidthProperty = "--contents-drag-width";

function setContentsWidth(width: number | null) {
  const style = document.documentElement.style;
  if (width === null) style.removeProperty(contentsWidthProperty);
  else style.setProperty(contentsWidthProperty, `${width}px`);
  try {
    if (width === null) localStorage.removeItem(contentsWidthStorageKey);
    else localStorage.setItem(contentsWidthStorageKey, String(width));
  } catch {
    // The document keeps its width when storage is unavailable.
  }
}

function contentsWidthRange(aside: HTMLElement) {
  const min = Math.ceil(parseFloat(getComputedStyle(aside).minWidth));
  if (!Number.isFinite(min)) return null; // The mobile drawer uses its own width.
  return {
    min, max: Math.round(aside.parentElement!.getBoundingClientRect().width / 2),
    value: Math.round(aside.getBoundingClientRect().width),
  };
}

export function mountContentsDivider(aside: HTMLElement, handle: HTMLElement, docked: MediaQueryList, signal: AbortSignal) {
  const grid = aside.parentElement!;
  let drag: { id: number; startX: number; startWidth: number } | undefined;

  function updateRange() {
    const range = contentsWidthRange(aside);
    if (!range || !docked.matches || !range.value) return;
    handle.setAttribute("aria-valuemin", String(range.min));
    handle.setAttribute("aria-valuemax", String(range.max));
    handle.setAttribute("aria-valuenow", String(range.value));
    handle.setAttribute("aria-valuetext", `${range.value} pixels`);
    handle.dataset.ready = "";
  }
  const observer = new ResizeObserver(updateRange);
  observer.observe(grid);
  observer.observe(aside, { box: "border-box" });
  updateRange();

  function cancelDrag() {
    if (!drag) return;
    const { id } = drag;
    drag = undefined;
    grid.style.removeProperty(dragWidthProperty);
    delete handle.dataset.dragging;
    if (handle.hasPointerCapture(id)) handle.releasePointerCapture(id);
  }
  handle.addEventListener("pointerdown", event => {
    if (!docked.matches || drag || !event.isPrimary || event.button !== 0) return;
    handle.setPointerCapture(event.pointerId);
    handle.focus({ preventScroll: true });
    drag = { id: event.pointerId, startX: event.clientX, startWidth: aside.getBoundingClientRect().width };
    handle.dataset.dragging = "";
    event.preventDefault();
  }, { signal });
  handle.addEventListener("pointermove", event => {
    if (drag?.id !== event.pointerId || !docked.matches) return;
    // The grid clamps the preview without a synchronous layout read on each move.
    grid.style.setProperty(dragWidthProperty, `${drag.startWidth + event.clientX - drag.startX}px`);
  }, { signal });
  handle.addEventListener("pointerup", event => {
    if (drag?.id !== event.pointerId) return;
    if (docked.matches && event.clientX !== drag.startX) {
      const { min, max } = contentsWidthRange(aside)!;
      const desired = Math.round(drag.startWidth + event.clientX - drag.startX);
      setContentsWidth(Math.max(min, Math.min(max, desired)));
    }
    cancelDrag();
  }, { signal });
  for (const type of ["pointercancel", "lostpointercapture"] as const) {
    handle.addEventListener(type, event => { if (drag?.id === event.pointerId) cancelDrag(); }, { signal });
  }
  handle.addEventListener("keydown", event => {
    if (!docked.matches) return;
    if (event.key === "Escape") { cancelDrag(); return; }
    const range = contentsWidthRange(aside)!;
    const step = parseFloat(getComputedStyle(document.documentElement).fontSize);
    const widths: Record<string, number | null> = {
      ArrowLeft: Math.max(range.min, range.value - step), ArrowRight: Math.min(range.max, range.value + step),
      Home: range.min, End: range.max, Enter: null,
    };
    if (!Object.hasOwn(widths, event.key)) return;
    event.preventDefault();
    cancelDrag();
    setContentsWidth(widths[event.key]);
  }, { signal });
  handle.addEventListener("dblclick", () => setContentsWidth(null), { signal });
  docked.addEventListener("change", () => { cancelDrag(); updateRange(); }, { signal });
  window.addEventListener("blur", cancelDrag, { signal });
  signal.addEventListener("abort", () => { cancelDrag(); observer.disconnect(); }, { once: true });
}
