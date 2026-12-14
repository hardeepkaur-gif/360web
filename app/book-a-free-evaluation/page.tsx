import Script from "next/script";
import { loadLegacySiteHtml } from "@/lib/loadLegacySiteChrome";
import type { Metadata } from "next";
import { socialMeta } from "@/lib/socialMeta";

import { BreadcrumbSchemaScript } from "@/components/BreadcrumbSchemaScript";

export const dynamic = "force-dynamic";

const title = "Book a Free Evaluation | 360 Web Solutions";
const description =
  "Book a free 1-hour digital marketing strategy session with a senior strategist. Discuss SEO, PPC, GEO, and creative. No obligation.";

export const metadata: Metadata = {
  title,
  description,
  ...socialMeta({
    path: "/book-a-free-evaluation",
    title,
    description,
  }),
};

export default function BookAFreeEvaluationPage() {
  const html = loadLegacySiteHtml("book-a-free-evaluation.html");

  return (
    <>
      <BreadcrumbSchemaScript pageKey="bookAFreeEvaluation" />
      <div
        className="site-legacy"
        style={{ display: "contents" }}
        dangerouslySetInnerHTML={{ __html: html }}
        suppressHydrationWarning
      />
      <Script src="/js/main.js?v=20261211a" strategy="lazyOnload" />
      <Script src="/js/contact-booking-timezone.js?v=20250710" strategy="lazyOnload" />
    </>
  );
}
