import { canTrack, onConsentChange } from "@/lib/consent";
import { loadGoogleAds } from "@/lib/google-ads";

const GTM_ID = "GTM-P3RXC3J9";
const META_PIXEL_ID = "1006717451743020";
let metaInitialized = false;

function afterPaint(callback: () => void) {
  const run = () => {
    if ("requestIdleCallback" in window) requestIdleCallback(callback, { timeout: 3000 });
    else globalThis.setTimeout(callback, 1500);
  };
  if (document.readyState === "complete") run();
  else window.addEventListener("load", run, { once: true });
}

function loadGtm() {
  if (document.querySelector("script[data-gtm]")) return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  script.dataset.gtm = "";
  document.head.appendChild(script);
}

function loadMetaPixel() {
  if (metaInitialized) return;
  type MetaPixel = ((...args: unknown[]) => void) & {
    callMethod?: (...args: unknown[]) => void;
    queue: unknown[][];
    push?: (...args: unknown[]) => void;
    loaded?: boolean;
    version?: string;
  };
  if (!window.fbq) {
    const fbq = function (...args: unknown[]) {
      if (fbq.callMethod) fbq.callMethod(...args);
      else fbq.queue.push(args);
    } as MetaPixel;
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = "2.0";
    fbq.queue = [];
    window.fbq = fbq;
    (window as Window & { _fbq?: MetaPixel })._fbq = fbq;
  }
  if (!document.querySelector("script[data-meta-pixel]")) {
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    script.dataset.metaPixel = "";
    document.head.appendChild(script);
  }
  window.fbq("init", META_PIXEL_ID);
  window.fbq("track", "PageView");
  metaInitialized = true;
}

async function syncTracking() {
  if (await canTrack("analytics")) loadGtm();
  if (await canTrack("advertising")) {
    loadMetaPixel();
    await loadGoogleAds();
  }
}

export function initTracking() {
  if (typeof window === "undefined") return;
  afterPaint(() => { void syncTracking(); });
  onConsentChange(() => { void syncTracking(); });
}
