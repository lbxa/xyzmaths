import { fileInfo } from "../../files";
import { linkUrl, readableText, shortText, type LinkProvider } from "../../links";

const extensions = new Set(["apng", "avif", "bmp", "gif", "heic", "heif", "ico", "jfif", "jpeg", "jpg", "jxl", "png", "svg", "svgz", "tif", "tiff", "webp"]);

export default {
  order: 30,
  resolve(context) {
    const { link, name, url, local, page } = context;
    const file = fileInfo(context);
    const img = link.querySelector("img");
    const src = img?.currentSrc || img?.src;
    const thumb = src ? linkUrl(src, link.baseURI) : null;
    const recognized = extensions.has(file.extension);
    if (!recognized && !file.type.startsWith("image/") && !link.classList.contains("diagram-link")
      && !(thumb && thumb.origin === url.origin && thumb.pathname === url.pathname && thumb.search === url.search)) return;
    const kind = recognized ? file.extension.toUpperCase() + " image" : "Image";
    const caption = readableText(link.closest("figure")?.querySelector("figcaption") ?? null);
    const number = /^Figure\s+[\w.-]+?\.(?=\s|$)\s*/i.exec(caption)?.[0] ?? "";
    const source = file.download === null &&
      (thumb?.origin === page.origin && /^https?:$/.test(thumb.protocol) ? thumb.href : local && url.href);
    return {
      title: shortText(link.getAttribute("data-preview-title") || number.trim().replace(/\.$/, "") || file.name || name || kind, 110),
      text: shortText(link.getAttribute("data-preview-description") || caption.slice(number.length) || img?.alt || ""),
      detail: local ? kind : kind + " · " + url.host,
      ...(source && { image: { src: source, alt: img?.alt || "" } }),
    };
  },
} satisfies LinkProvider;
