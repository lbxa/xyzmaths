export const readerLinkStyle =
  "reader-link rounded-control text-ink no-underline hover:bg-ink/5 focus-visible:outline-2 focus-visible:outline-ink aria-[current]:font-bold";

export const bookActionStyle =
  `${readerLinkStyle} inline-flex items-center gap-phi-0 font-interface pointer-coarse:min-h-touch-target [&_svg]:size-phi-2 [&_svg]:shrink-0`;

// Rendered exercises can contain reader controls alongside manuscript references.
export const manuscriptLinkStyles =
  "[&_a:not(.reader-link)]:text-link [&_a:not(.reader-link)]:underline [&_a:not(.reader-link):visited]:text-link-visited";
