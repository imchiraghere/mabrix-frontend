import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  XIcon,
  ExternalLinkIcon,
  RefreshCwIcon,
  SquarePenIcon,
} from "@animateicons/react/lucide";
import { FiMonitor, FiTablet, FiSmartphone } from "react-icons/fi";
import cx from "../../../utils/tailwind-merge";

const VIEWPORTS = [
  { id: "desktop", label: "Desktop", width: "100%", icon: FiMonitor },
  { id: "tablet", label: "Tablet", width: "768px", icon: FiTablet },
  { id: "mobile", label: "Mobile", width: "390px", icon: FiSmartphone },
];

export default function PagePreviewModal({ page, onClose, onEdit }) {
  const [viewport, setViewport] = useState("desktop");
  const [reloadKey, setReloadKey] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const iframeRef = useRef(null);
  const closeTimerRef = useRef(null);

  const handleClose = useCallback(
    (afterClose) => {
      setIsVisible(false);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      closeTimerRef.current = setTimeout(() => {
        onClose();
        if (typeof afterClose === "function") afterClose();
      }, 240);
    },
    [onClose]
  );

  // Trigger smooth entrance on next animation frame & lock background scroll
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      setIsVisible(true);
    });
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(raf);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [handleClose]);

  if (!page) return null;

  const activeViewport = VIEWPORTS.find((v) => v.id === viewport) || VIEWPORTS[0];
  const previewUrl = page.livePath || "/";

  const handleRefresh = () => {
    setIsLoading(true);
    setReloadKey((k) => k + 1);
  };

  return (
    <div
      className={cx(
        "fixed inset-0 z-[100] flex flex-col bg-slate-950/80 backdrop-blur-sm transition-opacity duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
        isVisible ? "opacity-100" : "opacity-0 pointer-events-none"
      )}
      role="dialog"
      aria-modal="true"
      aria-label={`Preview ${page.title}`}
    >
      {/* Top Preview Toolbar */}
      <div
        className={cx(
          "h-[60px] shrink-0 bg-[#0e133e] border-b border-[#1f2762] px-4 flex items-center justify-between gap-3 text-white transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
          isVisible ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"
        )}
      >
        {/* Left: Page info */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold truncate">{page.title}</span>
              <span className="hidden sm:inline-flex text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                Live Preview
              </span>
            </div>
            <span className="text-[11px] text-slate-400 truncate block">
              {previewUrl}
            </span>
          </div>
        </div>

        {/* Center: Viewport Switcher */}
        <div className="hidden md:flex items-center gap-1 bg-white/10 p-1 rounded-xl">
          {VIEWPORTS.map((vp) => {
            const Icon = vp.icon;
            const active = viewport === vp.id;
            return (
              <button
                key={vp.id}
                type="button"
                onClick={() => setViewport(vp.id)}
                className={cx(
                  "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 cursor-pointer",
                  active
                    ? "bg-amber-500 text-slate-950 shadow-sm"
                    : "text-slate-300 hover:text-white hover:bg-white/10"
                )}
                title={`${vp.label} preview`}
              >
                <Icon size={14} />
                <span>{vp.label}</span>
              </button>
            );
          })}
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleRefresh}
            className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            title="Reload Preview"
          >
            <RefreshCwIcon size={16} />
          </button>

          <a
            href={previewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-white/10 hover:bg-white/20 text-white transition-colors"
            title="Open live page in new tab"
          >
            <ExternalLinkIcon size={13} />
            <span>Open Live</span>
          </a>

          {onEdit && (
            <button
              type="button"
              onClick={() => handleClose(() => onEdit(page))}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-gradient-to-r from-[#f97316] via-[#f59e0b] to-[#ffbe18] text-white shadow-md shadow-orange-500/20 hover:opacity-95 transition-opacity cursor-pointer"
            >
              <SquarePenIcon size={13} />
              <span>Edit Page</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => handleClose()}
            className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-300 hover:bg-rose-500/20 hover:text-rose-300 transition-colors cursor-pointer"
            title="Close Preview (Esc)"
          >
            <XIcon size={18} />
          </button>
        </div>
      </div>

      {/* Preview Canvas */}
      <div
        onClick={(e) => {
          if (e.target === e.currentTarget) handleClose();
        }}
        className="flex-1 overflow-auto flex justify-center items-start bg-slate-900/95 p-0 md:p-4"
      >
        <div
          style={{
            width: activeViewport.width,
            maxWidth: "100%",
          }}
          className={cx(
            "relative bg-white transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] h-full min-h-[600px] will-change-transform",
            isVisible
              ? "opacity-100 scale-100 translate-y-0"
              : "opacity-0 scale-[0.96] translate-y-4",
            viewport !== "desktop" && "rounded-2xl overflow-hidden shadow-2xl border-4 border-slate-700"
          )}
        >
          {isLoading && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-slate-900/10 backdrop-blur-[1px] pointer-events-none transition-opacity duration-200">
              <div className="px-4 py-2.5 rounded-xl bg-[#0e133e] text-white text-xs font-bold shadow-xl flex items-center gap-2.5">
                <span className="w-3.5 h-3.5 rounded-full border-2 border-amber-400 border-t-transparent animate-spin" />
                Loading live preview...
              </div>
            </div>
          )}

          <iframe
            ref={iframeRef}
            key={`${previewUrl}-${reloadKey}`}
            src={previewUrl}
            title={`Live preview of ${page.title}`}
            onLoad={() => setIsLoading(false)}
            className="w-full h-full border-0 bg-white"
          />
        </div>
      </div>
    </div>
  );
}
