import React, { useState } from "react";
import {
  FiX,
  FiArrowRight,
  FiCopy,
  FiCheck,
  FiTag,
  FiStar,
  FiZap,
  FiExternalLink,
  FiCheckCircle,
} from "react-icons/fi";
import { resolveFileUrl } from "@/utils/file-url";

export const POPUP_TEMPLATES = [
  {
    id: "split_image",
    name: "Split Hero Offer",
    tag: "Recommended",
    desc: "Two-column layout with a bold image on one side and offer headline, highlights, promo code & CTA on the other.",
    defaultColors: {
      bg_color: "#ffffff",
      text_color: "#0e133e",
      accent_color: "#f97316",
      overlay_opacity: 45,
    },
    defaultImagePosition: "left",
  },
  {
    id: "centered_banner",
    name: "Centered Spotlight Card",
    tag: "High Convert",
    desc: "Vertical editorial card featuring a top visual banner, floating offer pill, centered typography & prominent CTA.",
    defaultColors: {
      bg_color: "#ffffff",
      text_color: "#0e133e",
      accent_color: "#f59e0b",
      overlay_opacity: 40,
    },
    defaultImagePosition: "top",
  },
  {
    id: "dark_luxury",
    name: "Dark Executive Glass",
    tag: "Premium",
    desc: "Deep MABRIX navy card with subtle amber glow, crisp white typography, frosted promo box & radiant CTA button.",
    defaultColors: {
      bg_color: "#0e133e",
      text_color: "#ffffff",
      accent_color: "#ffbe18",
      overlay_opacity: 55,
    },
    defaultImagePosition: "none",
  },
  {
    id: "minimal_announcement",
    name: "Clean Minimal Notice",
    tag: "Lightweight",
    desc: "Fast, uncluttered white announcement card with a vibrant gradient accent bar, icon badge & clear action button.",
    defaultColors: {
      bg_color: "#ffffff",
      text_color: "#0f172a",
      accent_color: "#f97316",
      overlay_opacity: 35,
    },
    defaultImagePosition: "none",
  },
  {
    id: "full_visual_overlay",
    name: "Full Visual Poster",
    tag: "Eye-Catching",
    desc: "Edge-to-edge poster visual with dark gradient scrim overlay, bold display headline & high-contrast CTA button.",
    defaultColors: {
      bg_color: "#0e133e",
      text_color: "#ffffff",
      accent_color: "#f97316",
      overlay_opacity: 60,
    },
    defaultImagePosition: "background",
  },
];

export const DEFAULT_POPUP_PREVIEW_IMAGE = "/assets/images/mabrix/banner-default.webp";

export const DEFAULT_POPUP_DATA = {
  title: "Limited Time Growth Offer",
  status: "Published",
  is_active: true,
  template: "split_image",
  target_mode: "all",
  target_pages: ["/"],
  exclude_pages: [],
  sort_order: 0,
  start_date: "",
  end_date: "",
  // Content
  badge_text: "EXCLUSIVE OFFER",
  headline: "Unlock 25% Off Your First Growth Campaign",
  subtitle: "Limited-time digital marketing & SEO audit bundle",
  description:
    "Partner with MABRIX Digital Connect to scale your traffic, leads, and conversions. Book a free strategy call today and claim your launch offer.",
  image: DEFAULT_POPUP_PREVIEW_IMAGE,
  image_alt: "Special Offer",
  highlights: [
    "Free 360° Website & SEO Audit",
    "Dedicated Growth Strategist",
    "Guaranteed Monthly Reporting",
  ],
  promo_code: "MABRIX25",
  promo_label: "Use coupon code",
  // Buttons & Navigation
  cta_text: "Claim This Offer",
  cta_url: "/contact-us",
  cta_open_new_tab: false,
  secondary_text: "Explore Services",
  secondary_url: "/products",
  secondary_open_new_tab: false,
  dismiss_text: "No thanks, maybe later",
  card_clickable: false,
  card_click_url: "/contact-us",
  card_click_new_tab: false,
  // Layout & Style
  size: "md", // sm | md | lg
  image_position: "left", // left | right | top | background | none
  border_radius: "2xl", // lg | xl | 2xl | 3xl
  bg_color: "#ffffff",
  text_color: "#0e133e",
  accent_color: "#f97316",
  overlay_opacity: 55,
  // Visibility toggles
  show_close_button: true,
  show_badge: true,
  show_subtitle: true,
  show_description: true,
  show_highlights: true,
  show_promo_code: true,
  show_secondary_button: true,
  show_dismiss_text: true,
  show_image: true,
  // Display rules
  delay_ms: 800,
  frequency: "once_per_session", // always | once_per_session | once_per_day | once_ever
  dismiss_on_backdrop: true,
  dismiss_on_esc: true,
  show_on_mobile: true,
  show_on_desktop: true,
};

