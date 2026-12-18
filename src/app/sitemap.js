import { topics, getYears, profile } from "@/content/index.js";

export const dynamic = "force-static";

export default function sitemap() {
  const base = profile.siteUrl;
  return [
    "/",
    "/ask/",
    "/rewind/",
    "/resume/",
    ...topics.map((t) => `/ask/${t.id}/`),
    ...getYears().map((y) => `/rewind/${y.year}/`),
  ].map((path) => ({ url: `${base}${path}` }));
}
