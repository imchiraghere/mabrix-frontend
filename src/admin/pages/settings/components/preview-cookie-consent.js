import React from "react";
import {
  COOKIE_ANIMATIONS,
  COOKIE_DESIGNS,
  COOKIE_POSITIONS,
  CookieBannerCard,
  getInitialCookieConsent,
} from "@/components/global/cookie-banner-designs";

export default function PreviewCookieConsent({ data }) {
  const config = getInitialCookieConsent(data);
  const design = COOKIE_DESIGNS.find((d) => d.id === config.design) || COOKIE_DESIGNS[0];
  const position = COOKIE_POSITIONS.find((p) => p.value === config.position)?.label || config.position;
  const animation = COOKIE_ANIMATIONS.find((a) => a.value === config.animation)?.label || config.animation;

  return (
    <div className="space-y-3">
      {/* Compact Metadata Pills */}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span
          className={`px-2.5 py-1 rounded-full font-bold border ${
            config.is_active
              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
              : "bg-slate-100 text-slate-600 border-slate-200"
          }`}
        >
          {config.is_active ? "● Visible on Website" : "○ Hidden"}
        </span>
        <span className="px-2.5 py-1 rounded-full font-semibold bg-amber-50 text-amber-800 border border-amber-200">
          Design #{design.id}: {design.name}
        </span>
        <span className="px-2.5 py-1 rounded-full font-semibold bg-slate-100 text-slate-700 border border-slate-200">
          Position: {position}
        </span>
        <span className="px-2.5 py-1 rounded-full font-semibold bg-slate-100 text-slate-700 border border-slate-200">
          Animation: {animation}
        </span>
        <span className="px-2.5 py-1 rounded-full font-semibold bg-slate-100 text-slate-600 border border-slate-200">
          v{config.consent_version}
        </span>
      </div>

      {/* Live Scaled Preview */}
      <div className="rounded-xl border border-slate-200 bg-gradient-to-br from-slate-100 to-slate-200/80 p-4 flex items-center justify-center">
        <div className={`w-full ${config.design === 8 || config.position === "bottom-bar" ? "max-w-3xl" : "max-w-sm"}`}>
          <CookieBannerCard config={config} isPreview />
        </div>
      </div>
    </div>
  );
}
