import {
  DEFAULT_POPUP_DATA,
  POPUP_TEMPLATES,
} from "@/components/global/popup-designs";

export { DEFAULT_POPUP_DATA, POPUP_TEMPLATES };

export const WEBSITE_PAGE_OPTIONS = [
  { label: "Home Page", path: "/" },
  { label: "About Us", path: "/about-us" },
  { label: "Products & Services", path: "/products" },
  { label: "All Service Detail Pages", path: "/products/*" },
  { label: "Industries / Schemes", path: "/schemes" },
  { label: "All Industry Detail Pages", path: "/schemes/*" },
  { label: "Portfolio / Case Studies", path: "/portfolio" },
  { label: "Blogs & Articles", path: "/blogs" },
  { label: "All Blog Detail Pages", path: "/blogs/*" },
  { label: "Testimonials / Reviews", path: "/testimonials" },
  { label: "Capturing Moments", path: "/capturing-moments" },
  { label: "FAQs", path: "/faqs" },
  { label: "Careers", path: "/career" },
  { label: "Contact Us", path: "/contact-us" },
  { label: "Privacy Policy", path: "/privacy-policy" },
  { label: "Terms of Services", path: "/terms-of-services" },
];

export const NAVIGATION_LINK_OPTIONS = [
  { label: "Contact Us / Book Call", value: "/contact-us" },
  { label: "Home Page", value: "/" },
  { label: "About Us", value: "/about-us" },
  { label: "Products & Services", value: "/products" },
  { label: "Industries / Schemes", value: "/schemes" },
  { label: "Portfolio", value: "/portfolio" },
  { label: "Blogs & Articles", value: "/blogs" },
  { label: "Testimonials", value: "/testimonials" },
  { label: "Capturing Moments", value: "/capturing-moments" },
  { label: "FAQs", value: "/faqs" },
  { label: "Careers", value: "/career" },
  { label: "Privacy Policy", value: "/privacy-policy" },
  { label: "Terms of Services", value: "/terms-of-services" },
];

export const FREQUENCY_OPTIONS = [
  {
    value: "once_per_session",
    label: "Once per session",
    desc: "Shows once until visitor closes their browser tab/session.",
  },
  {
    value: "always",
    label: "Every visit / page load",
    desc: "Shows every time visitor lands on a matching page.",
  },
  {
    value: "once_per_day",
    label: "Once every 24 hours",
    desc: "Hides for 24 hours after visitor closes or clicks it.",
  },
  {
    value: "once_ever",
    label: "Only once per visitor",
    desc: "Permanently hides in that browser after first dismissal.",
  },
];

export const SIZE_OPTIONS = [
  { value: "sm", label: "Compact" },
  { value: "md", label: "Medium" },
  { value: "lg", label: "Large" },
];

export const RADIUS_OPTIONS = [
  { value: "lg", label: "Soft" },
  { value: "xl", label: "Rounded" },
  { value: "2xl", label: "Smooth" },
  { value: "3xl", label: "Pill Card" },
];

export const toDateInputValue = (value) => {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  return d.toISOString().slice(0, 16);
};

export const normalizePopupForm = (raw = {}) => ({
  ...DEFAULT_POPUP_DATA,
  ...raw,
  highlights: Array.isArray(raw.highlights)
    ? raw.highlights
    : DEFAULT_POPUP_DATA.highlights,
  target_pages: Array.isArray(raw.target_pages)
    ? raw.target_pages
    : DEFAULT_POPUP_DATA.target_pages,
  exclude_pages: Array.isArray(raw.exclude_pages)
    ? raw.exclude_pages
    : DEFAULT_POPUP_DATA.exclude_pages,
  start_date: toDateInputValue(raw.start_date),
  end_date: toDateInputValue(raw.end_date),
  is_active: raw.is_active !== false,
  status: raw.status || "Published",
  delay_ms: Number.isFinite(Number(raw.delay_ms)) ? Number(raw.delay_ms) : 800,
  sort_order: Number.isFinite(Number(raw.sort_order)) ? Number(raw.sort_order) : 0,
  overlay_opacity: Number.isFinite(Number(raw.overlay_opacity))
    ? Number(raw.overlay_opacity)
    : 55,
});

export const getTemplateMeta = (templateId) =>
  POPUP_TEMPLATES.find((t) => t.id === templateId) || POPUP_TEMPLATES[0];

export const getScheduleState = (popup) => {
  const now = new Date();
  if (popup.start_date) {
    const start = new Date(popup.start_date);
    if (!Number.isNaN(start.getTime()) && now < start) {
      return { key: "scheduled", label: "Scheduled", color: "blue" };
    }
  }
  if (popup.end_date) {
    const end = new Date(popup.end_date);
    if (!Number.isNaN(end.getTime()) && now > end) {
      return { key: "expired", label: "Expired", color: "rose" };
    }
  }
  return { key: "live", label: "In Window", color: "emerald" };
};
