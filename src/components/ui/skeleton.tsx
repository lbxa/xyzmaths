import { cn } from "cn"

function Skeleton({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="skeleton"
      aria-hidden="true"
      className={cn("block bg-rule/25 motion-safe:animate-pulse", className)}
      {...props}
    />
  )
}

export { Skeleton }
