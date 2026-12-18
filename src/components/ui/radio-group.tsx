import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";
import { cn } from "cn";

export function RadioGroup<Value extends string>({ className, ...props }: RadioGroupPrimitive.Props<Value>) {
  return <RadioGroupPrimitive data-slot="radio-group" className={cn("grid w-full grid-cols-3", className)} {...props} />;
}

const variants = {
  theme: "relative aspect-square min-h-touch-target flex-col gap-phi-tight rounded-control border border-rule bg-canvas text-ink hover:border-ink data-checked:border-ink data-checked:inset-ring data-checked:inset-ring-ink",
  face: "min-h-phi-5 flex-col gap-phi-tight",
  spacing: "min-h-touch-target gap-phi-tight",
};

export function RadioGroupItem({ variant = "theme", className, ...props }: RadioPrimitive.Root.Props & { variant?: keyof typeof variants }) {
  return (
    <RadioPrimitive.Root
      data-slot="radio-group-item"
      className={state => cn(
        "flex min-w-0 cursor-pointer items-center justify-center font-mono text-(length:--text-meta)/(--text-meta--line-height) select-none",
        "forced-colors:data-checked:outline-2 focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
        variant !== "theme" && "border border-rule not-first-of-type:border-s-0 first-of-type:rounded-s-control last-of-type:rounded-e-control hover:not-data-checked:bg-ink/5 data-checked:border-ink data-checked:bg-ink data-checked:text-canvas",
        variants[variant],
        typeof className === "function" ? className(state) : className,
      )}
      {...props}
    />
  );
}
