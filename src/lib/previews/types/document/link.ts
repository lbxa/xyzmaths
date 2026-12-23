import { readableText, shortText, type LinkProvider } from "../../links";

function localTarget(target: Element, label: string) {
  const titles = "h1,h2,h3,h4,h5,h6,.exercise > header";
  const header = target.matches(titles) ? target : target.querySelector(titles);
  const paragraph = target.closest("p") ?? target.querySelector("p,figcaption,li,pre")
    ?? (target === header ? target.nextElementSibling : target);
  const note = target.hasAttribute("data-margin-note") ? "Margin note " + (target.getAttribute("value") ?? "") : "";
  return { title: note || readableText(header, 120) || label, text: readableText(paragraph) };
}

export default {
  order: 100,
  async resolve({ local, path, id, page, url, link, raw, name, directives, read, signal }) {
    if (!local) return;
    const doc = link.ownerDocument;
    const samePage = path.replace(/\/$/, "") === page.pathname.replace(/\/index\.html?$/i, "/").replace(/\/$/, "") && url.search === page.search;
    const target = samePage && id ? doc.getElementById(id) ?? Array.from(doc.getElementsByName(id)).find(el => el.tagName === "A") : null;
    if (target && id === "main-content") return localTarget(target, name);
    if (!id && directives) {
      const highlight = new URLSearchParams(directives).get("text");
      if (highlight) return { title: name || "Highlighted passage", text: shortText(highlight) };
    }
    if (!raw.trim() || raw.trim() === "#") return { title: name || doc.title, text: !raw.trim() ? "Reload this page." : "Go to the top of this page." };
    const description = link.getAttribute("data-preview-description");
    if (description) return { title: name || doc.title, text: shortText(description) };
    return await read(path, id, signal) ?? (target ? localTarget(target, name) : undefined);
  },
} satisfies LinkProvider;
