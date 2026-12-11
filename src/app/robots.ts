import { site, indexable } from "../data/business";
export default function robots() {
  return {
    rules: {
      userAgent: "*",
      ...(indexable ? { allow: "/" } : { disallow: "/" }),
    },
    sitemap: indexable ? site + "/sitemap.xml" : undefined,
  };
}
