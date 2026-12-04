import type { PreviewPresenter } from "./previews/client";

type Point = { x: number; y: number };

function positionReference(link: Element, point?: Point) {
  const map = link.closest("map[name]");
  const mapImage = map && Array.from(document.images).find(img => img.useMap === "#" + map.getAttribute("name"));
  const surface = mapImage || link.querySelector("img") || link;
  const bounds = surface.getBoundingClientRect();
  if (!mapImage && bounds.height < innerHeight / 2) return link;

  // A map area has no box, and a large linked image can fill the screen.
  // Keep a point on the image attached to it as the manuscript scrolls.
  const x = point?.x ?? (Math.max(0, bounds.left) + Math.min(innerWidth, bounds.right)) / 2;
  const y = point?.y ?? (Math.max(0, bounds.top) + Math.min(innerHeight, bounds.bottom)) / 2;
  const dx = Math.min(1, Math.max(0, (x - bounds.left) / (bounds.width || 1)));
  const dy = Math.min(1, Math.max(0, (y - bounds.top) / (bounds.height || 1)));
  return { contextElement: surface, getBoundingClientRect() {
    const rect = surface.getBoundingClientRect();
    return new DOMRect(rect.left + dx * rect.width, rect.top + dy * rect.height, 1, 1);
  } };
}

