import { collectPreviews, type PreviewSource } from "./catalog";
import type { FragmentProvider } from "./fragments";
import { ordered } from "./model";

const sources = import.meta.glob<PreviewSource>("./sources/*.ts", { eager: true, import: "default" });
const fragments = ordered(import.meta.glob<FragmentProvider>("./types/*/fragment.ts", { eager: true, import: "default" }));

export const generatePreviews = () => collectPreviews(sources, fragments);
