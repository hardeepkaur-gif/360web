import Script from "next/script";
import type { Metadata } from "next";
import { socialMeta } from "@/lib/socialMeta";

import { ServiceSchemaScript } from "@/components/ServiceSchemaScript";
import { loadLegacyPageWithSiteFooter } from "@/lib/loadLegacySiteChrome";

export const metadata: Metadata = {
  title: "Web Development Services | Custom Websites That Convert",
  description:
    "Web development services built for speed, UX, SEO and conversions. We create custom, WordPress, Shopify and ecommerce websites for UK businesses.",
  ...socialMeta({
    path: "/services/web-development-services",
    title: "Web Development Services | Custom Websites That Convert",
    description:
      "Web development services built for speed, UX, SEO and conversions. We create custom, WordPress, Shopify and ecommerce websites for UK businesses.",
  }),
};

const WEBDEV_ROUTE_CSS = `
#main.svc-page.svc-page--webdev{display:flex;flex-direction:column}
#main.svc-page.svc-page--webdev>.hero.hero--webdev{order:1!important;position:relative;z-index:2}
#main.svc-page.svc-page--webdev>.svc-webdev-ticker{order:2!important}
#main.svc-page.svc-page--webdev>#svc-webdev-transform{order:3!important}
#main.svc-page.svc-page--webdev>#include{order:4!important}
#main.svc-page.svc-page--webdev>#webdev-services-cta{order:5!important}
#main.svc-page.svc-page--webdev>#website-types{order:6!important}
#main.svc-page.svc-page--webdev>#agency-compare{order:7!important}
#main.svc-page.svc-page--webdev>#dev-process{order:8!important}
#main.svc-page.svc-page--webdev>.wd-migration{order:9!important}
#main.svc-page.svc-page--webdev>#webdev-case-studies{order:10!important}
#main.svc-page.svc-page--webdev>#webdev-cases-cta{order:11!important}
#main.svc-page.svc-page--webdev>#faq-webdev{order:12!important}
.hero.hero--webdev .hero-lead__title{font-size:clamp(17px,1.7vw,21px)!important}

/* Case studies grid — styles live in all.css but pages load inner.min.css */
#webdev-case-studies.webdev-cases {
  position: relative;
  z-index: 1;
  isolation: isolate;
  clear: both;
  width: 100%;
}
#webdev-case-studies .webdev-cases__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
  margin-top: 28px;
}
#webdev-case-studies .webdev-cases__card {
  background: var(--white);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform .45s var(--ease), box-shadow .45s var(--ease);
}
#webdev-case-studies .webdev-cases__card:hover {
  transform: translateY(-8px);
  box-shadow: 0 28px 60px rgba(15, 42, 74, .12);
}
#webdev-case-studies .webdev-cases__media {
  aspect-ratio: 16 / 10;
  background-size: cover;
  background-position: center;
  background-color: var(--navy);
}
#webdev-case-studies .webdev-cases__body {
  padding: 22px 22px 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1;
}
#webdev-case-studies .webdev-cases__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
#webdev-case-studies .webdev-cases__tags span {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: .04em;
  padding: 5px 10px;
  border-radius: 999px;
  background: rgba(15, 42, 74, .06);
  color: var(--ink-2);
}
#webdev-case-studies .webdev-cases__body h3 {
  font-size: 22px;
  margin: 0;
}
#webdev-case-studies .webdev-cases__body p {
  margin: 0;
  color: var(--ink-3);
  font-size: 15px;
  line-height: 1.55;
  flex: 1;
}
#webdev-case-studies .webdev-cases__link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 4px;
  font-weight: 700;
  font-size: 14px;
  color: var(--blue);
}
#webdev-case-studies .webdev-cases__card:hover .webdev-cases__link {
  color: var(--coral);
}
@media (max-width: 991px) {
  #webdev-case-studies .webdev-cases__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 640px) {
  #webdev-case-studies .webdev-cases__grid {
    grid-template-columns: 1fr;
  }
}
`;

export default function WebDevelopmentServicesPage() {
  const html = loadLegacyPageWithSiteFooter(
    "services/web-development-services.html",
  );

  return (
    <>
      <ServiceSchemaScript slug="web-development-services" />
      <link
        rel="preload"
        href="/assets/images/web-development-services-hero.webp?v=20260825c"
        as="image"
        type="image/webp"
        fetchPriority="high"
      />
      <style dangerouslySetInnerHTML={{ __html: WEBDEV_ROUTE_CSS }} />
      <div
        className="site-legacy"
        dangerouslySetInnerHTML={{ __html: html }}
        suppressHydrationWarning
      />
      <Script src="/js/main.js?v=20261211a" strategy="lazyOnload" />
      <Script src="/js/hero-lead-form.js?v=20261211a" strategy="afterInteractive" />
    </>
  );
}
