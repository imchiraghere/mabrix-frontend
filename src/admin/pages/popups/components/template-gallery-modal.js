import React, { useState } from "react";
import { FiX, FiCheck, FiMonitor, FiSmartphone, FiLayers, FiGift, FiHome } from "react-icons/fi";
import PopupDesignRenderer, {
  DEFAULT_POPUP_DATA,
  POPUP_TEMPLATES,
} from "@/components/global/popup-designs";
import cx from "../../../utils/tailwind-merge";

const PREVIEW_MODES = {
  offer: {
    id: "offer",
    label: "Offer Pop-up",
    badge_text: "EXCLUSIVE OFFER",
    headline: "Unlock 25% Off Your First Growth Campaign",
    subtitle: "Limited-time digital marketing & SEO audit bundle",
    description:
      "Partner with MABRIX Digital Connect to scale your traffic, leads, and conversions. Book a free strategy call today and claim your launch offer.",
    highlights: [
      "Free 360° Website & SEO Audit",
      "Dedicated Growth Strategist",
      "Guaranteed Monthly Reporting",
    ],
    promo_code: "MABRIX25",
    show_promo_code: true,
    cta_text: "Claim This Offer",
    cta_url: "/contact-us",
    secondary_text: "Explore Services",
    secondary_url: "/products",
  },
  welcome: {
    id: "welcome",
    label: "Welcome Pop-up",
    badge_text: "WELCOME TO MABRIX",
    headline: "Welcome! Let's Grow Your Digital Presence",
    subtitle: "Your partner for SEO, Ads, Branding & Web Growth",
    description:
      "We help ambitious brands turn visitors into loyal customers with data-driven marketing strategies and high-converting websites.",
    highlights: [
      "Trusted by Growing Businesses",
      "Custom Strategy Tailored to Your Goals",
      "Fast Support & Transparent Results",
    ],
    promo_code: "",
    show_promo_code: false,
    cta_text: "Explore Our Services",
    cta_url: "/products",
    secondary_text: "Book Free Consultation",
    secondary_url: "/contact-us",
  },
};

