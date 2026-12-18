import * as React from "react"
import { Popover as PopoverPrimitive } from "@base-ui/react/popover"
import { cn } from "cn"

function Popover({ ...props }: PopoverPrimitive.Root.Props) {
  return <PopoverPrimitive.Root data-slot="popover" {...props} />
}

function PopoverTrigger({ ...props }: PopoverPrimitive.Trigger.Props) {
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />
}

function PopoverClose(props: PopoverPrimitive.Close.Props) {
  return <PopoverPrimitive.Close data-slot="popover-close" {...props} />
}

function PopoverContent({
  className,
  mobileSheet = false,
  align = "center",
  alignOffset = 0,
  side = "bottom",
  sideOffset = 4,
  ...props
}: PopoverPrimitive.Popup.Props & { mobileSheet?: boolean } &
  Pick<
    PopoverPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset"
  >) {
  return (
    <PopoverPrimitive.Portal>
      {mobileSheet && <PopoverPrimitive.Backdrop className="fixed inset-0 z-50 bg-black/20 sm:hidden" />}
      <PopoverPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        className={cn("isolate z-50", mobileSheet &&
          "max-sm:fixed! max-sm:inset-x-0! max-sm:top-auto! max-sm:bottom-phi-2! max-sm:mx-auto max-sm:w-fit max-sm:transform-none!")}
      >
        <PopoverPrimitive.Popup
          data-slot="popover-content"
          className={cn(
            "flex max-h-(--available-height) w-settings max-w-(--available-width) flex-col overflow-hidden rounded-panel bg-canvas font-interface text-sm text-ink shadow-settings outline-hidden print:hidden",
            mobileSheet && "max-sm:max-h-[calc(100dvh-2*var(--spacing-phi-2))] max-sm:max-w-[calc(100vw-2*var(--spacing-phi-1))]",
            className
          )}
          {...props}
        />
      </PopoverPrimitive.Positioner>
    </PopoverPrimitive.Portal>
  )
}

function PopoverHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="popover-header"
      className={cn("relative flex min-h-touch-target shrink-0 items-center justify-center px-phi-4 pt-phi-tight", className)}
      {...props}
    />
  )
}

function PopoverTitle({ className, ...props }: PopoverPrimitive.Title.Props) {
  return (
    <PopoverPrimitive.Title
      data-slot="popover-title"
      className={cn("text-center text-base leading-tight font-semibold tracking-tight text-ink/80", className)}
      {...props}
    />
  )
}

export {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
}
