import { ANALYTICS_ID_RULES, WHATSAPP_HOSTS } from "@/utils/const";

const toValidId = (key, value) => {
  const id = String(value || "").trim();
  const rule = ANALYTICS_ID_RULES[key];
  return id && rule && rule.pattern.test(id) ? rule.normalize(id) : "";
};

export const getAnalyticsConfig = (settings) => {
  const analytics = settings?.seo?.analytics || {};
  const rawGa4 = toValidId("ga4Id", analytics.ga4MeasurementId || process.env.NEXT_PUBLIC_GA_ID);
  const rawGtm = toValidId("gtmId", analytics.gtmId || process.env.NEXT_PUBLIC_GTM_ID);
  const isGtmContainer = /^GTM-/i.test(rawGtm);
  return {
    ga4Id: rawGa4 || (!isGtmContainer ? rawGtm : ""),
    gtmId: isGtmContainer ? rawGtm : "",
    metaPixelId: toValidId("metaPixelId", analytics.metaPixelId || process.env.NEXT_PUBLIC_META_PIXEL_ID),
    clarityId: toValidId("clarityId", analytics.clarityId || process.env.NEXT_PUBLIC_CLARITY_ID),
  };
};

let activeConfig = null;

export const setAnalyticsConfig = (config) => {
  activeConfig = config;
};

export function trackPageView(url) {
  if (!activeConfig?.gtmId) return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: "page_view", page_path: url, page_title: document.title });
}

export function trackEvent(eventName, params = {}) {
  if (!eventName || !activeConfig) return;

  try {
    if (activeConfig.ga4Id && "gtag" in window) {
      window.gtag("event", eventName, params);
    }
    if (activeConfig.gtmId) {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: eventName, ...params });
    }
    if (activeConfig.metaPixelId && "fbq" in window) {
      if (eventName === "generate_lead") window.fbq("track", "Lead", params);
      else window.fbq("trackCustom", eventName, params);
    }
  } catch { }
}

export function trackLinkClick(anchor) {
  if (!anchor || anchor.hasAttribute("data-share")) return;
  const href = anchor.getAttribute("href") || "";
  const location = anchor.closest("[data-track-location]")?.dataset.trackLocation || "page";

  if (href.startsWith("tel:")) {
    trackEvent("contact_click", { method: "phone", location, value: href.slice(4) });
  } else if (href.startsWith("mailto:")) {
    trackEvent("contact_click", { method: "email", location, value: href.slice(7) });
  } else if (/^https?:/i.test(href)) {
    try {
      const { hostname } = new URL(anchor.href);
      if (WHATSAPP_HOSTS.includes(hostname)) {
        trackEvent("contact_click", { method: "whatsapp", location, value: href });
      } else if (hostname !== window.location.hostname) {
        trackEvent("outbound_click", { target: hostname, location, url: href });
      }
    } catch { }
  }
}
