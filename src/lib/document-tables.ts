// Apply the same rules to native HTML, Markdown and typeset book tables.
export const documentTableStyles = [
  "[&_table]:w-full [&_table]:border-collapse [&_table]:border-y-2 [&_table]:border-ink/80 [&_table]:tabular-nums",
  "[&_table]:leading-[var(--reader-leading,var(--leading-snug))]",
  "[&_thead]:border-b [&_thead]:border-rule [&_th]:align-bottom [&_th]:font-bold [&_th:not([align])]:text-start [&_td]:align-top",
  "[&_:is(th,td)]:px-phi-tight @md:[&_:is(th,td)]:px-phi-1 [&_:is(th,td)]:py-phi-0",
  "[&_:is(td,th)_.katex]:whitespace-nowrap [&_tbody_tr]:even:bg-ink/4 [&_tbody_tr]:hover:bg-ink/10",
  "[&_caption]:caption-top [&_caption]:text-start [&_caption]:text-meta [&_caption]:leading-snug [&_caption]:empty:hidden",
  "[&_caption]:sticky [&_caption]:start-0 [&_caption]:max-w-[100cqi] [&_caption]:px-phi-1 [&_caption]:pb-phi-1",
].join(" ");

// Put these on the focusable wrapper so the table retains its native layout.
export const tableScrollClasses = [
  "@container", "mx-auto", "my-phi-3", "max-w-reading", "overflow-x-auto", "overscroll-x-contain",
  "supports-[animation-timeline:scroll()]:scroll-fade-x", "[--scroll-fade-size:var(--spacing-phi-1)]",
  "focus-visible:outline-2", "focus-visible:outline-ink", "print:overflow-visible", "print:scroll-fade-none",
];
