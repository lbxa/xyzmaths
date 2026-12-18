import { Menu as MenuPrimitive } from "@base-ui/react/menu"
import { cn } from "cn"
import { CheckIcon } from "@/components/ui/icons"

const DropdownMenu = MenuPrimitive.Root
const DropdownMenuGroup = MenuPrimitive.Group
const DropdownMenuRadioGroup = MenuPrimitive.RadioGroup

function DropdownMenuTrigger(props: MenuPrimitive.Trigger.Props) {
  return <MenuPrimitive.Trigger data-slot="dropdown-menu-trigger" {...props} />
}

function DropdownMenuContent({
  container,
  align = "start",
  className,
  children,
  ...props
}: MenuPrimitive.Popup.Props &
  Pick<MenuPrimitive.Portal.Props, "container"> &
  Pick<MenuPrimitive.Positioner.Props, "align">) {
  return (
    <MenuPrimitive.Portal container={container}>
      <MenuPrimitive.Positioner align={align} sideOffset={4} positionMethod="fixed" className="isolate z-50">
        <MenuPrimitive.Popup
          data-slot="dropdown-menu-content"
          className={cn(
            "flex max-h-(--available-height) w-max min-w-phi-7 max-w-(--available-width) flex-col rounded-panel bg-canvas p-phi-tight font-interface text-sm text-ink shadow-settings outline-none",
            className
          )}
          {...props}
        >
          <div className="scroll-fade overflow-y-auto overscroll-contain">{children}</div>
        </MenuPrimitive.Popup>
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  )
}

const itemStyle =
  "flex cursor-pointer items-center gap-phi-0 rounded-control px-phi-1 py-phi-0 outline-hidden select-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink data-highlighted:bg-settings-control pointer-coarse:min-h-touch-target [&_svg]:size-phi-2"

function DropdownMenuLinkItem({ className, ...props }: MenuPrimitive.LinkItem.Props) {
  return (
    <MenuPrimitive.LinkItem
      data-slot="dropdown-menu-link-item"
      className={cn(itemStyle, "no-underline", className)}
      {...props}
    />
  )
}

function DropdownMenuRadioItem({ className, children, ...props }: MenuPrimitive.RadioItem.Props) {
  return (
    <MenuPrimitive.RadioItem
      data-slot="dropdown-menu-radio-item"
      className={cn(itemStyle, className)}
      {...props}
    >
      <MenuPrimitive.RadioItemIndicator keepMounted className="flex shrink-0 data-unchecked:invisible">
        <CheckIcon />
      </MenuPrimitive.RadioItemIndicator>
      {children}
    </MenuPrimitive.RadioItem>
  )
}

function DropdownMenuSeparator({ className, ...props }: MenuPrimitive.Separator.Props) {
  return (
    <MenuPrimitive.Separator
      data-slot="dropdown-menu-separator"
      className={cn("my-phi-tight h-px bg-ink/15", className)}
      {...props}
    />
  )
}

function DropdownMenuShortcut({ children }: { children: string }) {
  return (
    <kbd data-slot="dropdown-menu-shortcut" aria-hidden="true"
      className="ms-auto ps-phi-3 font-interface text-meta font-medium whitespace-nowrap text-ink/60 tabular-nums">
      {children}
    </kbd>
  )
}

export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLinkItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
}
