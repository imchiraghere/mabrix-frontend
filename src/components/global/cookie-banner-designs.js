import React, { useState } from "react";
import Link from "next/link";

export const COOKIE_DESIGNS = [
  {
    id: 1,
    name: "MABRIX Navy Glass",
    tag: "Recommended",
    desc: "Deep navy translucent card matching your website header, amber Accept CTA, outline Reject button.",
  },
  {
    id: 2,
    name: "Clean White Card",
    tag: "Minimal",
    desc: "Crisp white floating card with soft shadow, cookie icon badge, Privacy link, and dual pill buttons.",
  },
  {
    id: 3,
    name: "Slim Floating Bar",
    tag: "Compact",
    desc: "Low-profile single-row floating pill bar that never blocks hero content.",
  },
  {
    id: 4,
    name: "Gradient Accent Top",
    tag: "Brand Match",
    desc: "White card crowned with your signature orange-amber top line and bold buttons.",
  },
  {
    id: 5,
    name: "Preferences Toggles",
    tag: "GDPR Pro",
    desc: "Interactive inline toggles for Essential, Analytics & Marketing cookies right inside the popover.",
  },
  {
    id: 6,
    name: "Dark Obsidian Sleek",
    tag: "Modern",
    desc: "Ultra-dark high-contrast popover with glowing amber icon and rounded full-width action buttons.",
  },
  {
    id: 7,
    name: "Soft Amber Warm",
    tag: "Friendly",
    desc: "Subtle warm amber-tinted card with playful cookie badge and clear Accept All / Decline choices.",
  },
  {
    id: 8,
    name: "Full-Width Dock Bar",
    tag: "Classic",
    desc: "Edge-to-edge bottom strip with crisp typography, policy link, Reject & Accept All.",
  },
  {
    id: 9,
    name: "Split Badge Hero",
    tag: "Bold",
    desc: "Compact two-zone card: navy icon strip on the left and clean light content + CTAs on the right.",
  },
  {
    id: 10,
    name: "Ultra-Minimal Pill",
    tag: "Subtle",
    desc: "Featherweight capsule toast with tiny cookie icon, short copy, ✕ Reject and ✓ Accept.",
  },
];

export const COOKIE_POSITIONS = [
  { value: "bottom-left", label: "Bottom Left" },
  { value: "bottom-center", label: "Bottom Center" },
  { value: "bottom-right", label: "Bottom Right" },
  { value: "bottom-bar", label: "Full Bar" },
];

export const COOKIE_ANIMATIONS = [
  { value: "ck-slide-up", label: "Slide Up" },
  { value: "ck-slide-left", label: "Left → Right" },
  { value: "ck-slide-right", label: "Right → Left" },
  { value: "ck-bounce", label: "Bounce" },
  { value: "ck-zoom", label: "Zoom Pop" },
  { value: "ck-fade", label: "Fade" },
];

export const COOKIE_DELAYS = [
  { value: "0", label: "Instant (0ms)" },
  { value: "300", label: "Quick (0.3s)" },
  { value: "800", label: "Smooth (0.8s)" },
  { value: "1500", label: "Delayed (1.5s)" },
  { value: "3000", label: "Late (3s)" },
];

export const COOKIE_STORAGE_KEY = "mabrix_cookie_consent_v1";

export const DEFAULT_COOKIE_CONSENT = {
  is_active: false,
  design: 1,
  position: "bottom-right",
  animation: "ck-slide-up",
  delay_ms: 300,
  title: "We value your privacy",
  description:
    "We use cookies to improve your browsing experience and analyze site traffic.",
  accept_text: "Accept All",
  reject_text: "Reject",
  privacy_label: "Privacy Policy",
  privacy_link: "/privacy-policy",
  consent_version: 1,
};

export function getInitialCookieConsent(raw) {
  const src = raw && typeof raw === "object" ? raw : {};
  const designNum = Number(src.design);
  return {
    ...DEFAULT_COOKIE_CONSENT,
    ...src,
    is_active: src.is_active === true,
    design: designNum >= 1 && designNum <= 10 ? designNum : 1,
    position: COOKIE_POSITIONS.some((p) => p.value === src.position)
      ? src.position
      : "bottom-right",
    animation: COOKIE_ANIMATIONS.some((a) => a.value === src.animation)
      ? src.animation
      : "ck-slide-up",
    delay_ms:
      src.delay_ms !== undefined && !Number.isNaN(Number(src.delay_ms))
        ? Number(src.delay_ms)
        : 300,
    consent_version:
      src.consent_version !== undefined && Number(src.consent_version) > 0
        ? Number(src.consent_version)
        : 1,
  };
}

