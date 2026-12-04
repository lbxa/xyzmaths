import type { FragmentProvider } from "@/lib/previews/fragments";
import image from "@/lib/previews/types/image/fragment";

// Extend the existing figure preview, retaining its caption and image fallback.
export default {
  order: 15,
  resolve(context) {
    const value = context.node.properties.dataScore;
    if (typeof value !== "string") return;
    const figure = image.resolve(context);
    if (figure) return { ...figure, preferredEmbed: "score", score: Number(value) };
  },
} satisfies FragmentProvider;
