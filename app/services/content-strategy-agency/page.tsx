import Script from "next/script";
import type { Metadata } from "next";
import { socialMeta } from "@/lib/socialMeta";

import { ServiceSchemaScript } from "@/components/ServiceSchemaScript";
import { loadLegacyPageWithSiteFooter } from "@/lib/loadLegacySiteChrome";

export const metadata: Metadata = {
  title: "Content Strategy Agency London | 360 Web Solutions",
  description:
    "Publishing every week but can't tell what brings in work? Our London content strategy agency plans what to post and tracks it against enquiries. Book a call.",
  keywords: ["Content strategy agency"],
  ...socialMeta({
    path: "/services/content-strategy-agency",
    title: "Content Strategy Agency London | 360 Web Solutions",
    description:
      "Publishing every week but can't tell what brings in work? Our London content strategy agency plans what to post and tracks it against enquiries. Book a call.",
  }),
};

const CONTENT_STRATEGY_ROUTE_RESPONSIVE_CSS = `
body:has(#content-strategy-hero-title) #main.svc-page {
  min-width: 0;
}

body:has(#content-strategy-hero-title) .hero.hero--editorial.hero--with-lead.hero--google-ads.hero--content-strategy .hero__bg-image {
  background-image: url("/assets/images/content-strategy-agency-hero.webp") !important;
  background-position: center center;
}

body:has(#content-strategy-hero-title) #main.svc-page > section:not(.hero):not(.svc-webdev-ticker) {
  padding-top: 70px !important;
  padding-bottom: 70px !important;
}

body:has(#content-strategy-hero-title) .hero-lead__title {
  font-size: 24px !important;
}

body:has(#content-strategy-hero-title) #content-strategy-hero-title .hero__title-line:nth-child(2),
body:has(#content-strategy-hero-title) #content-strategy-hero-title .hero__title-line:last-child {
  white-space: nowrap;
}

body:has(#content-strategy-hero-title) a.brand-link,
body:has(#content-strategy-hero-title) .seo-choose__text a.brand-link,
body:has(#content-strategy-hero-title) .faq-row__body a.brand-link {
  color: var(--coral, #ff4d3a) !important;
  -webkit-text-fill-color: var(--coral, #ff4d3a) !important;
  font-weight: 600;
  text-decoration: none !important;
}

body:has(#content-strategy-hero-title) a.brand-link:hover {
  color: var(--coral-2, #ff6a5a) !important;
  -webkit-text-fill-color: var(--coral-2, #ff6a5a) !important;
  text-decoration: underline !important;
}

body:has(#content-strategy-hero-title) #content-strategy-services-include .svc-img-desc a.brand-link {
  color: #ff4d3a !important;
  -webkit-text-fill-color: #ff4d3a !important;
  text-decoration: underline;
  text-underline-offset: 2px;
}

#content-strategy-how-we-work .industries__grid {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  max-width: 1080px;
  margin-inline: auto;
}

#content-strategy-how-we-work .ind-card {
  display: flex;
  flex-direction: column;
  min-height: 100%;
}

#content-strategy-how-we-work .ind-card h3 {
  padding-right: 56px;
}

#content-strategy-how-we-work .ind-card__desc {
  margin-bottom: 0;
  font-size: 15px;
}

#content-strategy-how-we-work .ind-card__desc a.brand-link {
  color: var(--coral, #ff4d3a) !important;
  -webkit-text-fill-color: var(--coral, #ff4d3a) !important;
  font-weight: 600;
}

#content-strategy-how-we-work .ind-card:hover .ind-card__desc a.brand-link {
  color: #fff !important;
  -webkit-text-fill-color: #fff !important;
  text-decoration: underline !important;
}

@media (max-width: 820px) {
  #content-strategy-how-we-work .industries__grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 767px) {
  body:has(#content-strategy-hero-title) #main.svc-page h2 {
    font-size: 28px !important;
    line-height: 1.15 !important;
  }
  body:has(#content-strategy-hero-title) #content-strategy-hero-title {
    font-size: 32px !important;
    line-height: 1.12 !important;
  }
  body:has(#content-strategy-hero-title) .hero__cta {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
  }
  body:has(#content-strategy-hero-title) .hero__cta .btn {
    width: 100%;
    justify-content: center;
  }
}

@media (min-width: 768px) and (max-width: 1023px) {
  body:has(#content-strategy-hero-title) .container {
    padding-left: max(40px, env(safe-area-inset-left));
    padding-right: max(40px, env(safe-area-inset-right));
  }
}

@media (min-width: 1081px) {
  body:has(#content-strategy-hero-title) #content-strategy-services-include .svc-body {
    align-items: stretch;
  }

  body:has(#content-strategy-hero-title) #content-strategy-services-include .svc-right {
    min-height: 0 !important;
    height: 100%;
    align-self: stretch;
  }

  body:has(#content-strategy-hero-title) #content-strategy-services-include .svc-img-text {
    max-height: calc(100% - 28px);
    overflow-y: auto;
  }
}

#content-strategy-case-study {
  background-color: #f5f7fa;
}

#content-strategy-case-study .content-strategy-work__stats {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 18px 0 22px;
}

#content-strategy-case-study .content-strategy-work__stat {
  min-width: 160px;
  padding: 12px 14px;
  border-radius: 14px;
  background: #fff;
  border: 1px solid rgba(15, 42, 74, 0.08);
  box-shadow: 0 8px 20px rgba(15, 42, 74, 0.05);
}

#content-strategy-case-study .content-strategy-work__stat strong {
  display: block;
  font-family: var(--font-display);
  font-size: 24px;
  line-height: 1.1;
  letter-spacing: -0.02em;
  color: var(--coral, #ff4d3a);
}

#content-strategy-case-study .content-strategy-work__stat span {
  display: block;
  margin-top: 4px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  color: var(--ink-3, #5b6a82);
}

#content-strategy-case-study .content-strategy-work__cta-secondary {
  margin-left: 10px;
}

#content-strategy-case-study .content-strategy-work__play-link {
  position: relative;
  display: block;
}

#content-strategy-case-study .content-strategy-work__play {
  position: absolute;
  inset: 50% auto auto 50%;
  transform: translate(-50%, -50%);
  width: 64px;
  height: 64px;
  border-radius: 999px;
  background: rgba(255, 77, 58, 0.95);
  color: #fff;
  display: grid;
  place-items: center;
  box-shadow: 0 12px 30px rgba(15, 42, 74, 0.25);
  pointer-events: none;
}

#content-strategy-cta-final .cta-final__micro a {
  color: #fff;
  text-decoration: underline;
  text-underline-offset: 2px;
}

#content-strategy-cta-final .cta-final__micro a:hover {
  color: var(--coral, #ff4d3a);
}

@media (min-width: 901px) {
  #content-strategy-why-choose .seo-choose__split {
    align-items: stretch;
  }

  #content-strategy-why-choose .seo-choose__copy-col,
  #content-strategy-why-choose .seo-choose__visual {
    align-self: stretch;
    min-height: 0;
  }

  #content-strategy-why-choose .seo-choose__visual {
    position: relative;
    height: auto;
  }

  #content-strategy-why-choose .seo-choose__frame {
    position: absolute;
    inset: 0;
    min-height: 0 !important;
    height: auto;
  }

  #content-strategy-why-choose .seo-choose__frame img {
    width: 100%;
    height: 100%;
    min-height: 0 !important;
    object-fit: cover;
    object-position: center 32%;
  }
}
`;

export default function ContentStrategyAgencyPage() {
  const html = loadLegacyPageWithSiteFooter(
    "services/content-strategy-agency.html",
  );

  return (
    <>
      <ServiceSchemaScript slug="content-strategy-agency" />
      <link
        rel="preload"
        href="/assets/images/content-strategy-agency-hero.webp"
        as="image"
        type="image/webp"
        fetchPriority="high"
      />
      <style
        dangerouslySetInnerHTML={{ __html: CONTENT_STRATEGY_ROUTE_RESPONSIVE_CSS }}
      />
      <div
        className="site-legacy"
        style={{ display: "contents" }}
        dangerouslySetInnerHTML={{ __html: html }}
        suppressHydrationWarning
      />
      <Script src="/js/main.js?v=20261211a" strategy="lazyOnload" />
      <Script
        src="/js/content-strategy-services-include.js?v=20261217a"
        strategy="lazyOnload"
      />
      <Script
        id="content-strategy-process"
        src="/js/content-strategy-process.js?v=20261217e"
        strategy="lazyOnload"
      />
      <Script src="/js/hero-lead-form.js?v=20261211a" strategy="afterInteractive" />
    </>
  );
}
