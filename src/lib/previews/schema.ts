import { z } from "astro/zod";

// Content collection validation and static publication retain the same fields.
export const excerptSchema = z.object({
  titleHtml: z.string(),
  html: z.string(),
  detail: z.string().optional(),
  preferredEmbed: z.string().optional(),
}).catchall(z.json());
