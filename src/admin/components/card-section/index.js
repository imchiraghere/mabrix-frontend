import React from "react";
import cx from "../../utils/tailwind-merge";

export default function CardSection({
  title,
  subtitle,
  rightElement,
  children,
  className = "",
  headerClassName = "",
  bodyClassName = "",
}) {
  return (
    <div
      className={cx(
        "bg-white dark:bg-[#10163a] border border-slate-200/90 dark:border-[#1e2663] rounded-2xl shadow-xs transition-all overflow-hidden",
        className
      )}
    >
      {(title || rightElement) && (
        <div
          className={cx(
            "px-3.5 sm:px-5 py-3 sm:py-4 border-b border-slate-100 dark:border-[#1a2254] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4",
            headerClassName
          )}
        >
          <div>
            {title && (
              <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white tracking-tight">
                {title}
              </h3>
            )}
            {subtitle && (
              <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {subtitle}
              </p>
            )}
          </div>
          {rightElement && <div className="w-full sm:w-auto">{rightElement}</div>}
        </div>
      )}
      <div className={cx("p-3.5 sm:p-5", bodyClassName)}>{children}</div>
    </div>
  );
}
