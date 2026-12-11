import Script from "next/script";
import type { Metadata } from "next";
import { caseStudySocialImage, socialMeta } from "@/lib/socialMeta";

import "../real-estate-london.css";
import { BreadcrumbSchemaScript } from "@/components/BreadcrumbSchemaScript";
import { loadLegacySiteHtml } from "@/lib/loadLegacySiteChrome";

export const metadata: Metadata = {
  title: "Real Estate Agents London Case Study | Local SEO Rankings",
  description:
    "How a ten-month local SEO programme moved Real Estate Agents London from an average map position of 8.9 to 1.1, ranking ahead of nine competitor agencies.",
  ...socialMeta({
    path: "/case-studies/real-estate-agents-london-local-seo",
    title: "Real Estate Agents London Case Study | Local SEO Rankings",
    description:
      "How a ten-month local SEO programme moved Real Estate Agents London from an average map position of 8.9 to 1.1, ranking ahead of nine competitor agencies.",
    image: caseStudySocialImage("og-real-estate-london.webp", "Real Estate Agents London"),
  }),
};

export default function RealEstateAgentsLondonLocalSeoCaseStudyPage() {
  const html = loadLegacySiteHtml(
    "case-studies/real-estate-agents-london-local-seo.html",
  );

  return (
    <>
      <BreadcrumbSchemaScript caseStudy="real-estate-agents-london-local-seo" />
      <div
        className="site-legacy"
        style={{ display: "contents" }}
        dangerouslySetInnerHTML={{ __html: html }}
        suppressHydrationWarning
      />
      <Script src="/js/main.js?v=20261211a" strategy="lazyOnload" />
    </>
  );
}
