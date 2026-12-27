import React, { useState, useEffect, useRef } from "react";
import { FiMonitor, FiSmartphone, FiExternalLink, FiZap, FiGlobe } from "react-icons/fi";
import { RenderIcon } from "../../../components/icon-selector";
import RenderImage from "../../../components/render-image";
import cx from "../../../utils/tailwind-merge";

export const ANIMATION_OPTIONS = [
  { value: "slide-left", label: "Left → Right" },
  { value: "slide-right", label: "Right → Left" },
  { value: "fade-up", label: "Fade Up" },
  { value: "fade-down", label: "Fade Down" },
  { value: "zoom-in", label: "Zoom In" },
  { value: "zoom-out", label: "Zoom Out" },
  { value: "flip-up", label: "Flip Up" },
  { value: "bounce-in", label: "Bounce In" },
  { value: "blur-in", label: "Blur Reveal" },
  { value: "tilt-in", label: "Tilt & Rise" },
  { value: "pop-spring", label: "Pop Spring" },
  { value: "float-left", label: "Float Slide Left" },
  { value: "float-right", label: "Float Slide Right" },
  { value: "none", label: "No Animation" },
];

export const getAnimationClass = (animation, index = 0) => {
  switch (animation) {
    case "none":
      return "";
    case "slide-left":
      return "animate-section-left";
    case "slide-right":
      return "animate-section-right";
    case "fade-up":
      return "animate-section-up";
    case "fade-down":
      return "animate-section-down";
    case "zoom-in":
      return "animate-section-zoom-in";
    case "zoom-out":
      return "animate-section-zoom-out";
    case "flip-up":
      return "animate-section-flip-up";
    case "bounce-in":
      return "animate-section-bounce-in";
    case "blur-in":
      return "animate-section-blur-in";
    case "tilt-in":
      return "animate-section-tilt-in";
    case "pop-spring":
      return "animate-section-pop-spring";
    case "float-left":
      return "animate-section-float-left";
    case "float-right":
      return "animate-section-float-right";
    default:
      return index % 2 === 0 ? "animate-section-left" : "animate-section-right";
  }
};

