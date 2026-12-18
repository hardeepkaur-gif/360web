import Script from "next/script";
import type { Metadata } from "next";
import { socialMeta } from "@/lib/socialMeta";

import { ServiceSchemaScript } from "@/components/ServiceSchemaScript";
import { loadLegacyPageWithSiteFooter } from "@/lib/loadLegacySiteChrome";

export const metadata: Metadata = {
  title: "Local SEO Services UK | Improve Local Rankings Fast",
  description:
    "Boost your visibility with local SEO services tailored for UK businesses. Improve Google rankings, maps visibility, traffic, and local leads.",
  ...socialMeta({
    path: "/services/local-seo-services",
    title: "Local SEO Services UK | Improve Local Rankings Fast",
    description:
      "Boost your visibility with local SEO services tailored for UK businesses. Improve Google rankings, maps visibility, traffic, and local leads.",
  }),
};

const LOCAL_SEO_ROUTE_RESPONSIVE_CSS = `
body:has(#local-seo-hero-title) #main.svc-page {
  min-width: 0;
}

@media (min-width: 961px) {
  body:has(#local-seo-hero-title) #local-seo-what-is .svc-ai-about__inner {
    align-items: start;
  }

  body:has(#local-seo-hero-title) #local-seo-what-is .svc-ai-about__visual {
    display: block;
    min-height: 0;
    width: 100%;
  }

  body:has(#local-seo-hero-title) #local-seo-what-is .svc-ai-about__figure {
    margin: 0;
    width: 100%;
    overflow: hidden;
  }

  body:has(#local-seo-hero-title) #local-seo-what-is .svc-ai-about__hero-img {
    width: 100%;
    height: 100%;
    min-height: 0 !important;
    object-fit: cover;
    object-position: center;
  }
}

@media (max-width: 767px) {
  body:has(#local-seo-hero-title) #main.svc-page h2 {
    font-size: 28px !important;
    line-height: 1.15 !important;
  }
  body:has(#local-seo-hero-title) #local-seo-hero-title {
    font-size: 32px !important;
    line-height: 1.12 !important;
  }
  body:has(#local-seo-hero-title) .hero__cta {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
  }
  body:has(#local-seo-hero-title) .hero__cta .btn {
    width: 100%;
    justify-content: center;
  }
}

@media (min-width: 768px) and (max-width: 1023px) {
  body:has(#local-seo-hero-title) .container {
    padding-left: max(40px, env(safe-area-inset-left));
    padding-right: max(40px, env(safe-area-inset-right));
  }
}

#local-seo-packages-pricing.section {
  padding-top: 70px;
}

#local-seo-why-matters .seo-who-needs__lede {
  max-width: 100%;
}

#local-seo-why-matters .local-seo-why-matters__list {
  margin: 0.65rem 0 0;
  padding: 0 18px 16px;
  list-style: none;
  display: grid;
  gap: 8px;
}

#local-seo-why-matters .local-seo-why-matters__list li {
  position: relative;
  padding-left: 1.25rem;
  font-size: 15px;
  line-height: 1.55;
  color: var(--ink-3);
}

#local-seo-why-matters .local-seo-why-matters__list li::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0.55em;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--coral);
}

@media (min-width: 1081px) {
  body:has(#local-seo-hero-title) #local-seo-services-include .svc-body {
    align-items: start;
  }

  body:has(#local-seo-hero-title) #local-seo-services-include .svc-right {
    min-height: 0 !important;
  }
}

#local-seo-compare .compare__table {
  max-width: 820px;
  width: 100%;
  margin-left: auto;
  margin-right: auto;
}

#local-seo-compare .compare__head,
#local-seo-compare .compare__row {
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1.1fr) minmax(0, 0.95fr);
}

#local-seo-compare .compare__head .compare__cell,
#local-seo-compare .compare__row .compare__cell {
  padding-left: 18px;
  padding-right: 18px;
}

@media (min-width: 961px) {
  body:has(#local-seo-hero-title) #local-seo-packages-pricing.seo-matters .seo-matters__grid {
    align-items: stretch;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: clamp(36px, 5vw, 64px);
  }

  body:has(#local-seo-hero-title) #local-seo-packages-pricing.seo-matters .seo-matters__visual {
    display: flex;
    flex-direction: column;
    justify-content: stretch;
    padding: 12px 0 12px 12px;
    min-height: 0;
  }

  body:has(#local-seo-hero-title) #local-seo-packages-pricing.seo-matters .seo-matters__frame {
    flex: 1 1 auto;
    min-height: 0;
    display: flex;
    align-items: stretch;
  }

  body:has(#local-seo-hero-title) #local-seo-packages-pricing.seo-matters .seo-matters__frame img {
    aspect-ratio: unset;
    width: 100%;
    height: 100%;
    min-height: 0;
    object-fit: cover;
    object-position: center;
  }
}

#local-seo-case-study.section {
  background: var(--soft, #f5f7fa);
}

#local-seo-case-study .local-seo-case__card {
  background: #fff;
  border: 1px solid #dce4f0;
  border-radius: 24px;
  padding: 48px;
  display: flex;
  flex-direction: column;
  gap: 36px;
  color: #0f2a4a;
}

#local-seo-case-study .local-seo-case__top {
  display: flex;
  gap: 52px;
  align-items: center;
}

#local-seo-case-study .local-seo-case__intro {
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

#local-seo-case-study .local-seo-case__tag {
  font-size: 14px;
  font-weight: 600;
  color: #1d5fc2;
}

#local-seo-case-study .local-seo-case__title {
  margin: 0;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 34px;
  line-height: 1.22;
  color: #0f2a4a;
  text-transform: none;
  text-wrap: balance;
}

#local-seo-case-study .local-seo-case__lede {
  margin: 0;
  font-size: 17px;
  line-height: 1.6;
  color: #4a5a73;
}

#local-seo-case-study .local-seo-case__media {
  width: 440px;
  flex-shrink: 0;
  margin: 0;
  border: 1px solid #dce4f0;
  border-radius: 18px;
  overflow: hidden;
  background: #fff;
  box-shadow: 0 10px 30px rgba(15, 42, 74, 0.08);
}

#local-seo-case-study .local-seo-case__media img {
  display: block;
  width: 100%;
  height: auto;
}

#local-seo-case-study .local-seo-case__stats {
  display: flex;
  gap: 32px;
  border-top: 1px solid #dce4f0;
  padding-top: 32px;
}

#local-seo-case-study .local-seo-case__stat {
  flex: 1 1 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

#local-seo-case-study .local-seo-case__stat-num {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 42px;
  line-height: 1.1;
  color: #1d5fc2;
}

#local-seo-case-study .local-seo-case__stat-label {
  font-size: 15px;
  line-height: 1.45;
  color: #4a5a73;
}

#local-seo-case-study .local-seo-case__bottom {
  display: flex;
  gap: 40px;
  align-items: center;
  border-top: 1px solid #dce4f0;
  padding-top: 32px;
}

#local-seo-case-study .local-seo-case__quote {
  margin: 0;
  flex: 1 1 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

#local-seo-case-study .local-seo-case__quote blockquote {
  margin: 0;
  font-size: 18px;
  line-height: 1.6;
  color: #0f2a4a;
}

#local-seo-case-study .local-seo-case__quote figcaption {
  font-size: 15px;
  color: #4a5a73;
}

#local-seo-case-study .local-seo-case__quote figcaption strong {
  color: #0f2a4a;
  font-weight: 600;
}

#local-seo-case-study .local-seo-case__btn {
  flex-shrink: 0;
  box-sizing: border-box;
  min-height: 52px;
  padding: 16px 28px;
  border-radius: 15px;
  background: #ff4d3a;
  color: #fff;
  font-weight: 600;
  font-size: 16px;
  line-height: 20px;
  text-decoration: none;
  text-align: center;
  transition: background .25s ease, transform .25s ease;
}

#local-seo-case-study .local-seo-case__btn:hover {
  background: #e8402e;
  color: #fff;
  transform: translateY(-1px);
}

@media (max-width: 960px) {
  #local-seo-case-study .local-seo-case__top {
    flex-direction: column;
    align-items: stretch;
    gap: 32px;
  }
  #local-seo-case-study .local-seo-case__media {
    width: 100%;
  }
}

@media (max-width: 767px) {
  #local-seo-case-study .local-seo-case__card {
    padding: 24px 20px;
    gap: 28px;
    border-radius: 20px;
  }
  #local-seo-case-study .local-seo-case__stats,
  #local-seo-case-study .local-seo-case__bottom {
    flex-direction: column;
    align-items: stretch;
    gap: 24px;
    padding-top: 24px;
  }
  #local-seo-case-study .local-seo-case__stat-num {
    font-size: 34px;
  }
  #local-seo-case-study .local-seo-case__quote blockquote {
    font-size: 16px;
  }
  #local-seo-case-study .local-seo-case__btn {
    width: 100%;
  }
}
`;

export default function LocalSeoServicesPage() {
  const html = loadLegacyPageWithSiteFooter("services/local-seo-services.html");

  return (
    <>
      <ServiceSchemaScript slug="local-seo-services" />
      <link
        rel="preload"
        href="/assets/images/local-seo-hero.webp?v=20260719g"
        as="image"
        type="image/webp"
        fetchPriority="high"
      />
      <style
        dangerouslySetInnerHTML={{ __html: LOCAL_SEO_ROUTE_RESPONSIVE_CSS }}
      />
      <div
        className="site-legacy"
        style={{ display: "contents" }}
        dangerouslySetInnerHTML={{ __html: html }}
        suppressHydrationWarning
      />
      <Script src="/js/main.js?v=20261211a" strategy="lazyOnload" />
      <Script src="/js/local-seo-what-is.js" strategy="lazyOnload" />
      <Script src="/js/local-seo-services-include.js" strategy="lazyOnload" />
      <Script
        id="local-seo-process"
        src="/js/local-seo-process.js"
        strategy="lazyOnload"
      />
      <Script src="/js/hero-lead-form.js?v=20261211a" strategy="afterInteractive" />
    </>
  );
}
