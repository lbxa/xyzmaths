import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuLinkItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { ChevronDownIcon } from "@/components/ui/icons";
import { ControlTooltip, TooltipProvider } from "@/components/ui/tooltip";
import { siteSections } from "@/lib/site-navigation";

interface Props {
  current?: (typeof siteSections)[number]["id"];
}

export default function SiteMenu({ current }: Props) {
  return (
    <TooltipProvider><DropdownMenu>
      <ControlTooltip tip="Open site navigation">
        <DropdownMenuTrigger aria-label="Site menu" render={<Button variant="outline" size="header" />}>
          Menu <ChevronDownIcon className="max-[23rem]:hidden" data-icon="inline-end" />
        </DropdownMenuTrigger>
      </ControlTooltip>
      <DropdownMenuContent aria-label="Site menu">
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
