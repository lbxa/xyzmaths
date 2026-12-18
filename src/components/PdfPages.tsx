import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import type { PDFDocumentProxy, PDFDocumentLoadingTask, RenderTask } from "pdfjs-dist";
import workerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import rendererUrl from "pdfjs-dist/build/pdf.renderer.min.mjs?url";
import { PdfCanvasCache } from "@/lib/pdf-canvas-cache";
import { usePdfWindow } from "@/lib/pdf-window";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

interface Props {
  href: string;
  initialPage?: string;
  page?: number;
  onSelect: (page: number) => void;
}

interface Edition {
  pdf: PDFDocumentProxy;
  cache: PdfCanvasCache;
  labels: string[];
  aspect: number;
}

function LoadingPages() {
  return (
    <div role="status" className="flex min-h-0 flex-col gap-phi-2 overflow-hidden px-phi-0 py-phi-3">
      <span className="sr-only">Loading PDF pages…</span>
      {Array.from({ length: 5 }, (_, index) => (
        <div key={index} className="flex w-full shrink-0 flex-col items-center gap-phi-0">
          <Skeleton className="aspect-[17/22] w-full" />
          <Skeleton className="h-phi-2 w-phi-3 rounded-control" />
        </div>
      ))}
    </div>
  );
}

function PageImage({ edition, number, width }: { edition: Edition; number: number; width: number }) {
  const host = useRef<HTMLSpanElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");
  const { pdf, cache } = edition;
  const displayed = useRef<{ key: string; canvas: HTMLCanvasElement } | null>(null);
  // Round up in small steps so a divider drag doesn't render every pixel width.
  const pixels = Math.ceil(width / 64) * 64;

  useLayoutEffect(() => () => {
    const image = displayed.current;
    if (image) {
      image.canvas.remove();
      cache.store(image.key, image.canvas);
      displayed.current = null;
    }
  }, [cache]);

  useLayoutEffect(() => {
    if (!pixels) return;
    const container = host.current!;
    const key = `${number}:${pixels}`;
    let disposed = false;
    let render: RenderTask | undefined;
    if (displayed.current?.key === key) return;
    function show(canvas: HTMLCanvasElement) {
      // Leave the previous resolution visible until its replacement is ready.
      const old = displayed.current;
      container.replaceChildren(canvas);
      if (old) cache.store(old.key, old.canvas);
      displayed.current = { key, canvas };
      setStatus("ready");
    }
    async function draw() {
      const cached = cache.take(key);
      if (cached) return show(cached);
      const page = await pdf.getPage(number);
      if (disposed) return;
      const target = document.createElement("canvas");
      target.setAttribute("role", "img");
      target.setAttribute("aria-label", `PDF page ${number}`);
      const viewport = page.getViewport({ scale: pixels / page.getViewport({ scale: 1 }).width });
      target.width = Math.ceil(viewport.width);
      target.height = Math.ceil(viewport.height);
      render = page.render({ canvas: target, viewport, partialFrames: false });
      try {
        await render.promise;
        if (!disposed) show(target);
      } finally {
        render = undefined;
        page.cleanup();
      }
    }
    draw().catch(error => {
      if (disposed) return;
      console.error("Could not render PDF page", number, error);
      if (!displayed.current) setStatus("failed");
    });
    return () => {
      disposed = true;
      render?.cancel();
    };
  }, [pdf, cache, number, pixels]);

  return <>
    {status === "loading" && <Skeleton className="size-full" />}
    {status === "failed" && <span role="alert" className="text-meta text-ink">Page unavailable</span>}
    <span ref={host} className="block [&_canvas]:block [&_canvas]:h-auto [&_canvas]:w-full" />
  </>;
}

interface ContinuousPagesProps {
  edition: Edition;
  destination: { number: number };
  current: number;
  onSelect: (page: number) => void;
}

function ContinuousPages({ edition, destination, current, onSelect }: ContinuousPagesProps) {
  const { pdf, labels, aspect } = edition;
  const viewer = useRef<HTMLDivElement>(null);
  const [enlarged, setEnlarged] = useState(false);
  const rows = usePdfWindow(viewer, pdf.numPages, destination, onSelect);

  return (
    <div ref={viewer} tabIndex={-1}
      className="relative flex min-h-0 flex-1 scroll-fade flex-col gap-phi-2 overflow-auto overscroll-contain p-phi-2 outline-none [overflow-anchor:none]">
      {labels.slice(rows.first - 1, rows.last).map((label, index) => {
        const number = rows.first + index;
        return (
          <button key={number} type="button" aria-label={`Enlarge PDF page ${label}`} aria-pressed={enlarged}
            tabIndex={current === number ? 0 : -1} style={{ aspectRatio: aspect, ...rows.margins(number) }}
            onClick={() => setEnlarged(!enlarged)}
            className="mx-auto block w-full max-w-directory shrink-0 cursor-zoom-in overflow-hidden bg-white aria-pressed:w-[200%] aria-pressed:max-w-none aria-pressed:cursor-zoom-out focus-visible:outline-2 focus-visible:outline-link">
            <PageImage edition={edition} number={number} width={Math.min(rows.width, 1920)} />
          </button>
        );
      })}
    </div>
  );
}

