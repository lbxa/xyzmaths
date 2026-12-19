import { memo, useCallback, useEffect, useRef, useState } from "react";
import { useFormatForAria, useFormatForDisplay, useHotkeys } from "@tanstack/react-hotkeys";
import { navigate } from "astro:transitions/client";
import { ControlTooltip, TooltipProvider } from "@/components/ui/tooltip";
import { BookContentsIcon, ChevronDownIcon, CloseIcon, GridViewIcon, ListIcon } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuGroup, DropdownMenuLinkItem,
  DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut,
} from "@/components/ui/dropdown-menu";
import { FileTree } from "@/components/ui/file-tree";
import PdfPages from "@/components/PdfPages";
import type { ContentsEntry } from "@/lib/book-contents";
import { normalizeHref, showReaderEvent, trailTo, watchPageFragment } from "@/lib/contents-location";
import { showSidebarEvent } from "@/lib/contents-drawer";

interface Props {
  entries: ContentsEntry[];
  currentPath: string;
  bookHref: string;
  pdfHref: string;
}

function selectionFor({ entries, currentPath, bookHref }: Omit<Props, "pdfHref">, hash: string) {
  const path = normalizeHref(currentPath);
  if (hash.startsWith("#passage-")) {
    let heading = document.getElementById(hash.slice(1))?.previousElementSibling;
    while (heading && !heading.matches("h2[id], h3[id], h4[id], h5[id], h6[id]")) heading = heading.previousElementSibling;
    if (heading) hash = "#" + heading.id;
  }
  const trail = (hash && trailTo(entries, path + hash)) || trailTo(entries, path);
  if (trail) return { selected: trail.at(-1), open: trail.filter(entry => entry.children?.length) };
  const part = path === normalizeHref(bookHref)
    && entries.find(entry => entry.children?.length && entry.href?.startsWith(bookHref + "#"));
  return { selected: undefined, open: part ? [part] : [] };
}

const viewTitles = { contents: "Book contents", pages: "Thumbnails" };
const closeLabel = "Close book contents";
const ContentsTree = memo(FileTree);

// Match Preview's sidebar views. Mod resolves to Command on Mac and Control elsewhere.
const shortcuts = { contents: "Mod+Alt+3", pages: "Mod+Alt+2", overview: "Mod+Alt+0" } as const;

export default function BookContents({ entries, currentPath, bookHref, pdfHref }: Props) {
  const navigation = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [view, setView] = useState<keyof typeof viewTitles>("contents");
  const [page, setPage] = useState<number>();
  const [initial] = useState(() => selectionFor({ entries, currentPath, bookHref }, ""));
  const [selected, setSelected] = useState(initial.selected);
  const [expanded, setExpanded] = useState(() => new Set(initial.open));
  const formatKey = useFormatForDisplay();
  const ariaKey = useFormatForAria();

  function showView(next: keyof typeof viewTitles) {
    setMenuOpen(false);
    setView(next);
    navigation.current?.dispatchEvent(new Event(showSidebarEvent, { bubbles: true }));
  }

  function openOverview() {
    setMenuOpen(false);
    setView("contents");
    void navigate(bookHref);
  }

  useHotkeys([
    { hotkey: shortcuts.contents, callback: () => showView("contents") },
    { hotkey: shortcuts.pages, callback: () => showView("pages") },
    { hotkey: shortcuts.overview, callback: openOverview },
  ], { ignoreInputs: true, ignoreDefaultPrevented: true, requireReset: true });

  useEffect(() => watchPageFragment(hash => {
    const { selected, open } = selectionFor({ entries, currentPath, bookHref }, hash);
    setSelected(selected);
    setExpanded(previous => open.every(entry => previous.has(entry)) ? previous : new Set([...previous, ...open]));
  }), [entries, currentPath, bookHref]);

  useEffect(() => {
    const showReader = () => setView("contents");
    document.addEventListener(showReaderEvent, showReader);
    return () => document.removeEventListener(showReaderEvent, showReader);
  }, []);

  const toggle = useCallback((entry: ContentsEntry, open: boolean) => {
    setExpanded(previous => {
      const next = new Set(previous);
      if (open) next.add(entry);
      else next.delete(entry);
      return next;
    });
  }, []);

  const overview = !selected && normalizeHref(currentPath) === normalizeHref(bookHref);
  const menu = (
    <DropdownMenu open={menuOpen} onOpenChange={setMenuOpen}>
      <ControlTooltip tip="Change sidebar view">
        <DropdownMenuTrigger
          aria-label="Sidebar menu"
          render={<Button variant="ghost" size="header" />}
          className="group font-semibold md:w-full md:justify-between"
        >
          {viewTitles[view]}
          <ChevronDownIcon data-icon="inline-end" className="group-data-popup-open:rotate-180" />
        </DropdownMenuTrigger>
      </ControlTooltip>
      <DropdownMenuContent container={navigation} align="start" aria-label="Sidebar menu">
        <DropdownMenuRadioGroup aria-label="Sidebar view" value={view} onValueChange={setView}>
          <DropdownMenuRadioItem value="contents" aria-keyshortcuts={ariaKey(shortcuts.contents)} closeOnClick>
            <ListIcon data-icon="inline-start" />
            {viewTitles.contents}
            <DropdownMenuShortcut>{formatKey(shortcuts.contents)}</DropdownMenuShortcut>
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="pages" aria-keyshortcuts={ariaKey(shortcuts.pages)} closeOnClick>
            <GridViewIcon data-icon="inline-start" />
            {viewTitles.pages}
            <DropdownMenuShortcut>{formatKey(shortcuts.pages)}</DropdownMenuShortcut>
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLinkItem href={bookHref} aria-current={overview ? "page" : undefined}
            aria-keyshortcuts={ariaKey(shortcuts.overview)} closeOnClick onClick={() => setView("contents")}>
            <BookContentsIcon data-icon="inline-start" className="ms-[calc(var(--spacing-phi-2)+var(--spacing-phi-0))]" />
            Book overview
            <DropdownMenuShortcut>{formatKey(shortcuts.overview)}</DropdownMenuShortcut>
          </DropdownMenuLinkItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
  return (
    <TooltipProvider><nav ref={navigation} aria-label={viewTitles[view]}
      className="relative mx-phi-1 flex min-h-0 min-w-0 flex-1 flex-col font-interface text-sm text-ink md:[@media(scripting:enabled)]:pt-phi-4 @3xs:mx-phi-2 xl:@3xs:mx-phi-3">
      <div className="flex shrink-0 items-center justify-between gap-phi-2 max-md:py-phi-1 md:absolute md:inset-x-0 md:top-phi-2 [@media(scripting:none)]:hidden">
        {menu}
        <ControlTooltip tip={closeLabel}>
          <Button type="button" data-drawer-close="left" aria-label={closeLabel}
            className="md:hidden" variant="ghost" size="header">
            <CloseIcon />
          </Button>
        </ControlTooltip>
      </div>
      <div hidden={view !== "contents"} className="min-h-0 flex-1 scroll-fade-y scroll-py-phi-4 overflow-y-auto overscroll-contain pt-phi-1 pb-phi-3 scrollbar-none [--scroll-fade-size:var(--spacing-phi-4)] [--scroll-fade-reveal:var(--spacing-phi-3)]">
        <ContentsTree entries={entries} selected={selected} expanded={expanded} onToggle={toggle} />
      </div>
      {view === "pages" && (
        <PdfPages href={pdfHref} initialPage={initial.selected?.page} page={page} onSelect={setPage} />
      )}
    </nav></TooltipProvider>
  );
}
