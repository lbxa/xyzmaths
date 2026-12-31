import type { Book } from "./books";

export interface SearchProps {
  searchTitle?: string;
  parents?: { title: string; href: string }[];
  book?: Book;
  chapter?: number;
  published?: string;
}

export const siteName = "XYZ Maths";

export function pageSchema(url: URL, title: string, description: string, {
  parents = [], book, chapter, published, searchTitle,
}: SearchProps) {
  const home = new URL("/", url).href;
  const site = { "@id": home + "#website" };
  const publisher = { "@type": "Organization", name: siteName, url: home };
  const common = { url: url.href, description, inLanguage: "en-AU" };
  const context = "https://schema.org";
  if (url.href === home) {
    return { "@context": context, "@type": "WebSite", ...site, ...common, name: siteName, publisher };
  }

  const trail = [{ title: siteName, href: home }, ...parents, { title, href: url.href }];
  const volume = book && {
    "@type": "Book",
    "@id": new URL(book.href + "#book", url).href,
    url: new URL(book.href, url).href,
    name: book.title,
    author: { "@type": "Person", name: book.author },
    publisher,
    isAccessibleForFree: true,
  };
  const entity = chapter ? {
    "@type": "Chapter", name: title, position: chapter, isPartOf: volume, ...common,
  } : published ? {
    "@type": "Article", headline: searchTitle ?? title, datePublished: published,
    author: { "@type": "Person", name: "Lucas Barbosa" }, publisher, ...common,
  } : volume?.url === url.href ? volume : undefined;

  return {
    "@context": context,
    "@type": "WebPage",
    ...common,
    name: searchTitle ?? title,
    isPartOf: site,
    mainEntity: entity,
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: trail.map(({ title, href }, index) => ({
        "@type": "ListItem", position: index + 1, name: title, item: new URL(href, url).href,
      })),
    },
  };
}