const SIZE_CLASSES = {
  sm: "max-w-[420px]",
  md: "max-w-[580px]",
  lg: "max-w-[780px]",
};

const SPLIT_SIZE_CLASSES = {
  sm: "max-w-[600px]",
  md: "max-w-[760px]",
  lg: "max-w-[920px]",
};

const RADIUS_CLASSES = {
  lg: "rounded-xl",
  xl: "rounded-2xl",
  "2xl": "rounded-[24px]",
  "3xl": "rounded-[32px]",
};

function isDarkHex(hex = "#ffffff") {
  const clean = String(hex).replace("#", "");
  if (clean.length !== 6 && clean.length !== 3) return false;
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.52;
}

function getSafeImageUrl(url) {
  if (!url) return "";
  try {
    return resolveFileUrl(url) || url;
  } catch {
    return url;
  }
}

function PromoCodeChip({ code, label, accentColor, isDark }) {
  const [copied, setCopied] = useState(false);
  if (!code) return null;

  const handleCopy = (e) => {
    e.stopPropagation();
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      title="Click to copy promo code"
      className={`inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl border border-dashed text-left transition-all cursor-pointer group ${
        isDark
          ? "bg-white/10 border-white/30 hover:bg-white/15 text-white"
          : "bg-slate-50 border-slate-300 hover:bg-amber-50/70 hover:border-amber-400 text-slate-900"
      }`}
    >
      <FiTag size={14} style={{ color: accentColor }} className="shrink-0" />
      <div className="leading-tight">
        {label ? (
          <span
            className={`block text-[10px] font-semibold uppercase tracking-wider ${
              isDark ? "text-white/65" : "text-slate-500"
            }`}
          >
            {label}
          </span>
        ) : null}
        <span className="font-mono text-sm font-extrabold tracking-widest">{code}</span>
      </div>
      <span
        className={`ml-1 inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-md ${
          copied
            ? "bg-emerald-500 text-white"
            : isDark
              ? "bg-white/15 text-white/90 group-hover:bg-white/25"
              : "bg-slate-200/80 text-slate-700 group-hover:bg-slate-300"
        }`}
      >
        {copied ? (
          <>
            <FiCheck size={10} /> Copied
          </>
        ) : (
          <>
            <FiCopy size={10} /> Copy
          </>
        )}
      </span>
    </button>
  );
}

function CloseButton({ onClose, isDark, floating = false }) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClose?.();
      }}
      aria-label="Close popup"
      className={`z-20 w-8 h-8 rounded-full flex items-center justify-center transition-all cursor-pointer ${
        floating ? "absolute top-3.5 right-3.5" : "shrink-0"
      } ${
        isDark
          ? "bg-black/40 hover:bg-black/65 text-white border border-white/20 backdrop-blur-sm"
          : "bg-white/90 hover:bg-slate-100 text-slate-700 border border-slate-200 shadow-sm backdrop-blur-sm"
      }`}
    >
      <FiX size={16} />
    </button>
  );
}

