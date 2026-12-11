import Script from "next/script";
import type { Metadata } from "next";
import { socialMeta } from "@/lib/socialMeta";

import { ServiceSchemaScript } from "@/components/ServiceSchemaScript";
import { loadLegacyPageWithSiteFooter } from "@/lib/loadLegacySiteChrome";

export const metadata: Metadata = {
  title: "AI Consultancy Services UK| 360 Web Solutions",
  description:
    "Are you looking for AI consultancy services for your business? We delivered a production-ready AI solution that delivers real ROI. Get a free consultation.",
  ...socialMeta({
    path: "/services/ai-consultancy-services",
    title: "AI Consultancy Services UK| 360 Web Solutions",
    description:
      "Are you looking for AI consultancy services for your business? We delivered a production-ready AI solution that delivers real ROI. Get a free consultation.",
  }),
};

export default function AiConsultancyServicesPage() {
  const html = loadLegacyPageWithSiteFooter(
    "services/ai-consultancy-services.html",
  );

  return (
    <>
      <ServiceSchemaScript slug="ai-consultancy-services" />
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

