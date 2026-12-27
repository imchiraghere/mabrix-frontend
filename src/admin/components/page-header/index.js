import React from "react";
import cx from "../../utils/tailwind-merge";

export default function PageHeader({
  title,
  description,
  rightActions,
  className = "",
}) {
  return (
    <div
      className={cx(
        "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-2",
        className
      )}
    >
      <div>
        <h1 className="text-sm sm:text-base md:text-lg font-bold text-[#0c1033] dark:text-white leading-tight">
          {title}
        </h1>
        {description && (
          <p className="text-[11px] sm:text-xs md:text-sm font-semibold text-slate-500 dark:text-slate-400 mt-0.5">
            {description}
          </p>
        )}
      </div>
      {rightActions && (
        <div className="flex items-center gap-2 flex-wrap shrink-0 w-full sm:w-auto">{rightActions}</div>
      )}
    </div>
  );
}
