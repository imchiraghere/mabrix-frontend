import React from "react";
import RenderIcon from "@/components/global/render-icon";

export default function Tag({
  text,
  children,
  icon: Icon,
  className = "",
  dotClassName = "",
  textClassName = "",
  color,
  iconColor,
  ...props
}) {
  const activeColor = color || iconColor;
  const displayText = text ?? children;

  const renderIcon = () => {
    if (!Icon) {
      return (
        <span
          className={`w-6 h-2 rounded-full shrink-0 gradient-line-animated ${dotClassName}`}
          style={activeColor ? { background: activeColor } : undefined}
        />
      );
    }

    if (React.isValidElement(Icon)) {
      return Icon;
    }

    if (typeof Icon === "function") {
      const Comp = Icon;
      return (
        <Comp
          className="w-4 h-4 shrink-0"
          style={activeColor ? { color: activeColor } : { color: "#d97706" }}
        />
      );
    }

    if (typeof Icon === "string") {
      return (
        <RenderIcon
          name={Icon}
          size={16}
          className="shrink-0"
          color={activeColor || "#d97706"}
        />
      );
    }

    return null;
  };

  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 transition-all select-none ${className} ${activeColor
          ? ""
          : "border-amber-200 bg-amber-50/80 hover:bg-amber-100/60"
        }`}
      style={
        activeColor
          ? {
            backgroundColor: `${activeColor}12`,
            borderColor: `${activeColor}35`,
          }
          : undefined
      }
      {...props}
    >
      {renderIcon()}
      <span
        className={`text-xs font-bold tracking-normal ${textClassName}`}
        style={activeColor ? { color: activeColor } : { color: "#92400e" }}
      >
        {displayText}
      </span>
    </div>
  );
}
