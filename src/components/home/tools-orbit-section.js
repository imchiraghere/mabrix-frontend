import React, { useMemo } from "react";
import { CONTAINER_CLASS } from "@/utils/const";
import RenderImage from "@/components/global/render-image";
import SectionHeading from "@/components/global/section-heading";

export const TOOLS_ORBIT_PRESET_ICONS = {
  google_analytics: {
    label: "Google Analytics (GA4)",
    svg: (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <rect x="23" y="5" width="7" height="26" rx="3.5" fill="#F9AB00" />
        <rect x="14.5" y="14" width="7" height="17" rx="3.5" fill="#E37400" />
        <circle cx="9.5" cy="27.5" r="3.5" fill="#E37400" />
      </svg>
    ),
  },
  google_ads: {
    label: "Google Ads",
    svg: (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <path d="M5.5 26.8 14.8 7.5a3.5 3.5 0 0 1 6.3 0l-9.3 19.3a3.5 3.5 0 1 1-6.3 0Z" fill="#FBBC04" />
        <path d="M30.5 26.8 21.2 7.5a3.5 3.5 0 0 0-6.3 0l9.3 19.3a3.5 3.5 0 1 0 6.3 0Z" fill="#4285F4" />
        <circle cx="8.7" cy="25.6" r="3.5" fill="#34A853" />
      </svg>
    ),
  },
  search_console: {
    label: "Google Search Console",
    svg: (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <circle cx="16" cy="16" r="9.5" fill="#E8F0FE" stroke="#4285F4" strokeWidth="3" />
        <rect x="11" y="17" width="2.8" height="4.5" rx="1" fill="#34A853" />
        <rect x="14.8" y="13.5" width="2.8" height="8" rx="1" fill="#FBBC04" />
        <rect x="18.6" y="11" width="2.8" height="10.5" rx="1" fill="#EA4335" />
        <line x1="23.2" y1="23.2" x2="29.5" y2="29.5" stroke="#1A73E8" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    ),
  },
  tag_manager: {
    label: "Google Tag Manager",
    svg: (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <path d="M18 4 5 17a2.5 2.5 0 0 0 0 3.5L16.5 32a2.5 2.5 0 0 0 3.5 0L31 20.5a2.5 2.5 0 0 0 0-3.5L18 4Z" fill="#4285F4" />
        <path d="M18 4 5 17a2.5 2.5 0 0 0 0 3.5l5.5 5.5L24 12.5 18 4Z" fill="#8AB4F8" />
        <circle cx="18" cy="27.5" r="2.8" fill="#FFFFFF" />
      </svg>
    ),
  },
  google_cloud: {
    label: "Google Cloud",
    svg: (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <path d="M10.5 26h15.2a6.3 6.3 0 0 0 1.4-12.4A9 9 0 0 0 9.6 14 6 6 0 0 0 10.5 26Z" fill="#4285F4" />
        <path d="M10.5 26h8v-7.5H9.6A6 6 0 0 0 10.5 26Z" fill="#34A853" />
        <path d="M9.6 14a9 9 0 0 1 11.4-5.4L17 15.5l-7.4-1.5Z" fill="#EA4335" />
        <path d="M21 8.6a9 9 0 0 1 6.1 5l-6.6 3.5L17 15.5l4-6.9Z" fill="#FBBC04" />
      </svg>
    ),
  },
  meta_ads: {
    label: "Meta Ads",
    svg: (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <path
          d="M9.5 24c-3 0-4.5-2.6-4.5-5.6 0-3.7 2.2-7.4 5.2-7.4 3.2 0 5.3 3.7 7.8 7.5 2.5 3.8 4.6 5.5 7.4 5.5 3.2 0 5.6-2.4 5.6-5.7 0-3.5-2.2-7.3-5.3-7.3-2.9 0-5 2.9-7.7 7.2-2.6 4.1-4.8 5.8-8.5 5.8Z"
          fill="none"
          stroke="#0668E1"
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  seo: {
    label: "SEO Optimization",
    svg: (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <rect x="3" y="3" width="30" height="30" rx="8" fill="#0c1033" />
        <text x="18" y="22.5" textAnchor="middle" fill="#ffbe18" fontSize="11.5" fontWeight="800" fontFamily="sans-serif">
          SEO
        </text>
      </svg>
    ),
  },
  semrush: {
    label: "SEMrush / Growth",
    svg: (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <circle cx="18" cy="18" r="14" fill="#FF642D" />
        <path d="M10 21c3.5-6 9.5-7 15.5-4.5-2.5 1-3.5 3-3.5 5.5-4 0-8 0-12-1Z" fill="#FFFFFF" />
      </svg>
    ),
  },
  shopify: {
    label: "Shopify",
    svg: (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <path d="M10 11h16l2 19H8l2-19Z" fill="#95BF47" />
        <path d="M14 11a4 4 0 0 1 8 0" fill="none" stroke="#5E8E3E" strokeWidth="2.4" strokeLinecap="round" />
        <text x="18" y="24.5" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800" fontFamily="sans-serif">
          S
        </text>
      </svg>
    ),
  },
  wordpress: {
    label: "WordPress",
    svg: (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <circle cx="18" cy="18" r="14" fill="#21759B" />
        <text x="18" y="23.5" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="700" fontFamily="serif">
          W
        </text>
      </svg>
    ),
  },
  react: {
    label: "React / Next.js",
    svg: (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <circle cx="18" cy="18" r="2.7" fill="#00D8FF" />
        <ellipse cx="18" cy="18" rx="13" ry="5" fill="none" stroke="#00D8FF" strokeWidth="1.8" />
        <ellipse cx="18" cy="18" rx="13" ry="5" fill="none" stroke="#00D8FF" strokeWidth="1.8" transform="rotate(60 18 18)" />
        <ellipse cx="18" cy="18" rx="13" ry="5" fill="none" stroke="#00D8FF" strokeWidth="1.8" transform="rotate(120 18 18)" />
      </svg>
    ),
  },
  nodejs: {
    label: "Node.js",
    svg: (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <polygon points="18,4 30,11 30,25 18,32 6,25 6,11" fill="#339933" />
        <text x="18" y="21.5" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="800" fontFamily="sans-serif">
          JS
        </text>
      </svg>
    ),
  },
  figma: {
    label: "Figma / UI Design",
    svg: (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <rect x="11" y="4" width="7" height="9" rx="3.5" fill="#F24E1E" />
        <rect x="18" y="4" width="7" height="9" rx="3.5" fill="#FF7262" />
        <rect x="11" y="13" width="7" height="9" rx="3.5" fill="#A259FF" />
        <circle cx="21.5" cy="17.5" r="3.5" fill="#1ABCFE" />
        <path d="M11 25.5A3.5 3.5 0 0 1 14.5 22H18v3.5a3.5 3.5 0 1 1-7 0Z" fill="#0ACF83" />
      </svg>
    ),
  },
  youtube: {
    label: "YouTube Ads",
    svg: (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <rect x="4" y="9" width="28" height="18" rx="5.5" fill="#FF0000" />
        <polygon points="15,13.5 23.5,18 15,22.5" fill="#FFFFFF" />
      </svg>
    ),
  },
  linkedin: {
    label: "LinkedIn Ads",
    svg: (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <rect x="4" y="4" width="28" height="28" rx="6" fill="#0A66C2" />
        <text x="18" y="23.5" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="800" fontFamily="sans-serif">
          in
        </text>
      </svg>
    ),
  },
  hubspot: {
    label: "HubSpot / CRM",
    svg: (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <circle cx="21" cy="20" r="6" fill="none" stroke="#FF7A59" strokeWidth="3" />
        <line x1="21" y1="7" x2="21" y2="14" stroke="#FF7A59" strokeWidth="3" strokeLinecap="round" />
        <circle cx="21" cy="7" r="2.8" fill="#FF7A59" />
        <line x1="11" y1="14" x2="16.5" y2="17" stroke="#FF7A59" strokeWidth="3" strokeLinecap="round" />
        <circle cx="10.5" cy="13.5" r="2.5" fill="#FF7A59" />
      </svg>
    ),
  },
  instagram: {
    label: "Instagram Ads",
    svg: (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id="igGradOrbit" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F58529" />
            <stop offset="50%" stopColor="#DD2A7B" />
            <stop offset="100%" stopColor="#515BD4" />
          </linearGradient>
        </defs>
        <rect x="4" y="4" width="28" height="28" rx="8" fill="url(#igGradOrbit)" />
        <circle cx="18" cy="18" r="6.2" fill="none" stroke="#FFFFFF" strokeWidth="2.4" />
        <circle cx="25.2" cy="10.8" r="1.8" fill="#FFFFFF" />
      </svg>
    ),
  },
  whatsapp: {
    label: "WhatsApp Business",
    svg: (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <circle cx="18" cy="18" r="14" fill="#25D366" />
        <path d="M13 12.5c.8 4.2 3.3 7.6 7.5 10l2.2-2.2 3 1.4-.6 2.8c-.3.9-1.2 1.5-2.2 1.4-6.4-.8-11.9-6.3-12.7-12.7-.1-1 .5-1.9 1.4-2.2l2.8-.6 1.4 3-2.8 1.1Z" fill="#FFFFFF" />
      </svg>
    ),
  },
  mailchimp: {
    label: "Email Marketing",
    svg: (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <rect x="4" y="8" width="28" height="20" rx="5" fill="#FFE01B" />
        <path d="M6.5 11 18 19.5 29.5 11" fill="none" stroke="#1b1969" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  canva: {
    label: "Canva / Creative",
    svg: (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <circle cx="18" cy="18" r="14" fill="#00C4CC" />
        <text x="18" y="23.5" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="800" fontFamily="serif" fontStyle="italic">
          C
        </text>
      </svg>
    ),
  },
  ahrefs: {
    label: "Ahrefs / Backlinks",
    svg: (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <rect x="4" y="4" width="28" height="28" rx="7" fill="#FF8C00" />
        <text x="18" y="24" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="800" fontFamily="sans-serif">
          a
        </text>
      </svg>
    ),
  },
  aws: {
    label: "AWS Cloud",
    svg: (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <rect x="4" y="4" width="28" height="28" rx="7" fill="#232F3E" />
        <text x="18" y="20" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="800" fontFamily="sans-serif">
          AWS
        </text>
        <path d="M10 23.5c4.5 3 11.5 3 16 0" fill="none" stroke="#FF9900" strokeWidth="2.1" strokeLinecap="round" />
      </svg>
    ),
  },
  stripe: {
    label: "Stripe / Payments",
    svg: (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <rect x="4" y="4" width="28" height="28" rx="7" fill="#635BFF" />
        <text x="18" y="24" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="800" fontFamily="sans-serif">
          S
        </text>
      </svg>
    ),
  },
  facebook: {
    label: "Facebook Ads",
    svg: (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <circle cx="18" cy="18" r="14" fill="#1877F2" />
        <path d="M19.8 29v-9.4h3l.5-3.6h-3.5v-2.2c0-1 .3-1.8 1.8-1.8h1.9V8.8c-.3 0-1.5-.1-2.8-.1-2.8 0-4.7 1.7-4.7 4.8V16H13v3.6h3V29h3.8Z" fill="#FFFFFF" />
      </svg>
    ),
  },
};

export const DEFAULT_TOOLS_ORBIT_DATA = {
  tag_title: "Platforms & Tools We Master",
  title_dark: "Powered by Leading",
  title_light: "Marketing & Tech Stacks",
  description:
    "From Google Analytics and SEO intelligence to performance media and modern web engineering—our team orchestrates the exact tools that drive measurable growth.",
  center_image: "",
  center_title: "MABRIX",
  center_subtitle: "Growth Stack",
  rings: [
    {
      id: "ring-1",
      name: "Outer Orbit",
      direction: "cw",
      durationSec: 52,
      icons: [
        { id: "r1-1", label: "Google Cloud", iconKey: "google_cloud", image: "", isActive: true },
        { id: "r1-2", label: "Google Analytics", iconKey: "google_analytics", image: "", isActive: true },
        { id: "r1-3", label: "Google Ads", iconKey: "google_ads", image: "", isActive: true },
        { id: "r1-4", label: "LinkedIn Ads", iconKey: "linkedin", image: "", isActive: true },
        { id: "r1-5", label: "YouTube Ads", iconKey: "youtube", image: "", isActive: true },
        { id: "r1-6", label: "Shopify", iconKey: "shopify", image: "", isActive: true },
        { id: "r1-7", label: "AWS Cloud", iconKey: "aws", image: "", isActive: true },
        { id: "r1-8", label: "Instagram Ads", iconKey: "instagram", image: "", isActive: true },
        { id: "r1-9", label: "Facebook Ads", iconKey: "facebook", image: "", isActive: true },
        { id: "r1-10", label: "WhatsApp Business", iconKey: "whatsapp", image: "", isActive: true },
        { id: "r1-11", label: "Stripe Payments", iconKey: "stripe", image: "", isActive: true },
        { id: "r1-12", label: "Email Marketing", iconKey: "mailchimp", image: "", isActive: true },
      ],
    },
    {
      id: "ring-2",
      name: "Middle Orbit",
      direction: "ccw",
      durationSec: 40,
      icons: [
        { id: "r2-1", label: "Search Console", iconKey: "search_console", image: "", isActive: true },
        { id: "r2-2", label: "Tag Manager", iconKey: "tag_manager", image: "", isActive: true },
        { id: "r2-3", label: "Meta Ads", iconKey: "meta_ads", image: "", isActive: true },
        { id: "r2-4", label: "WordPress", iconKey: "wordpress", image: "", isActive: true },
        { id: "r2-5", label: "HubSpot CRM", iconKey: "hubspot", image: "", isActive: true },
        { id: "r2-6", label: "Ahrefs SEO", iconKey: "ahrefs", image: "", isActive: true },
        { id: "r2-7", label: "Canva Creative", iconKey: "canva", image: "", isActive: true },
        { id: "r2-8", label: "Google Analytics", iconKey: "google_analytics", image: "", isActive: true },
        { id: "r2-9", label: "Google Ads", iconKey: "google_ads", image: "", isActive: true },
        { id: "r2-10", label: "Shopify Plus", iconKey: "shopify", image: "", isActive: true },
      ],
    },
    {
      id: "ring-3",
      name: "Inner Orbit",
      direction: "cw",
      durationSec: 30,
      icons: [
        { id: "r3-1", label: "SEO Optimization", iconKey: "seo", image: "", isActive: true },
        { id: "r3-2", label: "SEMrush", iconKey: "semrush", image: "", isActive: true },
        { id: "r3-3", label: "React / Next.js", iconKey: "react", image: "", isActive: true },
        { id: "r3-4", label: "Node.js", iconKey: "nodejs", image: "", isActive: true },
        { id: "r3-5", label: "Figma UI", iconKey: "figma", image: "", isActive: true },
        { id: "r3-6", label: "Meta Ads", iconKey: "meta_ads", image: "", isActive: true },
        { id: "r3-7", label: "Search Console", iconKey: "search_console", image: "", isActive: true },
        { id: "r3-8", label: "WordPress", iconKey: "wordpress", image: "", isActive: true },
      ],
    },
  ],
};

export const normalizeToolsOrbitData = (data = {}) => {
  const rawRings = Array.isArray(data?.rings) && data.rings.length > 0
    ? data.rings
    : DEFAULT_TOOLS_ORBIT_DATA.rings;

  return {
    tag_title: data?.tag_title ?? DEFAULT_TOOLS_ORBIT_DATA.tag_title,
    title_dark: data?.title_dark ?? DEFAULT_TOOLS_ORBIT_DATA.title_dark,
    title_light: data?.title_light ?? DEFAULT_TOOLS_ORBIT_DATA.title_light,
    description: data?.description ?? DEFAULT_TOOLS_ORBIT_DATA.description,
    center_image: data?.center_image || "",
    center_title: data?.center_title ?? DEFAULT_TOOLS_ORBIT_DATA.center_title,
    center_subtitle: data?.center_subtitle ?? DEFAULT_TOOLS_ORBIT_DATA.center_subtitle,
    rings: [0, 1, 2].map((i) => {
      const def = DEFAULT_TOOLS_ORBIT_DATA.rings[i];
      const item = rawRings[i] || def;
      return {
        id: item.id || def.id,
        name: item.name || def.name,
        direction: item.direction === "ccw" ? "ccw" : "cw",
        durationSec: Math.max(10, Math.min(120, Number(item.durationSec) || def.durationSec)),
        icons: Array.isArray(item.icons) ? item.icons : def.icons,
      };
    }),
  };
};

const RING_SIZE_CLASSES = [
  "w-[94vw] max-w-[1040px] aspect-square",
  "w-[72vw] max-w-[800px] aspect-square",
  "w-[50vw] max-w-[560px] aspect-square",
];

const RING_SIZE_COMPACT_CLASSES = [
  "w-[92%] max-w-[440px] aspect-square",
  "w-[70%] max-w-[330px] aspect-square",
  "w-[48%] max-w-[220px] aspect-square",
];

const OrbitBadgeIcon = ({ icon }) => {
  if (icon?.image) {
    return (
      <RenderImage
        fileKey={icon.image}
        alt={icon.label || "Service icon"}
        className="w-full h-full object-contain rounded-full"
        fallback={
          TOOLS_ORBIT_PRESET_ICONS[icon.iconKey]?.svg ||
          TOOLS_ORBIT_PRESET_ICONS.seo.svg
        }
      />
    );
  }
  return (
    TOOLS_ORBIT_PRESET_ICONS[icon?.iconKey]?.svg ||
    TOOLS_ORBIT_PRESET_ICONS.seo.svg
  );
};

export const ToolsOrbitStage = ({ data, compact = false }) => {
  const normalized = useMemo(() => normalizeToolsOrbitData(data), [data]);
  const sizeClasses = compact ? RING_SIZE_COMPACT_CLASSES : RING_SIZE_CLASSES;

  return (
    <div
      className={`relative w-full mx-auto overflow-hidden ${
        compact ? "h-[230px]" : "h-[270px] sm:h-[360px] md:h-[430px] lg:h-[500px] xl:h-[540px]"
      }`}
    >
      {/* Subtle bottom fade edge so arcs emerge smoothly */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-slate-50/90 via-slate-50/30 to-transparent z-20" />

      {/* Concentric Rotating Semi-Circle Rings */}
      {normalized.rings.map((ring, ringIdx) => {
        const activeIcons = (ring.icons || []).filter(
          (ic) => ic && ic.isActive !== false
        );
        const isCW = ring.direction !== "ccw";
        const ringAnimClass = isCW ? "tools-orbit-cw" : "tools-orbit-ccw";
        const counterAnimClass = isCW ? "tools-orbit-ccw" : "tools-orbit-cw";
        const durationStyle = { "--orbit-duration": `${ring.durationSec}s` };

        return (
          <div
            key={ring.id || ringIdx}
            className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 flex items-center justify-center pointer-events-none"
            style={{ width: "100%", height: "100%" }}
          >
            {/* Ring circle + icons rotating together */}
            <div
              className={`relative rounded-full border border-blue-200/80 ${sizeClasses[ringIdx]} ${ringAnimClass}`}
              style={durationStyle}
            >
              {activeIcons.map((ic, icIdx) => {
                const angle = (360 / Math.max(1, activeIcons.length)) * icIdx;
                return (
                  <div
                    key={ic.id || icIdx}
                    className="absolute inset-0 pointer-events-none"
                    style={{ transform: `rotate(${angle}deg)` }}
                  >
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                      {/* Static angle undo */}
                      <div style={{ transform: `rotate(${-angle}deg)` }}>
                        {/* Continuous counter-rotation keeps icon upright */}
                        <div className={counterAnimClass} style={durationStyle}>
                          <div
                            title={ic.label || ""}
                            className={`group pointer-events-auto relative rounded-full bg-white border border-slate-200/90 shadow-[0_8px_26px_rgba(12,16,51,0.12)] flex items-center justify-center transition-transform duration-200 hover:scale-110 hover:shadow-[0_12px_32px_rgba(12,16,51,0.18)] ${
                              compact
                                ? "w-9 h-9 p-1.5"
                                : "w-11 h-11 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-[72px] lg:h-[72px] p-2 sm:p-2.5 md:p-3"
                            }`}
                          >
                            <OrbitBadgeIcon icon={ic} />
                            {!compact && ic.label && (
                              <span className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#0c1033] px-2 py-0.5 text-[10px] font-semibold text-white opacity-0 group-hover:opacity-100 transition-opacity duration-150 shadow-md z-30">
                                {ic.label}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      {/* Center Focal Illustration / Brand Mark */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center justify-end pb-1">
        {normalized.center_image ? (
          <div
            className={`relative flex items-end justify-center ${
              compact
                ? "w-24 h-24"
                : "w-28 h-28 sm:w-40 sm:h-40 md:w-48 md:h-48 lg:w-56 lg:h-56"
            }`}
          >
            <RenderImage
              fileKey={normalized.center_image}
              alt={normalized.center_title || "MABRIX"}
              className="w-full h-full object-contain object-bottom drop-shadow-md"
            />
          </div>
        ) : (
          <div
            className={`relative rounded-t-full bg-gradient-to-b from-[#0c1033] via-[#12194f] to-[#1c2568] border-x border-t border-blue-200/60 shadow-[0_-8px_30px_rgba(12,16,51,0.18)] flex flex-col items-center justify-center text-center ${
              compact
                ? "w-28 h-16 px-2"
                : "w-32 h-20 sm:w-48 sm:h-28 md:w-56 md:h-32 px-4 pt-3"
            }`}
          >
            <span
              className={`font-extrabold tracking-tight text-[#ffbe18] leading-none ${
                compact ? "text-sm" : "text-base sm:text-xl md:text-2xl"
              }`}
            >
              {normalized.center_title || "MABRIX"}
            </span>
            {normalized.center_subtitle && (
              <span
                className={`text-slate-200 font-medium mt-1 leading-none ${
                  compact ? "text-[9px]" : "text-[10px] sm:text-xs"
                }`}
              >
                {normalized.center_subtitle}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const ToolsOrbitSection = ({ data }) => {
  const normalized = useMemo(() => normalizeToolsOrbitData(data), [data]);

  return (
    <section
      aria-label="Platforms and tools we use"
      className="relative bg-gradient-to-b from-white via-[#fbfcfd] to-slate-50/80 pt-10 sm:pt-14 lg:pt-16 pb-0 overflow-hidden border-y border-slate-200/70"
    >
      <div className={`relative z-10 ${CONTAINER_CLASS}`}>
        <SectionHeading
          tag_title={normalized.tag_title}
          title_dark={normalized.title_dark}
          title_light={normalized.title_light}
          desc={normalized.description}
          align="center"
          className="max-w-3xl mb-4 sm:mb-6"
        />
      </div>

      {/* Full-width 180° sweeping arcs stage */}
      <div className="relative z-10 w-full">
        <ToolsOrbitStage data={normalized} />
      </div>
    </section>
  );
};

export default ToolsOrbitSection;
