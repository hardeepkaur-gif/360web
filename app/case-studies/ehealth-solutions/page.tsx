import Script from "next/script";
import type { Metadata } from "next";
import { socialMeta } from "@/lib/socialMeta";

import "../case-study-d1.css";
import { BreadcrumbSchemaScript } from "@/components/BreadcrumbSchemaScript";
import { loadLegacySiteHtml } from "@/lib/loadLegacySiteChrome";

export const metadata: Metadata = {
  title: "eHealth Solutions | 360 Web Solutions Healthcare Digital",
  description:
    "How 360 Web Solutions delivered secure clinical software, including ePrivate Prescription, EMRpro and LabLink, for private healthcare providers in the UK.",
  ...socialMeta({
    path: "/case-studies/ehealth-solutions",
    title: "eHealth Solutions | 360 Web Solutions Healthcare Digital",
    description:
      "How 360 Web Solutions delivered secure clinical software, including ePrivate Prescription, EMRpro and LabLink, for private healthcare providers in the UK.",
  }),
};

export default function EhealthSolutionsCaseStudyPage() {
  const html = loadLegacySiteHtml("case-studies/ehealth-solutions.html");

  return (
    <>
      <BreadcrumbSchemaScript caseStudy="ehealth-solutions" />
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