function ActionButtons({
  popup,
  onNavigate,
  onClose,
  isDark,
  centered = false,
  compact = false,
}) {
  const accent = popup.accent_color || "#f97316";
  const isLightAccent = isDarkHex(accent) === false;
  const ctaTextColor = isLightAccent ? "#0e133e" : "#ffffff";

  const hasCta = Boolean(popup.cta_text && popup.cta_url);
  const hasSecondary = Boolean(
    popup.show_secondary_button !== false && popup.secondary_text && popup.secondary_url,
  );
  const isExternalCta = /^https?:\/\//i.test(String(popup.cta_url || ""));

  return (
    <div className={`space-y-2.5 ${centered ? "flex flex-col items-center" : ""}`}>
      {(hasCta || hasSecondary) && (
        <div
          className={`flex flex-wrap items-center gap-2.5 ${
            centered ? "justify-center w-full" : ""
          }`}
        >
          {hasCta && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNavigate?.(popup.cta_url, Boolean(popup.cta_open_new_tab));
              }}
              style={{
                background: `linear-gradient(135deg, ${accent} 0%, ${accent}dd 100%)`,
                color: ctaTextColor,
                boxShadow: `0 10px 24px -8px ${accent}99`,
              }}
              className={`inline-flex items-center justify-center gap-2 font-extrabold rounded-xl transition-transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer ${
                compact ? "px-4 py-2.5 text-xs" : "px-5 py-3 text-xs sm:text-sm"
              } ${centered ? "min-w-[190px]" : ""}`}
            >
              <span>{popup.cta_text}</span>
              {popup.cta_open_new_tab || isExternalCta ? (
                <FiExternalLink size={14} />
              ) : (
                <FiArrowRight size={15} />
              )}
            </button>
          )}

          {hasSecondary && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNavigate?.(popup.secondary_url, Boolean(popup.secondary_open_new_tab));
              }}
              className={`inline-flex items-center justify-center gap-1.5 font-bold rounded-xl border transition-colors cursor-pointer ${
                compact ? "px-4 py-2.5 text-xs" : "px-4 py-3 text-xs sm:text-sm"
              } ${
                isDark
                  ? "border-white/25 text-white hover:bg-white/10"
                  : "border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300"
              }`}
            >
              <span>{popup.secondary_text}</span>
            </button>
          )}
        </div>
      )}

      {popup.show_dismiss_text !== false && popup.dismiss_text ? (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onClose?.();
          }}
          className={`text-[11px] font-semibold underline-offset-4 hover:underline transition-opacity cursor-pointer ${
            isDark ? "text-white/60 hover:text-white/90" : "text-slate-400 hover:text-slate-700"
          }`}
        >
          {popup.dismiss_text}
        </button>
      ) : null}
    </div>
  );
}

