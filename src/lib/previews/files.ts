import { decode, type LinkContext } from "./links";

const formats: Record<string, string> = {
  pdf: "PDF document", epub: "EPUB book", doc: "Word document", docx: "Word document", odt: "Text document",
  csv: "CSV table", xls: "Excel spreadsheet", xlsx: "Excel spreadsheet", pptx: "PowerPoint presentation",
  zip: "ZIP archive", gz: "Compressed archive", tar: "TAR archive", "7z": "Compressed archive",
  md: "Markdown document", txt: "Text file", tex: "LaTeX source", cpp: "C++ source", json: "JSON file",
  mp3: "MP3 audio", m4a: "Audio file", wav: "Audio file", ogg: "Ogg audio", flac: "Audio file",
  mp4: "MP4 video", webm: "WebM video", mov: "Video file", mkv: "Video file", avi: "Video file", vtt: "Captions",
  rar: "RAR archive", bz2: "Compressed archive", xz: "Compressed archive", rtf: "Text document",
  odp: "Presentation", ods: "Spreadsheet", xml: "XML file", py: "Python source", ipynb: "Notebook",
  js: "JavaScript source", css: "Stylesheet", yaml: "YAML file", yml: "YAML file",
};

export function fileInfo({ link, path }: LinkContext) {
  const download = link.getAttribute("download");
  const name = download || decode(path.split("/").at(-1) ?? "");
  const extension = name.match(/\.([a-z\d]{1,10})$/i)?.[1].toLowerCase() ?? "";
  const type = link.getAttribute("type")?.split(";")[0].trim().toLowerCase() ?? "";
  return { name, extension, type, download, format: Object.hasOwn(formats, extension) ? formats[extension] : undefined };
}
