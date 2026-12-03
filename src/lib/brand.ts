export const brandType = "font-blackboard font-normal not-italic";

export function splitBrand(text: string) {
  return text.split(/(\bXYZ\b)/);
}