function HighlightsList({ highlights = [], accentColor, isDark, centered = false }) {
  const valid = (Array.isArray(highlights) ? highlights : []).filter(
    (item) => String(item || "").trim().length > 0,
  );
  if (valid.length === 0) return null;

  return (
    <ul
      className={`space-y-1.5 ${
        centered ? "flex flex-col items-center text-center" : ""
      }`}
    >
      {valid.slice(0, 5).map((item, idx) => (
        <li
          key={idx}
          className={`flex items-center gap-2 text-xs sm:text-[13px] font-medium ${
            isDark ? "text-white/85" : "text-slate-600"
          }`}
        >
          <FiCheckCircle
            size={14}
            style={{ color: accentColor }}
            className="shrink-0"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function renderSplitImage(popup, { onClose, onNavigate, isPreview }) {
  const bgColor = popup.bg_color || "#ffffff";
  const textColor = popup.text_color || "#0e133e";
  const accentColor = popup.accent_color || "#f97316";
  const isDark = isDarkHex(bgColor);
  const imagePos = popup.image_position === "right" ? "right" : "left";
  const imgUrl = popup.show_image !== false ? getSafeImageUrl(popup.image) : "";
  const radius = RADIUS_CLASSES[popup.border_radius] || RADIUS_CLASSES["2xl"];
  const widthCls = imgUrl
    ? SPLIT_SIZE_CLASSES[popup.size] || SPLIT_SIZE_CLASSES.md
    : SIZE_CLASSES[popup.size] || SIZE_CLASSES.md;

  return (
    <div
      style={{ backgroundColor: bgColor, color: textColor }}
      className={`relative w-full ${widthCls} ${radius} overflow-hidden shadow-2xl border ${
        isDark ? "border-white/15" : "border-slate-200/80"
      } ${popup.card_clickable ? "cursor-pointer" : ""}`}
      onClick={() => {
        if (popup.card_clickable && popup.card_click_url) {
          onNavigate?.(popup.card_click_url, Boolean(popup.card_click_new_tab));
        }
      }}
    >
      {popup.show_close_button !== false && (
        <CloseButton onClose={onClose} isDark={isDark && imagePos !== "right"} floating />
      )}

      <div
        className={`grid grid-cols-1 ${
          imgUrl ? (imagePos === "right" ? "md:grid-cols-12" : "md:grid-cols-12") : ""
        }`}
      >
        {imgUrl && (
          <div
            className={`relative min-h-[180px] sm:min-h-[220px] md:min-h-[380px] md:col-span-5 bg-slate-900 overflow-hidden ${
              imagePos === "right" ? "md:order-2" : "md:order-1"
            }`}
          >
            <img
              src={imgUrl}
              alt={popup.image_alt || popup.headline || "Offer"}
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"
              style={{ opacity: Math.min(1, Math.max(0, Number(popup.overlay_opacity ?? 45) / 100)) }}
            />
            {popup.show_badge !== false && popup.badge_text && (
              <span
                style={{
                  backgroundColor: accentColor,
                  color: isDarkHex(accentColor) ? "#ffffff" : "#0e133e",
                }}
                className="absolute top-3.5 left-3.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider shadow-lg"
              >
                <FiZap size={11} />
                {popup.badge_text}
              </span>
            )}
          </div>
        )}

        <div
          className={`p-5 sm:p-7 md:p-8 flex flex-col justify-center gap-4 ${
            imgUrl ? "md:col-span-7" : ""
          } ${imagePos === "right" ? "md:order-1" : "md:order-2"}`}
        >
          {(!imgUrl && popup.show_badge !== false && popup.badge_text) && (
            <div>
              <span
                style={{
                  backgroundColor: `${accentColor}1a`,
                  color: accentColor,
                  borderColor: `${accentColor}40`,
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider border"
              >
                <FiZap size={11} />
                {popup.badge_text}
              </span>
            </div>
          )}

          <div className="space-y-2 pr-6 md:pr-4">
            <h2
              className={`${
                isPreview ? "text-xl sm:text-2xl" : "text-xl sm:text-2xl md:text-[28px]"
              } font-extrabold leading-tight tracking-tight`}
            >
              {popup.headline || popup.title}
            </h2>
            {popup.show_subtitle !== false && popup.subtitle && (
              <p
                style={{ color: accentColor }}
                className="text-xs sm:text-sm font-bold"
              >
                {popup.subtitle}
              </p>
            )}
            {popup.show_description !== false && popup.description && (
              <p
                className={`text-xs sm:text-sm leading-relaxed ${
                  isDark ? "text-white/75" : "text-slate-600"
                }`}
              >
                {popup.description}
              </p>
            )}
          </div>

          {popup.show_highlights !== false && (
            <HighlightsList
              highlights={popup.highlights}
              accentColor={accentColor}
              isDark={isDark}
            />
          )}

          {popup.show_promo_code !== false && popup.promo_code && (
            <div>
              <PromoCodeChip
                code={popup.promo_code}
                label={popup.promo_label}
                accentColor={accentColor}
                isDark={isDark}
              />
            </div>
          )}

          <div className="pt-1">
            <ActionButtons
              popup={popup}
              onNavigate={onNavigate}
              onClose={onClose}
              isDark={isDark}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function renderCenteredBanner(popup, { onClose, onNavigate, isPreview }) {
  const bgColor = popup.bg_color || "#ffffff";
  const textColor = popup.text_color || "#0e133e";
  const accentColor = popup.accent_color || "#f59e0b";
  const isDark = isDarkHex(bgColor);
  const imgUrl = popup.show_image !== false ? getSafeImageUrl(popup.image) : "";
  const radius = RADIUS_CLASSES[popup.border_radius] || RADIUS_CLASSES["2xl"];
  const widthCls = SIZE_CLASSES[popup.size] || SIZE_CLASSES.md;

  return (
    <div
      style={{ backgroundColor: bgColor, color: textColor }}
      className={`relative w-full ${widthCls} ${radius} overflow-hidden shadow-2xl border ${
        isDark ? "border-white/15" : "border-slate-200/80"
      } ${popup.card_clickable ? "cursor-pointer" : ""}`}
      onClick={() => {
        if (popup.card_clickable && popup.card_click_url) {
          onNavigate?.(popup.card_click_url, Boolean(popup.card_click_new_tab));
        }
      }}
    >
      {popup.show_close_button !== false && (
        <CloseButton onClose={onClose} isDark={Boolean(imgUrl) || isDark} floating />
      )}

      {imgUrl ? (
        <div className="relative h-44 sm:h-52 w-full bg-slate-900 overflow-hidden">
          <img
            src={imgUrl}
            alt={popup.image_alt || popup.headline || "Offer"}
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"
            style={{ opacity: Math.min(1, Math.max(0, Number(popup.overlay_opacity ?? 40) / 100)) }}
          />
        </div>
      ) : (
        <div
          className="h-24 w-full relative overflow-hidden"
          style={{
            background: `linear-gradient(135deg, #0e133e 0%, ${accentColor} 100%)`,
          }}
        >
          <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-white/15 blur-xl" />
          <div className="absolute -left-6 -bottom-10 w-28 h-28 rounded-full bg-white/10 blur-lg" />
        </div>
      )}

      <div className="px-6 sm:px-8 pb-7 pt-5 text-center space-y-4">
        {popup.show_badge !== false && popup.badge_text && (
          <div className="-mt-9 relative z-10 flex justify-center">
            <span
              style={{
                backgroundColor: accentColor,
                color: isDarkHex(accentColor) ? "#ffffff" : "#0e133e",
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider shadow-lg border-2 border-white"
            >
              <FiStar size={12} />
              {popup.badge_text}
            </span>
          </div>
        )}

        <div className="space-y-2">
          <h2
            className={`${
              isPreview ? "text-xl sm:text-2xl" : "text-xl sm:text-2xl md:text-[26px]"
            } font-extrabold leading-tight tracking-tight`}
          >
            {popup.headline || popup.title}
          </h2>
          {popup.show_subtitle !== false && popup.subtitle && (
            <p style={{ color: accentColor }} className="text-xs sm:text-sm font-bold">
              {popup.subtitle}
            </p>
          )}
          {popup.show_description !== false && popup.description && (
            <p
              className={`text-xs sm:text-sm leading-relaxed max-w-md mx-auto ${
                isDark ? "text-white/75" : "text-slate-600"
              }`}
            >
              {popup.description}
            </p>
          )}
        </div>

        {popup.show_highlights !== false && (
          <HighlightsList
            highlights={popup.highlights}
            accentColor={accentColor}
            isDark={isDark}
            centered
          />
        )}

        {popup.show_promo_code !== false && popup.promo_code && (
          <div className="flex justify-center">
            <PromoCodeChip
              code={popup.promo_code}
              label={popup.promo_label}
              accentColor={accentColor}
              isDark={isDark}
            />
          </div>
        )}

        <div className="pt-1">
          <ActionButtons
            popup={popup}
            onNavigate={onNavigate}
            onClose={onClose}
            isDark={isDark}
            centered
          />
        </div>
      </div>
    </div>
  );
}

function renderDarkLuxury(popup, { onClose, onNavigate, isPreview }) {
  const bgColor = popup.bg_color || "#0e133e";
  const textColor = popup.text_color || "#ffffff";
  const accentColor = popup.accent_color || "#ffbe18";
  const imgUrl = popup.show_image !== false ? getSafeImageUrl(popup.image) : "";
  const radius = RADIUS_CLASSES[popup.border_radius] || RADIUS_CLASSES["2xl"];
  const widthCls = SIZE_CLASSES[popup.size] || SIZE_CLASSES.md;

  return (
    <div
      style={{ backgroundColor: bgColor, color: textColor }}
      className={`relative w-full ${widthCls} ${radius} overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.65)] border border-white/15 ${
        popup.card_clickable ? "cursor-pointer" : ""
      }`}
      onClick={() => {
        if (popup.card_clickable && popup.card_click_url) {
          onNavigate?.(popup.card_click_url, Boolean(popup.card_click_new_tab));
        }
      }}
    >
      {/* Decorative glows */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl opacity-35"
        style={{ backgroundColor: accentColor }}
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 w-60 h-60 rounded-full blur-3xl opacity-25"
        style={{ backgroundColor: "#3b82f6" }}
      />

      {popup.show_close_button !== false && (
        <CloseButton onClose={onClose} isDark floating />
      )}

      <div className="relative z-10 p-6 sm:p-8 space-y-5">
        <div className="flex items-start justify-between gap-4 pr-8">
          <div className="space-y-3">
            {popup.show_badge !== false && popup.badge_text && (
              <span
                style={{
                  backgroundColor: `${accentColor}26`,
                  color: accentColor,
                  borderColor: `${accentColor}55`,
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest border"
              >
                <FiZap size={11} />
                {popup.badge_text}
              </span>
            )}
            <h2
              className={`${
                isPreview ? "text-xl sm:text-2xl" : "text-2xl sm:text-3xl"
              } font-extrabold leading-tight tracking-tight text-white`}
            >
              {popup.headline || popup.title}
            </h2>
            {popup.show_subtitle !== false && popup.subtitle && (
              <p style={{ color: accentColor }} className="text-xs sm:text-sm font-bold">
                {popup.subtitle}
              </p>
            )}
          </div>
        </div>

        {imgUrl && (
          <div className="relative h-36 sm:h-44 rounded-2xl overflow-hidden border border-white/15">
            <img
              src={imgUrl}
              alt={popup.image_alt || popup.headline || "Offer"}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-[#0e133e]/60 via-transparent to-transparent" />
          </div>
        )}

        {popup.show_description !== false && popup.description && (
          <p className="text-xs sm:text-sm leading-relaxed text-white/75">
            {popup.description}
          </p>
        )}

        {popup.show_highlights !== false && (
          <HighlightsList
            highlights={popup.highlights}
            accentColor={accentColor}
            isDark
          />
        )}

        {popup.show_promo_code !== false && popup.promo_code && (
          <div>
            <PromoCodeChip
              code={popup.promo_code}
              label={popup.promo_label}
              accentColor={accentColor}
              isDark
            />
          </div>
        )}

        <div className="pt-2 border-t border-white/10">
          <ActionButtons
            popup={popup}
            onNavigate={onNavigate}
            onClose={onClose}
            isDark
          />
        </div>
      </div>
    </div>
  );
}

function renderMinimalAnnouncement(popup, { onClose, onNavigate, isPreview }) {
  const bgColor = popup.bg_color || "#ffffff";
  const textColor = popup.text_color || "#0f172a";
  const accentColor = popup.accent_color || "#f97316";
  const isDark = isDarkHex(bgColor);
  const radius = RADIUS_CLASSES[popup.border_radius] || RADIUS_CLASSES["2xl"];
  const widthCls = SIZE_CLASSES[popup.size] || "max-w-[500px]";

  return (
    <div
      style={{ backgroundColor: bgColor, color: textColor }}
      className={`relative w-full ${widthCls} ${radius} overflow-hidden shadow-2xl border ${
        isDark ? "border-white/15" : "border-slate-200/90"
      } ${popup.card_clickable ? "cursor-pointer" : ""}`}
      onClick={() => {
        if (popup.card_clickable && popup.card_click_url) {
          onNavigate?.(popup.card_click_url, Boolean(popup.card_click_new_tab));
        }
      }}
    >
      {/* Top gradient bar */}
      <div
        className="h-1.5 w-full"
        style={{
          background: `linear-gradient(90deg, #0e133e 0%, ${accentColor} 55%, #ffbe18 100%)`,
        }}
      />

      <div className="p-6 sm:p-7 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              style={{
                backgroundColor: `${accentColor}1a`,
                color: accentColor,
              }}
              className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
            >
              <FiZap size={20} />
            </div>
            <div>
              {popup.show_badge !== false && popup.badge_text && (
                <span
                  style={{ color: accentColor }}
                  className="text-[10px] font-extrabold uppercase tracking-widest block"
                >
                  {popup.badge_text}
                </span>
              )}
              <h2
                className={`${
                  isPreview ? "text-lg sm:text-xl" : "text-lg sm:text-2xl"
                } font-extrabold leading-tight`}
              >
                {popup.headline || popup.title}
              </h2>
            </div>
          </div>
          {popup.show_close_button !== false && (
            <CloseButton onClose={onClose} isDark={isDark} />
          )}
        </div>

        {popup.show_subtitle !== false && popup.subtitle && (
          <p className={`text-xs sm:text-sm font-bold ${isDark ? "text-white/90" : "text-slate-700"}`}>
            {popup.subtitle}
          </p>
        )}

        {popup.show_description !== false && popup.description && (
          <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? "text-white/75" : "text-slate-600"}`}>
            {popup.description}
          </p>
        )}

        {popup.show_highlights !== false && (
          <HighlightsList
            highlights={popup.highlights}
            accentColor={accentColor}
            isDark={isDark}
          />
        )}

        {popup.show_promo_code !== false && popup.promo_code && (
          <div>
            <PromoCodeChip
              code={popup.promo_code}
              label={popup.promo_label}
              accentColor={accentColor}
              isDark={isDark}
            />
          </div>
        )}

        <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 dark:border-white/10">
          <ActionButtons
            popup={popup}
            onNavigate={onNavigate}
            onClose={onClose}
            isDark={isDark}
            compact
          />
        </div>
      </div>
    </div>
  );
}

function renderFullVisualOverlay(popup, { onClose, onNavigate, isPreview }) {
  const accentColor = popup.accent_color || "#f97316";
  const imgUrl = popup.show_image !== false ? getSafeImageUrl(popup.image) : "";
  const overlayOpacity = Math.min(0.92, Math.max(0.15, Number(popup.overlay_opacity ?? 60) / 100));
  const radius = RADIUS_CLASSES[popup.border_radius] || RADIUS_CLASSES["2xl"];
  const widthCls = SIZE_CLASSES[popup.size] || SIZE_CLASSES.md;

  return (
    <div
      style={{ backgroundColor: popup.bg_color || "#0e133e" }}
      className={`relative w-full ${widthCls} ${radius} min-h-[380px] sm:min-h-[430px] overflow-hidden shadow-2xl border border-white/20 flex flex-col justify-end ${
        popup.card_clickable ? "cursor-pointer" : ""
      }`}
      onClick={() => {
        if (popup.card_clickable && popup.card_click_url) {
          onNavigate?.(popup.card_click_url, Boolean(popup.card_click_new_tab));
        }
      }}
    >
      {imgUrl && (
        <img
          src={imgUrl}
          alt={popup.image_alt || popup.headline || "Offer"}
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}

      {/* Gradient scrim */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(180deg, rgba(14,19,62,${(overlayOpacity * 0.35).toFixed(
            2,
          )}) 0%, rgba(14,19,62,${(overlayOpacity * 0.78).toFixed(
            2,
          )}) 52%, rgba(14,19,62,${Math.min(0.98, overlayOpacity + 0.28).toFixed(2)}) 100%)`,
        }}
      />

      {popup.show_close_button !== false && (
        <CloseButton onClose={onClose} isDark floating />
      )}

      <div className="relative z-10 p-6 sm:p-8 text-white space-y-4">
        {popup.show_badge !== false && popup.badge_text && (
          <span
            style={{
              backgroundColor: accentColor,
              color: isDarkHex(accentColor) ? "#ffffff" : "#0e133e",
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest shadow-md"
          >
            <FiStar size={11} />
            {popup.badge_text}
          </span>
        )}

        <div className="space-y-2">
          <h2
            className={`${
              isPreview ? "text-2xl sm:text-[26px]" : "text-2xl sm:text-3xl md:text-4xl"
            } font-extrabold leading-tight tracking-tight drop-shadow-sm`}
          >
            {popup.headline || popup.title}
          </h2>
          {popup.show_subtitle !== false && popup.subtitle && (
            <p style={{ color: "#ffbe18" }} className="text-xs sm:text-sm font-bold">
              {popup.subtitle}
            </p>
          )}
          {popup.show_description !== false && popup.description && (
            <p className="text-xs sm:text-sm leading-relaxed text-white/85 max-w-lg">
              {popup.description}
            </p>
          )}
        </div>

        {popup.show_highlights !== false && (
          <HighlightsList
            highlights={popup.highlights}
            accentColor="#ffbe18"
            isDark
          />
        )}

        {popup.show_promo_code !== false && popup.promo_code && (
          <div>
            <PromoCodeChip
              code={popup.promo_code}
              label={popup.promo_label}
              accentColor={accentColor}
              isDark
            />
          </div>
        )}

        <div className="pt-1">
          <ActionButtons
            popup={popup}
            onNavigate={onNavigate}
            onClose={onClose}
            isDark
          />
        </div>
      </div>
    </div>
  );
}

export default function PopupDesignRenderer({
  popup = {},
  onClose,
  onNavigate,
  isPreview = false,
}) {
  const merged = { ...DEFAULT_POPUP_DATA, ...popup };
  const template = merged.template || "split_image";

  const props = { onClose, onNavigate, isPreview };

  switch (template) {
    case "centered_banner":
      return renderCenteredBanner(merged, props);
    case "dark_luxury":
      return renderDarkLuxury(merged, props);
    case "minimal_announcement":
      return renderMinimalAnnouncement(merged, props);
    case "full_visual_overlay":
      return renderFullVisualOverlay(merged, props);
    case "split_image":
    default:
      return renderSplitImage(merged, props);
  }
}
