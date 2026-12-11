import Script from "next/script";
import type { Metadata } from "next";
import { socialMeta } from "@/lib/socialMeta";

import { BreadcrumbSchemaScript } from "@/components/BreadcrumbSchemaScript";
import { loadLegacyPageWithSiteFooter } from "@/lib/loadLegacySiteChrome";

const LAW_FIRMS_TITLE = "Digital Marketing for Law Firms London";
const LAW_FIRMS_DESCRIPTION =
  "360 Web Solutions provides digital marketing for law firms. It includes SEO, Google Ads, web and AI search, built to win instructions. Get your free audit now.";

export const metadata: Metadata = {
  title: LAW_FIRMS_TITLE,
  description: LAW_FIRMS_DESCRIPTION,
  keywords: ["digital marketing for law firms"],
  ...socialMeta({
    path: "/digital-marketing-for-law-firms",
    title: LAW_FIRMS_TITLE,
    description: LAW_FIRMS_DESCRIPTION,
  }),
};

const LAW_FIRMS_ROUTE_CSS = `

/* Hero background */
.hero.hero--healthcare.hero--law-firms .hero__bg-image {
  background-image: url("/assets/images/digital-marketing-for-law-firms-hero.webp");
  background-position: center;
}

body:has(#law-firms-hero-title) #law-firms-hero-form .hero-lead__title {
  font-size: 22px;
}

/* Trust strip */
#law-firms-built-for-regulated .healthcare-regulated__list {
  max-width: 920px;
}
#law-firms-built-for-regulated .healthcare-regulated__item {
  align-items: flex-start;
}
#law-firms-built-for-regulated .law-regulated__body {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}
#law-firms-built-for-regulated .law-regulated__desc {
  font-size: 13.5px;
  font-weight: 400;
  line-height: 1.55;
  color: var(--ink-3);
}

/* Services include — panel alignment */
@media (min-width: 1081px) {
  body:has(#law-firms-hero-title) #law-firms-marketing-services-include .svc-body {
    align-items: start;
  }

  body:has(#law-firms-hero-title) #law-firms-marketing-services-include .svc-right {
    min-height: 0 !important;
  }
}

@media (max-width: 767px) {
  #law-firms-marketing-services-include.svc-sec {
    padding-left: 15px;
    padding-right: 15px;
    box-sizing: border-box;
  }
}

/* Brand links */
#law-firms-why-different .seo-who-needs__lede a.brand-link,
#law-firms-marketing-services-include .svc-img-desc a.brand-link,
#law-firms-ai-search .seo-matters__lead a.brand-link,
#law-firms-ai-search .seo-matters__text a.brand-link,
#faq-law-firms a.brand-link {
  color: var(--coral) !important;
  -webkit-text-fill-color: var(--coral) !important;
  font-weight: 600;
  text-decoration: none !important;
}

#law-firms-why-different .seo-who-needs__lede a.brand-link:hover,
#law-firms-ai-search .seo-matters__lead a.brand-link:hover,
#law-firms-ai-search .seo-matters__text a.brand-link:hover {
  color: var(--coral-2) !important;
  -webkit-text-fill-color: var(--coral-2) !important;
}

#law-firms-marketing-services-include .svc-img-desc a.brand-link:hover,
#faq-law-firms a.brand-link:hover {
  color: var(--coral-2) !important;
  -webkit-text-fill-color: var(--coral-2) !important;
  text-decoration: underline !important;
}

/* Compliance + reporting CTA band */
.law-cta-band {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 18px 28px;
  margin-top: clamp(28px, 4vw, 44px);
  padding: clamp(20px, 3vw, 28px) clamp(22px, 3vw, 34px);
  border-radius: 20px;
  background: #ffffff;
  border: 1px solid rgba(15, 42, 74, 0.08);
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.95) inset,
    0 14px 40px -24px rgba(15, 42, 74, 0.18);
}

.law-cta-band__copy {
  min-width: 0;
  flex: 1 1 260px;
}
.law-cta-band__text {
  margin: 0;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: clamp(18px, 1.6vw, 22px);
  line-height: 1.3;
  letter-spacing: -0.01em;
  color: var(--navy);
}
.law-cta-band__sub {
  margin: 6px 0 0;
  font-size: 15px;
  line-height: 1.45;
  color: rgba(15, 42, 74, 0.72);
}

.law-cta-band--soft {
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  gap: 14px;
  margin-top: clamp(22px, 3vw, 30px);
  padding: 20px 22px;
  background: #f8fafc;
}

/* AI visibility — centred top heading */
#law-firms-ai-search.seo-matters .seo-matters__head {
  max-width: 860px;
  margin: 0 auto clamp(32px, 5vw, 48px);
  text-align: center;
}
#law-firms-ai-search.seo-matters .seo-matters__head .seo-matters__title {
  margin-inline: auto;
}

/* AI visibility — bullet list spacing inside seo-matters */
#law-firms-ai-search .seo-matters__content .svc-transform__bullets {
  margin: 20px 0 0;
}

#law-firms-ai-search.seo-matters .seo-matters__visual {
  padding: 28px 0 44px;
}

@media (min-width: 901px) {
  #law-firms-ai-search.seo-matters .seo-matters__grid {
    align-items: stretch;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: clamp(36px, 5vw, 64px);
  }

  /* Left copy sets row height; image fills that height only (no intrinsic stretch) */
  #law-firms-ai-search.seo-matters .seo-matters__visual {
    position: relative;
    align-self: stretch;
    height: 0;
    min-height: 100%;
    padding: 0 0 0 12px;
    overflow: visible;
  }

  #law-firms-ai-search.seo-matters .seo-matters__frame {
    position: absolute;
    inset: 0 0 44px 12px;
    width: auto;
    height: auto;
    margin: 0;
    animation: none;
  }

  #law-firms-ai-search.seo-matters .seo-matters__frame img {
    aspect-ratio: unset;
    width: 100%;
    height: 100%;
    min-height: 0;
    object-fit: cover;
    object-position: center;
  }

  #law-firms-ai-search.seo-matters .seo-matters__card {
    bottom: 8px;
  }
}

/* B2B vs B2C compare — 3 columns (Aspect | B2C | B2B) */
#law-firms-sra-checks .compare__table {
  margin-top: clamp(24px, 4vw, 40px);
}

@media (min-width: 1025px) {
  #law-firms-sra-checks .compare__head,
  #law-firms-sra-checks .compare__row {
    grid-template-columns: 0.85fr 1.1fr 1.1fr;
  }
}

#law-firms-sra-checks .eyebrow--light,
#law-firms-sra-checks .section__title--light,
#law-firms-sra-checks .section__lede--light {
  color: #ffffff;
}

#law-firms-sra-checks .section__title--light .grad-coral {
  -webkit-text-fill-color: #ffffff;
  color: #ffffff;
}

#law-firms-sra-checks .llm-terms__defs {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

@media (max-width: 900px) {
  #law-firms-sra-checks .llm-terms__defs {
    grid-template-columns: 1fr;
  }
}

/* Why choose 360 */
#law-firms-proof.svc-ai-trust {
  background: #ffffff;
}

#law-firms-proof.svc-ai-trust::before {
  display: none;
}

#law-firms-proof .svc-ai-trust__card {
  grid-template-rows: auto;
  align-items: center;
  background: #f8fafc;
  border: 1px solid rgba(15, 42, 74, 0.06);
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.98) inset,
    0 14px 40px -24px rgba(15, 42, 74, 0.1);
}

#law-firms-proof .svc-ai-trust__media {
  background: #eef2f7;
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.92) inset,
    0 12px 32px -20px rgba(15, 42, 74, 0.14);
}

#law-firms-proof .svc-ai-trust__head {
  text-align: left;
  padding: 0 0 clamp(16px, 2.4vw, 24px);
}

#law-firms-proof .svc-ai-trust__head .eyebrow {
  justify-content: flex-start;
  width: auto;
}

#law-firms-proof .svc-ai-trust__title {
  text-align: left;
  margin-inline: 0;
  font-size: clamp(26px, 3.2vw, 40px);
}

#law-firms-proof .svc-ai-trust__copy {
  padding: clamp(16px, 3vw, 28px);
  justify-content: center;
}

#law-firms-proof .svc-ai-trust__copy > p:first-of-type {
  margin-top: 0;
}

#law-firms-proof .law-proof__cta {
  margin: 22px 0 0;
}

/* Reporting */
#law-firms-measure-results .healthcare-transparent-reporting__head {
  text-align: center;
  max-width: 860px;
  margin-inline: auto;
  padding-bottom: clamp(28px, 4vw, 48px);
}

#law-firms-measure-results .healthcare-transparent-reporting__head .eyebrow {
  justify-content: center;
}

#law-firms-measure-results .healthcare-transparent-reporting__head .section__title {
  margin-inline: auto;
  max-width: none;
}

#law-firms-measure-results .healthcare-transparent-reporting__head .svc-transform__desc--lede {
  margin-inline: auto;
  max-width: 720px;
}

@media (min-width: 993px) {
  #law-firms-measure-results .healthcare-transparent-reporting__head .svc-transform__desc--lede {
    max-width: 980px;
  }

  #law-firms-measure-results .healthcare-transparent-reporting__lede-br {
    display: inline;
  }

  #law-firms-measure-results .svc-transform__grid {
    align-items: stretch;
  }

  #law-firms-measure-results .svc-transform__visual {
    display: flex;
    flex-direction: column;
    min-height: 0;
    align-self: stretch;
  }

  #law-firms-measure-results .svc-transform__photos {
    flex: 1 1 0;
    display: flex;
    flex-direction: column;
    min-height: 0;
    height: 100%;
    margin-inline: auto;
    max-width: min(480px, 100%);
  }

  #law-firms-measure-results .svc-transform__photo--primary {
    flex: 1 1 0;
    display: flex;
    flex-direction: column;
    min-height: 0;
    aspect-ratio: unset;
    animation: none;
  }

  #law-firms-measure-results .svc-transform__photo--primary img {
    flex: 1 1 0;
    min-height: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    animation: none;
  }
}

#law-firms-measure-results .svc-transform__grid {
  align-items: start;
}

@media (max-width: 992px) {
  #law-firms-measure-results.section.svc-transform {
    background: var(--white);
    border-top: 1px solid var(--line);
    border-bottom: 1px solid var(--line);
    padding-block: clamp(52px, 8vw, 96px);
    position: relative;
    overflow: hidden;
  }

  #law-firms-measure-results.section.svc-transform::before {
    content: "";
    position: absolute;
    inset: 0;
    pointer-events: none;
    background:
      radial-gradient(720px 400px at 12% 20%, rgba(26, 95, 191, 0.07), transparent 58%),
      radial-gradient(520px 340px at 88% 78%, rgba(255, 77, 58, 0.06), transparent 55%);
  }

  #law-firms-measure-results .svc-transform__grid {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: clamp(28px, 5vw, 36px);
    position: relative;
    z-index: 1;
  }

  #law-firms-measure-results .svc-transform__content {
    order: 1;
    padding-block: 8px 0;
    padding-right: 0;
    min-width: 0;
  }

  #law-firms-measure-results .svc-transform__visual {
    order: 2;
    min-height: 0;
    max-width: 480px;
    margin-inline: auto;
    width: 100%;
  }

  #law-firms-measure-results .svc-transform__visual-bg {
    display: none;
  }

  #law-firms-measure-results .svc-transform__photos {
    margin-inline: auto;
    max-width: 100%;
  }

  #law-firms-measure-results .svc-transform__photo--primary {
    aspect-ratio: 3 / 2;
    border-radius: clamp(16px, 2.4vw, 22px);
    border: 1px solid rgba(15, 42, 74, 0.09);
    box-shadow:
      0 1px 0 rgba(255, 255, 255, 0.88) inset,
      0 28px 70px -28px rgba(15, 42, 74, 0.38);
  }

  #law-firms-measure-results .svc-transform__photo--primary img {
    height: 100%;
    object-fit: cover;
  }

  #law-firms-measure-results .svc-transform__photo--secondary {
    display: none;
  }

  #law-firms-measure-results .svc-transform__desc,
  #law-firms-measure-results .svc-transform__desc--lede {
    font-size: 16px;
    line-height: 1.65;
    font-weight: 500;
    color: var(--ink-3);
    max-width: none;
  }

  #law-firms-measure-results .svc-transform__list-intro {
    margin: 1.15rem 0 12px;
    font-size: 16px;
    font-weight: 600;
    color: var(--navy);
    max-width: none;
  }

  #law-firms-measure-results .svc-transform__bullets {
    max-width: none;
    margin-bottom: 6px;
  }

  #law-firms-measure-results .svc-transform__bullets li {
    font-weight: 500;
    font-size: 15px;
    color: var(--ink-3);
    line-height: 1.65;
  }
}

/* Why different — long title wraps instead of overflowing */
#law-firms-why-different .seo-who-needs__title {
  white-space: normal;
  overflow-wrap: break-word;
  text-wrap: balance;
  max-width: 920px;
  margin-inline: auto;
}

/* SRA checks — tick on the "fix" column (risk column keeps the cross) */
@media (min-width: 1025px) {
  #law-firms-sra-checks .compare__row .compare__cell:nth-child(3).compare__cell--us::before {
    content: "";
    flex-shrink: 0;
    width: 22px;
    height: 22px;
    margin: 1px 12px 0 0;
    border: none;
    border-radius: 50%;
    background-color: var(--coral);
    background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'><polyline points='20 6 9 17 4 12'/></svg>");
    background-size: 14px 14px;
    background-position: center;
    background-repeat: no-repeat;
    box-shadow: 0 4px 12px rgba(255, 77, 58, 0.5);
  }
}

/* SRA checks — download row */
.law-sra-download {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  margin-top: clamp(28px, 4vw, 44px);
  text-align: center;
}
.law-sra-download__note {
  margin: 0;
  font-size: 14px;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.82);
}
.law-sra-download .btn {
  white-space: normal;
  text-align: center;
  justify-content: center;
}

/* Search patterns — 2x2 grid */
@media (min-width: 821px) {
  #law-firms-search-patterns .law-patterns__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    max-width: 980px;
    margin-inline: auto;
  }
}
@media (max-width: 820px) {
  #law-firms-search-patterns .law-patterns__grid {
    grid-template-columns: 1fr;
  }
}

/* First 30 days — process circle text */
#law-firms-first-30-days .proc-circle-wrap {
  justify-content: center;
  align-items: center;
}

#law-firms-first-30-days .proc-desc__text p {
  margin: 0 0 18px;
  font-size: 14.5px;
  color: var(--ink-3);
  line-height: 1.65;
}

#law-firms-first-30-days .proc-desc__text p:last-child {
  margin-bottom: 0;
}
/* Budget — no top padding / top border (the line is the proof section's bottom border) */
#law-firms-budget.section.seo-choose {
  padding-top: 0;
  border-top: 0;
}
#law-firms-proof.svc-ai-trust {
  border-bottom: 0;
}

/* Budget — pricing band */
#law-firms-budget .law-cta-band {
  max-width: 880px;
  margin-inline: auto;
}`;

export default function DigitalMarketingForLawFirmsPage() {
  const html = loadLegacyPageWithSiteFooter("digital-marketing-for-law-firms.html");

  return (
    <>
      <BreadcrumbSchemaScript pageKey="digitalMarketingForLawFirms" />
      <style dangerouslySetInnerHTML={{ __html: LAW_FIRMS_ROUTE_CSS }} />
      <div
        className="site-legacy"
        style={{ display: "contents" }}
        dangerouslySetInnerHTML={{ __html: html }}
        suppressHydrationWarning
      />
      <Script src="/js/main.js?v=20261211a" strategy="lazyOnload" />
      <Script
        src="/js/law-firms-marketing-services-include.js"
        strategy="lazyOnload"
      />
      <Script
        src="/js/law-firms-first-30-days.js"
        strategy="afterInteractive"
      />
      <Script src="/js/hero-lead-form.js?v=20261211a" strategy="afterInteractive" />
    </>
  );
}