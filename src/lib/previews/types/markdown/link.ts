import type { LinkProvider } from "../../links";

export default {
  order: 20,
  async resolve({ link, local, path, id, read, signal }) {
    if (!local || link.hasAttribute("download") || !/^\/(?:notes|pow)\/.*\.md$/i.test(path)) return;
    const record = await read(path.replace(/(?:\/index)?\.md$/i, "/"), id, signal);
    if (record) return { ...record, detail: "Markdown document" };
  },
} satisfies LinkProvider;
