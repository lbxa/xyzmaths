import { fileInfo } from "../../files";
import { shortText, type LinkProvider } from "../../links";

export default {
  order: 40,
  resolve(context) {
    const { link, name, local, url } = context;
    const file = fileInfo(context);
    if (file.download === null && !file.format && (!file.type || /^(?:text\/html|application\/xhtml\+xml)\b/.test(file.type))) return;
    const kind = file.type === "application/pdf" ? "PDF document"
      : file.format || file.type || (file.extension ? file.extension.toUpperCase() + " file" : "Download");
    const title = name || file.name || kind;
    return { title: shortText(title, 110), text: shortText(link.getAttribute("data-preview-description") || (title === file.name ? "" : file.name)),
      detail: local ? kind : kind + " · " + url.host };
  },
} satisfies LinkProvider;
