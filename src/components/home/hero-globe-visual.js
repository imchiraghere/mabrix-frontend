import React, { useEffect, useId, useMemo, useRef, useState } from "react";

export const DEFAULT_DELIVERY_SERVICES = [
  {
    id: "srv-seo",
    title: "SEO & Technical Growth",
    subtitle: "Organic Rankings & Traffic",
    icon: "search",
    isActive: true,
  },
  {
    id: "srv-ads",
    title: "Google & Meta Ads",
    subtitle: "High-ROAS Performance Media",
    icon: "target",
    isActive: true,
  },
  {
    id: "srv-web",
    title: "Web & Brand Design",
    subtitle: "Conversion-Focused Experiences",
    icon: "layout",
    isActive: true,
  },
  {
    id: "srv-social",
    title: "Social Media Marketing",
    subtitle: "Content, Strategy & Scaling",
    icon: "share",
    isActive: true,
  },
  {
    id: "srv-dev",
    title: "Custom Software & Apps",
    subtitle: "Full-Stack Digital Solutions",
    icon: "code",
    isActive: true,
  },
];

export const DEFAULT_GLOBE_CONFIG = {
  palette: "gold",
  autoRotate: true,
  showDeliveryCard: true,
  deliveryLabel: "Delivery Service",
  cycleIntervalMs: 2800,
  showGrowthCard: true,
  growthLabel: "Growth Benchmark",
  growthValue: "Avg. 4.2x ROAS",
  growthSubtext: "",
  deliveryServices: DEFAULT_DELIVERY_SERVICES,
};

export const GLOBE_PALETTES = {
  gold: {
    hub: [255, 190, 24],
    dot: [226, 232, 240],
    glow1: "rgba(255, 190, 24, 0.22)",
    glow2: "rgba(59, 130, 246, 0.12)",
    ring1a: "#ffbe18",
    ring1b: "#3B82F6",
    ring1c: "#ffbe18",
    ring2a: "#3B82F6",
    ring2b: "#ffbe18",
    accentHex: "#ffbe18",
    iconBg: "rgba(255, 190, 24, 0.16)",
  },
  violet: {
    hub: [135, 91, 255],
    dot: [168, 170, 184],
    glow1: "rgba(135, 91, 255, 0.24)",
    glow2: "rgba(59, 130, 246, 0.10)",
    ring1a: "#875BFF",
    ring1b: "#3B82F6",
    ring1c: "#875BFF",
    ring2a: "#3B82F6",
    ring2b: "#875BFF",
    accentHex: "#9B7AFF",
    iconBg: "rgba(135, 91, 255, 0.22)",
  },
};

export const SERVICE_ICONS = {
  search: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  ),
  target: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  ),
  layout: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <line x1="3" y1="9" x2="21" y2="9" />
      <line x1="9" y1="21" x2="9" y2="9" />
    </svg>
  ),
  share: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
    </svg>
  ),
  code: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  ),
  trending: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  ),
  zap: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  ),
  globe: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  ),
};

