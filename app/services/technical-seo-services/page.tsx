import Script from "next/script";
import type { Metadata } from "next";
import { socialMeta } from "@/lib/socialMeta";

import { ServiceSchemaScript } from "@/components/ServiceSchemaScript";
import { loadLegacyPageWithSiteFooter } from "@/lib/loadLegacySiteChrome";

export const metadata: Metadata = {
  title: "Technical SEO Services & Agency London | 360 Web Solutions",
  description:
    "Page not indexed or ranking lost? Our technical SEO services London find the cause, then our specialists fix it. Get free technical SEO services.",
  keywords: ["Technical SEO services"],
  ...socialMeta({
    path: "/services/technical-seo-services",
    title: "Technical SEO Services & Agency London | 360 Web Solutions",
    description:
      "Page not indexed or ranking lost? Our technical SEO services London find the cause, then our specialists fix it. Get free technical SEO services.",
  }),
};

const TECH_SEO_ROUTE_RESPONSIVE_CSS = `
body:has(#tech-seo-hero-title) #main.svc-page {
  min-width: 0;
}

body:has(#tech-seo-hero-title) .hero .hero__content {
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
  position: relative;
  z-index: 2;
}
#tech-seo-hero-title.hero__title {
  line-height: 1.12;
  max-width: 100%;
  overflow-wrap: normal;
  word-break: normal;
  font-size: clamp(32px, 3.2vw, 48px);
}
#tech-seo-hero-title .hero__title-line {
  display: block;
  white-space: normal;
  max-width: 100%;
}
@media (min-width: 1025px) {
  #tech-seo-hero-title .hero__title-line {
    white-space: nowrap;
  }
}

body:has(#tech-seo-hero-title) a.brand-link {
  color: var(--coral) !important;
  -webkit-text-fill-color: var(--coral) !important;
  font-weight: 600;
  text-decoration: none !important;
}
body:has(#tech-seo-hero-title) a.brand-link:hover {
  color: var(--coral-2) !important;
  -webkit-text-fill-color: var(--coral-2) !important;
  text-decoration: underline !important;
}

@media (min-width: 1025px) {
  body:has(#tech-seo-hero-title) .hero.hero--on-page-seo .hero__inner {
    align-items: stretch;
    grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  }
  body:has(#tech-seo-hero-title) .hero .hero__photo--on-page-seo {
    align-self: stretch;
    min-height: 0;
    height: auto;
    overflow: hidden;
    position: relative;
    z-index: 1;
  }
  body:has(#tech-seo-hero-title) .hero .hero__on-page-seo-frame {
    position: absolute;
    inset: 0;
    width: 100%;
    max-width: 100%;
    height: 100%;
    overflow: hidden;
  }
  body:has(#tech-seo-hero-title) .hero .hero__on-page-seo-img {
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
  body:has(#tech-seo-hero-title) #main.svc-page h2 {
    font-size: 28px !important;
    line-height: 1.15 !important;
  }
  body:has(#tech-seo-hero-title) #tech-seo-hero-title {
    font-size: 32px !important;
    line-height: 1.12 !important;
  }
  body:has(#tech-seo-hero-title) .hero__cta {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
  }
  body:has(#tech-seo-hero-title) .hero__cta .btn {
    width: 100%;
    justify-content: center;
  }
}

@media (min-width: 768px) and (max-width: 1023px) {
  body:has(#tech-seo-hero-title) .container {
    padding-left: max(40px, env(safe-area-inset-left));
    padding-right: max(40px, env(safe-area-inset-right));
  }
}

@media (min-width: 901px) {
  #tech-seo-results .work__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    max-width: 980px;
    margin-inline: auto;
  }
}

#tech-seo-testimonials.gr-section {
  background: #f5f7fa !important;
}
#tech-seo-testimonials.gr-section::before {
  display: none !important;
}

#tech-seo-signs-cta.sectors-bridge,
#tech-seo-ways-cta.sectors-bridge {
  background: #f5f7fa !important;
}

@media (min-width: 1101px) {
  #tech-seo-signs .industries__grid {
    grid-template-columns: repeat(6, minmax(0, 1fr));
  }
  #tech-seo-signs .industries__grid > .ind-card:nth-child(-n + 3) {
    grid-column: span 2;
  }
  #tech-seo-signs .industries__grid > .ind-card:nth-child(4) {
    grid-column: 2 / span 2;
  }
  #tech-seo-signs .industries__grid > .ind-card:nth-child(5) {
    grid-column: 4 / span 2;
  }
}

@media (min-width: 821px) and (max-width: 1100px) {
  #tech-seo-signs .industries__grid > .ind-card:nth-child(5) {
    grid-column: 1 / -1;
    max-width: calc(50% - 12px);
    margin-inline: auto;
    width: 100%;
  }
}

@media (min-width: 901px) {
  #tech-seo-why-choose .seo-choose__split {
    align-items: start;
  }
  #tech-seo-why-choose .seo-choose__copy-col,
  #tech-seo-why-choose .seo-choose__visual {
    align-self: start;
    min-height: 0;
  }
  #tech-seo-why-choose .seo-choose__visual {
    height: auto;
    padding-bottom: 44px;
    width: 100%;
  }
  #tech-seo-why-choose .seo-choose__frame {
    min-height: 0 !important;
    flex: none;
    overflow: hidden;
  }
  #tech-seo-why-choose .seo-choose__frame img {
    width: 100%;
    height: 100%;
    min-height: 0 !important;
    object-fit: cover;
  }
}

body:has(#tech-seo-hero-title) #main .section--svc {
  padding: 70px 0;
}
body:has(#tech-seo-hero-title) #tech-seo-why-choose.seo-choose.section--svc {
  padding-block: 70px;
}
body:has(#tech-seo-hero-title) #tech-seo-testimonials.gr-section {
  padding: 70px 0;
}
#tech-seo-ways.seo-audit-cost {
  padding: 70px 0 0 !important;
}
#tech-seo-ways .seo-audit-cost__grid {
  grid-template-columns: repeat(3, minmax(0, 1fr));
  max-width: 1100px;
  margin-inline: auto;
}
@media (max-width: 900px) {
  #tech-seo-ways .seo-audit-cost__grid {
    grid-template-columns: 1fr;
  }
}

#tech-seo-include.svc-sec {
  background: #fff !important;
}

@media (min-width: 1081px) {
  body:has(#tech-seo-hero-title) #tech-seo-include .svc-body {
    align-items: start;
  }
  body:has(#tech-seo-hero-title) #tech-seo-include .svc-right {
    min-height: 0 !important;
    align-self: start;
    overflow: hidden;
  }
  body:has(#tech-seo-hero-title) #tech-seo-include .svc-img,
  body:has(#tech-seo-hero-title) #tech-seo-include .svc-default {
    inset: 0;
  }
  body:has(#tech-seo-hero-title) #tech-seo-include .svc-img img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}
`;

export default function TechnicalSeoServicesPage() {
  const html = loadLegacyPageWithSiteFooter(
    "services/technical-seo-services.html",
  );

  return (
    <>
      <ServiceSchemaScript slug="technical-seo-services" />
      <style
        dangerouslySetInnerHTML={{ __html: TECH_SEO_ROUTE_RESPONSIVE_CSS }}
      />
      <div
        className="site-legacy"
        style={{ display: "contents" }}
        dangerouslySetInnerHTML={{ __html: html }}
        suppressHydrationWarning
      />
      <Script src="/js/main.js?v=20261211a" strategy="lazyOnload" />
      <Script
        src="/js/technical-seo-process.js?v=20261201a"
        strategy="lazyOnload"
      />
      <Script
        src="/js/technical-seo-include.js?v=20261201a"
        strategy="lazyOnload"
      />
    </>
  );
}
