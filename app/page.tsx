import Script from "next/script";
import type { Metadata } from "next";
import { socialMeta } from "@/lib/socialMeta";

import { HomeHero } from "@/components/HomeHero";
import { HomeSchemaScript } from "@/components/HomeSchemaScript";
import { loadLegacyHomePageParts } from "@/lib/loadLegacySiteChrome";

export const metadata: Metadata = {
  title: "Digital Marketing Agency London | 360 Web Solutions",
  description:
    "Full-service digital marketing agency in London since 2013. SEO, PPC, Content, Web and AI search under one roof. Book a free 1-hour strategy session.",
  ...socialMeta({
    path: "/",
    title: "Digital Marketing Agency London | 360 Web Solutions",
    description:
      "Full-service digital marketing agency in London since 2013. SEO, PPC, Content, Web and AI search under one roof. Book a free 1-hour strategy session.",
  }),
};

const LEGACY_SERVICES_HASH_REDIRECT = `
(function(){
  var path=location.pathname||"/";
  if((path==="/"||path==="")&&location.hash.toLowerCase()==="#services"){
    location.replace("/services");
  }
})();
`.trim();

export default function Home() {
  const { headerHtml, heroInnerHtml, mainRestHtml } = loadLegacyHomePageParts();

  return (
    <>
      <Script
        id="legacy-services-hash-redirect"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{ __html: LEGACY_SERVICES_HASH_REDIRECT }}
      />
      <HomeSchemaScript />
      <div
        className="site-legacy"
        style={{ display: "contents" }}
        dangerouslySetInnerHTML={{ __html: headerHtml }}
        suppressHydrationWarning
      />
      <main id="main">
        <HomeHero innerHtml={heroInnerHtml} />
        <div
          style={{ display: "contents" }}
          dangerouslySetInnerHTML={{ __html: mainRestHtml }}
          suppressHydrationWarning
        />
      </main>
      <Script src="/js/main.js?v=20261211a" strategy="lazyOnload" />
      <Script src="/js/hero-lead-form.js?v=20261211a" strategy="afterInteractive" />
      <Script src="/js/contact-booking-timezone.js?v=20250710" strategy="lazyOnload" />
      <Script src="/js/work-slider.js?v=20261005a" strategy="lazyOnload" />
    </>
  );
}
