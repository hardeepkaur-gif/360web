import Script from "next/script";
import type { Metadata } from "next";
import { socialMeta } from "@/lib/socialMeta";

import { ServiceSchemaScript } from "@/components/ServiceSchemaScript";
import { loadLegacyPageWithSiteFooter } from "@/lib/loadLegacySiteChrome";

export const metadata: Metadata = {
  title: "SEO Consultancy Services London | Senior SEO Consultants",
  description:
    "SEO consultancy in London for businesses whose plan isn't moving. Senior consultants set priorities your team can act on. Book a free strategy session.",
  keywords: ["SEO consultancy"],
  ...socialMeta({
    path: "/services/seo-consultancy-services",
    title: "SEO Consultancy Services London | Senior SEO Consultants",
    description:
      "SEO consultancy in London for businesses whose plan isn't moving. Senior consultants set priorities your team can act on. Book a free strategy session.",
  }),
};

/**
 * Route-scoped CSS for SEO consultancy services.
 * Legacy HTML from `content/services/seo-consultancy-services.html`.
 */
const SEO_CONSULTANCY_ROUTE_RESPONSIVE_CSS = `
body:has(#seo-consultancy-hero-title) #main.svc-page {
  min-width: 0;
}

body:has(#seo-consultancy-hero-title) .hero .hero__content {
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
}
#seo-consultancy-hero-title.hero__title {
  line-height: 1.12;
  max-width: 100%;
  overflow-wrap: normal;
  word-break: normal;
  font-size: clamp(34px, 3.6vw, 52px);
}
#seo-consultancy-hero-title .hero__title-line {
  display: block;
  white-space: normal;
  max-width: 100%;
}
@media (min-width: 1025px) {
  #seo-consultancy-hero-title .hero__title-line:nth-child(2),
  #seo-consultancy-hero-title .hero__title-line:nth-child(3),
  #seo-consultancy-hero-title .hero__title-line:nth-child(4) {
    white-space: nowrap;
  }
}

body:has(#seo-consultancy-hero-title) a.brand-link {
  color: var(--coral) !important;
  -webkit-text-fill-color: var(--coral) !important;
  font-weight: 600;
  text-decoration: none !important;
}
body:has(#seo-consultancy-hero-title) a.brand-link:hover {
  color: var(--coral-2) !important;
  -webkit-text-fill-color: var(--coral-2) !important;
  text-decoration: underline !important;
}

/* Hero image height locked to left content (img out of flow so it can't stretch the row) */
@media (min-width: 1025px) {
  body:has(#seo-consultancy-hero-title) .hero.hero--on-page-seo .hero__inner {
    align-items: stretch;
    grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  }
  body:has(#seo-consultancy-hero-title) .hero .hero__content {
    position: relative;
    z-index: 2;
  }
  body:has(#seo-consultancy-hero-title) .hero .hero__photo--on-page-seo {
    align-self: stretch;
    min-height: 0;
    height: auto;
    overflow: hidden;
    position: relative;
    z-index: 1;
  }
  body:has(#seo-consultancy-hero-title) .hero .hero__on-page-seo-frame {
    position: absolute;
    inset: 0;
    width: 100%;
    max-width: 100%;
    height: 100%;
    overflow: hidden;
  }
  body:has(#seo-consultancy-hero-title) .hero .hero__on-page-seo-img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    min-height: 0;
    aspect-ratio: auto;
    object-fit: cover;
    object-position: center;
  }
}

@media (max-width: 767px) {
  body:has(#seo-consultancy-hero-title) #main.svc-page h2 {
    font-size: 28px !important;
    line-height: 1.15 !important;
  }
  body:has(#seo-consultancy-hero-title) #seo-consultancy-hero-title {
    font-size: 32px !important;
    line-height: 1.12 !important;
  }
  body:has(#seo-consultancy-hero-title) .hero__cta {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
  }
  body:has(#seo-consultancy-hero-title) .hero__cta .btn {
    width: 100%;
    justify-content: center;
  }
}

@media (min-width: 768px) and (max-width: 1023px) {
  body:has(#seo-consultancy-hero-title) .container {
    padding-left: max(40px, env(safe-area-inset-left));
    padding-right: max(40px, env(safe-area-inset-right));
  }
}

@media (min-width: 901px) {
  #seo-consultancy-results .work__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    max-width: 980px;
    margin-inline: auto;
  }
}

/* Google reviews band — match homepage soft bg */
#seo-consultancy-testimonials.gr-section {
  background: #f5f7fa !important;
}
#seo-consultancy-testimonials.gr-section::before {
  display: none !important;
}

/* Fit CTA bridge — soft grey band */
#seo-consultancy-fit-cta.sectors-bridge {
  background: #f5f7fa !important;
}

#seo-consultancy-process {
  padding-top: 0 !important;
}

/* Fit cards — same 5-card industries layout as link-building */
@media (min-width: 1101px) {
  #seo-consultancy-fit .industries__grid {
    grid-template-columns: repeat(6, minmax(0, 1fr));
  }
  #seo-consultancy-fit .industries__grid > .ind-card:nth-child(-n + 3) {
    grid-column: span 2;
  }
  #seo-consultancy-fit .industries__grid > .ind-card:nth-child(4) {
    grid-column: 2 / span 2;
  }
  #seo-consultancy-fit .industries__grid > .ind-card:nth-child(5) {
    grid-column: 4 / span 2;
  }
}

@media (min-width: 821px) and (max-width: 1100px) {
  #seo-consultancy-fit .industries__grid > .ind-card:nth-child(5) {
    grid-column: 1 / -1;
    max-width: calc(50% - 12px);
    margin-inline: auto;
    width: 100%;
  }
}

@media (min-width: 901px) {
  #seo-consultancy-why-choose .seo-choose__split {
    align-items: start;
  }

  #seo-consultancy-why-choose .seo-choose__copy-col,
  #seo-consultancy-why-choose .seo-choose__visual {
    align-self: start;
    min-height: 0;
  }

  #seo-consultancy-why-choose .seo-choose__visual {
    height: auto;
    padding-bottom: 44px;
    width: 100%;
  }

  #seo-consultancy-why-choose .seo-choose__frame {
    min-height: 0 !important;
    flex: none;
    overflow: hidden;
  }

  #seo-consultancy-why-choose .seo-choose__frame img {
    width: 100%;
    height: 100%;
    min-height: 0 !important;
    object-fit: cover;
  }
}

#seo-consultancy-compare .compare__table {
  max-width: 920px;
  width: 100%;
  margin-left: auto;
  margin-right: auto;
}

/* Two engagement options — 2-card cost layout */
#seo-consultancy-ways.seo-audit-cost {
  padding: 72px 0 0 !important;
}
#seo-consultancy-ways .seo-audit-cost__grid {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  max-width: 920px;
  margin-inline: auto;
}
@media (max-width: 767px) {
  #seo-consultancy-ways .seo-audit-cost__grid {
    grid-template-columns: 1fr;
  }
}

#seo-consultancy-plan-cta.sectors-bridge {
  background: #f5f7fa !important;
}
@media (min-width: 1025px) {
  #seo-consultancy-compare .compare__head,
  #seo-consultancy-compare .compare__row {
    grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.2fr) minmax(0, 1.1fr);
  }
  #seo-consultancy-compare .compare__head .compare__cell,
  #seo-consultancy-compare .compare__row .compare__cell {
    padding-left: 18px;
    padding-right: 18px;
  }
  #seo-consultancy-compare .compare__row .compare__cell:nth-child(2)::before,
  #seo-consultancy-compare .compare__row .compare__cell:nth-child(3)::before,
  #seo-consultancy-compare .compare__row .compare__cell--us::before {
    content: none !important;
    display: none !important;
  }
}
@media (max-width: 1024px) {
  #seo-consultancy-compare .compare__head {
    display: none;
  }
  #seo-consultancy-compare .compare__row {
    grid-template-columns: 1fr !important;
    display: grid;
    gap: 10px;
    padding: 20px;
    margin-bottom: 14px;
    border: 1px solid var(--line);
    border-radius: 16px;
    background: var(--white);
    box-shadow: 0 16px 44px rgba(15, 42, 74, 0.06);
  }
  #seo-consultancy-compare .compare__cell {
    display: block;
    border-right: none;
    padding: 12px 14px;
    min-width: 0;
  }
  #seo-consultancy-compare .compare__row .compare__cell--label {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  #seo-consultancy-compare .compare__row .compare__cell:not(.compare__cell--label)::before {
    content: attr(data-label);
    display: block;
    font-family: var(--font-display);
    font-size: 10.5px;
    color: var(--ink-4);
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.14em;
    margin-bottom: 6px;
    width: auto;
    height: auto;
    background: none;
    border: none;
  }
  #seo-consultancy-compare .compare__row .compare__cell--us::before {
    color: var(--coral);
    font-weight: 800;
  }
}

#seo-consultancy-include.svc-sec {
  max-width: none;
  width: 100%;
  box-sizing: border-box;
  background: #fff !important;
  padding-inline: max(24px, calc((100% - var(--container)) / 2));
}

@media (min-width: 1081px) {
  body:has(#seo-consultancy-hero-title) #seo-consultancy-include .svc-body {
    align-items: start;
  }

  body:has(#seo-consultancy-hero-title) #seo-consultancy-include .svc-right {
    min-height: 0 !important;
    align-self: start;
    overflow: hidden;
  }

  body:has(#seo-consultancy-hero-title) #seo-consultancy-include .svc-img,
  body:has(#seo-consultancy-hero-title) #seo-consultancy-include .svc-default {
    inset: 0;
  }

  body:has(#seo-consultancy-hero-title) #seo-consultancy-include .svc-img img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}
`;

export default function SeoConsultancyServicesPage() {
  const html = loadLegacyPageWithSiteFooter(
    "services/seo-consultancy-services.html",
  );

  return (
    <>
      <ServiceSchemaScript slug="seo-consultancy-services" />
      <style
        dangerouslySetInnerHTML={{
          __html: SEO_CONSULTANCY_ROUTE_RESPONSIVE_CSS,
        }}
      />
      <div
        className="site-legacy"
        style={{ display: "contents" }}
        dangerouslySetInnerHTML={{ __html: html }}
        suppressHydrationWarning
      />
      <Script src="/js/main.js?v=20261211a" strategy="lazyOnload" />
      <Script
        src="/js/seo-consultancy-process.js?v=20261130d"
        strategy="lazyOnload"
      />
      <Script
        src="/js/seo-consultancy-include.js?v=20261127a"
        strategy="lazyOnload"
      />
    </>
  );
}