export default function TemplateGalleryModal({
  isOpen,
  onClose,
  onSelectTemplate,
}) {
  const [selectedId, setSelectedId] = useState(POPUP_TEMPLATES[0].id);
  const [previewMode, setPreviewMode] = useState("welcome");
  const [device, setDevice] = useState("desktop");

  if (!isOpen) return null;

  const activeTemplate =
    POPUP_TEMPLATES.find((t) => t.id === selectedId) || POPUP_TEMPLATES[0];
  const modePreset = PREVIEW_MODES[previewMode] || PREVIEW_MODES.offer;

  const previewPopup = {
    ...DEFAULT_POPUP_DATA,
    ...modePreset,
    template: activeTemplate.id,
    image_position: activeTemplate.defaultImagePosition,
    bg_color: activeTemplate.defaultColors.bg_color,
    text_color: activeTemplate.defaultColors.text_color,
    accent_color: activeTemplate.defaultColors.accent_color,
    overlay_opacity: activeTemplate.defaultColors.overlay_opacity,
    show_image: activeTemplate.defaultImagePosition !== "none",
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-6 bg-slate-950/75 backdrop-blur-sm">
      <div className="w-full max-w-[1220px] max-h-[92vh] rounded-3xl bg-[var(--panel)] border border-[var(--border)] shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-[var(--border)] flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-500 flex items-center justify-center shrink-0">
              <FiLayers size={20} />
            </div>
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg font-extrabold text-[var(--text-1)] truncate">
                Pop-up UI Design Previews (5 Templates)
              </h2>
              <p className="text-xs text-[var(--text-2)] truncate">
                Switch between Welcome &amp; Offer previews, then click &ldquo;Use This Design&rdquo; to customize dynamically.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0 flex-wrap">
            {/* Welcome / Offer mode toggle */}
            <div className="flex items-center bg-[var(--panel-2)] p-1 rounded-xl border border-[var(--border)]">
              <button
                type="button"
                onClick={() => setPreviewMode("welcome")}
                className={cx(
                  "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer",
                  previewMode === "welcome"
                    ? "bg-amber-500 text-white shadow-xs"
                    : "text-[var(--text-2)] hover:text-[var(--text-1)]"
                )}
              >
                <FiHome size={12} /> Welcome
              </button>
              <button
                type="button"
                onClick={() => setPreviewMode("offer")}
                className={cx(
                  "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer",
                  previewMode === "offer"
                    ? "bg-amber-500 text-white shadow-xs"
                    : "text-[var(--text-2)] hover:text-[var(--text-1)]"
                )}
              >
                <FiGift size={12} /> Offer
              </button>
            </div>

            <div className="hidden sm:flex items-center bg-[var(--panel-2)] p-1 rounded-xl border border-[var(--border)]">
              <button
                type="button"
                onClick={() => setDevice("desktop")}
                className={cx(
                  "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer",
                  device === "desktop"
                    ? "bg-[var(--panel)] text-amber-500 shadow-xs"
                    : "text-[var(--text-2)]"
                )}
              >
                <FiMonitor size={13} /> Desktop
              </button>
              <button
                type="button"
                onClick={() => setDevice("mobile")}
                className={cx(
                  "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer",
                  device === "mobile"
                    ? "bg-[var(--panel)] text-amber-500 shadow-xs"
                    : "text-[var(--text-2)]"
                )}
              >
                <FiSmartphone size={13} /> Mobile
              </button>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 rounded-xl flex items-center justify-center border border-[var(--border)] text-[var(--text-2)] hover:text-[var(--text-1)] hover:bg-[var(--panel-2)] cursor-pointer"
            >
              <FiX size={18} />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 min-h-0 overflow-hidden">
          {/* Template list */}
          <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[var(--border)] overflow-y-auto p-3 sm:p-4 space-y-2.5">
            {POPUP_TEMPLATES.map((tpl, idx) => {
              const active = tpl.id === selectedId;
              return (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => setSelectedId(tpl.id)}
                  className={cx(
                    "w-full text-left p-3.5 rounded-2xl border transition-all cursor-pointer",
                    active
                      ? "bg-amber-500/10 border-amber-500 shadow-sm"
                      : "bg-[var(--panel)] border-[var(--border)] hover:border-amber-400/60 hover:bg-[var(--panel-2)]"
                  )}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={cx(
                          "w-6 h-6 rounded-lg text-[11px] font-extrabold flex items-center justify-center shrink-0",
                          active
                            ? "bg-amber-500 text-white"
                            : "bg-slate-200/80 dark:bg-slate-800 text-[var(--text-2)]"
                        )}
                      >
                        {idx + 1}
                      </span>
                      <span className="text-sm font-extrabold text-[var(--text-1)] truncate">
                        {tpl.name}
                      </span>
                    </div>
                    <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-900/10 dark:bg-white/10 text-[var(--text-2)] shrink-0">
                      {tpl.tag}
                    </span>
                  </div>
                  <p className="text-[11px] text-[var(--text-2)] mt-2 leading-relaxed">
                    {tpl.desc}
                  </p>
                  <div className="mt-2.5 flex items-center gap-1.5">
                    {Object.entries(tpl.defaultColors)
                      .filter(([k]) => k !== "overlay_opacity")
                      .map(([k, color]) => (
                        <span
                          key={k}
                          className="w-4 h-4 rounded-full border border-slate-300/70"
                          style={{ backgroundColor: color }}
                          title={k}
                        />
                      ))}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Live preview stage */}
          <div className="lg:col-span-8 bg-slate-900/90 relative overflow-y-auto p-5 sm:p-8 flex flex-col items-center justify-center min-h-[420px]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(249,115,22,0.16),transparent_55%)] pointer-events-none" />
            <div
              className={cx(
                "relative z-10 w-full transition-all duration-200 flex items-center justify-center",
                device === "mobile" ? "max-w-[360px]" : "max-w-[820px]"
              )}
            >
              <PopupDesignRenderer
                popup={previewPopup}
                isPreview
                onClose={() => {}}
                onNavigate={() => {}}
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 sm:px-6 py-3.5 border-t border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0 bg-[var(--panel-2)]">
          <div className="text-xs text-[var(--text-2)]">
            Selected: <strong className="text-[var(--text-1)]">{activeTemplate.name}</strong> ({modePreset.label}) — every color, image, text, button &amp; rule is customizable.
          </div>
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-bold border border-[var(--border)] bg-[var(--panel)] text-[var(--text-1)] hover:bg-[var(--panel-2)] cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => onSelectTemplate?.(activeTemplate, modePreset)}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-extrabold bg-gradient-to-r from-[#f97316] via-[#f59e0b] to-[#ffbe18] text-white shadow-md shadow-orange-500/25 hover:opacity-95 cursor-pointer"
            >
              <FiCheck size={14} />
              <span>Use This Design</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