function PageBrowser({ edition, initialPage, page, onSelect }: Omit<Props, "href"> & { edition: Edition }) {
  const { pdf, labels, aspect } = edition;
  const [chapterPage] = useState(() => initialPage ? labels.indexOf(initialPage) + 1 : 1);
  const current = Math.min(page ?? (chapterPage || 1), pdf.numPages);
  const [preview, setPreview] = useState<{ number: number }>();
  const list = useRef<HTMLOListElement>(null);
  const rows = usePdfWindow(list, pdf.numPages, current);
  const tabStop = Math.max(rows.first, Math.min(current, rows.last));

  useLayoutEffect(() => {
    if (list.current!.contains(document.activeElement)) {
      list.current!.querySelector<HTMLButtonElement>('[aria-current="page"]')?.focus({ preventScroll: true });
    }
  }, [current, rows.first, rows.last]);

  function open(number: number) {
    onSelect(number);
    setPreview({ number });
  }

  function close() {
    setPreview(undefined);
    if (list.current!.closest("[inert]")) {
      document.querySelector<HTMLElement>("[data-drawer-toggle]")?.focus();
    } else {
      list.current!.querySelector<HTMLButtonElement>('button[tabindex="0"]')?.focus();
    }
  }

  function navigate(event: KeyboardEvent) {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.key === "Escape" && preview) {
      event.preventDefault();
      close();
      return;
    }
    const destinations: Record<string, number> = {
      ArrowLeft: current - 1, ArrowUp: current - 1, ArrowRight: current + 1, ArrowDown: current + 1,
      Home: 1, End: pdf.numPages,
    };
    const next = destinations[event.key];
    if (next === undefined) return;
    event.preventDefault();
    if (next < 1 || next > pdf.numPages) return;
    // A long jump can unmount the focused row before its successor exists.
    if (next !== current && event.currentTarget instanceof HTMLElement) {
      event.currentTarget.focus({ preventScroll: true });
    }
    open(next);
  }

  return <>
    <ol ref={list} tabIndex={-1} aria-label="PDF pages" onKeyDown={navigate}
      className="flex min-h-0 scroll-fade-y flex-col gap-phi-2 overflow-y-auto overscroll-contain scrollbar-none scroll-py-phi-4 px-phi-0 py-phi-3 [--scroll-fade-size:var(--spacing-phi-4)] [--scroll-fade-reveal:var(--spacing-phi-3)] [overflow-anchor:none]">
      {labels.slice(rows.first - 1, rows.last).map((label, index) => {
        const number = rows.first + index;
        const selected = number === current;
        return <li key={number} value={number} aria-posinset={number} aria-setsize={pdf.numPages}
          style={rows.margins(number)} className="w-full shrink-0">
          <button type="button" data-pdf-page={number} aria-label={`Page ${label}`}
            aria-current={selected ? "page" : undefined} tabIndex={number === tabStop ? 0 : -1}
            onClick={() => open(number)}
            className="group flex w-full cursor-pointer flex-col items-center gap-phi-0 rounded-control focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">
            <span style={{ aspectRatio: aspect }}
              className="block w-full overflow-hidden rounded-control bg-white brightness-95 group-hover:brightness-90">
              <PageImage edition={edition} number={number} width={Math.min(rows.width, 640)} />
            </span>
            <span className="rounded-control px-phi-1 py-phi-fine text-sidenote tabular-nums group-hover:bg-ink/5 group-aria-[current=page]:bg-settings-control group-aria-[current=page]:font-bold">
              {label}
            </span>
          </button>
        </li>;
      })}
    </ol>
    {preview && createPortal(
      <section tabIndex={-1} aria-label="PDF preview" onKeyDown={navigate} className="flex h-full flex-col bg-ink/5">
        <ContinuousPages edition={edition} destination={preview} current={current} onSelect={onSelect} />
      </section>, document.getElementById("pdf-preview")!
    )}
  </>;
}

export default function PdfPages(props: Props) {
  const [edition, setEdition] = useState<Edition>();
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let task: PDFDocumentLoadingTask | undefined;
    const controller = new AbortController();
    const { signal } = controller;
    setEdition(undefined);
    async function load() {
      const [{ getDocument, GlobalWorkerOptions }, response] = await Promise.all([
        import("pdfjs-dist"),
        fetch(props.href + "?view=edition", { signal }),
      ]);
      if (!response.ok) throw new Error(`Edition lookup failed (${response.status})`);
      const { edition } = await response.json() as { edition: number | "archive" | `local-${string}` };
      if (signal.aborted) return;
      GlobalWorkerOptions.workerSrc = workerUrl;
      GlobalWorkerOptions.rendererSrc = rendererUrl;
      // PDF.js uses a single download for files up to two chunks and for
      // hosts without range support. Larger books fetch only requested chunks.
      task = getDocument({
        url: props.href + "?view=inline&edition=" + encodeURIComponent(edition),
        rangeChunkSize: 1024 * 1024,
        disableStream: true,
        disableAutoFetch: true,
      });
      const pdf = await task.promise;
      const [firstPage, labels] = await Promise.all([pdf.getPage(1), pdf.getPageLabels()]);
      const { width, height } = firstPage.getViewport({ scale: 1 });
      if (!signal.aborted) setEdition({
        pdf, cache: new PdfCanvasCache(), aspect: width / height,
        labels: Array.from({ length: pdf.numPages }, (_, i) => labels?.[i] || String(i + 1)),
      });
    }
    load().catch(error => {
      if (signal.aborted) return;
      console.error("Could not load the manuscript", error);
      setFailed(true);
    });
    return () => {
      controller.abort();
      void task?.destroy();
    };
  }, [props.href, attempt]);

  if (failed) return <div role="alert" className="flex flex-col items-start gap-phi-1 py-phi-3">
    <p>Couldn’t load the PDF pages.</p>
    <Button variant="ghost" onClick={() => { setFailed(false); setAttempt(attempt + 1); }}>Try again</Button>
    <a href={props.href} data-astro-reload className="text-link underline">Download PDF</a>
  </div>;
  if (!edition) return <LoadingPages />;
  return <PageBrowser {...props} edition={edition} />;
}
