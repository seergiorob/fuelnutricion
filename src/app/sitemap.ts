import { site, indexable } from "../data/business";
export default function sitemap() {
  return site && indexable ? [{ url: site }] : [];
}
