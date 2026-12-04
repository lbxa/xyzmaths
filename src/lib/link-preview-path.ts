function encodePart(value: string) {
  return encodeURIComponent(value).replaceAll("~", "~7E").replaceAll("%", "~");
}

function pagePart(segment: string) {
  try { segment = decodeURIComponent(segment); } catch { /* Keep a literal percent sign. */ }
  // A directory for a page named "page.json" can sit beside page.json.
  return encodePart(segment).replace(/\.(?=json$)/i, "~2E");
}

// Astro receives a route path, the browser a URL pathname. Give both the
// same filesystem-safe key, including for Unicode slugs and encoded slashes.
export function previewPath(pathname: string, fragment = "") {
  const parts: string[] = [];
  for (const segment of pathname.replace(/\/index\.html?$/i, "/").split("/").filter(Boolean)) {
    const encoded = pagePart(segment);
    if (encoded.length > 240) parts.push("~slug", ...encoded.match(/.{1,180}/g)!, "~end");
    else parts.push(encoded);
  }
  const id = encodePart(fragment);
  if (id.length > 240) {
    // An encoded route segment cannot contain "~id". Even a deep route with
    // a slug identical to one of the chunks has a distinct preview URL.
    parts.push("~id", ...id.match(/.{1,180}/g)!);
  } else parts.push(id ? "id-" + id : "page");
  return parts.join("/");
}
