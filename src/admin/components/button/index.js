import React from "react";
import cx from "../../utils/tailwind-merge";

const VARIANTS = {
  primary:
    "bg-gradient-to-r from-[#f97316] via-[#f59e0b] to-[#ffbe18] hover:from-[#1b1969] hover:via-[#1e1c75] hover:to-[#28248c] text-white font-semibold shadow-[0_4px_16px_rgba(249,115,22,0.3)] hover:shadow-[0_6px_22px_rgba(27,25,105,0.45)]  active:translate-y-0 active:scale-95 border border-amber-300/30 hover:border-indigo-400/40",
  solar:
    "bg-gradient-to-r from-[#f97316] via-[#f59e0b] to-[#ffbe18] hover:from-[#1b1969] hover:via-[#1e1c75] hover:to-[#28248c] text-white font-semibold shadow-[0_4px_16px_rgba(249,115,22,0.3)] hover:shadow-[0_6px_22px_rgba(27,25,105,0.45)]  active:translate-y-0 active:scale-95 border border-amber-300/30 hover:border-indigo-400/40",
  gradient:
    "bg-gradient-to-r from-[#f97316] via-[#f59e0b] to-[#ffbe18] hover:from-[#1b1969] hover:via-[#1e1c75] hover:to-[#28248c] text-white font-semibold shadow-[0_4px_16px_rgba(249,115,22,0.3)] hover:shadow-[0_6px_22px_rgba(27,25,105,0.45)]  active:translate-y-0 active:scale-95 border border-amber-300/30 hover:border-indigo-400/40",
  brand:
    "bg-[#1b1969] hover:bg-[#232085] text-white font-semibold shadow-md hover:shadow-[0_4px_22px_rgba(249,115,22,0.4)]  active:translate-y-0 active:scale-95 border border-[#2d2994]/50",
  blue:
    "bg-[#1b1969] hover:bg-[#232085] text-white font-semibold shadow-md hover:shadow-[0_4px_22px_rgba(249,115,22,0.4)]  active:translate-y-0 active:scale-95 border border-[#2d2994]/50",
  secondary:
    "bg-[#0c1033] hover:bg-[#161c55] text-white font-semibold border border-slate-700/60 shadow-sm  active:translate-y-0 active:scale-95",
  outline:
    "bg-transparent border-2 border-slate-300 dark:border-slate-700 hover:border-amber-500 dark:hover:border-amber-400 text-slate-800 dark:text-slate-200 hover:text-amber-500 dark:hover:text-amber-400 hover:bg-amber-500/5 font-semibold  active:translate-y-0 active:scale-95",
  danger:
    "bg-red-600 hover:bg-white text-white hover:text-red-600 border border-red-600 dark:hover:bg-slate-900 dark:hover:text-red-500 dark:hover:border-red-500 font-semibold shadow-sm hover:shadow-md hover:shadow-red-500/20 active:translate-y-0 active:scale-95",
  delete:
    "bg-red-600 hover:bg-white text-white hover:text-red-600 border border-red-600 dark:hover:bg-slate-900 dark:hover:text-red-500 dark:hover:border-red-500 font-semibold shadow-sm hover:shadow-md hover:shadow-red-500/20 active:translate-y-0 active:scale-95",
  success:
    "bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-semibold shadow-sm hover:shadow-emerald-500/25  active:scale-95",
  ghost:
    "bg-transparent hover:bg-slate-100 dark:hover:bg-slate-800/80 text-slate-700 dark:text-slate-300 font-semibold  active:scale-95",
  white:
    "bg-white text-[#1b1969] border border-slate-200 hover:bg-slate-50 shadow-sm font-semibold  active:scale-95",
  light:
    "bg-white text-[#1b1969] border border-slate-200 hover:bg-slate-50 shadow-sm font-semibold  active:scale-95",
};

const SIZES = {
  xs: "px-2.5 py-1 text-[11px] font-bold rounded-lg gap-1.5",
  sm: "px-3 py-1.5 text-xs font-bold rounded-lg gap-2",
  md: "px-3.5 py-2 text-xs sm:text-sm font-bold rounded-lg gap-2.5",
  lg: "px-5 py-2.5 text-sm sm:text-base font-bold rounded-2xl gap-3",
  icon: "p-2 rounded-lg",
};

export default function Button({
  children,
  variant = "primary",
  varient,
  size = "md",
  className = "",
  leftIcon,
  rightIcon,
  loading = false,
  disabled,
  type = "button",
  onClick,
  ...props
}) {
  const activeVariant = varient || variant || "primary";

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={cx(
        "inline-flex items-center justify-center transition-all duration-300 select-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none group",
        VARIANTS[activeVariant] || VARIANTS.primary,
        SIZES[size] || SIZES.md,
        className
      )}
      {...props}
    >
      {loading ? (
        <span className="inline-block w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin shrink-0" />
      ) : (
        leftIcon && (
          <span className="shrink-0 transition-transform duration-300 group-hover:scale-110">
            {leftIcon}
          </span>
        )
      )}
      <span>{children}</span>
      {!loading && rightIcon && (
        <span className="shrink-0 transition-transform duration-300 group-hover:scale-110">
          {rightIcon}
        </span>
      )}
    </button>
  );
}
