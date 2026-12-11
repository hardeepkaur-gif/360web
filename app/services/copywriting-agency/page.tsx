import Script from "next/script";
import type { Metadata } from "next";
import { socialMeta } from "@/lib/socialMeta";

import { ServiceSchemaScript } from "@/components/ServiceSchemaScript";
import { loadLegacyPageWithSiteFooter } from "@/lib/loadLegacySiteChrome";

export const metadata: Metadata = {
  title: "Copywriting Agency UK | 360 Web Solutions",
  description:
    "360 Web Solutions, a UK copywriting agency delivering high-converting websites, landing pages, email and ad copy to help turn visitors into leads.",
  ...socialMeta({
    path: "/services/copywriting-agency",
    title: "Copywriting Agency UK | 360 Web Solutions",
    description:
      "360 Web Solutions, a UK copywriting agency delivering high-converting websites, landing pages, email and ad copy to help turn visitors into leads.",
  }),
};

const COPYWRITING_ROUTE_RESPONSIVE_CSS = `
body:has(#copywriting-hero-title) #main.svc-page {
  min-width: 0;
}

body:has(#copywriting-hero-title) .hero--copywriting .hero__content {
  min-width: 0;
  max-width: 100%;
}

@media (min-width: 1025px) {
  body:has(#copywriting-hero-title) .hero.hero--copywriting .hero__inner {
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);
    gap: clamp(32px, 3.5vw, 48px);
  }
}

body:has(#copywriting-hero-title) .hero--copywriting .hero__photo {
  min-width: 0;
}

body:has(#copywriting-hero-title) #copywriting-hero-title {
  max-width: 100%;
}

body:has(#copywriting-hero-title) #copywriting-hero-title .hero__title-line {
  display: block;
  max-width: 100%;
}

@media (min-width: 768px) {
  body:has(#copywriting-hero-title) .hero--copywriting .hero__title.hero__title--serif {
    font-size: clamp(26px, 2.55vw, 40px);
    line-height: 1.14;
  }
}

body:has(#copywriting-hero-title) .hero--copywriting .hero__subtitle {
  max-width: 640px;
}

body:has(#copywriting-hero-title) .hero--copywriting .hero__cta {
  flex-wrap: nowrap;
  align-items: center;
}

body:has(#copywriting-hero-title) .hero--copywriting .hero__cta .btn--coral {
  white-space: nowrap;
  max-width: none;
  width: auto;
}

#copywriting-how-it-works-title,
#copywriting-services-title,
#copywriting-copy-audit-cta-title,
#copywriting-holds-back-title,
#copywriting-copy-signs-title,
#copywriting-agency-offer-title,
#copywriting-clarity-cta-title,
#copywriting-why-choose-title,
#copywriting-agency-compare-title,
#copywriting-industries-title,
#copywriting-when-to-hire-title,
#copywriting-pricing-title,
#faq-copywriting-agency-title {
  white-space: normal;
}

#copywriting-agency-offer.section.svc-transform {
  background: #ffffff;
}

#copywriting-agency-offer .svc-transform__grid {
  gap: clamp(28px, 3.5vw, 44px);
}

@media (min-width: 993px) {
  #copywriting-agency-offer .svc-transform__grid {
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  }

  #copywriting-agency-offer .svc-transform__photos {
    max-width: min(100%, 400px);
    margin-left: auto;
    margin-right: 0;
  }
}

@media (max-width: 992px) {
  #copywriting-agency-offer .svc-transform__grid,
  #copywriting-when-to-hire .svc-transform__grid {
    gap: clamp(24px, 5vw, 36px);
  }
}

#copywriting-when-to-hire.section.svc-transform {
  background: #ffffff;
}

#copywriting-industries {
  background: #f5f7fa !important;
}

#copywriting-why-choose .seo-choose__intro {
  max-width: none;
  width: 100%;
}

#copywriting-why-choose-title {
  max-width: none;
  width: 100%;
}

#copywriting-agency-compare .section__head,
#copywriting-agency-compare .section__head.reveal.is-visible {
  max-width: none;
  width: 100%;
}

#copywriting-agency-compare-title,
#copywriting-agency-compare .section__lede--light {
  max-width: none;
  width: 100%;
}

@media (min-width: 901px) {
  #copywriting-why-choose .seo-choose__split {
    align-items: stretch;
  }

  #copywriting-why-choose .seo-choose__copy-col,
  #copywriting-why-choose .seo-choose__visual {
    align-self: stretch;
    min-height: 0;
  }

  #copywriting-why-choose .seo-choose__visual {
    height: 100%;
    padding-bottom: 44px;
  }

  #copywriting-why-choose .seo-choose__frame {
    min-height: 0 !important;
    height: 100%;
    flex: 1 1 auto;
  }

  #copywriting-why-choose .seo-choose__frame img {
    height: 100%;
    min-height: 0;
  }
}

#copywriting-holds-back .section__head,
#copywriting-holds-back .section__head.reveal.is-visible {
  max-width: none;
  width: 100%;
}

#copywriting-holds-back-title,
#copywriting-holds-back .section__lede,
#copywriting-holds-back .proc-desc__title,
#copywriting-holds-back .proc-desc__text,
#copywriting-holds-back .proc-desc__text p {
  max-width: none;
  width: 100%;
}

#copywriting-holds-back .proc-desc__title {
  white-space: normal;
  font-size: clamp(18px, 2.1vw, 22px);
  line-height: 1.25;
}

#copywriting-holds-back .proc-desc__text p {
  margin: 0 0 18px;
  font-size: 14.5px;
  color: var(--ink-3);
  line-height: 1.65;
}

#copywriting-holds-back .proc-desc__text p:last-child {
  margin-bottom: 0;
}

#copywriting-services .svc-hdr,
#copywriting-services .svc-hdr.reveal.is-visible {
  max-width: none;
  width: 100%;
}

#copywriting-services-title {
  max-width: none;
  width: 100%;
}

#copywriting-services .svc-img-overlay {
  pointer-events: none;
}

#copywriting-services .sl {
  grid-template-columns: 56px minmax(0, 1fr);
}

#copywriting-services .sl-name {
  white-space: normal;
  overflow: visible;
  text-overflow: unset;
}

#copywriting-services .svc-right.reveal {
  opacity: 1;
  transform: none;
}

body:has(#copywriting-hero-title) #copywriting-certifications .ai-cert-stripes__list {
  align-items: stretch;
}

body:has(#copywriting-hero-title) #copywriting-certifications .ai-cert-stripes__item {
  display: flex;
  flex-direction: row;
  align-items: center !important;
  justify-content: flex-start;
  gap: 14px;
  height: 100%;
}

body:has(#copywriting-hero-title) #copywriting-certifications .ai-cert-stripes__icon-wrap {
  align-self: center;
  flex-shrink: 0;
  margin-top: 0 !important;
}

body:has(#copywriting-hero-title) #copywriting-certifications .ai-cert-stripes__icon {
  animation: none !important;
  transform: none !important;
}

body:has(#copywriting-hero-title) #copywriting-certifications .ai-cert-stripes__text {
  display: block;
  flex: 1;
  min-width: 0;
  min-height: 0;
  text-align: left;
}

body:has(#copywriting-hero-title) #copywriting-certifications .ai-cert-stripes__code {
  display: block;
  line-height: 1.35;
}

@media (min-width: 1081px) {
  body:has(#copywriting-hero-title) #copywriting-services .svc-body {
    align-items: stretch;
  }

  body:has(#copywriting-hero-title) #copywriting-services .svc-left,
  body:has(#copywriting-hero-title) #copywriting-services .svc-right {
    min-height: 0;
    height: 100%;
    align-self: stretch;
  }
}

@media (max-width: 767px) {
  body:has(#copywriting-hero-title) #main.svc-page h2 {
    font-size: 28px !important;
    line-height: 1.15 !important;
  }
  body:has(#copywriting-hero-title) .hero__cta {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
  }
  body:has(#copywriting-hero-title) .hero__cta .btn {
    width: 100%;
    justify-content: center;
    text-align: center;
    white-space: normal;
  }
}

@media (min-width: 768px) and (max-width: 1023px) {
  body:has(#copywriting-hero-title) .container {
    padding-left: max(40px, env(safe-area-inset-left));
    padding-right: max(40px, env(safe-area-inset-right));
  }
}

#copywriting-industries .copywriting-industries-cta {
  margin-top: clamp(36px, 5vw, 52px);
}

#copywriting-industries .copywriting-industries-cta__inner {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) auto;
  align-items: center;
  gap: clamp(24px, 4vw, 40px);
  padding: clamp(32px, 4.5vw, 48px) clamp(28px, 4vw, 44px);
  border-radius: var(--radius-xl);
  overflow: hidden;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.92), rgba(255, 255, 255, 0.78)),
    linear-gradient(135deg, #fff7f4 0%, #f4f8ff 52%, #ffffff 100%);
  border: 1px solid rgba(26, 95, 191, 0.12);
  box-shadow:
    0 24px 56px -32px rgba(15, 42, 74, 0.22),
    0 1px 0 rgba(255, 255, 255, 0.9) inset;
}

#copywriting-industries .copywriting-industries-cta__inner::before {
  content: "";
  position: absolute;
  inset: 0;
  background:
    radial-gradient(380px 240px at 100% 0%, rgba(255, 77, 58, 0.12), transparent 58%),
    radial-gradient(320px 220px at 0% 100%, rgba(26, 95, 191, 0.1), transparent 62%);
  pointer-events: none;
}

#copywriting-industries .copywriting-industries-cta__inner::after {
  content: "";
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 4px;
  background: linear-gradient(180deg, var(--coral), #1a5fbf);
  pointer-events: none;
}

#copywriting-industries .copywriting-industries-cta__wm {
  position: absolute;
  right: clamp(12px, 3vw, 28px);
  top: 50%;
  translate: 0 -50%;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(72px, 12vw, 120px);
  line-height: 1;
  letter-spacing: -0.06em;
  color: rgba(15, 42, 74, 0.05);
  pointer-events: none;
  user-select: none;
}

#copywriting-industries .copywriting-industries-cta__copy,
#copywriting-industries .copywriting-industries-cta__actions {
  position: relative;
  z-index: 1;
}

#copywriting-industries .copywriting-industries-cta__chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 14px;
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--navy);
  background: rgba(255, 77, 58, 0.08);
  border: 1px solid rgba(255, 77, 58, 0.18);
}

#copywriting-industries .copywriting-industries-cta__chip::before {
  content: "";
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--coral);
  box-shadow: 0 0 0 4px rgba(255, 77, 58, 0.22);
}

#copywriting-industries .copywriting-industries-cta__title {
  margin: 0 0 10px;
  font-family: var(--font-display);
  font-size: clamp(24px, 2.4vw, 32px);
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.02em;
  color: var(--navy);
}

#copywriting-industries .copywriting-industries-cta__desc {
  margin: 0;
  max-width: 56ch;
  font-size: clamp(15px, 1.05vw, 17px);
  line-height: 1.65;
  color: var(--ink-3);
}

#copywriting-industries .copywriting-industries-cta__actions {
  display: flex;
  justify-content: flex-end;
}

@media (max-width: 767px) {
  #copywriting-industries .copywriting-industries-cta__inner {
    grid-template-columns: 1fr;
  }

  #copywriting-industries .copywriting-industries-cta__actions {
    justify-content: stretch;
  }

  #copywriting-industries .copywriting-industries-cta__actions .btn {
    width: 100%;
    justify-content: center;
  }

  #copywriting-industries .copywriting-industries-cta__wm {
    top: auto;
    bottom: -8px;
    translate: none;
    right: 16px;
    opacity: 0.55;
  }
}

/* Pricing section — styles live in all.css but pages load inner.min.css */
#copywriting-pricing.copywriting-pricing {
  background: #f5f7fa;
}

#copywriting-pricing .section__head {
  text-align: center;
  max-width: 760px;
  margin-inline: auto;
}

#copywriting-pricing .section__lede {
  margin-inline: auto;
}

#copywriting-pricing .copywriting-pricing__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(28px, 4vw, 44px);
  align-items: stretch;
  margin-top: clamp(32px, 4.5vw, 48px);
}

#copywriting-pricing .copywriting-pricing__table-wrap,
#copywriting-pricing .copywriting-pricing__factors {
  display: flex;
  flex-direction: column;
  min-height: 100%;
  min-width: 0;
}

#copywriting-pricing .copywriting-pricing__table-wrap .compare__table {
  width: 100%;
  max-width: none;
  margin: 0;
  flex: 1;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--white);
  border: 1px solid var(--line);
  border-radius: var(--radius-xl);
  box-shadow: 0 24px 56px rgba(15, 42, 74, 0.08);
}

#copywriting-pricing .compare__head {
  display: grid !important;
  grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.65fr) !important;
  background: var(--white);
  border-bottom: 1px solid var(--line);
}

#copywriting-pricing .compare__row {
  display: grid !important;
  grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.65fr) !important;
  flex: 1;
  margin: 0 !important;
  padding: 0 !important;
  gap: 0 !important;
  border: none !important;
  border-bottom: 1px solid var(--line) !important;
  border-radius: 0 !important;
  background: transparent !important;
  box-shadow: none !important;
}

#copywriting-pricing .compare__row--last {
  border-bottom: none !important;
}

#copywriting-pricing .compare__head .compare__cell,
#copywriting-pricing .compare__row .compare__cell {
  display: flex !important;
  align-items: center;
  padding: 16px 20px !important;
  border-right: 1px solid var(--line-2);
  border-radius: 0 !important;
  background: transparent !important;
  color: inherit !important;
}

#copywriting-pricing .compare__head .compare__cell:last-child,
#copywriting-pricing .compare__row .compare__cell:last-child {
  border-right: none;
  justify-content: flex-end;
  text-align: right;
  padding-right: 22px !important;
  font-weight: 600;
  color: var(--ink-2);
  white-space: normal;
}

#copywriting-pricing .compare__row .compare__cell--label {
  justify-content: flex-start;
  text-align: left;
  background: transparent !important;
  border: none !important;
  color: var(--navy) !important;
  font-size: 14.5px !important;
  font-weight: 600;
  letter-spacing: -0.01em;
}

#copywriting-pricing .compare__row .compare__cell:nth-child(2)::before,
#copywriting-pricing .compare__row .compare__cell:not(.compare__cell--label)::before {
  display: none !important;
  content: none !important;
  width: 0 !important;
  height: 0 !important;
  margin: 0 !important;
}

#copywriting-pricing .compare__row--last .compare__cell:first-child {
  border-bottom-left-radius: var(--radius-xl);
}

#copywriting-pricing .compare__row--last .compare__cell:last-child {
  border-bottom-right-radius: var(--radius-xl);
}

#copywriting-pricing .copywriting-pricing__factors-card {
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: clamp(28px, 3.5vw, 36px);
  border-radius: var(--radius-xl);
  overflow: hidden;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.96), rgba(255, 255, 255, 0.88)),
    linear-gradient(135deg, #fff7f4 0%, #f4f8ff 52%, #ffffff 100%);
  border: 1px solid rgba(26, 95, 191, 0.1);
  box-shadow:
    0 24px 56px rgba(15, 42, 74, 0.08),
    0 1px 0 rgba(255, 255, 255, 0.9) inset;
}

#copywriting-pricing .copywriting-pricing__factors-card::before {
  content: "";
  position: absolute;
  inset: 0;
  background:
    radial-gradient(360px 220px at 100% 0%, rgba(255, 77, 58, 0.1), transparent 58%),
    radial-gradient(280px 200px at 0% 100%, rgba(26, 95, 191, 0.08), transparent 62%);
  pointer-events: none;
}

#copywriting-pricing .copywriting-pricing__factors-card::after {
  content: "";
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 4px;
  background: linear-gradient(180deg, var(--coral), #1a5fbf);
}

#copywriting-pricing .copywriting-pricing__factors-title,
#copywriting-pricing .copywriting-pricing__factors-list {
  position: relative;
  z-index: 1;
}

#copywriting-pricing .copywriting-pricing__factors-title {
  margin: 0 0 22px;
  font-family: var(--font-display);
  font-size: clamp(18px, 1.75vw, 22px);
  font-weight: 800;
  line-height: 1.22;
  letter-spacing: -0.02em;
  color: var(--navy);
}

#copywriting-pricing .copywriting-pricing__factors-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 18px;
}

#copywriting-pricing .copywriting-pricing__factor {
  display: grid;
  grid-template-columns: 42px minmax(0, 1fr);
  gap: 14px;
  align-items: start;
  padding: 16px 16px 16px 14px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.72);
  border: 1px solid rgba(15, 42, 74, 0.08);
}

#copywriting-pricing .copywriting-pricing__factor-num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 10px;
  font-family: var(--font-display);
  font-size: 12px;
  font-weight: 800;
  color: var(--coral);
  background: rgba(255, 77, 58, 0.1);
  border: 1px solid rgba(255, 77, 58, 0.22);
}

#copywriting-pricing .copywriting-pricing__factor-copy strong {
  display: block;
  margin-bottom: 6px;
  font-family: var(--font-display);
  font-size: 15px;
  line-height: 1.35;
  color: var(--navy);
}

#copywriting-pricing .copywriting-pricing__factor-copy p {
  margin: 0;
  font-size: 14.5px;
  line-height: 1.62;
  color: var(--ink-3);
}

#copywriting-pricing .copywriting-pricing__footer {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 20px;
  max-width: 640px;
  margin: clamp(36px, 5vw, 52px) auto 0;
}

#copywriting-pricing .copywriting-pricing__footer-note {
  margin: 0;
  padding: 16px 20px;
  border-radius: 14px;
  font-size: 15px;
  line-height: 1.65;
  font-weight: 600;
  color: var(--navy);
  background: linear-gradient(135deg, rgba(255, 77, 58, 0.08), rgba(26, 95, 191, 0.06));
  border: 1px solid rgba(255, 77, 58, 0.14);
}

#copywriting-pricing .copywriting-pricing__footer-cta {
  align-self: center;
}

@media (max-width: 960px) {
  #copywriting-pricing .copywriting-pricing__grid {
    grid-template-columns: 1fr;
  }

  #copywriting-pricing .copywriting-pricing__footer-cta {
    width: 100%;
    justify-content: center;
  }
}

@media (max-width: 640px) {
  #copywriting-pricing .compare__head {
    display: none !important;
  }

  #copywriting-pricing .compare__table {
    background: transparent;
    border: none;
    box-shadow: none;
    overflow: visible;
  }

  #copywriting-pricing .compare__row {
    grid-template-columns: 1fr !important;
    gap: 8px !important;
    padding: 16px !important;
    margin-bottom: 12px !important;
    border: 1px solid var(--line) !important;
    border-radius: 16px !important;
    background: var(--white) !important;
    box-shadow: 0 16px 44px rgba(15, 42, 74, 0.06) !important;
  }

  #copywriting-pricing .compare__row--last {
    margin-bottom: 0 !important;
  }

  #copywriting-pricing .compare__row .compare__cell {
    border-right: none !important;
    padding: 4px 2px !important;
    justify-content: flex-start !important;
    text-align: left !important;
  }

  #copywriting-pricing .compare__row .compare__cell:last-child {
    justify-content: flex-start !important;
    text-align: left !important;
    padding-right: 2px !important;
  }

  #copywriting-pricing .compare__row .compare__cell:not(.compare__cell--label)::before {
    content: attr(data-label) !important;
    display: block !important;
    font-family: var(--font-display);
    font-size: 10.5px;
    color: var(--ink-4);
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.14em;
    margin-bottom: 4px !important;
  }
}
`;

export default function CopywritingAgencyPage() {
  const html = loadLegacyPageWithSiteFooter("services/copywriting-agency.html");

  return (
    <>
      <ServiceSchemaScript slug="copywriting-agency" />
      <link
        rel="preload"
        href="/assets/images/copywriting-agency-hero.webp?v=20260819"
        as="image"
        type="image/webp"
        fetchPriority="high"
      />
      <style
        dangerouslySetInnerHTML={{ __html: COPYWRITING_ROUTE_RESPONSIVE_CSS }}
      />
      <div
        className="site-legacy"
        style={{ display: "contents" }}
        dangerouslySetInnerHTML={{ __html: html }}
        suppressHydrationWarning
      />
      <Script src="/js/main.js?v=20261211a" strategy="afterInteractive" />
      <Script
        src="/js/copywriting-services-include.js?v=20260820a"
        strategy="afterInteractive"
      />
      <Script src="/js/copywriting-process.js?v=20260819d" strategy="afterInteractive" />
    </>
  );
}
