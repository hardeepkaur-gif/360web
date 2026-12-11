import Script from "next/script";
import type { Metadata } from "next";
import { socialMeta } from "@/lib/socialMeta";

import { ServiceSchemaScript } from "@/components/ServiceSchemaScript";
import { loadLegacyPageWithSiteFooter } from "@/lib/loadLegacySiteChrome";

export const metadata: Metadata = {
  title: "Award-Winning eCommerce SEO Services London",
  description:
    "Ecommerce SEO services for all marketplaces, with technical fixes, category and product page optimisation, and clear, actionable reporting. Book a call with us.",
  keywords: ["ecommerce SEO services"],
  ...socialMeta({
    path: "/services/ecommerce-seo-services",
    title: "Award-Winning eCommerce SEO Services London",
    description:
      "Ecommerce SEO services for all marketplaces, with technical fixes, category and product page optimisation, and clear, actionable reporting. Book a call with us.",
  }),
};

const ECOM_SEO_ROUTE_RESPONSIVE_CSS = `
body:has(#ecom-seo-hero-title) #main.svc-page {
  min-width: 0;
}

body:has(#ecom-seo-hero-title) .hero .hero__content {
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
  position: relative;
  z-index: 2;
}
#ecom-seo-hero-title.hero__title {
  line-height: 1.12;
  max-width: 100%;
  overflow-wrap: normal;
  word-break: normal;
  font-size: clamp(32px, 3.2vw, 48px);
}
#ecom-seo-hero-title .hero__title-line {
  display: block;
  white-space: normal;
  max-width: 100%;
}
@media (min-width: 1025px) {
  #ecom-seo-hero-title .hero__title-line {
    white-space: nowrap;
  }
}

body:has(#ecom-seo-hero-title) a.brand-link {
  color: var(--coral) !important;
  -webkit-text-fill-color: var(--coral) !important;
  font-weight: 600;
  text-decoration: none !important;
}
body:has(#ecom-seo-hero-title) a.brand-link:hover {
  color: var(--coral-2) !important;
  -webkit-text-fill-color: var(--coral-2) !important;
  text-decoration: underline !important;
}

@media (min-width: 1025px) {
  body:has(#ecom-seo-hero-title) .hero.hero--editorial.hero--webdev-mockups.hero--on-page-seo .hero__inner {
    align-items: center !important;
    grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  }
  /* Left copy vertically centered against taller hero image */
  body:has(#ecom-seo-hero-title) .hero .hero__content {
    align-self: center;
  }
  body:has(#ecom-seo-hero-title) .hero .hero__photo.hero__photo--on-page-seo {
    align-self: center !important;
    display: flex !important;
    align-items: center;
    height: auto !important;
    min-height: 0 !important;
    overflow: hidden;
    position: relative;
    z-index: 1;
    padding: 0 !important;
  }
  body:has(#ecom-seo-hero-title) .hero .hero__on-page-seo-frame {
    width: 100% !important;
    max-width: 100% !important;
    height: auto !important;
    margin: 0 !important;
    display: block;
    overflow: hidden;
    animation: none;
  }
  body:has(#ecom-seo-hero-title) .hero .hero__on-page-seo-img {
    aspect-ratio: auto !important;
    width: 100% !important;
    height: auto !important;
    min-height: 0 !important;
    display: block;
    object-fit: cover !important;
    object-position: center;
  }
}

@media (max-width: 767px) {
  body:has(#ecom-seo-hero-title) #main.svc-page h2 {
    font-size: 28px !important;
    line-height: 1.15 !important;
  }
  body:has(#ecom-seo-hero-title) #ecom-seo-hero-title {
    font-size: 32px !important;
    line-height: 1.12 !important;
  }
  body:has(#ecom-seo-hero-title) .hero__cta {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
  }
  body:has(#ecom-seo-hero-title) .hero__cta .btn {
    width: 100%;
    justify-content: center;
  }
}

@media (min-width: 768px) and (max-width: 1023px) {
  body:has(#ecom-seo-hero-title) .container {
    padding-left: max(40px, env(safe-area-inset-left));
    padding-right: max(40px, env(safe-area-inset-right));
  }
}

@media (min-width: 901px) {
  #ecom-seo-results .work__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    max-width: 1100px;
    margin-inline: auto;
  }
}
@media (max-width: 900px) {
  #ecom-seo-results .work__grid {
    grid-template-columns: 1fr;
  }
}

#ecom-seo-testimonials.gr-section {
  background: #f5f7fa !important;
}
#ecom-seo-testimonials.gr-section::before {
  display: none !important;
}

#ecom-seo-signs-cta.sectors-bridge {
  background: #f5f7fa !important;
}

@media (min-width: 1101px) {
  #ecom-seo-signs .industries__grid,
  #ecom-seo-platforms .industries__grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

#ecom-seo-tech-fixes.seo-who-needs.section--svc {
  padding-block: 70px;
}
#ecom-seo-tech-fixes .seo-who-needs__title {
  white-space: normal;
}

#ecom-seo-platforms .ind-card__icon img {
  width: 26px;
  height: 26px;
  display: block;
  object-fit: contain;
}
/* WooCommerce wordmark is wide — scale it up so it matches other brand marks */
#ecom-seo-platforms .ind-card[data-sector="woocommerce"] .ind-card__icon img {
  width: 48px;
  height: 28px;
}
#ecom-seo-platforms .ind-card:hover .ind-card__icon img {
  filter: brightness(0) invert(1);
}

#ecom-seo-why-choose .seo-choose__item {
  align-items: center;
}
#ecom-seo-why-choose .seo-choose__num {
  margin-top: 0;
}

@media (min-width: 901px) {
  #ecom-seo-why-choose .seo-choose__split,
  #ecom-seo-measuring .seo-choose__split {
    align-items: start;
  }
  #ecom-seo-why-choose .seo-choose__copy-col,
  #ecom-seo-why-choose .seo-choose__visual,
  #ecom-seo-measuring .seo-choose__copy-col,
  #ecom-seo-measuring .seo-choose__visual {
    align-self: start;
    min-height: 0;
  }
  #ecom-seo-why-choose .seo-choose__visual,
  #ecom-seo-measuring .seo-choose__visual {
    height: auto;
    padding-bottom: 44px;
    width: 100%;
  }
  #ecom-seo-why-choose .seo-choose__frame,
  #ecom-seo-measuring .seo-choose__frame {
    min-height: 0 !important;
    flex: none;
    overflow: hidden;
  }
  #ecom-seo-why-choose .seo-choose__frame img,
  #ecom-seo-measuring .seo-choose__frame img {
    width: 100%;
    height: 100%;
    min-height: 0 !important;
    object-fit: cover;
  }
}

body:has(#ecom-seo-hero-title) #main .section--svc {
  padding: 70px 0;
}
body:has(#ecom-seo-hero-title) #ecom-seo-why-choose.seo-choose.section--svc,
body:has(#ecom-seo-hero-title) #ecom-seo-measuring.seo-choose.section--svc {
  padding-block: 70px;
}
body:has(#ecom-seo-hero-title) #ecom-seo-testimonials.gr-section {
  padding: 70px 0;
}

#ecom-seo-include.svc-sec {
  background: #fff !important;
}
body:has(#ecom-seo-hero-title) #ecom-seo-include.section--svc {
  padding-bottom: 0;
}
body:has(#ecom-seo-hero-title) #ecom-seo-results.section--svc {
  padding-top: 0;
}

@media (min-width: 1081px) {
  body:has(#ecom-seo-hero-title) #ecom-seo-include .svc-body {
    align-items: start;
  }
  body:has(#ecom-seo-hero-title) #ecom-seo-include .svc-right {
    min-height: 0 !important;
    align-self: start;
    overflow: hidden;
  }
  body:has(#ecom-seo-hero-title) #ecom-seo-include .svc-img,
  body:has(#ecom-seo-hero-title) #ecom-seo-include .svc-default {
    inset: 0;
  }
  body:has(#ecom-seo-hero-title) #ecom-seo-include .svc-img img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}
`;

export default function EcommerceSeoServicesPage() {
  const html = loadLegacyPageWithSiteFooter(
    "services/ecommerce-seo-services.html",
  );

  return (
    <>
      <ServiceSchemaScript slug="ecommerce-seo-services" />
      <style
        dangerouslySetInnerHTML={{ __html: ECOM_SEO_ROUTE_RESPONSIVE_CSS }}
      />
      <div
        className="site-legacy"
        style={{ display: "contents" }}
        dangerouslySetInnerHTML={{ __html: html }}
        suppressHydrationWarning
      />
      <Script src="/js/main.js?v=20261211a" strategy="lazyOnload" />
      <Script
        src="/js/ecommerce-seo-include.js?v=20261202a"
        strategy="lazyOnload"
      />
    </>
  );
}
