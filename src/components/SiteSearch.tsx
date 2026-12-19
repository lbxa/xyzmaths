import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type RefObject } from "react";
import { useFormatForDisplay, useHotkeys } from "@tanstack/react-hotkeys";
import { navigate } from "astro:transitions/client";
import { cn } from "cn";
import BrandText from "@/components/BrandText";
import SearchPreview, { Match, pathLabel, type SearchOpening } from "@/components/SearchPreview";
import { Button } from "@/components/ui/button";
import {
  Command, CommandClose, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandLoading,
} from "@/components/ui/command";
import {
  BookContentsIcon, CloseIcon, FilterIcon, LayoutRightIcon, PageIcon, PuzzleIcon, SearchIcon,
} from "@/components/ui/icons";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { books } from "@/lib/books";
import { showReaderEvent } from "@/lib/contents-location";
import { destination, rankTitles, search, type Destination, type Filters } from "@/lib/search/client";
import { clearRecent, recentGroups, rememberPage } from "@/lib/search/recent";

const collections = [
  { value: "", label: "Everywhere" },
  ...books.map(({ title }) => ({ value: title, label: title })),
  { value: "Problem of the Week", label: "Problem of the Week" },
];
const defaults: Filters = { collection: "", titlesOnly: false, exact: false };
const batch = 12;

type Results = Awaited<ReturnType<typeof search>> & { items: Destination[] };

// Only the search island persists. Keep one result set and its lazy Pagefind
// handles here, so closing the dialog can still unmount all of its UI.
function useLastSearch() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [filters, setFilters] = useState(defaults);
  const [selection, select] = useState("");
  const [data, setData] = useState<Results>();
  const [limit, setLimit] = useState(batch);
  const [error, setError] = useState(false);
  const list = useRef<HTMLDivElement>(null);
  const scrollTop = useRef(0);
  // Discard the typeset previews when their result rows are released.
  const [openings] = useState(() => new WeakMap<Destination, SearchOpening>());
  const query = text.trim();
  const hasQuery = Boolean(query);
  const total = data?.results.length ?? 0;
  const loading = hasQuery && !error && (!data || data.items.length < Math.min(limit, total));

  const changeOpen = useCallback((next: boolean) => {
    if (!next && list.current) {
      // The portal can be hidden before React runs its unmount effects.
      scrollTop.current = hasQuery ? list.current.scrollTop : 0;
      if (!hasQuery) select("");
    }
    if (next) setError(false);
    setOpen(next);
  }, [hasQuery]);

  function resetResults() {
    setData(undefined);
    setLimit(batch);
    setError(false);
    select("");
    scrollTop.current = 0;
  }

  function changeText(value: string) {
    setText(value);
    if (value.trim() !== query) resetResults();
  }

  function changeFilters(next: Partial<Filters>) {
    setFilters(current => ({ ...current, ...next }));
    resetResults();
  }

  useEffect(() => {
    if (!open || !loading) return;
    let cancelled = false;
    const timer = window.setTimeout(async () => {
      try {
        const { results, correction } = data ?? await search(query, filters);
        if (cancelled) return;
        const term = correction ?? query;
        const previous = data?.items ?? [];
        const page = await Promise.all(results.slice(previous.length, limit).map(result => destination(result, term)));
        if (cancelled) return;
        rankTitles(page, term);
        setData({ results, correction, items: [...previous, ...page] });
        if (data && page.length) select(page[0].url);
      } catch {
        if (!cancelled) setError(true);
      }
    }, data ? 0 : 110);
    return () => { cancelled = true; clearTimeout(timer); };
  }, [open, loading, query, filters, limit, data]);

  return {
    open, changeOpen, text, query, filters, changeText, changeFilters, selection, select, list, scrollTop, openings,
    items: data?.items ?? [], total, correction: data?.correction, loading, error,
    retry: () => setError(false), more: () => setLimit(limit + batch),
  };
}

function ResultRow({ item, choose }: { item: Destination; choose: (newTab: boolean) => void }) {
  const Icon = books.some(book => item.url === book.href) ? BookContentsIcon
    : item.url.startsWith("/pow/") ? PuzzleIcon : PageIcon;
  const path = pathLabel(item);
  return (
    <CommandItem value={item.url} onSelect={() => choose(false)}
      onClickCapture={event => {
        if (event.metaKey || event.ctrlKey) {
          event.stopPropagation();
          choose(true);
        }
      }}>
      <Icon />
      <span className="min-w-0 flex-1">
        <span className="flex items-baseline gap-phi-tight max-sm:flex-col max-sm:gap-phi-fine">
          <span className="max-w-full truncate font-medium"><BrandText text={item.title} /></span>
          {path !== item.title && <span className="max-w-full shrink-[2] truncate text-meta text-ink/55 sm:max-w-1/2"><span className="max-sm:hidden">— </span><BrandText text={path} /></span>}
        </span>
        {item.excerpt && <span className="mt-phi-tight line-clamp-2 text-meta leading-snug text-ink/65 [overflow-wrap:anywhere]">
          <Match excerpt={item.excerpt} short />
        </span>}
      </span>
    </CommandItem>
  );
}