export const REUSABLE_SECTIONS = [
  {
    key: "image_text",
    label: "Image + Text",
    badge: "Image",
    defaults: {
      badge: "Why Choose Us",
      title: "Results-Driven Digital Growth",
      desc: "We combine strategy, creative design, and performance analytics to scale ambitious brands worldwide.",
      image: "",
      layout: "left",
      ctaText: "Learn More",
      ctaLink: "/contact-us",
    },
  },
  {
    key: "image_gallery",
    label: "Image Gallery",
    badge: "Image",
    defaults: {
      badge: "Visual Showcase",
      title: "Our Work in Pictures",
      desc: "Explore highlights from our recent campaigns, workshops, and client collaborations.",
      items: [
        { title: "Campaign Shoot", subtitle: "Brand Identity", image: "" },
        { title: "Strategy Session", subtitle: "Growth Planning", image: "" },
        { title: "Product Launch", subtitle: "Paid Media", image: "" },
      ],
    },
  },
  {
    key: "stats_counter",
    label: "Stats Strip",
    badge: "Compact",
    defaults: {
      badge: "By The Numbers",
      title: "Proven Impact Across Industries",
      items: [
        { title: "150+", subtitle: "Global Clients" },
        { title: "4.8x", subtitle: "Average ROI" },
        { title: "98%", subtitle: "Client Retention" },
        { title: "24/7", subtitle: "Dedicated Support" },
      ],
    },
  },
  {
    key: "trust_badges",
    label: "Trust Badges",
    badge: "Compact",
    defaults: {
      badge: "Trusted Partner",
      title: "Built For Reliability",
      items: [
        { title: "Global Clients", subtitle: "Worldwide delivery" },
        { title: "ROI Focused", subtitle: "Measurable growth" },
        { title: "24/7 Support", subtitle: "Always available" },
        { title: "Certified Team", subtitle: "Expert strategists" },
      ],
    },
  },
  {
    key: "services_grid",
    label: "Products & Services",
    badge: "Dynamic",
    defaults: {
      badge: "What We Do",
      title: "Products & Services",
      desc: "Comprehensive growth solutions designed for measurable results.",
      items: [
        { title: "SEO Growth", subtitle: "Organic rankings & authority" },
        { title: "Paid Media", subtitle: "High-intent Google & Meta Ads" },
        { title: "Web Design", subtitle: "Fast, conversion-ready sites" },
      ],
    },
  },
  {
    key: "industries_grid",
    label: "Industries",
    badge: "Dynamic",
    defaults: {
      badge: "Sectors",
      title: "Industries We Serve",
      desc: "Specialized strategies tailored to your market vertical.",
      items: [
        { title: "E-Commerce", subtitle: "Scale online revenue" },
        { title: "SaaS & Tech", subtitle: "Qualified pipeline growth" },
        { title: "Healthcare", subtitle: "Trust & patient leads" },
      ],
    },
  },
  {
    key: "portfolio_slider",
    label: "Portfolio",
    badge: "Dynamic",
    defaults: {
      badge: "Case Studies",
      title: "Featured Projects",
      items: [
        { title: "Global SaaS Launch", subtitle: "+240% organic traffic" },
        { title: "D2C Brand Scale-Up", subtitle: "5.2x ROAS in 90 days" },
      ],
    },
  },
  {
    key: "testimonials_slider",
    label: "Testimonials",
    badge: "Dynamic",
    defaults: {
      badge: "Reviews",
      title: "What Our Clients Say",
      items: [
        { title: "Aarav Mehta", subtitle: "Outstanding team that scaled our qualified leads within 90 days." },
        { title: "Priya Sharma", subtitle: "Transparent reporting, sharp strategy, and real business impact." },
      ],
    },
  },
  {
    key: "faq_section",
    label: "FAQ Accordion",
    badge: "Compact",
    defaults: {
      badge: "FAQs",
      title: "Frequently Asked Questions",
      items: [
        { title: "How does this service work?", subtitle: "We start with a discovery audit, build a custom roadmap, and execute weekly sprints." },
        { title: "What is the expected timeline?", subtitle: "Most clients see measurable early traction within the first 30 to 60 days." },
      ],
    },
  },
  {
    key: "video_showcase",
    label: "Video Showcase",
    badge: "Video",
    defaults: {
      badge: "Watch Demo",
      title: "See How We Deliver Results",
      desc: "A quick walkthrough of our process, reporting dashboards, and creative production.",
      image: "",
    },
  },
  {
    key: "inquiry_cta",
    label: "Inquiry CTA",
    badge: "Compact",
    defaults: {
      title: "Ready to Scale Your Growth?",
      desc: "Book a free consultation call with our strategy team today.",
      ctaText: "Get Started",
      ctaLink: "/contact-us",
    },
  },
];

export const getSectionData = (form, key) => {
  const def = REUSABLE_SECTIONS.find((s) => s.key === key)?.defaults || {};
  const custom = form?.reusableData?.[key] || {};
  return {
    ...def,
    ...custom,
    items: Array.isArray(custom.items) ? custom.items : def.items || [],
  };
};

