import React, { useState, useEffect, useCallback, useRef } from "react";
import { useRouter } from "next/router";
import Sidebar from "../sidebar";
import Navbar from "../navbar";
import cx from "../../utils/tailwind-merge";

const MIN_SIDEBAR_WIDTH = 210;
const MAX_SIDEBAR_WIDTH = 440;
const DEFAULT_SIDEBAR_WIDTH = 264;

export default function MainLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [sidebarWidth, setSidebarWidth] = useState(() => {
    try {
      const saved = localStorage.getItem("raysteeds_sidebar_width");
      const num = saved ? parseInt(saved, 10) : DEFAULT_SIDEBAR_WIDTH;
      return num >= MIN_SIDEBAR_WIDTH && num <= MAX_SIDEBAR_WIDTH ? num : DEFAULT_SIDEBAR_WIDTH;
    } catch {
      return DEFAULT_SIDEBAR_WIDTH;
    }
  });
  const [isResizing, setIsResizing] = useState(false);
  const isResizingRef = useRef(false);

  const startResizing = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsResizing(true);
    isResizingRef.current = true;
    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";
  }, []);

  const stopResizing = useCallback(() => {
    if (isResizingRef.current) {
      setIsResizing(false);
      isResizingRef.current = false;
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    }
  }, []);

  const handleResize = useCallback((e) => {
    if (!isResizingRef.current) return;
    const clientX = e.clientX;
    if (clientX < 140) {
      // If dragged too far left, collapse automatically
      setSidebarCollapsed(true);
      return;
    }
    if (clientX >= 140 && sidebarCollapsed) {
      setSidebarCollapsed(false);
    }
    const clamped = Math.max(MIN_SIDEBAR_WIDTH, Math.min(clientX, MAX_SIDEBAR_WIDTH));
    setSidebarWidth(clamped);
    try {
      localStorage.setItem("raysteeds_sidebar_width", clamped.toString());
    } catch {
      // ignore
    }
  }, [sidebarCollapsed]);

  useEffect(() => {
    window.addEventListener("mousemove", handleResize);
    window.addEventListener("mouseup", stopResizing);
    return () => {
      window.removeEventListener("mousemove", handleResize);
      window.removeEventListener("mouseup", stopResizing);
    };
  }, [handleResize, stopResizing]);

  const router = useRouter();
  const [navLoading, setNavLoading] = useState(false);
  const [navFading, setNavFading] = useState(false);
  const isInitialMount = useRef(true);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    setNavFading(false);
    setNavLoading(true);

    let fadeTimer;
    const holdTimer = setTimeout(() => {
      setNavFading(true);
      fadeTimer = setTimeout(() => {
        setNavLoading(false);
        setNavFading(false);
      }, 180);
    }, 320);

    return () => {
      clearTimeout(holdTimer);
      clearTimeout(fadeTimer);
    };
  }, [router.pathname]);

  const effectiveWidth = sidebarCollapsed ? 78 : sidebarWidth;

  return (
    <div className="min-h-screen bg-[var(--color-background)] font-[Manrope,sans-serif]">
      <Sidebar
        isOpen={sidebarOpen}
        isCollapsed={sidebarCollapsed}
        width={effectiveWidth}
        isResizing={isResizing}
        onStartResize={startResizing}
        onClose={() => setSidebarOpen(false)}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
      />

      <Navbar
        onMenuClick={() => setSidebarOpen(true)}
        sidebarCollapsed={sidebarCollapsed}
        sidebarWidth={effectiveWidth}
        isResizing={isResizing}
      />

      <main
        style={{
          marginLeft: typeof window !== "undefined" && window.innerWidth >= 1024 ? `${effectiveWidth}px` : undefined,
        }}
        className={cx(
          "relative pt-[64px] min-h-screen",
          !isResizing && "transition-[margin] duration-150 ease-out"
        )}
      >
        {navLoading && (
          <div
            style={{
              left: typeof window !== "undefined" && window.innerWidth >= 1024 ? `${effectiveWidth}px` : 0,
            }}
            className={cx(
              "fixed top-[64px] right-0 bottom-0 z-30 flex flex-col items-center justify-center bg-[#0c1033]/95 backdrop-blur-sm text-white select-none transition-opacity duration-200",
              navFading ? "opacity-0 pointer-events-none" : "opacity-100"
            )}
            role="status"
            aria-label="Loading section"
          >
            <svg width="88" height="66" viewBox="0 0 96 72" fill="none" aria-hidden="true">
              <defs>
                <linearGradient id="adminNavMGrad" x1="0" y1="0" x2="96" y2="72" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#60a5fa" />
                  <stop offset="50%" stopColor="#ffffff" />
                  <stop offset="100%" stopColor="#ffbe18" />
                </linearGradient>
              </defs>
              <path
                d="M14 58 L26 16 L48 44 L70 16 L82 58"
                stroke="rgba(255,255,255,0.14)"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M14 58 L26 16 L48 44 L70 16 L82 58"
                stroke="url(#adminNavMGrad)"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="animate-admin-m-ribbon"
              />
              <circle cx="82" cy="16" r="4.5" fill="#f97316" />
            </svg>
            <div className="text-sm font-extrabold tracking-tight text-white mt-3">
              MABRIX DIGITAL CONNECT
            </div>
            <div className="text-[11px] font-bold text-[#ffbe18] uppercase tracking-[0.2em] mt-0.5">
              Loading Section...
            </div>
            <div className="w-40 h-1 bg-white/10 rounded-full overflow-hidden mt-4">
              <div className="w-1/2 h-full bg-gradient-to-r from-[#60a5fa] via-[#ffffff] to-[#ffbe18] rounded-full animate-admin-loader-bar" />
            </div>
          </div>
        )}
        <div className="p-3 sm:p-5 lg:p-6 flex flex-col gap-4 sm:gap-6 max-w-[1600px] mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
