import { fileInfo } from "../../files";
import { readableText, type LinkProvider } from "../../links";

export default {
  order: 10,
  async resolve(context) {
    const { link, local, id, url, read, page, signal } = context;
    const entry = link.closest(".csl-entry[id],[role=doc-biblioentry][id]");
    if (!entry || (local && id.startsWith("ref-"))) return;
    const record = await read(page.pathname, entry.id, signal);
    const source = [fileInfo(context).format, url.host].filter(Boolean).join(" · ");
    if (!record) return { title: "Reference", text: readableText(entry).split(/https?:\/\//)[0].trim(), detail: source };
    const detail = record.detail && /^(?:dx\.)?doi\.org$/i.test(url.hostname)
      ? record.detail : [record.detail, source].filter(Boolean).join(" · ");
    return { ...record, detail };
  },
} satisfies LinkProvider;
