import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";
import { cn } from "cn";

export function RadioGroup<Value extends string>({ className, ...props }: RadioGroupPrimitive.Props<Value>) {
  return <RadioGroupPrimitive data-slot="radio-group" className={cn("grid w-full grid-cols-3", className)} {...props} />;
}

const variants = {
  theme: "relative aspect-square min-h-touch-target flex-col gap-phi-tight bg-theme-preview hover:bg-settings-control data-checked:font-semibold",
  face: "min-h-touch-target flex-col gap-phi-tight py-phi-tight hover:not-data-checked:bg-ink/5 data-checked:bg-ink/8",
  spacing: "min-h-phi-3 py-phi-tight hover:not-data-checked:bg-ink/5 data-checked:bg-canvas pointer-coarse:min-h-touch-target",
};

export function RadioGroupItem({ variant = "theme", className, ...props }: RadioPrimitive.Root.Props & { variant?: keyof typeof variants }) {
  return (
    <RadioPrimitive.Root
      data-slot="radio-group-item"
      className={state => cn(
        "flex min-w-0 cursor-pointer items-center justify-center rounded-control font-interface text-meta text-ink select-none",
        "forced-colors:data-checked:outline-2 focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
        variants[variant],
        typeof className === "function" ? className(state) : className,
      )}
      {...props}
    />
  );
}
