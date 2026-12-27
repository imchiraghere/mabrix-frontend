import React from "react";
import { useRouter } from "next/router";
import { WEBSITE_URL } from "../../utils/constant";
import {
  MenuIcon,
  SunIcon,
  MoonIcon,
  LogOutIcon,
  ExternalLinkIcon,
} from "@animateicons/react/lucide";
import cx from "../../utils/tailwind-merge";
import { useStore } from "../../utils/context";
import { ROLE_PRESETS } from "../../utils/permissions";

export default function Navbar({ onMenuClick, sidebarWidth = 264, isResizing = false }) {
  const router = useRouter();
  const {
    currentUser,
    darkMode,
    toggleDarkMode,
    handleLogout,
  } = useStore();

  const getBreadcrumbTitle = () => {
    const path = router.pathname.replace(/^\/admin\/?/, "").replace(/^\//, "");
    if (!path || path === "home") return "Home Page CMS";
    if (path === "dashboard") return "Dashboard";
    if (path === "pages") return "All Pages";
    if (path === "media") return "Media & File Gallery";
    if (path === "profile") return "Admin Profile & Permissions";
    if (path === "about-us") return "About Us CMS";
    if (path === "contact-us") return "Contact Us CMS";
    if (path === "products") return "Products & Services";
    if (path === "schemes") return "Industries & Solutions";
    if (path === "header") return "Header & Navigation";
    if (path === "footer") return "Footer & Brand Directory";
    if (path === "settings") return "Settings";
    return path.charAt(0).toUpperCase() + path.slice(1);
  };

  const currentRoleConfig = ROLE_PRESETS[currentUser?.role] || ROLE_PRESETS.SUPER_ADMIN;

  return (
    <header
      style={{
        left: typeof window !== "undefined" && window.innerWidth >= 1024 ? `${sidebarWidth}px` : 0,
      }}
      className={cx(
        "fixed top-0 right-0 h-[64px] bg-white dark:bg-[#0d1238] border-b border-slate-200/80 dark:border-[#1a2254] z-30 flex items-center justify-between px-3 sm:px-6",
        !isResizing && "transition-[left] duration-150 ease-out",
      )}
    >
      {/* Left: Mobile Toggle & Breadcrumb */}
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        <button
          onClick={onMenuClick}
          aria-label="Open navigation drawer"
          className="lg:hidden w-9 h-9 rounded-xl flex items-center justify-center text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 dark:text-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 active:scale-95 transition-all cursor-pointer shrink-0"
        >
          <MenuIcon size={19} />
        </button>

        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 overflow-hidden">
          <span className="text-xs font-bold text-amber-500 uppercase tracking-wider hidden md:inline shrink-0">
            MABRIX /
          </span>
          <span className="text-xs sm:text-sm md:text-base font-bold text-[#0c1033] dark:text-white capitalize truncate">
            {getBreadcrumbTitle()}
          </span>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
        {/* Live Website Link */}
        <a
          href={WEBSITE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 hover:bg-amber-100 transition-colors"
        >
          <span>Live Site</span>
          <ExternalLinkIcon size={12} />
        </a>

        {/* Dark Mode Toggle */}
        <button
          onClick={toggleDarkMode}
          className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {darkMode ? <SunIcon size={18} className="text-amber-400" /> : <MoonIcon size={18} />}
        </button>

        <div className="h-5 w-[1px] bg-slate-200 dark:bg-slate-700 mx-0.5 sm:mx-1" />

        {/* User Profile Quick Link */}
        <div
          onClick={() => router.push("/admin/profile")}
          className="flex items-center gap-2 pl-1 cursor-pointer group"
          title="Open Admin Profile & Access Matrix"
        >
          {currentUser?.avatar ? (
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-8 h-8 rounded-full object-cover border border-amber-500/40 shrink-0 group-hover:ring-2 group-hover:ring-amber-500/50 transition-all"
            />
          ) : (
            <div className="w-8 h-8 rounded-full bg-amber-500 text-slate-950 font-black text-xs flex items-center justify-center shadow-xs shrink-0 group-hover:scale-105 transition-transform">
              {currentUser?.name?.[0] || "A"}
            </div>
          )}

          <div className="hidden sm:flex flex-col text-left">
            <span className="text-xs font-bold text-slate-800 dark:text-white leading-tight group-hover:text-amber-500 transition-colors">
              {currentUser?.name || "Admin Officer"}
            </span>
            <span className="text-[10px] font-semibold text-slate-400 truncate max-w-[110px]">
              {currentUser?.designation || currentRoleConfig.label}
            </span>
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer"
          title="Log Out"
        >
          <LogOutIcon size={16} />
        </button>
      </div>
    </header>
  );
}
