import type { ComponentProps, ReactElement, ReactNode } from "react"
import { Dialog } from "@base-ui/react/dialog"
import { Command as CommandPrimitive } from "cmdk"
import { cn } from "cn"
import { SearchIcon } from "@/components/ui/icons"

function CommandDialog({
  title, description, trigger, initialFocus, className = "max-w-search", children, ...props
}: Omit<Dialog.Root.Props, "children"> & {
  title: string
  description: string
  trigger: ReactElement
  initialFocus: Dialog.Popup.Props["initialFocus"]
  className?: string
  children: ReactNode
}) {
  return (
    <Dialog.Root {...props}>
      <Dialog.Trigger render={trigger} />
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-frame/10 print:hidden" />
        <Dialog.Popup
          data-slot="command-dialog"
          initialFocus={initialFocus}
          className={cn(
            "fixed inset-x-phi-1 top-phi-1 z-50 mx-auto flex h-search-height max-h-[calc(100dvh-2*var(--spacing-phi-1))] flex-col overflow-hidden rounded-panel bg-canvas font-interface text-sm text-ink shadow-settings ring-1 ring-ink/10 outline-hidden sm:top-[10dvh] sm:max-h-[80dvh] print:hidden",
            className,
          )}
        >
          <Dialog.Title className="sr-only">{title}</Dialog.Title>
          <Dialog.Description className="sr-only">{description}</Dialog.Description>
          {children}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

function Command({ className, ...props }: ComponentProps<typeof CommandPrimitive>) {
  return <CommandPrimitive data-slot="command" className={cn("flex min-h-0 flex-1 flex-col", className)} {...props} />
}

function CommandInput({ className, ...props }: ComponentProps<typeof CommandPrimitive.Input>) {
  return (
    <div data-slot="command-input-wrapper" className="flex min-w-0 flex-1 items-center gap-phi-1">
      <SearchIcon className="size-toolbar-icon shrink-0 text-ink/50" />
      <CommandPrimitive.Input data-slot="command-input"
        className={cn("min-h-touch-target min-w-0 flex-1 text-base outline-hidden placeholder:text-ink/45", className)}
        {...props} />
    </div>
  )
}

function CommandList({ className, ...props }: ComponentProps<typeof CommandPrimitive.List>) {
  return <CommandPrimitive.List data-slot="command-list"
    className={cn("min-h-0 flex-1 scroll-fade-y scroll-py-phi-1 overflow-x-hidden overflow-y-auto overscroll-contain px-phi-1 pb-phi-1 outline-none [--scroll-fade-size:var(--spacing-phi-1)]", className)}
    {...props} />
}

function CommandEmpty({ className, ...props }: ComponentProps<typeof CommandPrimitive.Empty>) {
  return <CommandPrimitive.Empty data-slot="command-empty"
    className={cn("px-phi-2 py-phi-4 text-center text-ink/65", className)} {...props} />
}

function CommandGroup({ className, ...props }: ComponentProps<typeof CommandPrimitive.Group>) {
  return <CommandPrimitive.Group data-slot="command-group"
    className={cn("min-w-0 [&_[cmdk-group-heading]]:px-phi-1 [&_[cmdk-group-heading]]:py-phi-1 [&_[cmdk-group-heading]]:text-meta [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:text-ink/60", className)}
    {...props} />
}

function CommandItem({ className, ...props }: ComponentProps<typeof CommandPrimitive.Item>) {
  return <CommandPrimitive.Item data-slot="command-item"
    className={cn("flex min-h-phi-3 cursor-pointer items-start gap-phi-1 rounded-control px-phi-1 py-phi-0 text-ink/80 outline-hidden select-none data-[selected=true]:bg-ink/5 data-[selected=true]:text-ink pointer-coarse:min-h-touch-target forced-colors:data-[selected=true]:outline-2 [&>svg]:mt-phi-fine [&>svg]:size-phi-2 [&>svg]:shrink-0 [&>svg]:text-ink/55", className)}
    {...props} />
}

const CommandClose = Dialog.Close
const CommandLoading = CommandPrimitive.Loading

export { Command, CommandDialog, CommandClose, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandLoading }
