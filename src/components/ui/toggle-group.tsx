"use client"

import type { ComponentProps } from "react"
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group"
import { cn } from "cn"
import { touchTarget } from "./touch-target"

function ToggleGroup<Value extends string>({
  className,
  ...props
}: ComponentProps<typeof ToggleGroupPrimitive<Value>>) {
  return (
    <ToggleGroupPrimitive
      data-slot="toggle-group"
      className={state => cn(
        "inline-flex w-fit shrink-0 items-stretch gap-phi-tight font-interface pointer-coarse:gap-(--toolbar-touch-gap) data-[orientation=vertical]:flex-col",
        typeof className === "function" ? className(state) : className,
      )}
      {...props}
    />
  )
}

function ToggleGroupItem<Value extends string>({
  className,
  ...props
}: ComponentProps<typeof TogglePrimitive<Value>>) {
  return (
    <TogglePrimitive
      data-slot="toggle-group-item"
      className={state => cn(
        touchTarget,
        "inline-flex min-h-phi-3 shrink-0 cursor-pointer items-center justify-center gap-phi-tight rounded-control px-phi-tight py-phi-fine text-ink select-none",
        "hover:not-aria-pressed:bg-ink/5 aria-pressed:bg-settings-control disabled:pointer-events-none disabled:opacity-50 forced-colors:aria-pressed:outline-2",
        "focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
        "[&_svg]:pointer-events-none [&_svg]:size-toolbar-icon [&_svg]:shrink-0",
        typeof className === "function" ? className(state) : className,
      )}
      {...props}
    />
  )
}

export { ToggleGroup, ToggleGroupItem }
