import React from "react";
import cx from "../../utils/tailwind-merge";

const SectionHeading = ({
  tag_title,
  title_dark,
  title_light,
  desc,
  align = "center",
  className = "",
  tagClassName = "",
  titleClassName = "",
  descClassName = "",
  children,
}) => {
  if (!tag_title && !title_dark && !title_light && !desc && !children) {
    return null;
  }

  const isCenter = align === "center";
  const isRight = align === "right";

  return (
    <div
      className={cx(
        "space-y-1",
        isCenter ? "text-center " : isRight ? "text-right ml-auto" : "text-left",
        className,
      )}
    >
      {tag_title && (
        <div>
          <span
            className={cx(
              "inline-flex items-center text-[11px] font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/20",
              tagClassName,
            )}
          >
            {tag_title}
          </span>
        </div>
      )}

      {(title_dark || title_light) && (
        <h3
          className={cx(
            "text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight leading-snug",
            titleClassName,
          )}
        >
          {title_dark && <span>{title_dark} </span>}
          {title_light && <span className="text-amber-500">{title_light}</span>}
        </h3>
      )}

      {desc && (
        <p
          className={cx(
            "text-xs text-slate-700 dark:text-slate-300 font-semibold leading-relaxed",
            descClassName,
          )}
        >
          {desc}
        </p>
      )}

      {children}
    </div>
  );
};

export default SectionHeading;
