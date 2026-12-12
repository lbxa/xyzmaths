// Keep recently detached canvases for reverse scrolling. Budget pixels rather
// than pages because a zoomed sheet can dwarf dozens of thumbnails.
export class PdfCanvasCache {
  private readonly canvases = new Map<string, HTMLCanvasElement>();
  private pixels = 0;
  private readonly limit = 8 * 1024 * 1024;

  take(key: string) {
    const canvas = this.canvases.get(key);
    if (canvas) {
      this.canvases.delete(key);
      this.pixels -= canvas.width * canvas.height;
    }
    return canvas;
  }

  store(key: string, canvas: HTMLCanvasElement) {
    this.take(key);
    this.canvases.set(key, canvas);
    this.pixels += canvas.width * canvas.height;
    for (const [oldest] of this.canvases) {
      if (this.pixels <= this.limit) break;
      const evicted = this.take(oldest)!;
      evicted.width = 0;
    }
  }
}
