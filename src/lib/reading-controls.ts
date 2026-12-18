import { autoUpdate, computePosition, offset, shift } from "@floating-ui/dom";

export function mountReadingControls(slot: HTMLElement) {
  const shell = slot.closest("[data-site-shell]");
  const main = slot.closest("main");
  const controls = slot.querySelector<HTMLElement>('[role="group"]');
  const header = shell?.querySelector<HTMLElement>("[data-site-header]");
  const bar = header?.querySelector<HTMLElement>("[data-reading-bar]");
  const links = bar?.querySelector<HTMLElement>("[data-site-links]");
  const preview = shell?.querySelector("#pdf-preview");
  if (!main || !controls || !header || !bar || !links || !preview) return;

  let above = false;
  let stop: (() => void) | undefined;

  const dock = () => {
    // Reserve the full toolbar height before the header shrinks its icons.
    slot.style.height = controls.getBoundingClientRect().height + "px";
    controls.toggleAttribute("data-docked", true);
    bar.toggleAttribute("data-docked", true);
    let revision = 0;
    const position = async () => {
      const current = ++revision;
      const bounds = controls.getBoundingClientRect();
      const space = Math.ceil(bounds.width) + parseFloat(getComputedStyle(bar).columnGap);
      bar.toggleAttribute("data-compact", links.scrollWidth + space > bar.clientWidth);
      bar.style.setProperty("--reading-space", space + "px");

      const { x, y } = await computePosition(bar, controls, {
        strategy: "fixed",
        placement: "right",
        middleware: [
          offset(({ rects }) => -rects.floating.width),
          shift({ boundary: header, crossAxis: true }),
        ],
      });
      if (revision !== current) return;
      controls.style.left = x + "px";
      controls.style.top = y + "px";
    };
    // The header stays still while the manuscript scrolls.
    const cleanup = autoUpdate(bar, controls, position, { ancestorScroll: false });
    return () => {
      ++revision;
      cleanup();
      bar.removeAttribute("data-compact");
      bar.removeAttribute("data-docked");
      bar.style.removeProperty("--reading-space");
      slot.style.removeProperty("height");
      controls.removeAttribute("data-docked");
      controls.style.removeProperty("left");
      controls.style.removeProperty("top");
    };
  };

  const sync = () => {
    if (above && !preview.hasChildNodes()) {
      stop ??= dock();
    } else {
      stop?.();
      stop = undefined;
    }
  };
  const visibility = new IntersectionObserver(entries => {
    // Back can deliver the initial and restored scroll positions together.
    const entry = entries.at(-1)!;
    above = entry.boundingClientRect.top < (entry.rootBounds?.top ?? 0);
    sync();
  }, { root: main, threshold: 1 });
  visibility.observe(slot);
  const pdf = new MutationObserver(sync);
  pdf.observe(preview, { childList: true });
  return () => {
    visibility.disconnect();
    pdf.disconnect();
    stop?.();
  };
}
