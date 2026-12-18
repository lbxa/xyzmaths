import { BooksIcon, MegaphoneIcon, PuzzleIcon } from "@/components/ui/icons";

export const siteSections = [
  { id: "books", label: "Books", href: "/books/", icon: BooksIcon },
  { id: "pow", label: "PoW", href: "/pow/", icon: PuzzleIcon },
  { id: "whats-new", label: "Whats new", href: "/whats-new/", icon: MegaphoneIcon },
] as const;
