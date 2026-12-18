export const brandType = "font-blackboard font-normal not-italic";

const titleType = "font-serif leading-none tracking-tight";
export const siteTitleType = `text-lede sm:text-heading ${titleType}`;
// Keep both halves of the reader title on one line beside the site menu.
export const readerTitleType = `text-sm min-[22rem]:text-base min-[29rem]:text-lede sm:text-heading ${titleType}`;

export function splitBrand(text: string) {
  return text.split(/(\bXYZ\b)/);
}
