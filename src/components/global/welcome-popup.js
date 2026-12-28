import React, { useEffect, useState, useCallback, useRef } from "react";
import { useRouter } from "next/router";
import { getPublicPopups } from "@/api/popups";
import PopupDesignRenderer from "./popup-designs";

const STORAGE_PREFIX = "mabrix_popup_seen_";
const ONE_DAY_MS = 24 * 60 * 60 * 1000;

function normalizePath(value = "") {
  const clean = String(value || "").trim().split("?")[0].split("#")[0];
  if (!clean) return "/";
  if (clean === "/") return "/";
  return clean.startsWith("/") ? clean.replace(/\/+$/, "") : `/${clean.replace(/\/+$/, "")}`;
}

function canShowByFrequency(popup) {
  if (typeof window === "undefined") return false;
  const id = popup?.id || popup?._id;
  if (!id) return false;
  const freq = popup.frequency || "once_per_session";
  const key = `${STORAGE_PREFIX}${id}`;

  try {
    if (freq === "always") return true;
    if (freq === "once_per_session") {
      return sessionStorage.getItem(key) !== "1";
    }
    if (freq === "once_per_day") {
      const ts = Number(localStorage.getItem(key) || "0");
      return !ts || Date.now() - ts > ONE_DAY_MS;
    }
    if (freq === "once_ever") {
      return localStorage.getItem(key) !== "1";
    }
  } catch {
    return true;
  }
  return true;
}

function markSeen(popup) {
  if (typeof window === "undefined") return;
  const id = popup?.id || popup?._id;
  if (!id) return;
  const freq = popup.frequency || "once_per_session";
  const key = `${STORAGE_PREFIX}${id}`;

  try {
    if (freq === "once_per_session") {
      sessionStorage.setItem(key, "1");
    } else if (freq === "once_per_day") {
      localStorage.setItem(key, String(Date.now()));
    } else if (freq === "once_ever") {
      localStorage.setItem(key, "1");
    }
  } catch {
    // ignore storage errors
  }
}

function canShowOnDevice(popup) {
  if (typeof window === "undefined") return true;
  const isMobile = window.innerWidth < 768;
  if (isMobile && popup.show_on_mobile === false) return false;
  if (!isMobile && popup.show_on_desktop === false) return false;
  return true;
}

export default function WelcomePopup() {
  const router = useRouter();
  const [activePopup, setActivePopup] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const timerRef = useRef(null);
  const shownInSessionRef = useRef(new Set());

  const currentPath = normalizePath(router.asPath || router.pathname || "/");

  const closePopup = useCallback(() => {
    setIsVisible(false);
    setTimeout(() => {
      setActivePopup((prev) => {
        if (prev) markSeen(prev);
        return null;
      });
    }, 180);
  }, []);

  const handleNavigate = useCallback(
    (url, openNewTab = false) => {
      if (!url) return;
      if (activePopup) markSeen(activePopup);
      setIsVisible(false);
      setActivePopup(null);

      const trimmed = String(url).trim();
      const isExternal = /^(https?:\/\/|mailto:|tel:)/i.test(trimmed);

      if (isExternal || openNewTab) {
        if (typeof window !== "undefined") {
          window.open(trimmed, openNewTab ? "_blank" : "_self", "noopener,noreferrer");
        }
        return;
      }

      const target = trimmed.startsWith("/") || trimmed.startsWith("#") ? trimmed : `/${trimmed}`;
      router.push(target);
    },
    [activePopup, router],
  );

  // Fetch matching popups for current page
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (currentPath.startsWith("/admin")) {
      setActivePopup(null);
      setIsVisible(false);
      return;
    }

    let cancelled = false;
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    getPublicPopups({ path: currentPath })
      .then((res) => {
        if (cancelled) return;
        const rows = Array.isArray(res?.rows) ? res.rows : Array.isArray(res?.data) ? res.data : [];
        const match = rows.find((item) => {
          const id = item?.id || item?._id;
          if (!id) return false;
          if (item.frequency === "always" && shownInSessionRef.current.has(`${id}:${currentPath}`)) {
            return false;
          }
          return canShowOnDevice(item) && canShowByFrequency(item);
        });

        if (!match) {
          setActivePopup(null);
          setIsVisible(false);
          return;
        }

        const delay = Math.max(0, Math.min(30000, Number(match.delay_ms ?? 800)));
        timerRef.current = setTimeout(() => {
          if (cancelled) return;
          const id = match.id || match._id;
          if (id) shownInSessionRef.current.add(`${id}:${currentPath}`);
          setActivePopup(match);
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              if (!cancelled) setIsVisible(true);
            });
          });
        }, delay);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [currentPath]);

  // Body scroll lock & Escape key handler
  useEffect(() => {
    if (!activePopup) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape" && activePopup.dismiss_on_esc !== false) {
        closePopup();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activePopup, closePopup]);

  if (!activePopup || currentPath.startsWith("/admin")) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={activePopup.headline || activePopup.title || "Special Offer"}
      onClick={() => {
        if (activePopup.dismiss_on_backdrop !== false) {
          closePopup();
        }
      }}
      className={`fixed inset-0 z-[9990] flex items-center justify-center p-4 sm:p-6 overflow-y-auto transition-all duration-200 ease-out ${
        isVisible
          ? "bg-slate-950/65 backdrop-blur-sm opacity-100"
          : "bg-slate-950/0 backdrop-blur-none opacity-0 pointer-events-none"
      }`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full flex items-center justify-center my-auto transition-all duration-300 ease-out ${
          isVisible ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 translate-y-4"
        }`}
      >
        <PopupDesignRenderer
          popup={activePopup}
          onClose={closePopup}
          onNavigate={handleNavigate}
        />
      </div>
    </div>
  );
}
