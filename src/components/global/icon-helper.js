import React from "react";
import * as AnimatedLucideIcons from "@animateicons/react/lucide";
import { YoutubeIcon } from "@animateicons/react/huge";

// Same icon set as the admin icon picker (lucide + Youtube from the huge set).
const LucideIcons = { ...AnimatedLucideIcons, Youtube: YoutubeIcon, YoutubeIcon };
import RenderImage from "@/components/global/render-image";

const ALL_ICON_KEYS = Object.keys(LucideIcons).filter((key) => key.endsWith("Icon"));

export const getIconComponent = (name) => {
  if (!name) return null;
  if (typeof name === "function") return name;
  if (typeof name === "object" && name.$$typeof) return name;

  const clean = String(name).trim();
  if (!clean) return null;

  if (LucideIcons[clean]) return LucideIcons[clean];
  if (LucideIcons[`${clean}Icon`]) return LucideIcons[`${clean}Icon`];

  const capitalized = clean.charAt(0).toUpperCase() + clean.slice(1);
  if (LucideIcons[capitalized]) return LucideIcons[capitalized];
  if (LucideIcons[`${capitalized}Icon`]) return LucideIcons[`${capitalized}Icon`];

  const lower = clean.toLowerCase();
  const lowerWithIcon = lower.endsWith("icon") ? lower : `${lower}icon`;

  const foundExact = ALL_ICON_KEYS.find(
    (k) => k.toLowerCase() === lowerWithIcon || k.toLowerCase() === lower
  );
  if (foundExact) return LucideIcons[foundExact];

  const foundPrefix = ALL_ICON_KEYS.find((k) =>
    k.toLowerCase().startsWith(lower)
  );
  if (foundPrefix) return LucideIcons[foundPrefix];

  return null;
};

export function RenderIcon({
  name,
  size = 20,
  className = "",
  color,
  style = {},
  fallback: Fallback = null,
}) {
  if (!name) {
    if (!Fallback) return null;
    if (typeof Fallback === "function" || (typeof Fallback === "object" && Fallback.$$typeof)) {
      const FallbackComp = Fallback;
      return <FallbackComp size={size} className={className} color={color} style={style} />;
    }
    return Fallback;
  }

  if (React.isValidElement(name)) return name;
  if (typeof name === "function" || (typeof name === "object" && name.$$typeof)) {
    const Comp = name;
    return <Comp size={size} className={className} color={color} style={style} />;
  }

  if (
    typeof name === "string" &&
    (name.startsWith("/") ||
      /^https?:\/\//i.test(name) ||
      /^data:image\//i.test(name) ||
      /\.(webp|png|jpe?g|svg|gif|avif)(\?.*)?$/i.test(name))
  ) {
    return (
      <span
        style={{ width: size, height: size, ...style }}
        className={`inline-block relative overflow-hidden shrink-0 ${className}`}
      >
        <RenderImage
          fileKey={name}
          alt="Icon"
          className="w-full h-full object-contain"
        />
      </span>
    );
  }

  const IconComp = getIconComponent(name);
  if (!IconComp) {
    if (!Fallback) return null;
    if (typeof Fallback === "function" || (typeof Fallback === "object" && Fallback.$$typeof)) {
      const FallbackComp = Fallback;
      return <FallbackComp size={size} className={className} color={color} style={style} />;
    }
    return Fallback;
  }

  return <IconComp size={size} className={className} color={color} style={style} />;
}

const IconHelper = ({
  name,
  size = 24,
  className = "",
  color,
  style = {},
  fallback = null,
}) => {
  return (
    <RenderIcon
      name={name}
      size={size}
      className={className}
      color={color}
      style={style}
      fallback={fallback}
    />
  );
};

export default IconHelper;
