import { brandType, splitBrand } from "@/lib/brand";

export default function BrandText({ text }: { text: string }) {
  const parts = splitBrand(text);
  if (parts.length === 1) return text;

  return <span>{parts.map((part, index) => part === "XYZ"
    ? <span key={index} className={brandType}>{part}</span>
    : part)}</span>;
}
