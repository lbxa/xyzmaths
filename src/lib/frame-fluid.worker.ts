import { createFrameFluid } from "./frame-fluid";

type Setup = { canvas: OffscreenCanvas; stops: [number, string][] };
let step: ReturnType<typeof createFrameFluid>;

// The frame sends another impulse only after the last one has been painted.
self.onmessage = ({ data }: MessageEvent<Setup | number>) => {
  if (typeof data === "number") step?.(data);
  else step = createFrameFluid(data.canvas, data.stops);
  self.postMessage(Boolean(step));
};
