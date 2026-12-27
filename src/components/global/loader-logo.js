
import { useSettings } from "@/utils/settings-context";
import { resolveFileUrl } from "@/utils/file-url";

// The wheel and the centre logo are managed in Admin > Settings > Brand Logos (loaderBg / headerLogo).
export default function LoaderLogo({
  size = 150,
  className = "",
  speed = "normal",
  animate = true,
  bgScale = 1.25,
  innerScale = 0.44,
}) {
  const { brand_assets: brand } = useSettings();
  const bgSrc = resolveFileUrl(brand?.loaderBg);
  const logoSrc = resolveFileUrl(brand?.headerLogo);
  const speedClass = !animate
    ? ""
    : speed === "slow"
      ? "animate-[spin_24s_linear_infinite]"
      : speed === "fast"
        ? "animate-[spin_6s_linear_infinite]"
        : "animate-[spin_12s_linear_infinite]";

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{
        width: size,
        height: size,
      }}
    >
      <div
        className={`w-full h-full absolute inset-0 z-0 flex items-center justify-center ${speedClass}`}
        style={{ willChange: "transform", transformOrigin: "center center" }}
      >
        {bgSrc && (
          <img
            src={bgSrc}
            alt=""
            className="w-full h-full object-contain pointer-events-none"
            style={{ transform: `scale(${bgScale})` }}
          />
        )}
      </div>

      <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
        <div
          className="relative flex items-center justify-center transition-transform duration-500 hover:scale-105"
          style={{
            width: `${Math.round(innerScale * 100)}%`,
            height: `${Math.round(innerScale * 100)}%`,
          }}
        >
          {logoSrc && (
            <img
              src={logoSrc}
              alt=""
              className="w-full h-full object-contain filter drop-shadow-[0_2px_8px_rgba(0,0,0,0.15)]"
            />
          )}
        </div>
      </div>
    </div>
  );
}
