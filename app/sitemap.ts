import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/site";
import { fetchAllPostsForSitemap } from "@/lib/wordpress";

type SitemapEntry = {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
};

const staticPages: SitemapEntry[] = [
  { path: "", changeFrequency: "weekly", priority: 1 },
  { path: "/about-us", changeFrequency: "monthly", priority: 0.8 },
  { path: "/contact-us", changeFrequency: "monthly", priority: 0.8 },
  { path: "/book-a-free-evaluation", changeFrequency: "monthly", priority: 0.8 },
  { path: "/services", changeFrequency: "weekly", priority: 0.9 },
  { path: "/case-studies", changeFrequency: "monthly", priority: 0.8 },
  { path: "/blogs", changeFrequency: "weekly", priority: 0.7 },
];

/** Keep in sync with `content/partials/site-header.html` Industries dropdown. */
const industryPages: SitemapEntry[] = [
  {
    path: "/healthcare-digital-marketing-agency",
    changeFrequency: "monthly",
    priority: 0.85,
  },
  {
    path: "/fintech-marketing-agency",
    changeFrequency: "monthly",
    priority: 0.85,
  },
  {
    path: "/digital-marketing-for-law-firms",
    changeFrequency: "monthly",
    priority: 0.85,
  },
  {
    path: "/ecommerce-digital-marketing-agency",
    changeFrequency: "monthly",
    priority: 0.85,
  },
];

/** Keep in sync with `content/partials/site-header.html` Services dropdown. */
const servicePages: SitemapEntry[] = [
  "seo-services",
  "on-page-seo-services",
  "local-seo-services",
  "seo-audit-services",
  "seo-consultancy-services",
  "technical-seo-services",
  "ecommerce-seo-services",
  "seo-content-writing-services",
  "content-marketing-services",
  "content-strategy-agency",
  "copywriting-agency",
  "link-building-services",
  "ai-consultancy-services",
  "ai-marketing-agency",
  "llm-optimisation-services",
  "digital-pr-agency",
  "social-media-marketing",

  "email-marketing-services",
  "ppc-services",
  "google-ads-management-services",
  "youtube-marketing-agency",
  "conversion-rate-optimisation-services",
  "product-development-services",
  "web-development-services",
  "shopify-development-services",
].map((slug) => ({
  path: `/services/${slug}`,
  changeFrequency: "monthly" as const,
  priority: 0.8,
}));

const caseStudyPages: SitemapEntry[] = [
  "ehealth-solutions",
  "rdx-sports",
  "virco-dental",
  "xogo-sports",
  "real-estate-agents-london",
  "brodex",
  "koolmax",
  "real-estate-agents-london-google-ads",
  "real-estate-agents-london-local-seo",
].map((slug) => ({
  path: `/case-studies/${slug}`,
  changeFrequency: "monthly" as const,
  priority: 0.7,
}));

const legalPages: SitemapEntry[] = [
  "/acceptable-use-policy",
  "/cookie-policy",
  "/disclaimer",
  "/intellectual-property-notice",
  "/privacy-policy",
  "/refund-cancellation-policy",
  "/terms-and-conditions",
].map((path) => ({
  path,
  changeFrequency: "yearly" as const,
  priority: 0.3,
}));

function mapStaticEntries(entries: SitemapEntry[]): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return entries.map(({ path, changeFrequency, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticSitemap = mapStaticEntries([
    ...staticPages,
    ...industryPages,
    ...servicePages,
    ...caseStudyPages,
    ...legalPages,
  ]);

  // A WordPress failure throws: ISR keeps the last good sitemap instead of
  // publishing one with every blog URL missing.
  const posts = await fetchAllPostsForSitemap();

  const blogPostEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE_URL}/blogs/${post.slug}`,
    lastModified: new Date(post.modified),
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  return [...staticSitemap, ...blogPostEntries];
}