function controls(event: KeyboardEvent) {
  // Let native buttons and the collection picker handle their own keystrokes.
  if (["Enter", "Home", "End", "ArrowUp", "ArrowDown"].includes(event.key)) event.stopPropagation();
}

function SearchContents({ session, input, wide, preview, togglePreview }: {
  session: ReturnType<typeof useLastSearch>;
  input: RefObject<HTMLInputElement | null>;
  wide: boolean;
  preview: boolean;
  togglePreview: () => void;
}) {
  const [showFilters, setShowFilters] = useState(true);
  const [cleared, setCleared] = useState(false);
  const format = useFormatForDisplay();
  const { text, query, filters, changeText, changeFilters, selection, select, list, scrollTop, openings,
    items, total, correction, loading, error, retry, more } = session;
  const recent = useMemo(() => recentGroups(filters.collection), [filters.collection, cleared]);
  const heading = correction ? "Results for “" + correction + "”" : "Search results";
  const groups = query ? new Map([[heading + " (" + total + ")", items]]) : recent;
  const rows = [...groups.values()].flat();
  const hasMore = query && items.length < total && !error;
  const hasHistory = !query && [...recent.keys()].some(label => label !== "Jump to");
  const active = selection === "more" ? rows.at(-1) : rows.find(row => row.url === selection) ?? rows[0];
  const selected = selection === "more" && hasMore ? "more" : active?.url ?? "";
  // cmdk selects the first row when it synchronizes a nonempty input on
  // mount. Apply the saved selection after that initial synchronization.
  const [restoring, setRestoring] = useState(Boolean(query && items.length));
  useEffect(() => { setRestoring(false); }, []);

  function update(next: Partial<Filters>) {
    changeFilters(next);
    input.current?.focus();
  }

  function choose(item: Destination, newTab: boolean) {
    if (newTab) {
      window.open(item.url, "_blank", "noopener");
      return;
    }
    session.changeOpen(false);
    document.dispatchEvent(new Event(showReaderEvent));
    void navigate(item.url);
  }

  useLayoutEffect(() => {
    if (list.current && !restoring) list.current.scrollTop = scrollTop.current;
  }, [query, filters, list, scrollTop, restoring]);
  const previewAction = preview ? "Hide preview" : "Show preview";
  const filterAction = showFilters ? "Hide filters" : "Show filters";
  return (
    <>
      <Command label="Search XYZ Maths" shouldFilter={false} vimBindings={false} loop
        value={restoring ? rows[0]?.url ?? "" : selected} onValueChange={select}>
        <div className="flex shrink-0 items-center gap-phi-1 px-phi-2 pt-phi-tight">
          <CommandInput ref={input} placeholder="Search XYZ Maths…" value={text}
            onValueChange={changeText}
            onKeyDown={event => {
              if (active && selected !== "more" && event.key === "Enter" && (event.metaKey || event.ctrlKey) && !event.nativeEvent.isComposing) {
                event.preventDefault();
                choose(active, true);
              }
            }} />
          <div className="flex items-center gap-phi-tight pointer-coarse:gap-(--toolbar-touch-gap) [&_button[aria-pressed=false]]:text-ink/55 [&_button[aria-pressed=true]:not(:hover)]:bg-transparent [&_svg]:size-toolbar-icon" onKeyDown={controls}>
            {wide && <Button variant="ghost" size="icon" title={previewAction}
              aria-label={previewAction} aria-pressed={preview} onClick={togglePreview}><LayoutRightIcon /></Button>}
            <Button variant="ghost" size="icon" title={filterAction} aria-label={filterAction}
              aria-pressed={showFilters} onClick={() => {
                setShowFilters(!showFilters); input.current?.focus();
              }}><FilterIcon /></Button>
            <CommandClose aria-label="Close search" title="Close search"
              render={<Button variant="ghost" size="icon" className="sm:hidden" />}><CloseIcon /></CommandClose>
          </div>
        </div>
        {showFilters && <div className="flex shrink-0 flex-wrap items-center gap-x-phi-1 gap-y-phi-0 px-phi-2 py-phi-1 text-ink/60 max-sm:text-meta pointer-coarse:gap-(--toolbar-touch-gap) [&_button:not([aria-pressed=true])]:text-inherit [&_button]:text-[length:inherit]" onKeyDown={controls}>
          <Button variant="ghost" size="header" aria-pressed={filters.titlesOnly}
            onClick={() => update({ titlesOnly: !filters.titlesOnly })}><span aria-hidden="true">Aa</span> Title only</Button>
          <Select items={collections} value={filters.collection} onValueChange={value => update({ collection: value ?? "" })}>
            <SelectTrigger aria-label="Search in" className="max-w-full" aria-pressed={Boolean(filters.collection)}>
              <PageIcon /><SelectValue>{value => value || "In"}</SelectValue>
            </SelectTrigger>
            <SelectContent align="start" finalFocus={input}>
              <SelectGroup>{collections.map(({ value, label }) => <SelectItem key={value} value={value}>{label}</SelectItem>)}</SelectGroup>
            </SelectContent>
          </Select>
          <Button variant="ghost" size="header" aria-pressed={filters.exact}
            onClick={() => update({ exact: !filters.exact })}><span aria-hidden="true">“ ”</span> Exact phrase</Button>
        </div>}
        <div className="flex min-h-0 flex-1">
          <CommandList ref={list} label="Search results" aria-busy={loading}>
            {error && <div className="px-phi-1 py-phi-3 text-center" role="alert" onKeyDown={controls}>
              Search couldn’t load. <Button variant="soft" size="header" onClick={retry}>Try again</Button>
            </div>}
            {!loading && !error && !rows.length && <CommandEmpty>
              No matches. Try fewer words or change the filters.
            </CommandEmpty>}
            {[...groups].map(([label, entries]) => entries.length > 0 && (
              <CommandGroup key={label} heading={label}>
                {entries.map(item => <ResultRow key={item.url} item={item} choose={newTab => choose(item, newTab)} />)}
                {hasMore && !loading && <CommandItem value="more" onSelect={() => {
                  select(items.at(-1)!.url);
                  more();
                }}>Show more results</CommandItem>}
              </CommandGroup>
            ))}
            {loading && <CommandLoading label="Searching">
              <div className="flex flex-col gap-phi-2 p-phi-1">
                <Skeleton className="h-phi-2 w-1/3 rounded-control" />
                <Skeleton className="h-phi-2 w-3/4 rounded-control" />
              </div>
            </CommandLoading>}
          </CommandList>
          {wide && preview && active && <div className="contents" onKeyDown={controls}>
            <SearchPreview key={active.url} item={active} openings={openings} open={() => choose(active, true)} />
          </div>}
        </div>
      </Command>
      <span role="status" className="sr-only">{query && !loading && !error ? heading + " (" + total + ")" : ""}</span>
      <Separator className="opacity-15 max-sm:hidden" />
      <div className={cn("flex min-h-phi-4 shrink-0 items-center gap-phi-2 px-phi-2 text-meta text-ink/60", !hasHistory && "max-sm:hidden")}>
        <span className="hidden sm:inline"><kbd className="font-interface">{format("Mod+Enter")}</kbd> Open in new tab</span>
        {hasHistory &&
          <Button variant="ghost" size="sm" className="text-meta text-ink/60" onClick={() => {
            clearRecent(); setCleared(true); input.current?.focus();
          }}>Clear recent pages</Button>}
        <CommandClose data-slot="dialog-close" className="ms-auto hidden cursor-pointer rounded-control p-phi-tight hover:bg-ink/5 focus-visible:outline-2 sm:block" aria-label="Close search" title="Close search">Esc</CommandClose>
      </div>
    </>
  );
}

