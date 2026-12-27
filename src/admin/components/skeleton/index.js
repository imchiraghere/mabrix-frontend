import React from "react";
import cx from "../../utils/tailwind-merge";
import { ImageIcon } from "@animateicons/react/lucide";

export const Skeleton = ({ className = "", style, ...props }) => (
  <div
    className={cx(
      "animate-pulse bg-slate-200/80 dark:bg-slate-800/80 rounded-md",
      className
    )}
    style={style}
    {...props}
  />
);

export const MediaCardSkeleton = ({
  height = "h-28 sm:h-36",
  hasFooter = true,
  className = "",
}) => (
  <div
    className={cx(
      "group bg-white dark:bg-[#101438] border border-slate-200/90 dark:border-slate-800/90 rounded-2xl overflow-hidden shadow-2xs flex flex-col justify-between animate-fade-in",
      className
    )}
  >
    <div>
      {/* Media thumbnail area */}
      <div
        className={cx(
          "w-full bg-slate-200 dark:bg-slate-800/90 animate-pulse relative flex items-center justify-center overflow-hidden",
          height
        )}
      >
        <ImageIcon size={22} className="text-slate-400/30 shrink-0" />
        {/* Tag placeholder */}
        <div className="absolute top-2 right-2 h-4 w-12 rounded-full bg-slate-300 dark:bg-slate-700/60 animate-pulse" />
      </div>

      {/* Info title & subtitle */}
      <div className="p-2.5 sm:p-3 space-y-2">
        <div className="h-3.5 w-3/4 rounded-md bg-slate-200 dark:bg-slate-700/80 animate-pulse" />
        <div className="h-2.5 w-1/2 rounded bg-slate-100 dark:bg-slate-800/60 animate-pulse" />
      </div>
    </div>

    {/* Footer actions */}
    {hasFooter && (
      <div className="p-2 pt-1 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
        <div className="h-3 w-8 rounded bg-slate-100 dark:bg-slate-800 animate-pulse" />
        <div className="flex items-center gap-1.5">
          <div className="w-5 h-5 rounded-md bg-slate-200 dark:bg-slate-800 animate-pulse" />
          <div className="w-5 h-5 rounded-md bg-slate-200 dark:bg-slate-800 animate-pulse" />
        </div>
      </div>
    )}
  </div>
);

export const MediaGridSkeleton = ({
  count = 8,
  cols = "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3",
  cardHeight,
  className = "",
}) => (
  <div className={cx(cols, className)}>
    {Array.from({ length: count }).map((_, idx) => (
      <MediaCardSkeleton key={idx} height={cardHeight} />
    ))}
  </div>
);

export const AccordionSkeleton = ({
  index,
  isOpen = false,
  bodyType = "cards", // "cards" | "text" | "banner"
  bodyCount = 5,
  children,
  className = "",
}) => (
  <div
    className={cx(
      "bg-white dark:bg-[#0c102b] border border-slate-300 dark:border-slate-800 rounded-xl overflow-hidden shadow-xs",
      className
    )}
  >
    {/* Accordion header */}
    <div className="p-3 sm:p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 bg-slate-50/80 dark:bg-[#101438]/70 border-b border-slate-100 dark:border-slate-800/80">
      <div className="flex items-start sm:items-center gap-3 sm:gap-3.5 flex-1">
        {/* Index badge */}
        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-slate-200 dark:bg-slate-800 animate-pulse flex items-center justify-center shrink-0">
          {index !== undefined && (
            <span className="text-xs font-bold text-slate-400/50">
              {typeof index === "number" ? String(index).padStart(2, "0") : index}
            </span>
          )}
        </div>

        {/* Title and subtitle */}
        <div className="flex-1 min-w-0 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <div className="h-4 w-40 sm:w-56 rounded-md bg-slate-200 dark:bg-slate-700/80 animate-pulse" />
            <div className="h-4 w-14 rounded-full bg-slate-200/70 dark:bg-slate-800/80 animate-pulse" />
          </div>
          <div className="h-3 w-56 sm:w-80 rounded bg-slate-100 dark:bg-slate-800/60 animate-pulse" />
        </div>
      </div>

      {/* Right controls */}
      <div className="flex items-center justify-between sm:justify-end gap-2.5 shrink-0">
        <div className="h-5 w-9 rounded-full bg-slate-200 dark:bg-slate-800 animate-pulse" />
        <div className="h-7 w-24 rounded-lg bg-slate-200 dark:bg-slate-800 animate-pulse hidden sm:block" />
        <div className="w-7 h-7 rounded-lg bg-slate-200 dark:bg-slate-800 animate-pulse" />
      </div>
    </div>

    {/* Accordion body (when open) */}
    {isOpen && (
      <div className="p-3 sm:p-3 bg-slate-100/50 dark:bg-[#070a1f]">
        <div className="rounded-2xl overflow-hidden border border-slate-200/90 dark:border-slate-800 shadow-xs p-3.5 sm:p-4 bg-white dark:bg-[#0c102c]">
          {children ? (
            children
          ) : bodyType === "cards" ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3">
                <div className="h-8 w-44 rounded-lg bg-slate-200 dark:bg-slate-800 animate-pulse" />
                <div className="h-8 w-28 rounded-lg bg-slate-200 dark:bg-slate-800 animate-pulse" />
              </div>
              <MediaGridSkeleton count={bodyCount} />
            </div>
          ) : bodyType === "banner" ? (
            <div className="space-y-4">
              <div className="h-40 sm:h-52 w-full rounded-xl bg-slate-200 dark:bg-slate-800 animate-pulse flex items-center justify-center">
                <ImageIcon size={32} className="text-slate-400/30" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="h-10 rounded-lg bg-slate-200/80 dark:bg-slate-800/80 animate-pulse" />
                <div className="h-10 rounded-lg bg-slate-200/80 dark:bg-slate-800/80 animate-pulse" />
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="h-4 w-1/3 rounded bg-slate-200 dark:bg-slate-800 animate-pulse" />
              <div className="h-10 w-full rounded-lg bg-slate-200/80 dark:bg-slate-800/80 animate-pulse" />
              <div className="h-10 w-full rounded-lg bg-slate-200/80 dark:bg-slate-800/80 animate-pulse" />
            </div>
          )}
        </div>
      </div>
    )}
  </div>
);

export const AccordionListSkeleton = ({
  count = 4,
  openIndex = 0,
  bodyType = "cards",
  bodyCount = 5,
  className = "",
}) => (
  <div className={cx("space-y-3", className)}>
    {Array.from({ length: count }).map((_, idx) => (
      <AccordionSkeleton
        key={idx}
        index={idx + 1}
        isOpen={idx === openIndex}
        bodyType={bodyType}
        bodyCount={bodyCount}
      />
    ))}
  </div>
);

export default AccordionListSkeleton;

