import { prefetch } from "astro:prefetch";
import { navigate } from "astro:transitions/client";
import { ControlTooltip, TooltipProvider } from "@/components/ui/tooltip";
import type { Book } from "@/lib/books";
import { readerTitleType } from "@/lib/brand";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Props {
  books: readonly Pick<Book, "slug" | "title" | "href">[];
  currentBook?: string;
}

export default function BookSelector({ books, currentBook }: Props) {
  const items = books.map((book) => ({ value: book.slug, label: book.title }));

  function openBook(slug: string | null) {
    const book = books.find((candidate) => candidate.slug === slug);
    if (book && book.slug !== currentBook) {
      void navigate(book.href);
    }
  }

  function prefetchOtherBooks(open: boolean) {
    if (!open) return;
    for (const book of books) {
      if (book.slug !== currentBook) prefetch(new URL(book.href, location.href).href);
    }
  }

  return (
    <TooltipProvider><Select items={items} value={currentBook ?? null} onValueChange={openBook} onOpenChange={prefetchOtherBooks}>
      <ControlTooltip tip="Switch books">
        <SelectTrigger aria-label="Book" className="max-w-full font-normal aria-expanded:[&_svg]:rotate-180">
          <SelectValue className={`${readerTitleType} py-phi-fine max-[27rem]:pointer-coarse:text-sm`} placeholder="Choose a title" />
        </SelectTrigger>
      </ControlTooltip>
      <SelectContent align="start" sideOffset={4}>
        <SelectGroup>
          {items.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select></TooltipProvider>
  );
}
