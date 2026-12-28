import React, { useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import {
  XIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  LockIcon,
} from "@animateicons/react/lucide";
import cx from "../../utils/tailwind-merge";
import { MENU_CATEGORIES } from "./helpers";
import { useStore } from "../../utils/context";
import { checkModulePermission } from "../../utils/permissions";

const SidebarNavItem = ({ item, isActive, isCollapsed, onClose, currentUser }) => {
  const iconRef = useRef(null);
  const IconComp = item.icon;

  const pathKey = item.path.replace(/^\/admin\/?/, "").replace(/^\//, "") || "home";
  const isProfile =
    pathKey === "profile" ||
    pathKey === "pages" ||
    pathKey === "dashboard" ||
    pathKey === "media" ||
    pathKey === "header" ||
    pathKey === "footer" ||
    pathKey === "popups";
  const perm = isProfile ? "edit" : checkModulePermission(currentUser, pathKey);
  const isRestricted = perm === "none";
  const isViewOnly = perm === "view";

  if (isRestricted) {
    return (
      <div
        className={cx(
          "w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[12.5px] font-semibold text-slate-500/80 transition-all duration-150 whitespace-nowrap cursor-not-allowed select-none opacity-60",
          !isCollapsed && "overflow-hidden",
          isCollapsed && "justify-center px-0"
        )}
        title={`Restricted Access for ${currentUser?.role || "your role"}`}
      >
        <span className="flex items-center shrink-0">
          <IconComp size={16} className="grayscale" />
        </span>
        {!isCollapsed && (
          <>
            <span className="truncate">{item.label}</span>
            <span className="ml-auto inline-flex items-center gap-1 text-[9px] font-bold px-1.5 py-0.5 rounded-md bg-slate-800 text-slate-400 border border-slate-700">
              <LockIcon size={9} />
              Locked
            </span>
          </>
        )}
      </div>
    );
  }

  return (
    <Link
      href={item.path}
      onClick={onClose}
      onMouseEnter={() => iconRef.current?.startAnimation?.()}
      onMouseLeave={() => iconRef.current?.stopAnimation?.()}
      className={cx(
        "w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[12.5px] font-semibold transition-all duration-150 whitespace-nowrap group relative",
        !isCollapsed && "overflow-hidden",
        isActive
          ? "bg-gradient-to-r from-[#f97316] via-[#f59e0b] to-[#ffbe18] text-white font-extrabold shadow-md shadow-orange-500/25"
          : "text-[#dbe1f5] hover:bg-white/10 hover:text-white",
        isCollapsed && "justify-center px-0"
      )}
      title={isCollapsed ? item.label : undefined}
    >
      <span className="flex items-center shrink-0">
        <IconComp ref={iconRef} size={16} />
      </span>
      {!isCollapsed && <span className="font-bold">{item.label}</span>}

      {!isCollapsed && isViewOnly && (
        <span
          className={cx(
            "ml-auto text-[9px] font-bold px-1.5 py-0.5 rounded-md shrink-0 uppercase tracking-wider",
            isActive
              ? "bg-black/20 text-white border border-white/30"
              : "bg-blue-500/15 text-blue-300 border border-blue-500/30"
          )}
        >
          View
        </span>
      )}

      {!isCollapsed && !isViewOnly && item.badgeKey && (
        <span
          className={cx(
            "ml-auto text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0",
            isActive
              ? "bg-black/20 text-white border border-white/30"
              : "bg-amber-500/20 text-amber-300 border border-amber-500/30"
          )}
        >
          Active
        </span>
      )}
    </Link>
  );
};

export default function Sidebar({
  isOpen,
  isCollapsed,
  width = 264,
  isResizing = false,
  onStartResize,
  onClose,
  onToggleCollapse,
}) {
  const router = useRouter();
  const { currentUser } = useStore();

  const currentWidth = isCollapsed ? 78 : width;

  return (
    <>
      {/* Smooth fading backdrop for mobile */}
      <div
        className={cx(
          "fixed inset-0 bg-slate-950/70 backdrop-blur-xs z-40 lg:hidden transition-opacity duration-300 ease-in-out",
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        onClick={onClose}
      />

      <aside
        style={{
          width: typeof window !== "undefined" && window.innerWidth >= 1024 ? `${currentWidth}px` : undefined,
        }}
        className={cx(
          "fixed top-0 bottom-0 left-0 z-50 bg-[#0e133e] border-r border-[#1f2762] flex flex-col select-none shadow-2xl",
          "w-[280px] max-w-[85vw] lg:w-auto",
          "transition-transform duration-300 ease-in-out",
          !isResizing && "lg:transition-[width,transform] duration-200 ease-out",
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        {/* Right Border Drag Handle */}
        {!isCollapsed && onStartResize && (
          <div
            onMouseDown={onStartResize}
            className="hidden lg:flex absolute top-0 bottom-0 -right-2.5 w-5 z-50 cursor-col-resize group items-center justify-center select-none"
            title="Drag to resize sidebar"
          >
            {/* Vertical separation active border glow */}
            <div
              className={cx(
                "absolute inset-y-0 right-[9px] w-[2px] transition-colors pointer-events-none",
                isResizing
                  ? "bg-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.8)]"
                  : "bg-transparent group-hover:bg-amber-400/50"
              )}
            />

            {/* Grip visual matching user screenshot: 4 horizontal grip lines */}
            <div
              className={cx(
                "w-4 py-2 rounded-md bg-[#10173e] border border-[#273377] flex flex-col items-center justify-center gap-[3px] transition-all shadow-lg",
                isResizing
                  ? "bg-amber-500/20 border-amber-400 scale-110 shadow-amber-500/30"
                  : "group-hover:bg-[#192257] group-hover:border-amber-400/70"
              )}
            >
              <span className="w-2.5 h-[2px] bg-slate-400 group-hover:bg-amber-300 rounded-full transition-colors" />
              <span className="w-2.5 h-[2px] bg-slate-400 group-hover:bg-amber-300 rounded-full transition-colors" />
              <span className="w-2.5 h-[2px] bg-slate-400 group-hover:bg-amber-300 rounded-full transition-colors" />
              <span className="w-2.5 h-[2px] bg-slate-400 group-hover:bg-amber-300 rounded-full transition-colors" />
            </div>

            {/* Tooltip on hover matching screenshot */}
            <div className="absolute left-6 px-3 py-1.5 bg-[#181d28]/95 backdrop-blur-sm text-white text-[12px] font-medium rounded-lg shadow-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-slate-700/80 z-50">
              Drag to resize sidebar
            </div>
          </div>
        )}

        <div className="h-[64px] px-4 flex items-center justify-between border-b border-[#1e2663] shrink-0">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="w-9 h-9 rounded-xl bg-white p-1 shrink-0 flex items-center justify-center shadow-md">
              <img
                src="/assets/images/logo/mabrix-logo.png"
                alt="MABRIX"
                className="w-full h-full object-contain"
              />
            </div>
            {!isCollapsed && (
              <div className="flex flex-col overflow-hidden">
                <span className="text-sm font-bold text-white tracking-wider truncate">
                  MABRIX
                </span>
                <span className="text-[10px] font-bold text-amber-400 tracking-wider uppercase">
                  Admin Portal
                </span>
              </div>
            )}
          </div>

          <button
            onClick={onClose}
            className="lg:hidden w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10"
          >
            <XIcon size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto sidebar-scroll px-2.5 py-2.5 space-y-3">
          {MENU_CATEGORIES?.map((cat) => (
            <div key={cat.category} className="space-y-0.5">
              {!isCollapsed && (
                <div className="px-2.5 pb-0.5 text-[8.5px] font-bold tracking-wider text-[#8b96c9] uppercase">
                  {cat?.category}
                </div>
              )}
              {cat?.items?.map((item) => {
                const isActive = router?.pathname?.startsWith(item?.path);
                return (
                  <SidebarNavItem
                    key={item?.path}
                    item={item}
                    isActive={isActive}
                    isCollapsed={isCollapsed}
                    onClose={onClose}
                    currentUser={currentUser}
                  />
                );
              })}
            </div>
          ))}
        </div>

        <div className="p-2.5 border-t border-[#1e2663] shrink-0 flex items-center justify-between">
          {!isCollapsed && (
            <div className="flex items-center gap-2 px-2">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <div className="flex flex-col">
                <span className="text-[11px] font-bold text-slate-200 truncate max-w-[130px]">
                  {currentUser?.name || "Admin"}
                </span>
                <span className="text-[9px] font-bold text-amber-400 uppercase tracking-wider">
                  {currentUser?.role?.replace("_", " ") || "Super Admin"}
                </span>
              </div>
            </div>
          )}
          <button
            onClick={onToggleCollapse}
            className="hidden lg:flex w-8 h-8 rounded-lg items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-colors ml-auto"
            title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
          >
            {isCollapsed ? (
              <ChevronRightIcon size={16} />
            ) : (
              <ChevronLeftIcon size={16} />
            )}
          </button>
        </div>
      </aside>
    </>
  );
}
