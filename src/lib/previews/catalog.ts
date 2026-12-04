import { isDeepStrictEqual } from "node:util";
import { previewPath } from "../link-preview-path";
import { fragmentExcerpts, type FragmentProvider, type Openings } from "./fragments";
import type { LinkExcerpt } from "./model";
import { excerptSchema } from "./schema";

export interface SourceContext {
  add(path: string, id: string, value: LinkExcerpt): void;
  fragments(markup: string, pageTitle: string, openings?: Openings): Map<string, LinkExcerpt>;
}
export type PreviewSource = (context: SourceContext) => void | Promise<void>;

function generatedRecord(value: unknown, address: string): LinkExcerpt {
  try {
    const record = excerptSchema.parse(value);
    // A recursive schema can accept cycles that a static JSON file cannot represent.
    JSON.stringify(record);
    return record;
  } catch (cause) {
    throw new Error("Invalid preview record for " + address, { cause });
  }
}

export async function collectPreviews(sources: Readonly<Record<string, PreviewSource>>, providers: readonly FragmentProvider[]) {
  const targets = new Map<string, LinkExcerpt>();
  const owners = new Map<string, { key: string; name: string }>();
  for (const name of Object.keys(sources).sort()) {
    const add: SourceContext["add"] = (path, id, value) => {
      const address = path + (id ? "#" + id : "");
      if (!path.startsWith("/") || /\/\/|[?#\\]|(?:^|\/)(?:\.|%2e){1,2}(?:\/|$)/i.test(path)) {
        throw new Error("Invalid preview page path " + path);
      }
      const record = generatedRecord(value, address);
      const key = previewPath(path, id);
      const filename = key.toLowerCase();
      const owner = owners.get(filename);
      if (owner) {
        if (owner.key !== key) throw new Error("Preview filenames differ only by case: " + owner.key + " and " + key);
        if (!isDeepStrictEqual(record, targets.get(key))) {
          throw new Error("Conflicting previews for " + address + " from " + owner.name + " and " + name);
        }
        return;
      }
      targets.set(key, record);
      owners.set(filename, { key, name });
    };
    try {
      await sources[name]({ add, fragments: (markup, title, openings) => fragmentExcerpts(markup, title, providers, openings) });
    } catch (cause) {
      throw new Error("Preview source " + name + ": " + (cause instanceof Error ? cause.message : String(cause)), { cause });
    }
  }
  return targets;
}
