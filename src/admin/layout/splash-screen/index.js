import React from "react";

export default function SplashScreen({ isVisible, isFading = false }) {
  if (!isVisible) return null;

  return (
    <div
      className={`fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#0c1033] text-white select-none transition-opacity duration-200 ${
        isFading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      role="status"
      aria-label="MABRIX Digital Connect Admin Portal"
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
              id="adminMGrad"
              x1="0"
              y1="0"
              x2="96"
              y2="72"
              gradientUnits="userSpaceOnUse"
            >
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
            stroke="url(#adminMGrad)"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="animate-admin-m-ribbon"
          />
          <circle cx="82" cy="16" r="4.5" fill="#f97316" />
        </svg>

        <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white mt-4">
          MABRIX DIGITAL CONNECT
        </h1>
        <p className="text-xs font-bold text-[#ffbe18] mt-1 uppercase tracking-[0.22em]">
          Admin Portal
        </p>

        <div className="w-48 h-1.5 bg-white/10 rounded-full overflow-hidden mt-6">
          <div className="w-1/2 h-full bg-gradient-to-r from-[#60a5fa] via-[#ffffff] to-[#ffbe18] rounded-full animate-admin-loader-bar" />
        </div>
      </div>
    </div>
  );
}

