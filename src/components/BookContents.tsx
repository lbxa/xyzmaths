import { useEffect, useId, useRef, useState } from "react";
import { ControlTooltip, TooltipProvider } from "@/components/ui/tooltip";
import { BookContentsIcon, ChevronDownIcon } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuGroup, DropdownMenuLinkItem,
  DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { FileTree } from "@/components/ui/file-tree";
import PdfPages from "@/components/PdfPages";
import { Separator } from "@/components/ui/separator";
import type { ContentsEntry } from "@/lib/book-contents";
import { normalizeHref, trailTo, watchPageFragment } from "@/lib/contents-location";

interface Props {
  entries: ContentsEntry[];
  currentPath: string;
  bookHref: string;
  pdfHref: string;
}

function selectionFor({ entries, currentPath, bookHref }: Omit<Props, "pdfHref">, hash: string) {
  const path = normalizeHref(currentPath);
  const trail = (hash && trailTo(entries, path + hash)) || trailTo(entries, path);
  if (trail) return { selected: trail.at(-1), open: trail.filter(entry => entry.children?.length) };
  const part = path === normalizeHref(bookHref)
    && entries.find(entry => entry.children?.length && entry.href?.startsWith(bookHref + "#"));
  return { selected: undefined, open: part ? [part] : [] };
}

const viewTitles = { contents: "Book contents", pages: "Thumbnails" };

export default function BookContents({ entries, currentPath, bookHref, pdfHref }: Props) {
  const navigation = useRef<HTMLElement>(null);
  const headingId = useId();
  const [view, setView] = useState<keyof typeof viewTitles>("contents");
  const [page, setPage] = useState<number>();
  const [initial] = useState(() => selectionFor({ entries, currentPath, bookHref }, ""));
  const [selected, setSelected] = useState(initial.selected);
  const [expanded, setExpanded] = useState(() => new Set(initial.open));

  useEffect(() => watchPageFragment(hash => {
    const { selected, open } = selectionFor({ entries, currentPath, bookHref }, hash);
    setSelected(selected);
    setExpanded(previous => open.every(entry => previous.has(entry)) ? previous : new Set([...previous, ...open]));
  }), [entries, currentPath, bookHref]);

  function toggle(entry: ContentsEntry, open: boolean) {
    setExpanded(previous => {
      const next = new Set(previous);
      if (open) next.add(entry);
      else next.delete(entry);
      return next;
    });
  }

  const overview = !selected && normalizeHref(currentPath) === normalizeHref(bookHref);
  return (
    <TooltipProvider><nav ref={navigation} aria-labelledby={headingId} className="flex min-h-0 min-w-0 flex-1 flex-col font-serif text-ink">
      <div className="flex items-center justify-between gap-phi-1">
        <h2 id={headingId} className="text-lede font-bold">{viewTitles[view]}</h2>
        <DropdownMenu>
          <ControlTooltip tip="Sidebar menu">
            <DropdownMenuTrigger
              aria-label="Sidebar menu"
              render={<Button variant="ghost" size="icon" />}
              className="group min-h-touch-target gap-phi-tight hover:bg-ink/5 data-popup-open:bg-ink/10 [@media(scripting:none)]:hidden"
            >
              <BookContentsIcon />
              <ChevronDownIcon data-icon="inline-end" className="group-data-popup-open:rotate-180" />
            </DropdownMenuTrigger>
          </ControlTooltip>
          <DropdownMenuContent container={navigation} align="end" aria-label="Sidebar menu">
            <DropdownMenuRadioGroup aria-label="Sidebar view" value={view} onValueChange={setView}>
              <DropdownMenuRadioItem value="contents" closeOnClick>{viewTitles.contents}</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="pages" closeOnClick>{viewTitles.pages}</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuLinkItem href={bookHref} aria-current={overview ? "page" : undefined}
                closeOnClick onClick={() => setView("contents")}>
                Book overview
              </DropdownMenuLinkItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <Separator className="my-phi-2" />
      <div hidden={view !== "contents"} className="min-h-0 overflow-y-auto overscroll-contain">
        <FileTree entries={entries} selected={selected} expanded={expanded} onToggle={toggle} />
      </div>
      {view === "pages" && (
        <PdfPages href={pdfHref} initialPage={initial.selected?.page} page={page} onSelect={setPage} />
      )}
    </nav></TooltipProvider>
  );
}
