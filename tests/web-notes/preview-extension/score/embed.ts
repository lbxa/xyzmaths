import type { EmbedRenderer } from "@/lib/previews/embeds";

const render: EmbedRenderer = (value, { document }) => {
  if (typeof value !== "number" || value < 0 || value > 10) return;
  const meter = document.createElement("meter");
  meter.setAttribute("aria-label", "Fixture score gauge");
  meter.max = 10;
  meter.value = value;
  return meter;
};
export default render;
