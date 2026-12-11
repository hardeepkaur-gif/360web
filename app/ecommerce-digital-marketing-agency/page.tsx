import Script from "next/script";
import type { Metadata } from "next";
import { socialMeta } from "@/lib/socialMeta";

import { BreadcrumbSchemaScript } from "@/components/BreadcrumbSchemaScript";
import { loadLegacyPageWithSiteFooter } from "@/lib/loadLegacySiteChrome";

const ECOM_TITLE = "E-commerce Digital Marketing Agency London";
const ECOM_DESCRIPTION =
  "In E-commerce marketing, behind every click is a shopper comparing options, reading reviews, and ready to buy from whoever makes it easiest.";

export const metadata: Metadata = {
  title: ECOM_TITLE,
  description: ECOM_DESCRIPTION,
  keywords: ["ecommerce digital marketing agency"],
  ...socialMeta({
    path: "/ecommerce-digital-marketing-agency",
    title: ECOM_TITLE,
    description: ECOM_DESCRIPTION,
  }),
};

const ECOM_ROUTE_CSS = `
/* Hero background */
.hero.hero--healthcare.hero--ecommerce .hero__bg-image {
  background-image: url("/assets/images/ecommerce-digital-marketing-hero.webp");
  background-position: center;
}

body:has(#ecommerce-hero-title) #ecommerce-hero-form .hero-lead__title {
  font-size: 22px;
}

/* Trust strip */
#ecommerce-built-for-growth .healthcare-regulated__list {
  max-width: 920px;
}
#ecommerce-built-for-growth .healthcare-regulated__item {
  align-items: flex-start;
}
#ecommerce-built-for-growth .ecom-regulated__body {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}
#ecommerce-built-for-growth .ecom-regulated__desc {
  font-size: 13.5px;
  font-weight: 400;
  line-height: 1.55;
  color: var(--ink-3);
}

/* Why need — white bg + long title wraps */
#ecommerce-why-need.seo-who-needs.section--svc {
  background: #fff;
}
#ecommerce-why-need .seo-who-needs__title {
  white-space: normal;
  overflow-wrap: break-word;
  text-wrap: balance;
  max-width: 920px;
  margin-inline: auto;
}

/* Sectors — 9-card grid */
#ecommerce-businesses-we-help .industries__grid--healthcare-9 {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

@media (max-width: 1100px) {
  #ecommerce-businesses-we-help .industries__grid--healthcare-9 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  #ecommerce-businesses-we-help .industries__grid--healthcare-9 {
    grid-template-columns: 1fr;
  }
}

/* Services include — panel alignment */
@media (min-width: 1081px) {
  body:has(#ecommerce-hero-title) #ecommerce-marketing-services-include .svc-body {
    align-items: start;
  }

  body:has(#ecommerce-hero-title) #ecommerce-marketing-services-include .svc-right {
    min-height: 0 !important;
  }
}

@media (max-width: 767px) {
  #ecommerce-marketing-services-include.svc-sec {
    padding-left: 15px;
    padding-right: 15px;
    box-sizing: border-box;
  }
}

/* Brand links */
#ecommerce-marketing-services-include .svc-img-desc a.brand-link,
#faq-ecommerce a.brand-link {
  color: var(--coral) !important;
  -webkit-text-fill-color: var(--coral) !important;
  font-weight: 600;
  text-decoration: none !important;
}

#ecommerce-marketing-services-include .svc-img-desc a.brand-link:hover,
#faq-ecommerce a.brand-link:hover {
  color: var(--coral-2) !important;
  -webkit-text-fill-color: var(--coral-2) !important;
  text-decoration: underline !important;
}

/* Process circle */
#ecommerce-search-to-sales .proc-circle-wrap {
  justify-content: center;
  align-items: center;
}

#ecommerce-search-to-sales .proc-desc__text p {
  margin: 0 0 18px;
  font-size: 14.5px;
  color: var(--ink-3);
  line-height: 1.65;
}

#ecommerce-search-to-sales .proc-desc__text p:last-child {
  margin-bottom: 0;
}
`;

export default function EcommerceDigitalMarketingAgencyPage() {
  const html = loadLegacyPageWithSiteFooter(
    "ecommerce-digital-marketing-agency.html",
  );

  return (
    <>
      <BreadcrumbSchemaScript pageKey="ecommerceDigitalMarketingAgency" />
      <style dangerouslySetInnerHTML={{ __html: ECOM_ROUTE_CSS }} />
      <div
        className="site-legacy"
        style={{ display: "contents" }}
        dangerouslySetInnerHTML={{ __html: html }}
        suppressHydrationWarning
      />
      <Script src="/js/main.js?v=20261211a" strategy="lazyOnload" />
      <Script
        src="/js/ecommerce-marketing-services-include.js"
        strategy="lazyOnload"
      />
      <Script
        src="/js/ecommerce-search-to-sales.js"
        strategy="afterInteractive"
      />
      <Script src="/js/hero-lead-form.js?v=20261211a" strategy="afterInteractive" />
    </>
  );
}