export function getCookiePositionStyle(position, isFullBarDesign = false) {
  if (position === "bottom-bar" || isFullBarDesign) {
    return "bottom-0 left-0 right-0 w-full";
  }
  if (position === "bottom-left") {
    return "bottom-4 left-4 max-w-sm w-[calc(100%-2rem)]";
  }
  if (position === "bottom-center") {
    return "bottom-4 left-1/2 -translate-x-1/2 max-w-md w-[calc(100%-2rem)]";
  }
  return "bottom-4 right-4 max-w-sm w-[calc(100%-2rem)]";
}

function PrivacyAnchor({ label, href, className, isPreview }) {
  if (!label || !href) return null;
  if (isPreview) {
    return <span className={`${className} cursor-default`}>{label}</span>;
  }
  const isExternal = /^https?:\/\//i.test(href);
  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {label}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {label}
    </Link>
  );
}

const AMB_GRAD = {
  background: "linear-gradient(90deg, #f97316 0%, #f59e0b 50%, #ffbe18 100%)",
};

const NAVY_GRAD = {
  background: "linear-gradient(135deg, #0e133e 0%, #1a2368 100%)",
};

export function CookieBannerCard({
  config,
  onAccept,
  onReject,
  onSavePreferences,
  isPreview = false,
}) {
  const c = getInitialCookieConsent(config);
  const [analytics, setAnalytics] = useState(true);
  const [marketing, setMarketing] = useState(false);

  const handleAccept = () => {
    if (isPreview) return;
    onAccept?.({ essential: true, analytics: true, marketing: true });
  };

  const handleReject = () => {
    if (isPreview) return;
    onReject?.({ essential: true, analytics: false, marketing: false });
  };

  const handleSavePrefs = () => {
    if (isPreview) return;
    if (onSavePreferences) {
      onSavePreferences({ essential: true, analytics, marketing });
    } else {
      onAccept?.({ essential: true, analytics, marketing });
    }
  };

  const id = c.design;
  const isBar = c.position === "bottom-bar";

  if (id === 1) {
    return (
      <div
        className={`text-white p-4 border border-white/15 shadow-2xl space-y-3 ${
          isBar ? "rounded-none border-x-0 border-b-0 flex flex-wrap items-center justify-between gap-4 space-y-0" : "rounded-2xl"
        }`}
        style={{
          background: "rgba(14, 19, 62, 0.92)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
        }}
      >
        <div className="flex items-start gap-3">
          <span className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center text-lg shrink-0">
            🍪
          </span>
          <div>
            <div className="text-sm font-extrabold leading-snug">{c.title}</div>
            <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
              {c.description}{" "}
              <PrivacyAnchor
                label={c.privacy_label}
                href={c.privacy_link}
                className="text-amber-400 underline underline-offset-2 hover:text-amber-300"
                isPreview={isPreview}
              />
            </p>
          </div>
        </div>
        <div className={`flex gap-2 ${isBar ? "shrink-0" : ""}`}>
          <button
            type="button"
            onClick={handleReject}
            className="flex-1 whitespace-nowrap px-4 py-2 rounded-xl text-xs font-bold border border-white/25 text-slate-200 hover:bg-white/10 transition cursor-pointer"
          >
            {c.reject_text}
          </button>
          <button
            type="button"
            onClick={handleAccept}
            className="flex-1 whitespace-nowrap px-4 py-2 rounded-xl text-xs font-bold text-white shadow-lg shadow-orange-500/25 hover:brightness-110 transition cursor-pointer"
            style={AMB_GRAD}
          >
            {c.accept_text}
          </button>
        </div>
      </div>
    );
  }

  if (id === 2) {
    return (
      <div
        className={`text-slate-900 p-4 border border-slate-200 shadow-2xl space-y-3 ${
          isBar ? "rounded-none border-x-0 border-b-0 flex flex-wrap items-center justify-between gap-4 space-y-0" : "rounded-2xl"
        }`}
        style={{
          background: "rgba(255, 255, 255, 0.94)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
        }}
      >
        <div className={isBar ? "flex items-center gap-3" : "space-y-2"}>
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-base shrink-0">
              🍪
            </span>
            <span className="text-sm font-extrabold text-[#0e133e]">{c.title}</span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            {c.description}{" "}
            <PrivacyAnchor
              label={c.privacy_label}
              href={c.privacy_link}
              className="text-[#0e133e] font-semibold underline underline-offset-2"
              isPreview={isPreview}
            />
          </p>
        </div>
        <div className="flex items-center justify-end gap-2 shrink-0">
          <button
            type="button"
            onClick={handleReject}
            className="px-3.5 py-2 rounded-full text-xs font-bold border border-slate-300 text-slate-700 hover:bg-slate-100 transition cursor-pointer whitespace-nowrap"
          >
            {c.reject_text}
          </button>
          <button
            type="button"
            onClick={handleAccept}
            className="px-4 py-2 rounded-full text-xs font-bold bg-[#0e133e] text-white hover:bg-[#1a2368] transition cursor-pointer whitespace-nowrap"
          >
            {c.accept_text}
          </button>
        </div>
      </div>
    );
  }

  if (id === 3) {
    return (
      <div
        className={`text-slate-900 px-4 py-2.5 border border-slate-200 shadow-2xl flex flex-wrap items-center justify-between gap-3 ${
          isBar ? "rounded-none border-x-0 border-b-0" : "rounded-full"
        }`}
        style={{
          background: "rgba(255, 255, 255, 0.94)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
        }}
      >
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 min-w-0">
          <span className="shrink-0">🍪</span>
          <span className="truncate">{c.description}</span>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleReject}
            className="px-3 py-1 rounded-full text-xs font-bold border border-slate-300 text-slate-600 hover:bg-slate-100 transition cursor-pointer"
          >
            {c.reject_text}
          </button>
          <button
            type="button"
            onClick={handleAccept}
            className="px-3.5 py-1 rounded-full text-xs font-bold text-white hover:brightness-110 transition cursor-pointer"
            style={AMB_GRAD}
          >
            {c.accept_text}
          </button>
        </div>
      </div>
    );
  }

  if (id === 4) {
    return (
      <div
        className={`bg-white text-slate-900 overflow-hidden border border-slate-200 shadow-2xl ${
          isBar ? "rounded-none border-x-0 border-b-0" : "rounded-2xl"
        }`}
      >
        <div className="h-1.5 w-full" style={AMB_GRAD} />
        <div className={`p-4 ${isBar ? "flex flex-wrap items-center justify-between gap-4" : "space-y-3"}`}>
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="text-sm font-extrabold text-[#0e133e]">🍪 {c.title}</span>
              <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-amber-100 text-amber-700">
                Notice
              </span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              {c.description}{" "}
              <PrivacyAnchor
                label={c.privacy_label}
                href={c.privacy_link}
                className="text-amber-600 font-semibold underline underline-offset-2"
                isPreview={isPreview}
              />
            </p>
          </div>
          <div className={`grid grid-cols-2 gap-2 ${isBar ? "shrink-0 min-w-[210px]" : ""}`}>
            <button
              type="button"
              onClick={handleReject}
              className="py-2 px-3 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 transition cursor-pointer whitespace-nowrap"
            >
              {c.reject_text}
            </button>
            <button
              type="button"
              onClick={handleAccept}
              className="py-2 px-3 rounded-xl text-xs font-bold text-white hover:brightness-110 transition cursor-pointer whitespace-nowrap"
              style={AMB_GRAD}
            >
              {c.accept_text}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (id === 5) {
    return (
      <div
        className={`bg-white text-slate-900 p-4 border border-slate-200 shadow-2xl space-y-3 ${
          isBar ? "rounded-none border-x-0 border-b-0" : "rounded-2xl"
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="text-sm font-extrabold text-[#0e133e]">🍪 {c.title}</div>
          <PrivacyAnchor
            label={c.privacy_label}
            href={c.privacy_link}
            className="text-[11px] font-semibold text-amber-600 underline underline-offset-2"
            isPreview={isPreview}
          />
        </div>
        <div className={`gap-1.5 text-xs ${isBar ? "grid grid-cols-1 sm:grid-cols-3" : "space-y-1.5"}`}>
          <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-100">
            <span className="font-bold text-slate-800">Essential</span>
            <span className="text-emerald-600 font-bold text-[11px]">Always On</span>
          </div>
          <button
            type="button"
            onClick={() => setAnalytics((v) => !v)}
            className="w-full flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-100 cursor-pointer"
          >
            <span className="font-bold text-slate-800">Analytics</span>
            <span
              className={`w-8 h-4 rounded-full inline-flex items-center p-0.5 transition-colors ${
                analytics ? "bg-emerald-500 justify-end" : "bg-slate-300 justify-start"
              }`}
            >
              <span className="w-3 h-3 rounded-full bg-white shadow-sm" />
            </span>
          </button>
          <button
            type="button"
            onClick={() => setMarketing((v) => !v)}
            className="w-full flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-100 cursor-pointer"
          >
            <span className="font-bold text-slate-800">Marketing</span>
            <span
              className={`w-8 h-4 rounded-full inline-flex items-center p-0.5 transition-colors ${
                marketing ? "bg-emerald-500 justify-end" : "bg-slate-300 justify-start"
              }`}
            >
              <span className="w-3 h-3 rounded-full bg-white shadow-sm" />
            </span>
          </button>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleReject}
            className="flex-1 py-2 rounded-xl text-xs font-bold border border-slate-300 text-slate-700 hover:bg-slate-100 transition cursor-pointer"
          >
            {c.reject_text}
          </button>
          <button
            type="button"
            onClick={handleSavePrefs}
            className="flex-1 py-2 rounded-xl text-xs font-bold text-white hover:brightness-110 transition cursor-pointer"
            style={AMB_GRAD}
          >
            {c.accept_text}
          </button>
        </div>
      </div>
    );
  }

  if (id === 6) {
    return (
      <div
        className={`bg-slate-950 text-white p-4 border border-slate-800 shadow-2xl ${
          isBar ? "rounded-none border-x-0 border-b-0 flex flex-wrap items-center justify-between gap-4" : "rounded-2xl space-y-3"
        }`}
      >
        <div className="space-y-2">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl flex items-center justify-center text-sm shadow-md shrink-0" style={AMB_GRAD}>
              🍪
            </span>
            <div>
              <div className="text-sm font-extrabold leading-snug">{c.title}</div>
              <div className="text-[11px] text-slate-400">Takes 1 second</div>
            </div>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            {c.description}{" "}
            <PrivacyAnchor
              label={c.privacy_label}
              href={c.privacy_link}
              className="text-amber-400 underline underline-offset-2"
              isPreview={isPreview}
            />
          </p>
        </div>
        <div className={`flex gap-2 ${isBar ? "shrink-0" : ""}`}>
          <button
            type="button"
            onClick={handleReject}
            className="flex-1 whitespace-nowrap px-4 py-2 rounded-xl text-xs font-bold bg-slate-800 text-slate-200 border border-slate-700 hover:bg-slate-700 transition cursor-pointer"
          >
            {c.reject_text}
          </button>
          <button
            type="button"
            onClick={handleAccept}
            className="flex-1 whitespace-nowrap px-4 py-2 rounded-xl text-xs font-bold bg-white text-slate-950 hover:bg-slate-100 transition cursor-pointer"
          >
            {c.accept_text}
          </button>
        </div>
      </div>
    );
  }

  if (id === 7) {
    return (
      <div
        className={`p-4 border border-amber-300/80 shadow-2xl text-slate-900 ${
          isBar ? "rounded-none border-x-0 border-b-0 flex flex-wrap items-center justify-between gap-4" : "rounded-2xl space-y-3"
        }`}
        style={{ background: "linear-gradient(145deg, #fffbeb, #ffffff)" }}
      >
        <div className="flex items-start gap-2.5">
          <span className="text-2xl leading-none shrink-0">🍪</span>
          <div>
            <div className="text-sm font-extrabold text-[#0e133e]">{c.title}</div>
            <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
              {c.description}{" "}
              <PrivacyAnchor
                label={c.privacy_label}
                href={c.privacy_link}
                className="text-amber-700 font-semibold underline underline-offset-2"
                isPreview={isPreview}
              />
            </p>
          </div>
        </div>
        <div className={`flex gap-2 ${isBar ? "shrink-0" : ""}`}>
          <button
            type="button"
            onClick={handleReject}
            className="flex-1 whitespace-nowrap px-4 py-2 rounded-xl text-xs font-bold border border-amber-300 text-amber-800 bg-white hover:bg-amber-50 transition cursor-pointer"
          >
            {c.reject_text}
          </button>
          <button
            type="button"
            onClick={handleAccept}
            className="flex-1 whitespace-nowrap px-4 py-2 rounded-xl text-xs font-bold text-white hover:brightness-110 transition cursor-pointer"
            style={AMB_GRAD}
          >
            {c.accept_text}
          </button>
        </div>
      </div>
    );
  }

  if (id === 8) {
    return (
      <div
        className={`text-white px-5 py-3.5 border-t-2 border-amber-400 shadow-2xl flex flex-wrap items-center justify-between gap-3 ${
          isBar ? "rounded-none" : "rounded-xl"
        }`}
        style={NAVY_GRAD}
      >
        <div className="flex items-center gap-3 text-xs min-w-0">
          <span className="text-xl shrink-0">🍪</span>
          <span className="leading-relaxed">
            <strong>{c.title}:</strong> {c.description}{" "}
            <PrivacyAnchor
              label={c.privacy_label}
              href={c.privacy_link}
              className="text-amber-300 underline underline-offset-2"
              isPreview={isPreview}
            />
          </span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleReject}
            className="px-3.5 py-1.5 rounded-lg text-xs font-bold border border-white/25 text-white hover:bg-white/10 transition cursor-pointer whitespace-nowrap"
          >
            {c.reject_text}
          </button>
          <button
            type="button"
            onClick={handleAccept}
            className="px-4 py-1.5 rounded-lg text-xs font-bold text-white hover:brightness-110 transition cursor-pointer whitespace-nowrap"
            style={AMB_GRAD}
          >
            {c.accept_text}
          </button>
        </div>
      </div>
    );
  }

  if (id === 9) {
    return (
      <div
        className={`bg-white text-slate-900 overflow-hidden border border-slate-200 shadow-2xl flex ${
          isBar ? "rounded-none border-x-0 border-b-0" : "rounded-2xl"
        }`}
      >
        <div className="w-16 flex items-center justify-center text-2xl shrink-0" style={NAVY_GRAD}>
          🍪
        </div>
        <div className={`p-3.5 flex-1 ${isBar ? "flex flex-wrap items-center justify-between gap-4" : "space-y-2.5"}`}>
          <div>
            <div className="text-sm font-extrabold text-[#0e133e]">{c.title}</div>
            <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
              {c.description}{" "}
              <PrivacyAnchor
                label={c.privacy_label}
                href={c.privacy_link}
                className="text-[#0e133e] font-semibold underline underline-offset-2"
                isPreview={isPreview}
              />
            </p>
          </div>
          <div className={`flex gap-2 ${isBar ? "shrink-0" : ""}`}>
            <button
              type="button"
              onClick={handleReject}
              className="flex-1 whitespace-nowrap py-1.5 px-3 rounded-lg text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 transition cursor-pointer"
            >
              {c.reject_text}
            </button>
            <button
              type="button"
              onClick={handleAccept}
              className="flex-1 whitespace-nowrap py-1.5 px-3 rounded-lg text-xs font-bold text-white hover:brightness-110 transition cursor-pointer"
              style={AMB_GRAD}
            >
              {c.accept_text}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Design #10: Ultra-Minimal Pill
  return (
    <div className="bg-[#0e133e] text-white rounded-full px-3.5 py-2 border border-white/15 shadow-2xl flex items-center justify-between gap-2.5 text-xs">
      <div className="flex items-center gap-2 min-w-0">
        <span className="shrink-0">🍪</span>
        <span className="font-semibold truncate">{c.title}</span>
      </div>
      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={handleReject}
          title={c.reject_text}
          aria-label={c.reject_text}
          className="w-6 h-6 rounded-full bg-white/10 hover:bg-rose-500 text-white font-bold transition flex items-center justify-center cursor-pointer"
        >
          ✕
        </button>
        <button
          type="button"
          onClick={handleAccept}
          className="px-3 py-1 rounded-full text-white font-bold hover:brightness-110 transition cursor-pointer whitespace-nowrap"
          style={AMB_GRAD}
        >
          {c.accept_text}
        </button>
      </div>
    </div>
  );
}
