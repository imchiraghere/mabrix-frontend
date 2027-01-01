import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import {
  ArrowRightIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  MenuIcon,
  XIcon,
} from "@animateicons/react/lucide";
import { PAGES_SLUG, CONTAINER_CLASS } from "@/utils/const";
import { useSettings } from "@/utils/settings-context";
import { resolveFileUrl } from "@/utils/file-url";
import RenderIcon from "@/components/global/render-icon";

const groupSubcategories = (subcategories = []) => {
  const groups = [];
  const map = new Map();
  (Array.isArray(subcategories) ? subcategories : []).forEach((item) => {
    const groupName = String(item?.group || "").trim() || "Services";
    if (!map.has(groupName)) {
      const entry = { name: groupName, items: [] };
      map.set(groupName, entry);
      groups.push(entry);
    }
    map.get(groupName).items.push(item);
  });
  return groups;
};

export default function Navbar() {
  const router = useRouter();
  const { header, brand_assets: brand } = useSettings();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileActiveDropdown, setMobileActiveDropdown] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 80);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const currentPath = router?.asPath?.split("?")[0]?.split("#")[0] || router?.pathname || "";
  const logoSrc = resolveFileUrl(brand?.headerLogo);
  const logoMode = header?.logo_display_mode || "both";
  const logoHeight = Math.min(120, Math.max(24, Number(header?.logo_height) || 64));
  const showLogoImage = logoMode !== "text" && Boolean(logoSrc);
  const showLogoText =
    logoMode !== "image" && Boolean(header?.logo_title || header?.logo_desc);
  const navItems = header?.pages || [];

  const isLinkActive = (href) => {
    if (!href || !currentPath) return false;
    if (href === "/" || href === PAGES_SLUG.HOME) return currentPath === "/" || currentPath === "";
    return currentPath === href || currentPath.startsWith(`${href}/`);
  };

  const isItemActive = (item) =>
    isLinkActive(item?.url) || Boolean(item?.subcategories?.some((sub) => isLinkActive(sub?.url)));

  return (
    <>
      <nav
        className={`w-full z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 transition-all duration-300 ${
          isScrolled
            ? "fixed top-0 left-0 right-0 shadow-lg animate-header-slide-down"
            : "relative shadow-xs"
        }`}
      >
        {isScrolled && (
          <div className="absolute top-0 left-0 right-0 h-[5px] gradient-line-loop shadow-[0_1px_12px_rgba(255,190,24,0.45)] z-50" />
        )}

        <div className={`${CONTAINER_CLASS} relative py-3 flex items-center justify-between`}>
          <Link href={PAGES_SLUG.HOME} className="flex items-center gap-3 group shrink-0">
            {showLogoImage && (
              <div className="relative flex items-center justify-center shrink-0">
                <img
                  src={logoSrc}
                  alt={header?.logo_title || "Logo"}
                  style={{ height: `${logoHeight}px`, width: "auto" }}
                  className="max-w-[200px] sm:max-w-[260px] object-contain"
                />
              </div>
            )}
            {showLogoText && (
              <div className="flex flex-col">
                {header?.logo_title && (
                  <span className="text-base sm:text-lg font-bold tracking-tight text-[#1b1969] group-hover:text-amber-500 transition-colors">
                    {header.logo_title}
                  </span>
                )}
                {header?.logo_desc && (
                  <span className="text-[10px] sm:text-[11px] font-semibold text-slate-600 group-hover:text-[#1b1969] tracking-tight transition-colors">
                    {header.logo_desc}
                  </span>
                )}
              </div>
            )}
          </Link>

          <div className="hidden lg:flex items-center gap-7 text-[13.5px] font-semibold text-slate-700">
            {navItems.map((item) => {
              const active = isItemActive(item);

              if (item?.has_subcategory) {
                const Trigger = item?.url ? Link : "button";
                const subs = Array.isArray(item?.subcategories) ? item.subcategories : [];
                const isMega =
                  item?.submenu_layout === "mega" ||
                  subs.some((s) => String(s?.group || "").trim());
                const groups = isMega ? groupSubcategories(subs) : [];
                const footerText =
                  item?.submenu_footer_text ||
                  `${subs.length} ${subs.length === 1 ? "service" : "services"} tailored for growing organizations`;
                const footerCtaText = item?.submenu_footer_cta_text || "View all services";
                const footerCtaUrl = item?.submenu_footer_cta_url || item?.url || PAGES_SLUG.PRODUCTS;

                return (
                  <div
                    key={item?.title}
                    className={isMega ? "group py-2" : "relative group py-2"}
                  >
                    <Trigger
                      {...(item?.url ? { href: item.url } : { type: "button" })}
                      className={`flex items-center gap-1.5 py-1 cursor-pointer transition-colors relative ${
                        active ? "text-[#1b1969] font-bold" : "text-slate-700 group-hover:text-[#1b1969]"
                      }`}
                    >
                      <span className="shrink-0">{item?.title}</span>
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
                    </Trigger>

                    {isMega ? (
                      <div className="absolute top-full left-1/2 -translate-x-1/2 pt-1.5 w-[min(740px,calc(100vw-2rem))] opacity-0 -translate-y-1.5 pointer-events-none invisible group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto group-hover:visible transition-all duration-200 ease-out z-50">
                        <div className="bg-white rounded-xl shadow-[0_16px_44px_rgba(14,19,62,0.14)] border border-slate-200/80 ring-1 ring-slate-900/5 overflow-hidden">
                          <div className="h-[3px] w-full gradient-line-animated" />
                          <div className="px-5 py-4">
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-4">
                              {groups.map((grp, grpIdx) => (
                                <div key={`${grp.name}-${grpIdx}`} className="space-y-1.5">
                                  <div className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400">
                                    {grp.name}
                                  </div>
                                  <div className="flex flex-col space-y-1">
                                    {grp.items.map((subItem, subIdx) => {
                                      const subActive = isLinkActive(subItem?.url);
                                      return (
                                        <Link
                                          key={subItem?.id || subItem?.title || subIdx}
                                          href={subItem?.url || "#"}
                                          className={`text-[12.5px] font-semibold leading-snug py-0.5 transition-colors ${
                                            subActive
                                              ? "text-amber-600 font-bold"
                                              : "text-[#0e133e] hover:text-amber-600"
                                          }`}
                                        >
                                          {subItem?.title}
                                        </Link>
                                      );
                                    })}
                                  </div>
                                </div>
                              ))}
                            </div>

                            {(footerText || (footerCtaText && footerCtaUrl)) && (
                              <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                                <span className="text-[11.5px] font-medium text-slate-500">
                                  {footerText}
                                </span>
                                {footerCtaText && footerCtaUrl && (
                                  <Link
                                    href={footerCtaUrl}
                                    className="inline-flex items-center gap-1 text-[12px] font-bold text-[#1b1969] hover:text-amber-600 transition-colors group/cta"
                                  >
                                    <span>{footerCtaText}</span>
                                    <ArrowRightIcon
                                      size={13}
                                      className="transition-transform group-hover/cta:translate-x-0.5"
                                    />
                                  </Link>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="absolute top-full left-0 pt-2 opacity-0 -translate-y-2 pointer-events-none invisible group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto group-hover:visible transition-all duration-200 ease-out z-50">
                        <div className="w-[340px] sm:w-[370px] bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden ring-1 ring-slate-900/5 py-2">
                          <div className="h-1 w-full gradient-line-animated -mt-2 mb-1.5 shadow-[0_1px_8px_rgba(255,190,24,0.4)]" />

                          <div className="flex flex-col gap-0.5 px-1.5">
                            {subs.map((subItem) => {
                              const subActive = isLinkActive(subItem?.url);
                              return (
                                <Link
                                  key={subItem?.title}
                                  href={subItem?.url}
                                  className={`px-3.5 py-2.5 rounded-xl transition-all duration-200 flex items-center justify-between group/sub ${
                                    subActive
                                      ? "bg-[#1b1969] text-white shadow-xs"
                                      : "text-slate-700 hover:bg-[#213275] hover:shadow-md"
                                  }`}
                                >
                                  <div className="flex items-center gap-3 min-w-0">
                                    <span
                                      className={`w-1.5 h-1.5 rounded-full shrink-0 transition-all ${
                                        subActive
                                          ? "bg-[#ffbe18] scale-125 shadow-[0_0_8px_rgba(255,190,24,0.9)]"
                                          : "bg-amber-400 group-hover/sub:bg-[#ffbe18] group-hover/sub:scale-125 group-hover/sub:shadow-[0_0_8px_rgba(255,190,24,0.9)]"
                                      }`}
                                    />
                                    <div className="flex flex-col min-w-0">
                                      <span
                                        className={`text-xs sm:text-[13px] font-semibold transition-colors leading-snug line-clamp-1 ${
                                          subActive
                                            ? "text-[#ffbe18]"
                                            : "text-[#1b1969] group-hover/sub:text-[#ffbe18]"
                                        }`}
                                      >
                                        {subItem?.title}
                                      </span>
                                      {subItem?.desc && (
                                        <span
                                          className={`text-[11px] transition-colors line-clamp-1 mt-0.5 ${
                                            subActive
                                              ? "text-slate-200"
                                              : "text-slate-400 group-hover/sub:text-slate-300"
                                          }`}
                                        >
                                          {subItem.desc}
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                  <ChevronRightIcon
                                    size={14}
                                    className={`w-3.5 h-3.5 shrink-0 ml-2 transition-all duration-200 ${
                                      subActive
                                        ? "text-[#ffbe18] translate-x-1"
                                        : "text-slate-300 group-hover/sub:text-[#ffbe18] group-hover/sub:translate-x-1.5"
                                    }`}
                                  />
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item?.title}
                  href={item?.url}
                  className={`py-1 shrink-0 transition-colors relative ${
                    active ? "text-[#1b1969] font-bold" : "text-slate-700 hover:text-[#1b1969]"
                  }`}
                >
                  <span>{item?.title}</span>
                  {item?.badge && (
                    <span className="ml-1 px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-700 text-[10px] font-bold leading-none">
                      {item.badge}
                    </span>
                  )}
                  {active && (
                    <span className="absolute -bottom-1 inset-x-0 h-[2.5px] bg-amber-400 rounded-full shadow-[0_1px_6px_rgba(255,190,24,0.6)]" />
                  )}
                </Link>
              );
            })}
          </div>

          {header?.ctaText && header?.ctaLink && (
            <Link
              href={header.ctaLink}
              className="hidden lg:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1b1969] hover:bg-gradient-to-r hover:from-[#f97316] hover:to-[#ffbe18] text-white text-[13px] font-bold shadow-md hover:shadow-[0_4px_22px_rgba(249,115,22,0.4)] transition-all duration-300 shrink-0"
            >
              <span>{header.ctaText}</span>
              {header?.ctaIcon && <RenderIcon name={header.ctaIcon} size={15} className="shrink-0" />}
            </Link>
          )}

          <div className="lg:hidden flex items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="p-2 text-slate-700 hover:text-slate-900 rounded-lg hover:bg-slate-100"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <XIcon size={24} /> : <MenuIcon size={24} />}
            </button>
          </div>
        </div>

        <div
          className={`lg:hidden absolute top-full left-0 right-0 z-50 grid transition-all duration-300 ease-in-out overflow-hidden ${
            mobileMenuOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 pointer-events-none"
          }`}
        >
          <div className="overflow-hidden">
            <div className="bg-white border-t border-slate-100 rounded-b-2xl px-4 sm:px-6 py-4 flex flex-col gap-2.5 shadow-2xl max-h-[80vh] overflow-y-auto">
              {navItems.map((item) => {
                const active = isItemActive(item);

                if (item?.has_subcategory) {
                  const isMobileOpen = mobileActiveDropdown === item?.title;
                  return (
                    <div key={item?.title} className="py-1">
                      <div className="flex items-center justify-between">
                        {item?.url ? (
                          <Link
                            href={item.url}
                            onClick={() => setMobileMenuOpen(false)}
                            className={`text-xs font-bold uppercase tracking-wider block ${
                              active
                                ? "text-[#1b1969] border-b-2 border-amber-400 pb-0.5"
                                : "text-slate-600 hover:text-[#1b1969]"
                            }`}
                          >
                            {item?.title}
                          </Link>
                        ) : (
                          <span
                            className={`text-xs font-bold uppercase tracking-wider ${
                              active ? "text-[#1b1969]" : "text-slate-600"
                            }`}
                          >
                            {item?.title}
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => setMobileActiveDropdown(isMobileOpen ? null : item?.title)}
                          className="p-1 text-slate-500 hover:text-[#1b1969]"
                        >
                          <ChevronDownIcon
                            size={16}
                            className={`w-4 h-4 transition-transform duration-300 ${
                              isMobileOpen ? "rotate-180 text-amber-500" : ""
                            }`}
                          />
                        </button>
                      </div>

                      <div
                        className={`grid transition-all duration-300 ease-in-out overflow-hidden ${
                          isMobileOpen ? "grid-rows-[1fr] opacity-100 mt-2" : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          {(() => {
                            const subs = Array.isArray(item?.subcategories) ? item.subcategories : [];
                            const hasGroups =
                              item?.submenu_layout === "mega" ||
                              subs.some((s) => String(s?.group || "").trim());

                            if (hasGroups) {
                              const groups = groupSubcategories(subs);
                              return (
                                <div className="flex flex-col gap-3 pl-3 border-l-2 border-amber-400 pb-2">
                                  {groups.map((grp, grpIdx) => (
                                    <div key={`${grp.name}-${grpIdx}`} className="space-y-1">
                                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                                        {grp.name}
                                      </span>
                                      <div className="flex flex-col gap-1">
                                        {grp.items.map((subItem, subIdx) => {
                                          const subActive = isLinkActive(subItem?.url);
                                          return (
                                            <Link
                                              key={subItem?.id || subItem?.title || subIdx}
                                              href={subItem?.url || "#"}
                                              onClick={() => setMobileMenuOpen(false)}
                                              className={`text-xs font-semibold py-1 transition-colors ${
                                                subActive
                                                  ? "text-amber-600 font-bold"
                                                  : "text-slate-700 hover:text-[#1b1969]"
                                              }`}
                                            >
                                              {subItem?.title}
                                            </Link>
                                          );
                                        })}
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              );
                            }

                            return (
                              <div className="flex flex-col gap-1.5 pl-3 border-l-2 border-amber-400 pb-1">
                                {subs.map((subItem) => {
                                  const subActive = isLinkActive(subItem?.url);
                                  return (
                                    <Link
                                      key={subItem?.title}
                                      href={subItem?.url}
                                      onClick={() => setMobileMenuOpen(false)}
                                      className={`text-xs font-semibold py-1 transition-colors ${
                                        subActive
                                          ? "text-amber-600 font-bold"
                                          : "text-slate-700 hover:text-[#1b1969]"
                                      }`}
                                    >
                                      {subItem?.title}
                                    </Link>
                                  );
                                })}
                              </div>
                            );
                          })()}
                        </div>
                      </div>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item?.title}
                    href={item?.url}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`text-xs sm:text-sm py-1.5 transition-colors ${
                      active
                        ? "text-[#1b1969] font-bold border-l-2 border-amber-400 pl-2"
                        : "font-semibold text-slate-700 hover:text-[#1b1969]"
                    }`}
                  >
                    {item?.title}
                  </Link>
                );
              })}

              {header?.ctaText && header?.ctaLink && (
                <Link
                  href={header.ctaLink}
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-2 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#1b1969] hover:bg-gradient-to-r hover:from-[#f97316] hover:to-[#ffbe18] text-white text-xs font-bold shadow-md transition-all duration-300"
                >
                  <span>{header.ctaText}</span>
                  {header?.ctaIcon && (
                    <RenderIcon name={header.ctaIcon} size={14} className="shrink-0" />
                  )}
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>
      <div
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden="true"
        className={`lg:hidden fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-[2px] transition-opacity duration-300 ${
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />
      {isScrolled && <div className="h-[76px] w-full" aria-hidden="true" />}
    </>
  );
}