export function mountSectionPreview(card: HTMLElement) {
  const loading = card.querySelector<HTMLElement>("[data-preview-loading]")!;
  const title = card.querySelector<HTMLElement>("[data-preview-title]")!;
  const excerpt = card.querySelector<HTMLElement>("[data-preview-excerpt]")!;
  const media = card.querySelector<HTMLElement>("[data-preview-media]")!;
  const detail = card.querySelector<HTMLElement>("[data-preview-detail]")!;
  const hover = matchMedia("(any-hover: hover)");
  const events = new AbortController();
  const { signal } = events;
  let active: Element | undefined;
  let nativeTitle: string | null = null;
  let temporaryLabel = false;
  let request: AbortController | undefined;
  let openTimer: number | undefined;
  let closeTimer: number | undefined;
  let presenter: Promise<PreviewPresenter> | undefined;

  function close() {
    clearTimeout(openTimer);
    clearTimeout(closeTimer);
    request?.abort();
    request = undefined;
    if (active) {
      if (nativeTitle !== null && !active.hasAttribute("title")) active.setAttribute("title", nativeTitle);
      if (temporaryLabel && active.getAttribute("aria-label") === nativeTitle) active.removeAttribute("aria-label");
      const descriptions = active.getAttribute("aria-describedby")?.split(/\s+/).filter(id => id && id !== card.id);
      if (descriptions?.length) active.setAttribute("aria-describedby", descriptions.join(" "));
      else active.removeAttribute("aria-describedby");
    }
    nativeTitle = null;
    temporaryLabel = false;
    media.replaceChildren();
    media.hidden = true;
    active = undefined;
    card.hidden = true;
  }

  async function show(link: Element, point?: Point) {
    if (!link.isConnected || link.closest("[inert],[aria-disabled=true]")) return close();
    request = new AbortController();
    const { signal } = request;
    loading.hidden = false;
    title.textContent = "";
    excerpt.replaceChildren();
    detail.textContent = "";
    nativeTitle = link.getAttribute("title");
    if (nativeTitle !== null) {
      temporaryLabel = !link.matches("[aria-label],[aria-labelledby],[alt]") && !link.textContent?.trim() && !link.querySelector("img[alt]:not([alt=''])");
      if (temporaryLabel) link.setAttribute("aria-label", nativeTitle);
      link.removeAttribute("title");
    }
    card.setAttribute("aria-busy", "true");

    // Both modules stay off the initial loading path, including on touch devices.
    presenter ??= import("./previews/client").then(({ createPreviewPresenter }) =>
      createPreviewPresenter({ title, excerpt, detail, media })
    ).catch(error => { presenter = undefined; throw error; });
    void presenter.then(render => render(link, signal, nativeTitle)).catch(() => {
      if (!signal.aborted) excerpt.textContent = "Preview unavailable. Follow the link to open the destination.";
    }).finally(() => {
      if (signal.aborted) return;
      loading.hidden = true;
      card.removeAttribute("aria-busy");
      const descriptions = link.getAttribute("aria-describedby")?.split(/\s+/).filter(Boolean) ?? [];
      link.setAttribute("aria-describedby", [...new Set([...descriptions, card.id])].join(" "));
    });

    try {
      const { autoUpdate, computePosition, flip, hide, inline, shift, size } = await import("@floating-ui/dom");
      if (signal.aborted) return;
      card.style.visibility = "hidden";
      card.style.removeProperty("max-width");
      card.style.removeProperty("--preview-height");
      card.hidden = false;
      // The transparent padding is also a hoverable bridge from the link.
      const placement = link.closest("#left-aside") ? "right-start" : "bottom-start";
      const reference = positionReference(link, point);
      const middleware = [
        reference instanceof Element && inline(point),
        flip({ fallbackAxisSideDirection: "end" }),
        shift(),
        size({ apply({ availableWidth, availableHeight }) {
          if (signal.aborted) return;
          card.style.maxWidth = Math.max(0, availableWidth) + "px";
          card.style.setProperty("--preview-height", Math.max(0, availableHeight) + "px");
        } }),
        hide(),
      ];
      const update = async () => {
        const { x, y, middlewareData } = await computePosition(reference, card, { placement, strategy: "fixed", middleware });
        if (signal.aborted) return;
        if (middlewareData.hide?.referenceHidden || !link.isConnected) return close();
        card.style.left = x + "px";
        card.style.top = y + "px";
        card.style.visibility = "visible";
      };
      const stop = autoUpdate(reference, card, () => { void update().catch(() => { if (!signal.aborted) close(); }); });
      signal.addEventListener("abort", stop, { once: true });
    } catch {
      if (!signal.aborted) close();
    }
  }

  function schedule(link: Element, point?: Point) {
    clearTimeout(closeTimer);
    if (link === active) return;
    close();
    active = link;
    openTimer = window.setTimeout(() => void show(link, point), 220);
  }

  function leave(next: EventTarget | null) {
    if (next instanceof Node && (active?.contains(next) || card.contains(next))) return;
    if (card.hidden) close();
    else closeTimer = window.setTimeout(close, 160);
  }

  const linkAt = (target: EventTarget | null) => target instanceof Element
    ? target.closest("a[href],area[href],a[xlink\\:href]") : null;

  document.addEventListener("pointerover", event => {
    if (event.pointerType === "touch" || !hover.matches || event.buttons) return;
    if (event.target instanceof Node && card.contains(event.target)) return clearTimeout(closeTimer);
    const link = linkAt(event.target);
    if (link && !(event.relatedTarget instanceof Node && link.contains(event.relatedTarget))) {
      schedule(link, { x: event.clientX, y: event.clientY });
    }
  }, { signal });
  document.addEventListener("pointerout", event => {
    if (!active || event.pointerType === "touch" || active.matches(":focus-visible")) return;
    if (linkAt(event.target) === active || (event.target instanceof Node && card.contains(event.target))) leave(event.relatedTarget);
  }, { signal });
  document.addEventListener("focusin", event => {
    const link = linkAt(event.target);
    if (link?.matches(":focus-visible")) schedule(link);
  }, { signal });
  document.addEventListener("focusout", event => {
    if (active && linkAt(event.target) === active) close();
  }, { signal });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && active) {
      if (!card.hidden) event.preventDefault();
      close();
    }
  }, { capture: true, signal });
  document.addEventListener("pointerdown", event => {
    if (!(event.target instanceof Node && card.contains(event.target))) close();
  }, { capture: true, signal });
  document.addEventListener("click", event => { if (linkAt(event.target)) close(); }, { signal });
  document.addEventListener("astro:before-swap", close, { signal });
  window.addEventListener("pagehide", close, { signal });
  window.addEventListener("blur", close, { signal });
  hover.addEventListener("change", close, { signal });
  return () => { events.abort(); close(); };
}
