import { permitsOrdinaryAds, updateGoogleAdConsent } from "@/lib/ad-consent";

const GOOGLE_ADS_ID = "AW-17981641358";
const BOOKING_CONVERSION_SEND_TO = "AW-17981641358/N19jCJGqks4dEI6lqP5C";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

function globalPrivacyControl(): boolean {
  return (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
}

export async function loadGoogleAds(): Promise<boolean> {
  if (globalPrivacyControl()) return false;
  const allowed = await permitsOrdinaryAds();
  if (!allowed) return false;

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () {
    window.dataLayer.push(arguments);
  };
  updateGoogleAdConsent("granted");

  if (document.querySelector("script[data-google-ads]")) return true;
  window.gtag("set", "developer_id.dZjgwMW", true);
  window.gtag("js", new Date());
  window.gtag("config", GOOGLE_ADS_ID);
  const script = document.createElement("script");
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`;
  script.async = true;
  script.dataset.googleAds = "";
  document.head.appendChild(script);
  return true;
}

export async function reportBookingConversion(): Promise<boolean> {
  const loaded = await loadGoogleAds();
  if (!loaded || !(await permitsOrdinaryAds())) return false;
  window.gtag?.("event", "conversion", { send_to: BOOKING_CONVERSION_SEND_TO });
  return true;
}
