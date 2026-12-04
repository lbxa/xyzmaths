import type { EmbedRenderer } from "../../embeds";
import { isObject } from "../../model";

const render: EmbedRenderer = (payload, { document, baseUrl, signal, failed }) => {
  if (!isObject(payload) || typeof payload.src !== "string" || !payload.src || typeof payload.alt !== "string") return;
  let url: URL;
  try { url = new URL(payload.src, baseUrl); } catch { return; }
  if (!/^https?:$/.test(url.protocol) || url.origin !== document.location.origin) return;
  const image = document.createElement("img");
  image.className = "block h-[min(var(--spacing-phi-7),30dvh)] w-full bg-diagram-paper object-contain aria-busy:bg-ink/5";
  image.alt = payload.alt;
  image.decoding = "async";
  image.referrerPolicy = "no-referrer";
  image.setAttribute("aria-busy", "true");
  image.addEventListener("load", () => image.removeAttribute("aria-busy"), { signal, once: true });
  image.addEventListener("error", () => failed("Image unavailable."), { signal, once: true });
  signal.addEventListener("abort", () => image.removeAttribute("src"), { once: true });
  image.src = url.href;
  return image;
};
export default render;
