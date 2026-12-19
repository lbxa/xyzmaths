import { Fragment, useEffect, useState } from "react";
import BrandText from "@/components/BrandText";
import { Button } from "@/components/ui/button";
import { ArrowUpRightIcon, CheckIcon, LinkIcon } from "@/components/ui/icons";
import { Skeleton } from "@/components/ui/skeleton";
import { createExcerptReader } from "@/lib/previews/links";
import { excerptParts, type Destination } from "@/lib/search/client";
import { matchedBlocks, readTypesetSection, type TypesetSection } from "@/lib/search/preview";

export type SearchOpening = { html: string } | TypesetSection;
const highlight = "bg-link/10 font-semibold text-ink";

export function Match({ excerpt, short = false }: { excerpt: string; short?: boolean }) {
  const parts = excerptParts(excerpt);
  if (short && parts.length > 1 && parts[0].text.length > 45) {
    parts[0].text = "… " + parts[0].text.slice(-45).replace(/^\S*\s/, "");
  }
  return parts.map(({ text, match }, i) => match
    ? <mark key={i} className={highlight}>{text}</mark> : text);
}

interface PreviewProps {
  item: Destination;
  openings: WeakMap<Destination, SearchOpening>;
}

async function loadOpening(item: Destination, signal: AbortSignal) {
  if (item.preview) return readTypesetSection(item.preview.key, signal);
  const { pathname, hash } = new URL(item.url, location.origin);
  const read = createExcerptReader(fetch, location.origin);
  return read(pathname, decodeURIComponent(hash.slice(1)), signal);
}

function useOpening({ item, openings }: PreviewProps) {
  const [opening, setOpening] = useState<SearchOpening | null | undefined>(() =>
    !item.preview && item.excerpt && !item.headingMatch ? null : openings.get(item));
  useEffect(() => {
    if (opening !== undefined) return;
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        const excerpt = await loadOpening(item, controller.signal);
        if (controller.signal.aborted) return;
        if (excerpt) openings.set(item, excerpt);
        setOpening(excerpt ?? null);
      } catch {
        if (!controller.signal.aborted) setOpening(null);
      }
    }, 90);
    return () => { clearTimeout(timer); controller.abort(); };
  }, [item, openings, opening]);
  return opening;
}

function Opening({ item, opening }: { item: Destination; opening: SearchOpening | null | undefined }) {
  if (opening === undefined) return <Skeleton className="h-phi-4 rounded-control" />;
  if (opening && "blocks" in opening && item.preview) {
    const blocks = matchedBlocks(opening, item.preview);
    if (blocks.length) return blocks.map(({ start, words }) => (
      <p key={start} className="[overflow:auto_hidden] [&+p]:mt-phi-flow">
        {words.map(({ word, highlighted }, i) => {
          const content = typeof word === "string" ? word : <span dangerouslySetInnerHTML={{ __html: word.html }} />;
          return <Fragment key={i}>{i > 0 && " "}{highlighted ? <mark className={highlight}>{content}</mark> : content}</Fragment>;
        })}
      </p>
    ));
  }
  if (opening && "html" in opening && opening.html) return <div dangerouslySetInnerHTML={{ __html: opening.html }} />;
  return item.excerpt ? <Match excerpt={item.excerpt} /> : <p>Open the page to read it in full.</p>;
}

export function pathLabel(item: Destination) {
  if (item.title === item.collection) return item.url.startsWith("/notes/") ? "XYZ Books" : "XYZ Maths";
  return [item.collection, item.context].filter(Boolean).join(" / ");
}

export default function SearchPreview({ item, openings, open }: PreviewProps & { open: () => void }) {
  const opening = useOpening({ item, openings });
  const titleHtml = opening && "blocks" in opening && opening.titleHtml;
  const [copied, setCopied] = useState<boolean>();
  useEffect(() => {
    if (copied === undefined) return;
    const timer = window.setTimeout(() => setCopied(undefined), 2500);
    return () => clearTimeout(timer);
  }, [copied]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(new URL(item.url, location.origin).href);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <aside aria-label="Content preview" className="mb-phi-2 me-phi-2 ms-phi-1 mt-phi-4 flex w-2/5 min-w-0 flex-col overflow-hidden rounded-panel bg-canvas shadow-sm ring-1 ring-ink/10">
      <div className="flex shrink-0 items-start gap-phi-1 px-phi-3 pt-phi-2">
        <p className="min-w-0 flex-1 pt-phi-fine text-meta font-medium text-ink/55 [overflow-wrap:anywhere]">
          <BrandText text={pathLabel(item)} />
        </p>
        <div className="flex shrink-0 gap-phi-tight pointer-coarse:gap-phi-3 [&_button]:text-ink/65 [&_svg]:size-phi-2">
          <Button variant="ghost" size="sm" aria-label="Copy link" title="Copy link" onClick={copy}>
            {copied ? <CheckIcon /> : <LinkIcon />}
          </Button>
          <Button variant="ghost" size="sm" aria-label="Open in new tab" title="Open in new tab" onClick={open}>
            <ArrowUpRightIcon />
          </Button>
        </div>
      </div>
      <div role="status" className={copied === false ? "px-phi-3 pt-phi-1 text-meta" : "sr-only"}>
        {copied === false ? "Couldn’t copy the link. Open the page and copy its address." : copied ? "Link copied" : ""}
      </div>
      <div className="scroll-fade-y overflow-y-auto overscroll-contain px-phi-3 pt-phi-1 pb-phi-3 [overflow-wrap:anywhere]
        [&_.katex]:[font-size:inherit]! [&_.katex:has(>math[display=block])]:my-phi-1
        [&_.katex:has(>math[display=block])]:block [&_.katex:has(>math[display=block])]:[overflow:auto_hidden]
        [&_math[display=block]]:min-w-max">
        <h2 className="text-lede leading-tight font-bold has-[math]:[overflow:auto_hidden]">{titleHtml
          ? <span dangerouslySetInnerHTML={{ __html: titleHtml }} /> : <BrandText text={item.title} />}</h2>
        <div className="reader-prose mt-phi-2">
          <Opening item={item} opening={opening} />
        </div>
      </div>
    </aside>
  );
}
