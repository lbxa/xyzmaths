// Keep manuscript and editorial headings on the same type and spacing scale.
export const documentHeadingStyles = [
  "[&_:is(h1,h2,h3,h4,h5,h6)]:font-bold [&_:is(h1,h2,h3,h4,h5,h6)]:leading-tight [&_:is(h1,h2,h3,h4,h5,h6)]:text-balance",
  "[&_h1]:mb-phi-4 [&_h1]:text-title",
  "[&_h2]:mt-phi-5 [&_h2]:text-heading",
  "[&_h3]:mt-phi-4 [&_h3]:text-subsection",
  "[&_h4]:mt-phi-3 [&_h4]:text-lede",
  "[&_h5]:mt-phi-2 [&_h5]:text-minor-heading",
  "[&_h6]:mt-phi-1 [&_h6]:text-minor-heading [&_h6]:italic",
].join(" ");
