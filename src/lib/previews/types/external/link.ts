import { decode, shortText, type LinkProvider } from "../../links";

export default {
  order: 90,
  resolve({ local, name, url, path, link }) {
    if (local) return;
    const description = shortText(link.getAttribute("data-preview-description") || "");
    const address = (name ? url.host : "") + (path === "/" ? "" : decode(path));
    return { title: name || url.host, text: description || shortText(address), ...(description && { detail: url.host }) };
  },
} satisfies LinkProvider;
