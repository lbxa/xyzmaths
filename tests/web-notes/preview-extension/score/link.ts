import type { LinkProvider } from "@/lib/previews/links";

export default {
  order: 15,
  resolve({ local, path, read, signal }) {
    if (local && path.endsWith(".score")) return read(path, "", signal);
  },
} satisfies LinkProvider;