export default function SiteSearch({ pageTitle, pagePath }: { pageTitle?: string; pagePath: string }) {
  const session = useLastSearch();
  const { open, changeOpen } = session;
  const [preview, setPreview] = useState(true);
  const [wide, setWide] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const format = useFormatForDisplay();
  const toggle = () => changeOpen(!open);
  useHotkeys([
    { hotkey: "Meta+K", callback: toggle },
    { hotkey: "Control+K", callback: toggle },
  ], { ignoreInputs: !open, requireReset: true, preventDefault: true });
  useEffect(() => {
    if (pageTitle) rememberPage(pageTitle, pagePath);
  }, [pageTitle, pagePath]);
  useEffect(() => {
    if (!open) return;
    // The dialog portal is outside the island. Dismiss it before Astro swaps
    // the body, including when the reader uses the browser's Back button.
    const dismiss = () => changeOpen(false);
    document.addEventListener("astro:before-preparation", dismiss);
    return () => document.removeEventListener("astro:before-preparation", dismiss);
  }, [open, changeOpen]);
  useEffect(() => {
    // Match the site's two-column layout and skip preview downloads below it.
    const desktop = window.matchMedia("(min-width: 56rem)");
    const sync = () => setWide(desktop.matches);
    sync();
    desktop.addEventListener("change", sync);
    return () => desktop.removeEventListener("change", sync);
  }, []);
  return (
    <CommandDialog open={open} onOpenChange={changeOpen} title="Search XYZ Maths"
      description="Search both books and weekly problems. Use the arrow keys to preview a result and Enter to open it."
      initialFocus={() => {
        input.current?.select();
        return input.current;
      }} className={wide && preview ? "max-w-directory" : "max-w-search"}
      trigger={<Button variant="ghost" size="icon" aria-label="Search" aria-keyshortcuts="Meta+K Control+K"
        title={"Search (" + format("Mod+K") + ")"}><SearchIcon /></Button>}>
      <SearchContents session={session} input={input} wide={wide} preview={preview} togglePreview={() => {
        setPreview(value => !value); input.current?.focus();
      }} />
    </CommandDialog>
  );
}
