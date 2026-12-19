import { contentsHiddenStorageKey, mountContentsDivider } from "./contents-width";
import { showReaderEvent } from "./contents-location";

const dockedContentsQuery = "(min-width: 48rem)";
export const showSidebarEvent = "xyzmaths:show-sidebar";

export function mountContentsDrawer(trigger: HTMLButtonElement, onOpenChange: (open: boolean) => void) {
  const shell = trigger.closest("[data-site-shell]");
  const drawer = shell?.querySelector<HTMLElement>("#left-aside");
  const closeButton = drawer?.querySelector<HTMLButtonElement>("[data-drawer-close]");
  const backdrop = shell?.querySelector<HTMLButtonElement>("[data-drawer-backdrop]");
  const header = shell?.querySelector<HTMLElement>("[data-site-header]");
  const main = shell?.querySelector<HTMLElement>("main");
  const preview = shell?.querySelector<HTMLElement>("#pdf-preview");
  if (!shell || !drawer || !closeButton || !backdrop || !header || !main) return;

  const controller = new AbortController();
  const { signal } = controller;
  const tablet = window.matchMedia(dockedContentsQuery);
  const divider = shell.querySelector<HTMLElement>("[data-contents-divider]");
  if (divider) mountContentsDivider(drawer, divider, tablet, signal);

  const root = document.documentElement;
  const setOpen = (open: boolean) => {
    const modal = !tablet.matches && open;
    drawer.dataset.open = String(modal);
    drawer.inert = !open;
    drawer.setAttribute("aria-hidden", String(!open));
    if (tablet.matches) {
      drawer.removeAttribute("role");
      drawer.removeAttribute("aria-modal");
    } else {
      drawer.setAttribute("role", "dialog");
      drawer.setAttribute("aria-modal", "true");
    }
    backdrop.dataset.open = String(modal);
    header.inert = main.inert = modal;
    if (preview) preview.inert = modal;
    onOpenChange(open);
  };

  const toggle = (open: boolean) => {
    // Opening the phone drawer leaves the desktop preference alone.
    if (tablet.matches) {
      root.toggleAttribute("data-contents-hidden", !open);
      try {
        if (open) localStorage.removeItem(contentsHiddenStorageKey);
        else localStorage.setItem(contentsHiddenStorageKey, "true");
      } catch {
        // Keep the choice for this tab when storage is unavailable.
      }
    }
    setOpen(open);
    (open && !tablet.matches ? closeButton : trigger).focus({ preventScroll: true });
  };
  const dismiss = () => toggle(false);
  const restore = () => setOpen(tablet.matches && !root.hasAttribute("data-contents-hidden"));

  trigger.addEventListener("click", () => toggle(drawer.inert), { signal });
  document.addEventListener(showReaderEvent, () => {
    if (drawer.dataset.open === "true") setOpen(false);
  }, { signal });
  drawer.addEventListener(showSidebarEvent, () => {
    if (drawer.inert) toggle(true);
  }, { signal });
  closeButton.addEventListener("click", dismiss, { signal });
  backdrop.addEventListener("click", dismiss, { signal });
  drawer.addEventListener("click", event => {
    if (drawer.dataset.open === "true" && event.target instanceof Element && event.target.closest("a[href], [data-pdf-page]")) {
      setOpen(false);
    }
  }, { signal });

  document.addEventListener("keydown", event => {
    if (drawer.dataset.open !== "true") return;
    if (event.key === "Escape") {
      if (event.defaultPrevented || document.querySelector('[role="tooltip"]:not([hidden], [data-ending-style])')) return;
      event.preventDefault();
      dismiss();
      return;
    }
    if (event.key !== "Tab") return;
    const focusable = Array.from(drawer.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    )).filter(element => element.getClientRects().length > 0);
    const first = focusable[0] ?? drawer;
    const last = focusable.at(-1) ?? drawer;
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }, { signal });

  tablet.addEventListener("change", restore, { signal });
  restore();
  return () => controller.abort();
}
