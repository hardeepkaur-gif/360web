"use client";

import { useEffect } from "react";

const GA_MEASUREMENT_ID = "G-ENTN86VEXH";
const META_PIXEL_ID = "2397962760612638";

const INTERACTION_EVENTS = [
  "scroll",
  "pointerdown",
  "keydown",
  "touchstart",
] as const;

const META_PIXEL_SNIPPET = `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window,document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init','${META_PIXEL_ID}');
fbq('track','PageView');`;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** Survives remounts and React strict-mode double effects. */
let injected = false;

function injectTracking() {
  if (injected) return;
  injected = true;

  window.dataLayer = window.dataLayer || [];
  // Google's gtag pushes the Arguments object, not a plain array.
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_MEASUREMENT_ID);

  const ga = document.createElement("script");
  ga.async = true;
  ga.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(ga);

  const pixel = document.createElement("script");
  pixel.text = META_PIXEL_SNIPPET;
  document.head.appendChild(pixel);
}

/**
 * Loads GA4 and the Meta Pixel on the first real user interaction instead of
 * during page load (keeps them off the main thread while Lighthouse measures TBT).
 */
export default function DeferredTracking() {
  useEffect(() => {
    if (injected) return;

    const onFirstInteraction = () => {
      for (const eventName of INTERACTION_EVENTS) {
        window.removeEventListener(eventName, onFirstInteraction);
      }
      injectTracking();
    };

    for (const eventName of INTERACTION_EVENTS) {
      window.addEventListener(eventName, onFirstInteraction, {
        once: true,
        passive: true,
      });
    }

    return () => {
      for (const eventName of INTERACTION_EVENTS) {
        window.removeEventListener(eventName, onFirstInteraction);
      }
    };
  }, []);

  return null;
}
