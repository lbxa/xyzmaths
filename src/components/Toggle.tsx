import type { ReactNode } from "react";
import { ChevronRightIcon } from "@/components/ui/icons";

interface Props {
  summary: ReactNode;
  children: ReactNode;
  open?: boolean;
}

export default function Toggle({ summary, children, open = false }: Props) {
  return (
    <details className="group/toggle" open={open}>
      <summary className="flex min-h-phi-3 w-fit cursor-pointer list-none items-center gap-phi-tight rounded-control pe-phi-tight font-bold leading-snug hover:bg-ink/5 focus-visible:outline-2 focus-visible:outline-ink [&::-webkit-details-marker]:hidden">
        <ChevronRightIcon className="size-phi-2 shrink-0 group-open/toggle:rotate-90 motion-safe:transition-transform" />
        {summary}
      </summary>
      <div className="border-s border-rule ps-phi-2">{children}</div>
    </details>
  );
}