const HeroGlobeVisual = ({ config = {}, compact = false }) => {
  const uid = useId().replace(/:/g, "");
  const canvasRef = useRef(null);

  const merged = useMemo(
    () => ({
      ...DEFAULT_GLOBE_CONFIG,
      ...(config || {}),
    }),
    [config]
  );

  const palette = GLOBE_PALETTES[merged.palette] || GLOBE_PALETTES.gold;
  const autoRotate = merged.autoRotate !== false;
  const cycleMs = Math.max(1500, Math.min(10000, Number(merged.cycleIntervalMs) || 2800));

  const activeServices = useMemo(() => {
    const raw = Array.isArray(merged.deliveryServices)
      ? merged.deliveryServices
      : DEFAULT_DELIVERY_SERVICES;
    return raw.filter((s) => s && s.isActive !== false && (s.title || "").trim());
  }, [merged.deliveryServices]);

  const [serviceIndex, setServiceIndex] = useState(0);
  const [phase, setPhase] = useState("active"); // "active" | "exiting" | "entering"

  useEffect(() => {
    setServiceIndex(0);
    setPhase("active");
  }, [activeServices.length]);

  useEffect(() => {
    if (activeServices.length <= 1) return undefined;

    let innerTimer;
    let raf1;
    let raf2;
    const interval = setInterval(() => {
      setPhase("exiting");
      innerTimer = setTimeout(() => {
        setServiceIndex((prev) => (prev + 1) % activeServices.length);
        setPhase("entering");
        raf1 = requestAnimationFrame(() => {
          raf2 = requestAnimationFrame(() => setPhase("active"));
        });
      }, 360);
    }, cycleMs);

    return () => {
      clearInterval(interval);
      clearTimeout(innerTimer);
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [activeServices.length, cycleMs]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const W = canvas.width;
    const H = canvas.height;
    const cx = W / 2;
    const cy = H / 2;
    const radius = 192;
    let angleY = 0;
    let dragging = false;
    let lastX = 0;
    let rafId;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const points = [];
    const N = 210;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i += 1) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      points.push({
        x: Math.cos(theta) * r,
        y,
        z: Math.sin(theta) * r,
        hub: i % 35 === 0,
      });
    }

    const onPointerDown = (e) => {
      dragging = true;
      lastX = e.clientX;
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch { }
    };
    const onPointerUp = () => {
      dragging = false;
    };
    const onPointerMove = (e) => {
      if (!dragging) return;
      angleY += (e.clientX - lastX) * 0.008;
      lastX = e.clientX;
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointermove", onPointerMove);

    const [hr, hg, hb] = palette.hub;
    const [dr, dg, db] = palette.dot;

    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      // Ambient 3D spherical backdrop glow (shifted slightly upper-left for specular depth)
      const bodyGrad = ctx.createRadialGradient(
        cx - radius * 0.28,
        cy - radius * 0.28,
        radius * 0.08,
        cx,
        cy,
        radius * 1.12
      );
      bodyGrad.addColorStop(0, palette.glow1);
      bodyGrad.addColorStop(0.55, palette.glow2);
      bodyGrad.addColorStop(1, "rgba(12, 16, 51, 0)");
      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.12, 0, Math.PI * 2);
      ctx.fill();

      // Subtle 3D outer sphere rim ring
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${hr}, ${hg}, ${hb}, 0.16)`;
      ctx.lineWidth = 1.25;
      ctx.stroke();

      // Subtle equatorial meridian line for stronger 3D volume cue
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(cx, cy, radius, radius * 0.3, -0.18, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${dr}, ${dg}, ${db}, 0.10)`;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      if (!dragging && autoRotate && !prefersReducedMotion) {
        angleY += 0.0045;
      }
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      // Gentle axial tilt (~18deg) for true 3D orbital feel
      const tiltX = 0.31;
      const cosX = Math.cos(tiltX);
      const sinX = Math.sin(tiltX);

      const projected = points
        .map((p) => {
          const rx = p.x * cosY - p.z * sinY;
          const rz1 = p.x * sinY + p.z * cosY;
          const ry = p.y * cosX - rz1 * sinX;
          const rz = p.y * sinX + rz1 * cosX;
          // Stronger perspective factor for clear 3D depth separation
          const fov = 2.6;
          const scale = (rz + fov) / (fov + 1);
          return {
            sx: cx + rx * radius * (0.86 + scale * 0.18),
            sy: cy + ry * radius * (0.86 + scale * 0.18),
            z: rz,
            scale,
            hub: p.hub,
          };
        })
        .sort((a, b) => a.z - b.z);

      // Subtle constellation lines connecting nearby front-hemisphere dots
      ctx.lineWidth = 0.85;
      for (let i = 0; i < projected.length; i += 1) {
        const a = projected[i];
        if (a.z < -0.05) continue;
        for (let j = i + 1; j < projected.length; j += 1) {
          const b = projected[j];
          if (b.z < -0.05) continue;
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          const distSq = dx * dx + dy * dy;
          if (distSq < 46 * 46) {
            const distFade = 1 - Math.sqrt(distSq) / 46;
            const depthFade = Math.min(1, ((a.z + b.z) * 0.5 + 0.15));
            const lineAlpha = distFade * depthFade * 0.2;
            const rgb = a.hub || b.hub ? `${hr}, ${hg}, ${hb}` : `${dr}, ${dg}, ${db}`;
            ctx.strokeStyle = `rgba(${rgb}, ${lineAlpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          }
        }
      }

      // Draw particles with crisp front-vs-back contrast and glowing hub nodes
      for (const pt of projected) {
        const t = (pt.z + 1) / 2; // 0 (back) -> 1 (front)
        const depthScale = 0.58 + Math.pow(t, 1.35) * 0.72;

        if (pt.hub) {
          const coreR = 4.6 * depthScale;
          const haloAlpha = 0.18 + t * 0.34;
          const coreAlpha = 0.48 + t * 0.52;

          // Soft glowing outer halo
          const halo = ctx.createRadialGradient(pt.sx, pt.sy, coreR * 0.3, pt.sx, pt.sy, coreR * 3.1);
          halo.addColorStop(0, `rgba(${hr}, ${hg}, ${hb}, ${haloAlpha.toFixed(3)})`);
          halo.addColorStop(1, `rgba(${hr}, ${hg}, ${hb}, 0)`);
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, coreR * 3.1, 0, Math.PI * 2);
          ctx.fill();

          // Bright core
          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, coreR, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${hr}, ${hg}, ${hb}, ${coreAlpha.toFixed(3)})`;
          ctx.fill();

          // Tiny white specular dot on front-facing hubs
          if (pt.z > 0.25) {
            ctx.beginPath();
            ctx.arc(pt.sx - coreR * 0.22, pt.sy - coreR * 0.22, coreR * 0.32, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${(t * 0.85).toFixed(3)})`;
            ctx.fill();
          }
        } else {
          const dotAlpha = pt.z > 0 ? 0.5 + t * 0.5 : 0.14 + t * 0.36;
          const dotR = 2.25 * depthScale;
          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, dotR, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${dr}, ${dg}, ${db}, ${dotAlpha.toFixed(3)})`;
          ctx.fill();
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      canvas.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [palette, autoRotate]);

  const currentService = activeServices[serviceIndex] || activeServices[0];
  const slotClass =
    phase === "exiting"
      ? "opacity-0 -translate-y-2"
      : phase === "entering"
      ? "opacity-0 translate-y-2"
      : "opacity-100 translate-y-0";

  const ring1Id = `hero-ring1-${uid}`;
  const ring2Id = `hero-ring2-${uid}`;

  return (
    <div
      className={`relative flex items-center justify-center w-full mx-auto ${
        compact
          ? "h-[250px] max-w-[310px]"
          : "h-[320px] sm:h-[420px] lg:h-[510px] xl:h-[550px] max-w-[360px] sm:max-w-[460px] lg:max-w-[540px] xl:max-w-[580px]"
      }`}
    >
      {/* Dual Rotating Gradient Orbital Rings */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 460 460"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={ring1Id} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={palette.ring1a} stopOpacity="0.75" />
            <stop offset="50%" stopColor={palette.ring1b} stopOpacity="0.3" />
            <stop offset="100%" stopColor={palette.ring1c} stopOpacity="0" />
          </linearGradient>
          <linearGradient id={ring2Id} x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={palette.ring2a} stopOpacity="0.65" />
            <stop offset="100%" stopColor={palette.ring2b} stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <circle
          cx="230"
          cy="230"
          r="216"
          stroke={`url(#${ring1Id})`}
          strokeWidth="1.6"
          strokeDasharray="10 8"
          className={autoRotate ? "orbit-ring-1" : ""}
        />
        <circle
          cx="230"
          cy="230"
          r="180"
          stroke={`url(#${ring2Id})`}
          strokeWidth="1.3"
          strokeDasharray="4 10"
          className={autoRotate ? "orbit-ring-2" : ""}
        />
      </svg>

      {/* Interactive 3D Particle Globe Canvas */}
      <canvas
        ref={canvasRef}
        width={520}
        height={520}
        aria-label="Interactive 3D rotating digital globe"
        className={`relative z-10 cursor-grab active:cursor-grabbing touch-none ${
          compact
            ? "w-[225px] h-[225px]"
            : "w-[290px] h-[290px] sm:w-[380px] sm:h-[380px] lg:w-[450px] lg:h-[450px] xl:w-[490px] xl:h-[490px]"
        }`}
      />

      {/* Floating Card 1: Animated Delivery Services */}
      {merged.showDeliveryCard !== false && currentService && (
        <div
          className={`animate-globe-float-a absolute z-20 rounded-xl backdrop-blur-md shadow-[0_12px_36px_rgba(0,0,0,0.45)] border border-white/15 bg-[#0c1033]/88 overflow-hidden ${
            compact
              ? "top-1 left-0 px-2.5 py-1.5 max-w-[175px]"
              : "top-2 sm:top-6 lg:top-8 left-0 sm:-left-3 lg:-left-6 px-3 py-2 sm:px-3.5 sm:py-2.5 min-w-[195px] sm:min-w-[235px] max-w-[235px] sm:max-w-[270px]"
          }`}
        >
          <div className="flex items-center gap-2 sm:gap-2.5">
            <div
              className={`rounded-lg flex items-center justify-center shrink-0 transition-colors duration-300 ${
                compact ? "w-6 h-6" : "w-8 h-8 sm:w-9 sm:h-9"
              }`}
              style={{ background: palette.iconBg, color: palette.accentHex }}
            >
              {SERVICE_ICONS[currentService.icon] || SERVICE_ICONS.search}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p
                  className={`font-medium text-slate-300 leading-none truncate ${
                    compact ? "text-[9px]" : "text-[10px] sm:text-xs"
                  }`}
                >
                  {merged.deliveryLabel || "Delivery Service"}
                </p>
                {activeServices.length > 1 && !compact && (
                  <span className="text-[10px] font-mono tabular-nums text-slate-400 leading-none shrink-0">
                    {String(serviceIndex + 1).padStart(2, "0")}/
                    {String(activeServices.length).padStart(2, "0")}
                  </span>
                )}
              </div>
              <p
                className={`delivery-service-slot font-bold text-white truncate mt-1 ${slotClass} ${
                  compact ? "text-[10px]" : "text-xs sm:text-sm"
                }`}
              >
                {currentService.title}
              </p>
            </div>
          </div>

          {!compact && currentService.subtitle && (
            <p
              className={`delivery-service-slot text-[11px] sm:text-xs text-slate-300/90 mt-1 truncate ${slotClass}`}
            >
              {currentService.subtitle}
            </p>
          )}

          {activeServices.length > 1 && (
            <div className="mt-1.5 h-[2px] w-full bg-white/10 rounded-full overflow-hidden">
              <div
                key={`cycle-${serviceIndex}-${cycleMs}`}
                className="delivery-cycle-bar h-full rounded-full"
                style={{
                  background: palette.accentHex,
                  "--cycle-duration": `${cycleMs}ms`,
                }}
              />
            </div>
          )}
        </div>
      )}

      {/* Floating Card 2: Dynamic Growth Benchmark */}
      {merged.showGrowthCard !== false && (merged.growthLabel || merged.growthValue) && (
        <div
          className={`animate-globe-float-b absolute z-20 rounded-xl backdrop-blur-md shadow-[0_12px_36px_rgba(0,0,0,0.45)] border border-white/15 bg-[#0c1033]/88 flex items-center gap-2 sm:gap-2.5 ${
            compact
              ? "bottom-1 right-0 px-2.5 py-1.5 max-w-[165px]"
              : "bottom-2 sm:bottom-6 lg:bottom-8 right-0 sm:-right-2 lg:-right-4 px-3 py-2 sm:px-3.5 sm:py-2.5"
          }`}
        >
          <div
            className={`rounded-lg flex items-center justify-center shrink-0 ${
              compact ? "w-6 h-6" : "w-8 h-8 sm:w-9 sm:h-9"
            }`}
            style={{ background: "rgba(59,130,246,0.18)", color: "#60A5FA" }}
          >
            {SERVICE_ICONS.trending}
          </div>
          <div className="leading-tight min-w-0">
            {merged.growthLabel && (
              <p
                className={`font-medium text-slate-300 truncate ${
                  compact ? "text-[9px]" : "text-[10px] sm:text-xs"
                }`}
              >
                {merged.growthLabel}
              </p>
            )}
            {merged.growthValue && (
              <p
                className={`font-bold font-mono text-white tabular-nums mt-0.5 truncate ${
                  compact ? "text-[10px]" : "text-xs sm:text-sm"
                }`}
              >
                {merged.growthValue}
              </p>
            )}
            {!compact && merged.growthSubtext && (
              <p className="text-[10px] text-slate-400 truncate mt-0.5">
                {merged.growthSubtext}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default HeroGlobeVisual;
