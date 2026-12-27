import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { useSettings } from "@/utils/settings-context";

export default function PageLoader() {
  const router = useRouter();
  const { header } = useSettings();
  const [loading, setLoading] = useState(true);
  const [fading, setFading] = useState(false);

  // Show smoothly on initial page load / browser refresh, then fade out once ready
  useEffect(() => {
    let fadeTimer;
    let hideTimer;

    const finishInitialLoad = () => {
      fadeTimer = setTimeout(() => {
        setFading(true);
        hideTimer = setTimeout(() => {
          setLoading(false);
          setFading(false);
        }, 250);
      }, 500);
    };

    if (document.readyState === "complete") {
      finishInitialLoad();
    } else {
      window.addEventListener("load", finishInitialLoad, { once: true });
    }

    return () => {
      window.removeEventListener("load", finishInitialLoad);
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  // Also show during Next.js route navigation
  useEffect(() => {
    const handleStart = (_url, { shallow } = {}) => {
      if (!shallow) {
        setFading(false);
        setLoading(true);
      }
    };

    const handleDone = () => {
      setFading(true);
      setTimeout(() => {
        setLoading(false);
        setFading(false);
      }, 200);
    };

    router.events.on("routeChangeStart", handleStart);
    router.events.on("routeChangeComplete", handleDone);
    router.events.on("routeChangeError", handleDone);

    return () => {
      router.events.off("routeChangeStart", handleStart);
      router.events.off("routeChangeComplete", handleDone);
      router.events.off("routeChangeError", handleDone);
    };
  }, [router]);

  if (!loading) return null;

  return (
    <div
      className={`fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-white select-none transition-opacity duration-250 ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      aria-label={header?.logo_title || "MABRIX Digital Connect"}
      role="status"
    >
      <div className="flex flex-col items-center justify-center text-center p-6 max-w-sm w-full">
        <svg
          width="104"
          height="78"
          viewBox="0 0 96 72"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="mabrixLoaderGrad"
              x1="0"
              y1="0"
              x2="96"
              y2="72"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#1b1969" />
              <stop offset="50%" stopColor="#2563eb" />
              <stop offset="100%" stopColor="#ffbe18" />
            </linearGradient>
          </defs>
          <path
            d="M14 58 L26 16 L48 44 L70 16 L82 58"
            stroke="#e2e8f0"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 58 L26 16 L48 44 L70 16 L82 58"
            stroke="url(#mabrixLoaderGrad)"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="animate-m-ribbon"
          />
          <circle cx="82" cy="16" r="4.5" fill="#f97316" />
        </svg>

        <div className="mt-4 flex flex-col items-center">
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#1b1969]">
            {header?.logo_title || "MABRIX"}
          </h2>
          <p className="text-xs font-bold tracking-[0.22em] text-[#2563eb] mt-0.5">
            {header?.logo_desc || "DIGITAL CONNECT"}
          </p>
        </div>

        <div className="w-52 sm:w-60 mt-6 flex flex-col items-center gap-2">
          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden shadow-inner relative">
            <div className="h-full bg-gradient-to-r from-[#1b1969] via-[#2563eb] to-[#ffbe18] rounded-full animate-loader-progress" />
          </div>
          <p className="text-[11px] font-semibold text-slate-400 tracking-wider">
            {header?.loadingText || "Loading MABRIX Digital Connect..."}
          </p>
        </div>
      </div>
    </div>
  );
}
