import React from "react";
import RenderImage from "../../../components/render-image";
import { RenderIcon } from "../../../components/icon-selector";
import { groupSubcategories } from "../helper";
import {
  ArrowRightIcon,
  ChevronDownIcon,
  ChevronRightIcon,
} from "@animateicons/react/lucide";

export default function PreviewHeader({ data, logo }) {
  const header = data || {};
  const pages = Array.isArray(header.pages) ? header.pages : [];
  const logoMode = header.logo_display_mode || "both";
  const logoHeight = Math.min(88, Math.max(24, Number(header.logo_height) || 52));
  const showLogoImage = logoMode !== "text" && Boolean(logo);
  const showLogoText =
    logoMode !== "image" && Boolean(header.logo_title || header.logo_desc);

  return (
    <div className="rounded-2xl bg-white border border-slate-200/90 shadow-xs overflow-visible">
      <div className="relative px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        {/* Brand */}
        <div className="flex items-center gap-2.5 group shrink-0">
          {showLogoImage && (
            <div className="relative flex items-center justify-center shrink-0">
              <RenderImage
                fileKey={logo}
                alt={header.logo_title || "Logo"}
                style={{ height: `${logoHeight}px`, width: "auto" }}
                className="max-w-[180px] sm:max-w-[220px] object-contain"
              />
            </div>
          )}
          {showLogoText && (
            <div className="flex flex-col">
              {header.logo_title && (
                <span className="text-base sm:text-lg font-bold tracking-tight text-[#1b1969] group-hover:text-amber-500 transition-colors">
                  {header.logo_title}
                </span>
              )}
              {header.logo_desc && (
                <span className="text-[10px] sm:text-[11px] font-semibold text-slate-600 group-hover:text-[#1b1969] tracking-tight transition-colors">
                  {header.logo_desc}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Navigation Links (matching web Navbar) */}
        <div className="flex flex-wrap items-center gap-3.5 xl:gap-5 text-[13px] font-semibold text-slate-700">
          {pages.map((item, idx) => {
            const active = idx === 0;
            const hasSubs = Boolean(
              item?.has_subcategory &&
                Array.isArray(item?.subcategories) &&
                item.subcategories.length > 0
            );

            if (hasSubs) {
              const isMega =
                item?.submenu_layout === "mega" ||
                item.subcategories.some((s) => String(s?.group || "").trim());
              const groups = isMega ? groupSubcategories(item.subcategories) : [];
              const footerText =
                item?.submenu_footer_text ||
                `${item.subcategories.length} ${
                  item.subcategories.length === 1 ? "service" : "services"
                } tailored for growing organizations`;
              const footerCtaText = item?.submenu_footer_cta_text || "View all services";

              return (
                <div
                  key={item?.id || item?.title || idx}
                  className={isMega ? "group py-2" : "relative group py-2"}
                >
                  <button
                    type="button"
                    className={`flex items-center gap-1.5 py-1 cursor-pointer transition-colors relative ${
                      active
                        ? "text-[#1b1969] font-bold"
                        : "text-slate-700 group-hover:text-[#1b1969]"
                    }`}
                  >
                    <span className="shrink-0">{item?.title || "Untitled"}</span>
                    {item?.badge && (
                      <span className="ml-1 px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-700 text-[10px] font-bold leading-none">
                        {item.badge}
                      </span>
                    )}
                    <ChevronDownIcon
                      size={14}
                      className={`w-3.5 h-3.5 transition-transform duration-200 ease-in-out shrink-0 ${
                        active ? "text-amber-500" : "text-slate-400 group-hover:text-amber-500"
                      } group-hover:rotate-180`}
                    />
                    {active && (
                      <span className="absolute -bottom-1 inset-x-0 h-[2.5px] bg-amber-400 rounded-full shadow-[0_1px_6px_rgba(255,190,24,0.6)]" />
                    )}
                  </button>

                  {isMega ? (
                    <div className="absolute top-full left-1/2 -translate-x-1/2 pt-1.5 w-[min(680px,95%)] opacity-0 -translate-y-1.5 pointer-events-none invisible group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto group-hover:visible transition-all duration-200 ease-out z-[60]">
                      <div className="bg-white rounded-xl shadow-[0_16px_44px_rgba(14,19,62,0.14)] border border-slate-200/80 ring-1 ring-slate-900/5 overflow-hidden">
                        <div className="h-[3px] w-full bg-gradient-to-r from-[#f97316] via-[#f59e0b] to-[#ffbe18]" />
                        <div className="px-5 py-4">
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-4">
                            {groups.map((grp, grpIdx) => (
                              <div key={`${grp.name}-${grpIdx}`} className="space-y-1.5">
                                <div className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400">
                                  {grp.name}
                                </div>
                                <div className="flex flex-col space-y-1">
                                  {grp.items.map((subItem, subIdx) => (
                                    <span
                                      key={subItem?.id || subItem?.title || subIdx}
                                      className="text-[12.5px] font-semibold leading-snug py-0.5 text-[#0e133e] hover:text-amber-600 transition-colors cursor-default"
                                    >
                                      {subItem?.title || "Link"}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>

                          {(footerText || footerCtaText) && (
                            <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                              <span className="text-[11.5px] font-medium text-slate-500">
                                {footerText}
                              </span>
                              {footerCtaText && (
                                <span className="inline-flex items-center gap-1 text-[12px] font-bold text-[#1b1969]">
                                  <span>{footerCtaText}</span>
                                  <ArrowRightIcon size={13} />
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="absolute top-full left-0 pt-2 opacity-0 -translate-y-2 pointer-events-none invisible group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto group-hover:visible transition-all duration-200 ease-out z-[60]">
                      <div className="w-[330px] bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden ring-1 ring-slate-900/5 py-2">
                        <div className="h-1 w-full bg-gradient-to-r from-[#f97316] via-[#f59e0b] to-[#ffbe18] -mt-2 mb-1.5 shadow-[0_1px_8px_rgba(255,190,24,0.4)]" />
                        <div className="flex flex-col gap-0.5 px-1.5">
                          {item.subcategories.map((subItem, subIdx) => (
                            <div
                              key={subItem?.id || subItem?.title || subIdx}
                              className="px-3.5 py-2.5 rounded-xl transition-all duration-200 flex items-center justify-between group/sub text-slate-700 hover:bg-[#213275] hover:shadow-md cursor-default"
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <span className="w-1.5 h-1.5 rounded-full shrink-0 transition-all bg-amber-400 group-hover/sub:bg-[#ffbe18] group-hover/sub:scale-125 group-hover/sub:shadow-[0_0_8px_rgba(255,190,24,0.9)]" />
                                <div className="flex flex-col min-w-0">
                                  <span className="text-xs sm:text-[13px] font-semibold transition-colors leading-snug line-clamp-1 text-[#1b1969] group-hover/sub:text-[#ffbe18]">
                                    {subItem?.title || "Subcategory"}
                                  </span>
                                  {subItem?.desc && (
                                    <span className="text-[11px] transition-colors line-clamp-1 mt-0.5 text-slate-400 group-hover/sub:text-slate-300">
                                      {subItem.desc}
                                    </span>
                                  )}
                                </div>
                              </div>
                              <ChevronRightIcon
                                size={14}
                                className="w-3.5 h-3.5 shrink-0 ml-2 transition-all duration-200 text-slate-300 group-hover/sub:text-[#ffbe18] group-hover/sub:translate-x-1"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <span
                key={item?.id || item?.title || idx}
                className={`py-1 shrink-0 transition-colors relative cursor-default ${
                  active ? "text-[#1b1969] font-bold" : "text-slate-700 hover:text-[#1b1969]"
                }`}
              >
                <span>{item?.title || "Untitled"}</span>
                {item?.badge && (
                  <span className="ml-1 px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-700 text-[10px] font-bold leading-none">
                    {item.badge}
                  </span>
                )}
                {active && (
                  <span className="absolute -bottom-1 inset-x-0 h-[2.5px] bg-amber-400 rounded-full shadow-[0_1px_6px_rgba(255,190,24,0.6)]" />
                )}
              </span>
            );
          })}
        </div>

        {/* CTA Button (matching web Navbar) */}
        {header.ctaText && (
          <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1b1969] hover:bg-gradient-to-r hover:from-[#f97316] hover:to-[#ffbe18] text-white text-[13px] font-bold shadow-md hover:shadow-[0_4px_22px_rgba(249,115,22,0.4)] transition-all duration-300 shrink-0 cursor-default">
            <span>{header.ctaText}</span>
            <RenderIcon name={header.ctaIcon} size={14} fallback={ArrowRightIcon} />
          </span>
        )}
      </div>
    </div>
  );
}
