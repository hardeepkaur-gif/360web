import Script from "next/script";
import type { Metadata } from "next";
import { socialMeta } from "@/lib/socialMeta";

import { BreadcrumbSchemaScript } from "@/components/BreadcrumbSchemaScript";
import { loadLegacyPageWithSiteFooter } from "@/lib/loadLegacySiteChrome";

const FINTECH_TITLE = "Fintech Marketing Agency London | 360 Web Solutions";
const FINTECH_DESCRIPTION =
  "Fintech marketing agency in London helping brands turn traffic into funded accounts with FCA-aware SEO, PPC and AI search. Book a free strategy session.";

export const metadata: Metadata = {
  title: FINTECH_TITLE,
  description: FINTECH_DESCRIPTION,
  keywords: ["fintech marketing agency"],
  ...socialMeta({
    path: "/fintech-marketing-agency",
    title: FINTECH_TITLE,
    description: FINTECH_DESCRIPTION,
  }),
};

const FINTECH_ROUTE_CSS = `
/* Hero background */
.hero.hero--healthcare.hero--fintech .hero__bg-image {
  background-image: url("/assets/images/fintech-marketing-agency-hero.webp");
  background-position: center;
}

body:has(#fintech-hero-title) #fintech-hero-form .hero-lead__title {
  font-size: 22px;
}

/* Built for regulated fintech growth */
#fintech-built-for-regulated .fintech-regulated__lede {
  max-width: 720px;
  margin: 16px auto 0;
  font-size: clamp(14.5px, 1.1vw, 16px);
  line-height: 1.7;
  color: var(--ink-3);
}
#fintech-built-for-regulated .healthcare-regulated__list {
  max-width: 920px;
}
#fintech-built-for-regulated .healthcare-regulated__item {
  align-items: flex-start;
}
#fintech-built-for-regulated .fintech-regulated__body {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}
#fintech-built-for-regulated .fintech-regulated__desc {
  font-size: 13.5px;
  font-weight: 400;
  line-height: 1.55;
  color: var(--ink-3);
}

/* Sectors — 9-card grid (3x3 desktop) */
#fintech-sectors-we-help .industries__grid--healthcare-9 {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

@media (max-width: 1100px) {
  #fintech-sectors-we-help .industries__grid--healthcare-9 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  #fintech-sectors-we-help .industries__grid--healthcare-9 {
    grid-template-columns: 1fr;
  }
}

/* Services include — panel alignment */
@media (min-width: 1081px) {
  body:has(#fintech-hero-title) #fintech-marketing-services-include .svc-body {
    align-items: start;
  }

  body:has(#fintech-hero-title) #fintech-marketing-services-include .svc-right {
    min-height: 0 !important;
  }
}

@media (max-width: 767px) {
  #fintech-marketing-services-include.svc-sec {
    padding-left: 15px;
    padding-right: 15px;
    box-sizing: border-box;
  }
}

/* Brand links */
#fintech-compliance-campaigns .seo-who-needs__lede a.brand-link,
#fintech-marketing-services-include .svc-img-desc a.brand-link,
#fintech-ai-visibility .seo-matters__lead a.brand-link,
#fintech-proof .seo-choose__text a.brand-link,
#faq-fintech a.brand-link {
  color: var(--coral) !important;
  -webkit-text-fill-color: var(--coral) !important;
  font-weight: 600;
  text-decoration: none !important;
}

#fintech-compliance-campaigns .seo-who-needs__lede a.brand-link:hover,
#fintech-ai-visibility .seo-matters__lead a.brand-link:hover {
  color: var(--coral-2) !important;
  -webkit-text-fill-color: var(--coral-2) !important;
}

#fintech-marketing-services-include .svc-img-desc a.brand-link:hover,
#fintech-proof .seo-choose__text a.brand-link:hover,
#faq-fintech a.brand-link:hover {
  color: var(--coral-2) !important;
  -webkit-text-fill-color: var(--coral-2) !important;
  text-decoration: underline !important;
}

/* Compliance + reporting CTA band */
.fintech-cta-band {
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

.fintech-cta-band__copy {
  min-width: 0;
  flex: 1 1 260px;
}
.fintech-cta-band__text {
  margin: 0;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: clamp(18px, 1.6vw, 22px);
  line-height: 1.3;
  letter-spacing: -0.01em;
  color: var(--navy);
}
.fintech-cta-band__sub {
  margin: 6px 0 0;
  font-size: 15px;
  line-height: 1.45;
  color: rgba(15, 42, 74, 0.72);
}

.fintech-cta-band--soft {
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  gap: 14px;
  margin-top: clamp(22px, 3vw, 30px);
  padding: 20px 22px;
  background: #f8fafc;
}

/* AI visibility — centred top heading */
#fintech-ai-visibility.seo-matters .seo-matters__head {
  max-width: 860px;
  margin: 0 auto clamp(32px, 5vw, 48px);
  text-align: center;
}
#fintech-ai-visibility.seo-matters .seo-matters__head .seo-matters__title {
  margin-inline: auto;
}

/* AI visibility — bullet list spacing inside seo-matters */
#fintech-ai-visibility .seo-matters__content .svc-transform__bullets {
  margin: 20px 0 0;
}

#fintech-ai-visibility.seo-matters .seo-matters__visual {
  padding: 28px 0 44px;
}

@media (min-width: 901px) {
  #fintech-ai-visibility.seo-matters .seo-matters__grid {
    align-items: stretch;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: clamp(36px, 5vw, 64px);
  }

  /* Left copy sets row height; image fills that height only (no intrinsic stretch) */
  #fintech-ai-visibility.seo-matters .seo-matters__visual {
    position: relative;
    align-self: stretch;
    height: 0;
    min-height: 100%;
    padding: 0 0 0 12px;
    overflow: visible;
  }

  #fintech-ai-visibility.seo-matters .seo-matters__frame {
    position: absolute;
    inset: 0 0 44px 12px;
    width: auto;
    height: auto;
    margin: 0;
    animation: none;
  }

  #fintech-ai-visibility.seo-matters .seo-matters__frame img {
    aspect-ratio: unset;
    width: 100%;
    height: 100%;
    min-height: 0;
    object-fit: cover;
    object-position: center;
  }

  #fintech-ai-visibility.seo-matters .seo-matters__card {
    bottom: 8px;
  }
}

/* B2B vs B2C compare — 3 columns (Aspect | B2C | B2B) */
#fintech-b2b-b2c .compare__table {
  margin-top: clamp(24px, 4vw, 40px);
}

@media (min-width: 1025px) {
  #fintech-b2b-b2c .compare__head,
  #fintech-b2b-b2c .compare__row {
    grid-template-columns: 0.8fr 1fr 1fr;
  }
}

#fintech-b2b-b2c .eyebrow--light,
#fintech-b2b-b2c .section__title--light,
#fintech-b2b-b2c .section__lede--light {
  color: #ffffff;
}

#fintech-b2b-b2c .section__title--light .grad-coral {
  -webkit-text-fill-color: #ffffff;
  color: #ffffff;
}

#fintech-b2b-b2c .llm-terms__defs {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

@media (max-width: 900px) {
  #fintech-b2b-b2c .llm-terms__defs {
    grid-template-columns: 1fr;
  }
}

/* Sign-up to funded + proof (seo-choose layout) */
#fintech-signup-to-funded {
  background: #f5f7fa;
}

/* Growth framework — process text */
#fintech-growth-framework .proc-circle-wrap {
  justify-content: center;
  align-items: center;
}

#fintech-growth-framework .proc-desc__text p {
  margin: 0 0 18px;
  font-size: 14.5px;
  color: var(--ink-3);
  line-height: 1.65;
}

#fintech-growth-framework .proc-desc__text p:last-child {
  margin-bottom: 0;
}

/* Why choose 360 */
#fintech-why-choose-360.svc-ai-trust {
  background: #ffffff;
}

#fintech-why-choose-360.svc-ai-trust::before {
  display: none;
}

#fintech-why-choose-360 .svc-ai-trust__card {
  grid-template-rows: auto;
  align-items: center;
  background: #f8fafc;
  border: 1px solid rgba(15, 42, 74, 0.06);
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.98) inset,
    0 14px 40px -24px rgba(15, 42, 74, 0.1);
}

#fintech-why-choose-360 .svc-ai-trust__media {
  background: #eef2f7;
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.92) inset,
    0 12px 32px -20px rgba(15, 42, 74, 0.14);
}

#fintech-why-choose-360 .svc-ai-trust__head {
  text-align: left;
  padding: 0 0 clamp(16px, 2.4vw, 24px);
}

#fintech-why-choose-360 .svc-ai-trust__head .eyebrow {
  justify-content: flex-start;
  width: auto;
}

#fintech-why-choose-360 .svc-ai-trust__title {
  text-align: left;
  margin-inline: 0;
  font-size: clamp(26px, 3.2vw, 40px);
}

#fintech-why-choose-360 .svc-ai-trust__copy {
  padding: clamp(16px, 3vw, 28px);
  justify-content: center;
}

#fintech-why-choose-360 .svc-ai-trust__copy > p:first-of-type {
  margin-top: 0;
}

#fintech-why-choose-360 .fintech-why__cta {
  margin: 22px 0 0;
}

/* Reporting */
#fintech-reporting .healthcare-transparent-reporting__head {
  text-align: center;
  max-width: 860px;
  margin-inline: auto;
  padding-bottom: clamp(28px, 4vw, 48px);
}

#fintech-reporting .healthcare-transparent-reporting__head .eyebrow {
  justify-content: center;
}

#fintech-reporting .healthcare-transparent-reporting__head .section__title {
  margin-inline: auto;
  max-width: none;
}

#fintech-reporting .healthcare-transparent-reporting__head .svc-transform__desc--lede {
  margin-inline: auto;
  max-width: 720px;
}

@media (min-width: 993px) {
  #fintech-reporting .healthcare-transparent-reporting__head .svc-transform__desc--lede {
    max-width: 980px;
  }

  #fintech-reporting .healthcare-transparent-reporting__lede-br {
    display: inline;
  }

  #fintech-reporting .svc-transform__grid {
    align-items: stretch;
  }

  #fintech-reporting .svc-transform__visual {
    display: flex;
    flex-direction: column;
    min-height: 0;
    align-self: stretch;
  }

  #fintech-reporting .svc-transform__photos {
    flex: 1 1 0;
    display: flex;
    flex-direction: column;
    min-height: 0;
    height: 100%;
    margin-inline: auto;
    max-width: min(480px, 100%);
  }

  #fintech-reporting .svc-transform__photo--primary {
    flex: 1 1 0;
    display: flex;
    flex-direction: column;
    min-height: 0;
    aspect-ratio: unset;
    animation: none;
  }

  #fintech-reporting .svc-transform__photo--primary img {
    flex: 1 1 0;
    min-height: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    animation: none;
  }
}

#fintech-reporting .svc-transform__grid {
  align-items: start;
}

@media (max-width: 992px) {
  #fintech-reporting.section.svc-transform {
    background: var(--white);
    border-top: 1px solid var(--line);
    border-bottom: 1px solid var(--line);
    padding-block: clamp(52px, 8vw, 96px);
    position: relative;
    overflow: hidden;
  }

  #fintech-reporting.section.svc-transform::before {
    content: "";
    position: absolute;
    inset: 0;
    pointer-events: none;
    background:
      radial-gradient(720px 400px at 12% 20%, rgba(26, 95, 191, 0.07), transparent 58%),
      radial-gradient(520px 340px at 88% 78%, rgba(255, 77, 58, 0.06), transparent 55%);
  }

  #fintech-reporting .svc-transform__grid {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: clamp(28px, 5vw, 36px);
    position: relative;
    z-index: 1;
  }

  #fintech-reporting .svc-transform__content {
    order: 1;
    padding-block: 8px 0;
    padding-right: 0;
    min-width: 0;
  }

  #fintech-reporting .svc-transform__visual {
    order: 2;
    min-height: 0;
    max-width: 480px;
    margin-inline: auto;
    width: 100%;
  }

  #fintech-reporting .svc-transform__visual-bg {
    display: none;
  }

  #fintech-reporting .svc-transform__photos {
    margin-inline: auto;
    max-width: 100%;
  }

  #fintech-reporting .svc-transform__photo--primary {
    aspect-ratio: 3 / 2;
    border-radius: clamp(16px, 2.4vw, 22px);
    border: 1px solid rgba(15, 42, 74, 0.09);
    box-shadow:
      0 1px 0 rgba(255, 255, 255, 0.88) inset,
      0 28px 70px -28px rgba(15, 42, 74, 0.38);
  }

  #fintech-reporting .svc-transform__photo--primary img {
    height: 100%;
    object-fit: cover;
  }

  #fintech-reporting .svc-transform__photo--secondary {
    display: none;
  }

  #fintech-reporting .svc-transform__desc,
  #fintech-reporting .svc-transform__desc--lede {
    font-size: 16px;
    line-height: 1.65;
    font-weight: 500;
    color: var(--ink-3);
    max-width: none;
  }

  #fintech-reporting .svc-transform__list-intro {
    margin: 1.15rem 0 12px;
    font-size: 16px;
    font-weight: 600;
    color: var(--navy);
    max-width: none;
  }

  #fintech-reporting .svc-transform__bullets {
    max-width: none;
    margin-bottom: 6px;
  }

  #fintech-reporting .svc-transform__bullets li {
    font-weight: 500;
    font-size: 15px;
    color: var(--ink-3);
    line-height: 1.65;
  }
}
`;

export default function FintechMarketingAgencyPage() {
  const html = loadLegacyPageWithSiteFooter("fintech-marketing-agency.html");

  return (
    <>
      <BreadcrumbSchemaScript pageKey="fintechMarketingAgency" />
      <style dangerouslySetInnerHTML={{ __html: FINTECH_ROUTE_CSS }} />
      <div
        className="site-legacy"
        style={{ display: "contents" }}
        dangerouslySetInnerHTML={{ __html: html }}
        suppressHydrationWarning
      />
      <Script src="/js/main.js?v=20261211a" strategy="lazyOnload" />
      <Script
        src="/js/fintech-marketing-services-include.js"
        strategy="lazyOnload"
      />
      <Script
        src="/js/fintech-growth-framework.js"
        strategy="afterInteractive"
      />
      <Script src="/js/hero-lead-form.js?v=20261211a" strategy="afterInteractive" />
    </>
  );
}
