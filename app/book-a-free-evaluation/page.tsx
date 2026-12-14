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
      <style>{`
        .book-eval-hero{position:relative;overflow:hidden;display:flex;align-items:center;min-height:clamp(320px,42vw,480px);background:#0f2a4a}
        .book-eval-hero__bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center center;pointer-events:none}
        .book-eval-hero__overlay{position:absolute;inset:0;pointer-events:none;background:linear-gradient(90deg,rgba(8,18,36,.82) 0%,rgba(8,18,36,.5) 38%,rgba(8,18,36,.16) 70%,rgba(8,18,36,.28) 100%)}
        .book-eval-hero__inner{position:relative;z-index:1;text-align:left;padding-top:clamp(56px,8vw,88px);padding-bottom:clamp(56px,8vw,88px)}
        .book-eval-hero__title{margin:0;max-width:8.5ch;text-align:left;color:#fff;font-family:var(--font-display);font-size:clamp(40px,4.8vw,64px);font-weight:700;letter-spacing:-.03em;line-height:1.02}
        @media(max-width:720px){
          .book-eval-hero{min-height:280px}
          .book-eval-hero__overlay{background:linear-gradient(90deg,rgba(8,18,36,.86) 0%,rgba(8,18,36,.58) 58%,rgba(8,18,36,.36) 100%)}
          .book-eval-hero__title{font-size:clamp(34px,9vw,44px);max-width:10ch}
        }
      `}</style>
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