function ReusableBlockPreview({ section, data, isFocused, index = 0, onSelectEdit }) {
  const items = Array.isArray(data.items) ? data.items : [];
  const blockRef = useRef(null);
  const animKey = data.animation || (index % 2 === 0 ? "slide-left" : "slide-right");
  const animClass = getAnimationClass(animKey, index);

  useEffect(() => {
    if (isFocused && blockRef.current) {
      blockRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [isFocused]);

  const itemAnimClass = getAnimationClass(data.itemAnimation || "none", index);
  const itemAnimStyle = (i) =>
    itemAnimClass ? { animationDelay: `${Math.min(i * 90, 540)}ms` } : undefined;
  const itemKey = (i) => `i-${i}-${data.itemAnimation || "none"}-${data._animReplay || 0}`;

  const renderContent = () => {
    switch (section.key) {
      case "image_text": {
        const isRight = data.layout === "right";
        return (
          <div className={cx("grid grid-cols-1 sm:grid-cols-2 gap-4 items-center p-3 rounded-xl bg-slate-50 border border-slate-200")}>
            <div className={cx("aspect-[16/10] max-h-52 w-full rounded-lg overflow-hidden bg-slate-200 flex items-center justify-center", isRight && "sm:order-2")}>
              {data.image ? (
                <RenderImage fileKey={data.image} alt={data.title} className="w-full h-full object-cover" />
              ) : (
                <span className="text-[10px] font-bold text-slate-400">Select an Image</span>
              )}
            </div>
            <div className={cx("space-y-1.5", isRight && "sm:order-1")}>
              {data.badge && <span className="text-[9px] font-bold uppercase tracking-wider text-amber-600">{data.badge}</span>}
              <h4 className="text-sm font-extrabold text-[#1b1969] leading-tight">{data.title}</h4>
              {data.desc && <p className="text-[11px] text-slate-600 leading-relaxed">{data.desc}</p>}
              {data.ctaText && (
                <span className="inline-block mt-1 px-2.5 py-1 rounded-lg bg-[#0e133e] text-white text-[10px] font-bold">
                  {data.ctaText}
                </span>
              )}
            </div>
          </div>
        );
      }

      case "image_gallery": {
        const gridCols =
          items.length <= 1
            ? "grid-cols-1 max-w-sm"
            : items.length === 2
              ? "grid-cols-2"
              : "grid-cols-2 sm:grid-cols-3";
        return (
          <div className="space-y-2">
            {data.title && <h4 className="text-xs font-extrabold text-[#1b1969]">{data.title}</h4>}
            <div className={cx("grid gap-2.5", gridCols)}>
              {items.map((item, idx) => (
                <div
                  key={itemKey(idx)}
                  style={itemAnimStyle(idx)}
                  className={cx("rounded-xl overflow-hidden border border-slate-200 bg-slate-100", itemAnimClass)}
                >
                  <div className="aspect-[4/3] max-h-44 w-full flex items-center justify-center overflow-hidden bg-slate-200">
                    {item.image ? (
                      <RenderImage fileKey={item.image} alt={item.title} className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-[9px] font-bold text-slate-400">Image</span>
                    )}
                  </div>
                  <div className="p-2 bg-white">
                    <div className="text-[10px] font-bold text-slate-800 truncate">{item.title}</div>
                    {item.subtitle && <div className="text-[9px] text-slate-500 truncate">{item.subtitle}</div>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      }

      case "stats_counter":
        return (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-3 rounded-xl bg-gradient-to-r from-[#0e133e] to-[#1a2368] text-white">
            {items.map((item, idx) => (
              <div
                key={itemKey(idx)}
                style={itemAnimStyle(idx)}
                className={cx("text-center p-2 rounded-lg bg-white/10", itemAnimClass)}
              >
                <div className="text-base font-extrabold text-[#ffbe18]">{item.title}</div>
                <div className="text-[10px] text-slate-200">{item.subtitle}</div>
              </div>
            ))}
          </div>
        );

      case "trust_badges":
        return (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-3 bg-slate-50 rounded-xl border border-slate-200">
            {items.map((item, idx) => (
              <div
                key={itemKey(idx)}
                style={itemAnimStyle(idx)}
                className={cx("bg-white rounded-lg p-2 text-center border border-slate-100", itemAnimClass)}
              >
                <div className="w-5 h-5 mx-auto rounded-full bg-amber-100 text-amber-600 text-[10px] font-bold flex items-center justify-center">
                  ✓
                </div>
                <div className="text-[10px] font-bold text-slate-800 mt-1">{item.title}</div>
                {item.subtitle && <div className="text-[9px] text-slate-500">{item.subtitle}</div>}
              </div>
            ))}
          </div>
        );

      case "services_grid":
      case "industries_grid":
        return (
          <div className="space-y-2">
            {data.title && <h4 className="text-xs font-extrabold text-[#1b1969]">{data.title}</h4>}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {items.map((item, idx) => (
                <div
                  key={itemKey(idx)}
                  style={itemAnimStyle(idx)}
                  className={cx("p-2.5 rounded-xl border", section.key === "industries_grid" ? "bg-blue-50/60 border-blue-100" : "bg-slate-50 border-slate-200", itemAnimClass)}
                >
                  <div className="h-1.5 w-6 rounded bg-amber-400 mb-1.5" />
                  <div className="text-[10px] font-bold text-slate-800">{item.title}</div>
                  {item.subtitle && <div className="text-[9px] text-slate-500 mt-0.5 line-clamp-2">{item.subtitle}</div>}
                </div>
              ))}
            </div>
          </div>
        );

      case "portfolio_slider":
        return (
          <div className="grid grid-cols-2 gap-2">
            {items.map((item, idx) => (
              <div
                key={itemKey(idx)}
                style={itemAnimStyle(idx)}
                className={cx("p-3 rounded-xl bg-gradient-to-br from-[#0e133e] to-[#1a2368] text-white", itemAnimClass)}
              >
                <div className="text-[9px] text-amber-300 font-bold uppercase">{data.badge || "Case Study"}</div>
                <div className="text-[11px] font-bold mt-0.5">{item.title}</div>
                {item.subtitle && <div className="text-[9px] text-slate-300 mt-0.5">{item.subtitle}</div>}
              </div>
            ))}
          </div>
        );

      case "testimonials_slider":
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {items.map((item, idx) => (
              <div
                key={itemKey(idx)}
                style={itemAnimStyle(idx)}
                className={cx("p-3 rounded-xl bg-amber-50/60 border border-amber-200/70", itemAnimClass)}
              >
                <div className="text-amber-500 text-xs leading-none">★★★★★</div>
                <div className="text-[11px] text-slate-700 italic mt-1">&ldquo;{item.subtitle}&rdquo;</div>
                <div className="text-[10px] font-bold text-slate-900 mt-1">— {item.title}</div>
              </div>
            ))}
          </div>
        );

      case "faq_section":
        return (
          <div className="space-y-1.5">
            {data.title && <h4 className="text-xs font-extrabold text-[#1b1969]">{data.title}</h4>}
            {items.map((item, idx) => (
              <div
                key={itemKey(idx)}
                style={itemAnimStyle(idx)}
                className={cx("px-3 py-2 rounded-lg bg-slate-50 border border-slate-200", itemAnimClass)}
              >
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-bold text-slate-800">{item.title}</span>
                  <span className="text-amber-500 font-bold text-xs">+</span>
                </div>
                {item.subtitle && <p className="text-[9px] text-slate-500 mt-1">{item.subtitle}</p>}
              </div>
            ))}
          </div>
        );

      case "video_showcase":
        return (
          <div className="p-3 rounded-xl bg-slate-900 text-white space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold">{data.title}</span>
              <span className="text-[9px] text-amber-300 uppercase font-bold">{data.badge}</span>
            </div>
            <div className="aspect-video rounded-lg overflow-hidden bg-slate-800 flex items-center justify-center">
              {data.image ? (
                <RenderImage fileKey={data.image} alt={data.title} className="w-full h-full object-cover" controls />
              ) : (
                <span className="text-[10px] text-slate-400">Upload / select video from Gallery</span>
              )}
            </div>
          </div>
        );

      case "inquiry_cta":
        return (
          <div className="p-4 rounded-xl bg-gradient-to-r from-[#0e133e] to-[#1e266d] text-white flex items-center justify-between gap-3">
            <div>
              <div className="text-xs font-extrabold">{data.title}</div>
              {data.desc && <div className="text-[10px] text-slate-300">{data.desc}</div>}
            </div>
            {data.ctaText && (
              <span className="px-2.5 py-1.5 rounded-lg bg-gradient-to-r from-[#f97316] to-[#ffbe18] text-[10px] font-bold shrink-0">
                {data.ctaText}
              </span>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div
      ref={blockRef}
      onClick={() => onSelectEdit?.(section.key)}
      key={`${section.key}-${animKey}-${data._animReplay || 0}`}
      style={{ animationDelay: `${Math.min(index * 50, 250)}ms` }}
      className={cx(
        "group space-y-2 rounded-xl p-2.5 transition-all duration-300 cursor-pointer border-2",
        animClass,
        isFocused
          ? "border-amber-500 bg-amber-500/[0.04] shadow-md shadow-amber-500/10"
          : "border-transparent hover:border-amber-400/50"
      )}
      title={`Click to edit ${section.label}`}
    >
      <div className="flex items-center justify-between">
        <span
          className={cx(
            "text-[9px] font-bold uppercase tracking-wider transition",
            isFocused ? "text-amber-600" : "text-slate-400 group-hover:text-amber-600"
          )}
        >
          {section.label}
        </span>
        <span
          className={cx(
            "text-[9px] font-bold px-2 py-0.5 rounded-full transition",
            isFocused
              ? "bg-amber-500 text-slate-950 shadow-xs"
              : "bg-emerald-500/10 text-emerald-600 group-hover:bg-amber-500 group-hover:text-white"
          )}
        >
          {isFocused ? "Editing Now" : "Click to Edit"}
        </span>
      </div>
      {renderContent()}
    </div>
  );
}

export default function PageLivePreviewPane({
  config,
  form,
  activeTab,
  isResizing = false,
  onEditSection,
}) {
  const [previewMode, setPreviewMode] = useState("draft");
  const [device, setDevice] = useState("desktop");

  const banner = form?.banner || {};
  const data = form?.data || {};
  const seo = form?.seo || {};
  const sectionStatus = form?.sectionStatus || {};

  const enabledReusable = REUSABLE_SECTIONS.filter(
    (s) => sectionStatus[`reusable_${s.key}`] === true
  );

  const focusedReusableKey =
    typeof activeTab === "string" && activeTab.startsWith("reusable:")
      ? activeTab.replace(/^reusable:/, "")
      : null;

  const bannerRef = useRef(null);
  const docRef = useRef(null);
  const seoRef = useRef(null);

  useEffect(() => {
    const target =
      activeTab === "banner"
        ? bannerRef.current
        : activeTab === "document"
          ? docRef.current
          : activeTab === "seo"
            ? seoRef.current
            : null;
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [activeTab]);

  const livePath = config?.path || "/";

  return (
    <div className="flex flex-col h-full bg-slate-100 dark:bg-[#080b20] border-l border-slate-200 dark:border-slate-800">
      {/* Preview Toolbar */}
      <div className="px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0d1238] flex flex-wrap items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-900 p-0.5 rounded-lg border border-slate-200 dark:border-slate-800">
          <button
            type="button"
            onClick={() => setPreviewMode("draft")}
            className={cx(
              "inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold cursor-pointer transition",
              previewMode === "draft"
                ? "bg-[#0e133e] text-white dark:bg-amber-500 dark:text-slate-950"
                : "text-slate-500 hover:text-slate-800 dark:hover:text-white"
            )}
          >
            <FiZap size={11} />
            Instant Preview
          </button>
          <button
            type="button"
            onClick={() => setPreviewMode("live")}
            className={cx(
              "inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold cursor-pointer transition",
              previewMode === "live"
                ? "bg-[#0e133e] text-white dark:bg-amber-500 dark:text-slate-950"
                : "text-slate-500 hover:text-slate-800 dark:hover:text-white"
            )}
          >
            <FiGlobe size={11} />
            Live Site
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <div className="flex items-center gap-0.5 bg-slate-100 dark:bg-slate-900 p-0.5 rounded-lg border border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setDevice("desktop")}
              className={cx(
                "p-1.5 rounded-md cursor-pointer",
                device === "desktop" ? "bg-white dark:bg-slate-800 text-amber-500 shadow-xs" : "text-slate-400"
              )}
              title="Desktop preview"
            >
              <FiMonitor size={13} />
            </button>
            <button
              type="button"
              onClick={() => setDevice("mobile")}
              className={cx(
                "p-1.5 rounded-md cursor-pointer",
                device === "mobile" ? "bg-white dark:bg-slate-800 text-amber-500 shadow-xs" : "text-slate-400"
              )}
              title="Mobile preview"
            >
              <FiSmartphone size={13} />
            </button>
          </div>

          <a
            href={livePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-amber-400 hover:text-amber-500"
          >
            <FiExternalLink size={11} />
            <span className="hidden sm:inline">Open</span>
          </a>
        </div>
      </div>

      {/* Preview Body */}
      <div className={cx("flex-1 overflow-y-auto p-4 flex justify-center items-start", isResizing && "pointer-events-none select-none")}>
        <div
          className={cx(
            "bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden transition-all duration-300",
            device === "mobile" ? "w-[390px] max-w-full" : "w-full"
          )}
        >
          {previewMode === "live" ? (
            <iframe
              src={livePath}
              title={`Live preview of ${config?.label}`}
              className="w-full h-[76vh] border-0 bg-white"
            />
          ) : (
            <div className="text-slate-900">
              {/* URL Bar */}
              <div className="px-3 py-1.5 bg-slate-100 border-b border-slate-200 flex items-center gap-2 text-[10px] font-mono text-slate-500">
                <span className="flex gap-1">
                  <span className="w-2 h-2 rounded-full bg-rose-400" />
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                </span>
                <span className="truncate bg-white px-2 py-0.5 rounded border border-slate-200 flex-1">
                  {livePath}
                </span>
                <span className="text-emerald-600 font-sans font-bold">LIVE DRAFT</span>
              </div>

              {activeTab === "seo" && (
                <div ref={seoRef} className="p-4 border-b border-slate-200 bg-amber-50/40 ring-2 ring-inset ring-amber-500/60">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600">
                      Google Search Preview
                    </span>
                    <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-amber-500 text-slate-950">
                      Editing Now
                    </span>
                  </div>
                  <div className="bg-white rounded-xl border border-slate-200 p-3.5 space-y-1">
                    <div className="text-[11px] text-slate-500 truncate">mabrixdigital.com{livePath}</div>
                    <div className="text-sm font-semibold text-blue-700 leading-snug">
                      {seo.meta_title || `${config?.label} | MABRIX Digital Connect`}
                    </div>
                    <div className="text-xs text-slate-600 line-clamp-2">
                      {seo.meta_description || "Add a meta description to preview how this page appears in Google search results."}
                    </div>
                  </div>
                </div>
              )}

              {/* Banner */}
              <div
                ref={bannerRef}
                className={cx(
                  "relative px-5 py-7 text-white overflow-hidden transition-all duration-300 animate-section-up",
                  activeTab === "banner" && "ring-2 ring-inset ring-amber-400"
                )}
                style={{ background: "linear-gradient(135deg, #0e133e 0%, #1a2368 65%, #0c1033 100%)" }}
              >
                {activeTab === "banner" && (
                  <span className="absolute top-2.5 right-3 text-[9px] font-bold uppercase px-2 py-0.5 rounded-full bg-amber-500 text-slate-950 shadow-xs">
                    Editing Banner
                  </span>
                )}
                <div className="relative space-y-2">
                  {(banner.tag_title || banner.tag_icon) && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-400/30">
                      {banner.tag_icon && <RenderIcon name={banner.tag_icon} size={11} />}
                      {banner.tag_title || "Badge"}
                    </span>
                  )}
                  <h2 className="text-lg sm:text-xl font-extrabold leading-tight">
                    <span>{banner.title_dark || config?.label} </span>
                    <span className="text-[#ffbe18]">{banner.title_light || ""}</span>
                  </h2>
                  {banner.desc && <p className="text-xs text-slate-300 leading-relaxed max-w-xl">{banner.desc}</p>}
                  <div className="text-[10px] text-slate-400 pt-1">
                    Home / <span className="text-amber-300">{banner.breadcrumb_label || config?.label}</span>
                  </div>
                </div>
              </div>

              {/* Document Content + Reusable Sections */}
              <div className="p-5 space-y-5 overflow-x-hidden">
                <div
                  ref={docRef}
                  className={cx(
                    "space-y-3 rounded-xl p-2.5 border-2 transition-all duration-300 animate-section-up",
                    activeTab === "document"
                      ? "border-amber-500 bg-amber-500/[0.04]"
                      : "border-transparent"
                  )}
                >
                  {(data.tag_title || data.title_dark || data.title_light || data.desc) && (
                    <div className="space-y-1">
                      {data.tag_title && (
                        <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600">{data.tag_title}</span>
                      )}
                      <h3 className="text-base font-extrabold text-[#1b1969]">
                        <span>{data.title_dark} </span>
                        <span className="text-amber-500">{data.title_light}</span>
                      </h3>
                      {data.desc && <p className="text-xs text-slate-600">{data.desc}</p>}
                    </div>
                  )}

                  {form?.doc ? (
                    <div
                      className="legal-rich-html text-xs text-slate-700 leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: form.doc }}
                    />
                  ) : (
                    <div className="p-4 rounded-xl border border-dashed border-slate-200 text-center text-xs text-slate-400">
                      Start writing in &ldquo;Heading &amp; Document&rdquo; to see live content here.
                    </div>
                  )}
                </div>

                {enabledReusable.length > 0 && (
                  <div className="pt-4 border-t border-slate-200 space-y-3">
                    {enabledReusable.map((section, idx) => {
                      const sData = getSectionData(form, section.key);
                      const animKey = sData.animation || (idx % 2 === 0 ? "slide-left" : "slide-right");
                      return (
                        <ReusableBlockPreview
                          key={`${section.key}-${animKey}-${sData._animReplay || 0}`}
                          section={section}
                          data={sData}
                          index={idx}
                          isFocused={focusedReusableKey === section.key}
                          onSelectEdit={onEditSection}
                        />
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
