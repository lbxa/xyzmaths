import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuLinkItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { BookContentsIcon, MenuIcon } from "@/components/ui/icons";
import { ControlTooltip, TooltipProvider } from "@/components/ui/tooltip";
import type { Book } from "@/lib/books";
import { siteSections } from "@/lib/site-navigation";

interface Props {
  current?: (typeof siteSections)[number]["id"];
  books?: readonly Pick<Book, "title" | "href">[];
}

export default function SiteMenu({ current, books }: Props) {
  return (
    <TooltipProvider><DropdownMenu>
      <ControlTooltip tip="Open site navigation" disableHoverablePopup>
        <DropdownMenuTrigger aria-label="Site menu" render={<Button variant="ghost" size="icon" />}>
          <MenuIcon />
        </DropdownMenuTrigger>
      </ControlTooltip>
      <DropdownMenuContent align="end" aria-label="Site menu">
        {books && <DropdownMenuGroup className="min-[32rem]:hidden">
          <DropdownMenuLinkItem href="/" closeOnClick>Home</DropdownMenuLinkItem>
          {books.map(({ title, href }) => (
            <DropdownMenuLinkItem key={href} href={href} className="min-[22rem]:hidden" closeOnClick>
              <BookContentsIcon data-icon="inline-start" />{title}
            </DropdownMenuLinkItem>
          ))}
        </DropdownMenuGroup>}
        <DropdownMenuGroup>
          {siteSections.map(({ id, label, href, icon: Icon }) => (
            <DropdownMenuLinkItem key={id} href={href} closeOnClick aria-current={id === current ? "location" : undefined}
              className="justify-start gap-phi-0 aria-[current]:font-bold [&_svg]:size-phi-2">
              <Icon data-icon="inline-start" />{label}
            </DropdownMenuLinkItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu></TooltipProvider>
  );
}
