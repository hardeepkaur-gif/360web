import Script from "next/script";
import type { Metadata } from "next";
import { socialMeta } from "@/lib/socialMeta";

import { ServiceSchemaScript } from "@/components/ServiceSchemaScript";
import { loadLegacyPageWithSiteFooter } from "@/lib/loadLegacySiteChrome";

export const metadata: Metadata = {
  title: "YouTube Marketing Agency London | 360 Web Solutions",
  description:
    "Getting YouTube views but no enquiries? Our London YouTube marketing agency makes and runs your ads in-house, and judges every campaign on leads. Book a call.",
  ...socialMeta({
    path: "/services/youtube-marketing-agency",
    title: "YouTube Marketing Agency London | 360 Web Solutions",
    description:
      "Getting YouTube views but no enquiries? Our London YouTube marketing agency makes and runs your ads in-house, and judges every campaign on leads. Book a call.",
  }),
};

const YOUTUBE_ROUTE_RESPONSIVE_CSS = `
body:has(#youtube-hero-title) #main.svc-page {
  min-width: 0;
}

body:has(#youtube-hero-title) .hero--youtube .hero__bg-image {
  background-image: url("/assets/images/ppc-youtube-marketing-agency.webp");
}

body:has(#youtube-hero-title) #youtube-is-it-right,
body:has(#youtube-hero-title) #youtube-our-work {
  background-color: #f5f7fa;
}

body:has(#youtube-hero-title) #main.svc-page > section:not(.hero):not(.svc-webdev-ticker) {
  padding-top: 70px !important;
  padding-bottom: 70px !important;
}

body:has(#youtube-hero-title) #main.svc-page > section#youtube-why-choose {
  padding-top: 0 !important;
  margin-top: 0 !important;
}

body:has(#youtube-hero-title) .hero-lead__title {
  font-size: 24px !important;
}

body:has(#youtube-hero-title) #youtube-hero-title .hero__title-line:last-child {
  white-space: nowrap;
}

body:has(#youtube-hero-title) #youtube-services-include .svc-img-desc a.brand-link {
  color: #ff4d3a !important;
  -webkit-text-fill-color: #ff4d3a !important;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 2px;
}

@media (max-width: 767px) {
  body:has(#youtube-hero-title) #main.svc-page h2 {
    font-size: 28px !important;
    line-height: 1.15 !important;
  }
  body:has(#youtube-hero-title) #youtube-hero-title {
    font-size: 32px !important;
    line-height: 1.12 !important;
  }
  body:has(#youtube-hero-title) .hero__cta {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
  }
  body:has(#youtube-hero-title) .hero__cta .btn {
    width: 100%;
    justify-content: center;
  }
}

@media (min-width: 768px) and (max-width: 1023px) {
  body:has(#youtube-hero-title) .container {
    padding-left: max(40px, env(safe-area-inset-left));
    padding-right: max(40px, env(safe-area-inset-right));
  }
}

@media (min-width: 1081px) {
  body:has(#youtube-hero-title) #youtube-services-include .svc-body {
    align-items: stretch;
  }

  body:has(#youtube-hero-title) #youtube-services-include .svc-right {
    min-height: 0 !important;
    height: 100%;
    align-self: stretch;
  }

  body:has(#youtube-hero-title) #youtube-services-include .svc-img-text {
    max-height: calc(100% - 28px);
    overflow-y: auto;
  }
}

#youtube-our-work .youtube-work__block {
  margin-top: 8px;
}

#youtube-our-work .youtube-work__block + .youtube-work__block {
  margin-top: 28px;
  padding-top: 24px;
  border-top: 1px solid rgba(15, 42, 74, 0.1);
}

#youtube-our-work .youtube-work__case-title {
  margin-bottom: 10px;
  font-size: 18px;
  font-weight: 700;
  color: var(--navy, #0f2a4a);
}

#youtube-our-work .youtube-work__stats {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 18px 0 22px;
}

#youtube-our-work .youtube-work__stat {
  min-width: 112px;
  padding: 12px 14px;
  border-radius: 14px;
  background: #fff;
  border: 1px solid rgba(15, 42, 74, 0.08);
  box-shadow: 0 8px 20px rgba(15, 42, 74, 0.05);
}

#youtube-our-work .youtube-work__stat strong {
  display: block;
  font-family: var(--font-display);
  font-size: 24px;
  line-height: 1.1;
  letter-spacing: -0.02em;
  color: var(--coral, #ff4d3a);
}

#youtube-our-work .youtube-work__stat span {
  display: block;
  margin-top: 4px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  color: var(--ink-3, #5b6a82);
}

#youtube-our-work .youtube-work__cta {
  display: inline-flex;
}

#youtube-our-work .youtube-work__channel-btn {
  margin-top: 4px;
  color: var(--navy, #0f2a4a);
  border: 1.5px solid rgba(15, 42, 74, 0.18);
  background: #fff;
}

#youtube-our-work .youtube-work__channel-btn:hover {
  border-color: var(--coral, #ff4d3a);
  color: var(--coral, #ff4d3a);
}

#youtube-our-work .youtube-work__frame {
  overflow: hidden;
  border-radius: 22px;
  box-shadow: 0 24px 50px rgba(15, 42, 74, 0.14);
}

#youtube-our-work .youtube-work__frame img {
  display: block;
  width: 100%;
  height: auto;
  transition: transform 0.45s ease;
}

#youtube-our-work .youtube-work__frame:hover img {
  transform: scale(1.03);
}

#youtube-our-work .youtube-work__quote-card {
  max-width: min(92%, 360px);
}
`;

export default function YoutubeMarketingAgencyPage() {
  const html = loadLegacyPageWithSiteFooter(
    "services/youtube-marketing-agency.html",
  );

  return (
    <>
      <ServiceSchemaScript slug="youtube-marketing-agency" />
      <link
        rel="preload"
        href="/assets/images/ppc-youtube-marketing-agency.webp"
        as="image"
        type="image/webp"
        fetchPriority="high"
      />
      <style
        dangerouslySetInnerHTML={{ __html: YOUTUBE_ROUTE_RESPONSIVE_CSS }}
      />
      <div
        className="site-legacy"
        style={{ display: "contents" }}
        dangerouslySetInnerHTML={{ __html: html }}
        suppressHydrationWarning
      />
      <Script src="/js/main.js?v=20261211a" strategy="lazyOnload" />
      <Script
        src="/js/youtube-marketing-services-include.js?v=20261215a"
        strategy="lazyOnload"
      />
      <Script
        id="youtube-marketing-process"
        src="/js/youtube-marketing-process.js?v=20261215e"
        strategy="lazyOnload"
      />
      <Script src="/js/hero-lead-form.js?v=20261211a" strategy="afterInteractive" />
    </>
  );
}
