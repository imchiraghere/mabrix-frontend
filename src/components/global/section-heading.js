import React from "react";
import Tag from "./tag";

const SectionHeading = ({
  tag_title,
  title,
  title_dark,
  title_light,
  desc,
  icon,
  color,
  data,
  children,
  className = "",
  titleClassName = "",
  descClassName = "",
  tagClassName = "",
  align = "left",
  mb,
  ...props
}) => {
  const displayTag = tag_title ?? data?.tag_title;
  const displayTitleDark = title_dark ?? title ?? data?.title_dark ?? data?.title;
  const displayTitleLight = title_light ?? data?.title_light;
  const displayDesc = desc ?? data?.desc;
  const displayIcon = icon ?? data?.icon;
  const displayColor = color ?? data?.color;

  if (!displayTag && !displayTitleDark && !displayTitleLight && !displayDesc && !children) {
    return null;
  }

  const isCenter = align === "center";
  const isRight = align === "right";
  const alignClass = isCenter
    ? "items-center text-center mx-auto"
    : isRight
      ? "items-end text-right ml-auto"
      : "items-start text-left";

  const hasCustomMargin = mb !== undefined || /\b(mb-|my-|m-)\S*/.test(className);
  const marginClass =
    mb !== undefined
      ? mb
      : hasCustomMargin
        ? ""
        : displayDesc
          ? "mb-5 lg:mb-10"
          : "mb-5 lg:mb-5";

  return (
    <div className={`flex flex-col gap-3 ${marginClass} ${alignClass} ${className}`.trim()} {...props}>
      {displayTag &&
        (React.isValidElement(displayTag) ? (
          displayTag
        ) : (
          <Tag
            text={displayTag}
            icon={displayIcon}
            color={displayColor}
            className={tagClassName}
          />
        ))}

      {(displayTitleDark || displayTitleLight) && (
        <h2
          className={`text-2xl sm:text-3xl lg:text-5xl font-bold text-[#1b1969] tracking-tight leading-tight ${titleClassName}`.trim()}
        >
          {displayTitleDark}
          {displayTitleDark && displayTitleLight ? " " : ""}
          {displayTitleLight && (
            <span className="gradient-text inline">{displayTitleLight}</span>
          )}
        </h2>
      )}

      {displayDesc && (
        <p
          className={`text-xs sm:text-sm md:text-base text-slate-500 font-semibold leading-relaxed ${descClassName}`.trim()}
        >
          {displayDesc}
        </p>
      )}

      {children}
    </div>
  );
};

export default SectionHeading;
