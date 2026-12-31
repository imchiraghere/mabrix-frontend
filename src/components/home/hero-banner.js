import React, { useState, useRef, useCallback, memo } from "react";
import { useRouter } from "next/router";
import { ArrowRightIcon, CircleCheckIcon, SparklesIcon, SunIcon, Building2Icon, ShieldIcon, ZapIcon, ChevronLeftIcon, ChevronRightIcon } from "@animateicons/react/lucide";
import { CONTAINER_CLASS, HERO_SLIDE_DURATION_MS } from "@/utils/const";
import useTypewriter from "@/utils/hooks/use-typewriter";
import RenderImage, { isVideoUrl } from "@/components/global/render-image";
import HeroGlobeVisual from "@/components/home/hero-globe-visual";
import HeroInteractiveGrid from "@/components/home/hero-interactive-grid";

const STAT_ICONS = {
  sun: SunIcon,
  building: Building2Icon,
  shield: ShieldIcon,
  zap: ZapIcon,
};

const getCtaLabel = (cta) => (typeof cta === "object" ? cta?.label : cta) || "";

const bindHoverAnimation = (ref) => ({
  onMouseEnter: () => ref.current?.startAnimation(),
  onMouseLeave: () => ref.current?.stopAnimation(),
});

const HeroSlideMedia = memo(function HeroSlideMedia({ slides, currentSlide }) {
  const visitedRef = useRef(new Set([0]));
  visitedRef.current.add(currentSlide);

  return slides.map((slide, idx) => {
    const isCurrent = currentSlide === idx;
    const shouldRenderMedia = isCurrent || visitedRef.current.has(idx);
    const mediaSource = slide.bg_video || slide.bg_img;
    const isVideo = Boolean(slide.bg_video) || isVideoUrl(mediaSource);

    return (
      <div
        key={slide.id ?? idx}
        aria-hidden={!isCurrent}
        className={`absolute inset-0 overflow-hidden transition-opacity duration-1000 ease-in-out ${isCurrent ? "z-10 opacity-100" : "z-0 opacity-0 pointer-events-none"
          }`}
      >
        {shouldRenderMedia && (
          <RenderImage
            fileKey={mediaSource}
            alt={slide.headlinePrefix || `Hero slide ${idx + 1}`}
            priority={idx === 0}
            quality={70}
            sizes="100vw"
            className={`w-full h-full object-cover ${isVideo
              ? "object-center scale-100 pointer-events-none"
              : `object-[center_top] will-change-transform ${isCurrent ? "animate-ken-burns" : "scale-100"
              }`
              }`}
            autoPlay={isCurrent}
            muted
            loop
            playsInline
            fallback={
              <div className="w-full h-full bg-gradient-to-br from-[#0c1033] via-[#101438] to-[#1c2269]" />
            }
          />
        )}
      </div>
    );
  });
});

const HeroBanner = ({ data }) => {
  const router = useRouter();
  const [currentSlide, setCurrentSlide] = useState(0);

  const ctaIconRef = useRef(null);
  const badgeIconRef = useRef(null);
  const prevIconRef = useRef(null);
  const nextIconRef = useRef(null);
  const sectionRef = useRef(null);

  const slides = Array.isArray(data?.slides) ? data.slides : [];
  const stats = Array.isArray(data?.stats) ? data.stats : [];
  const totalSlides = slides.length;
  const activeSlide = slides[currentSlide] || slides[0] || {};
  const activeFeatures = Array.isArray(activeSlide.features) ? activeSlide.features : [];

  const {
    displayedText: displayedHighlight,
    isDone: isTypingDone,
    showCursor,
  } = useTypewriter(activeSlide.headlineHighlight || "");

  const nextSlide = useCallback(
    () => setCurrentSlide((prev) => (prev + 1) % (totalSlides || 1)),
    [totalSlides]
  );

  const prevSlide = useCallback(
    () => setCurrentSlide((prev) => (prev - 1 + (totalSlides || 1)) % (totalSlides || 1)),
    [totalSlides]
  );

  const handleCtaClick = useCallback(
    (link) => {
      const trimmed = String(link || "").trim();
      if (!trimmed) return;

      const targetElement = !trimmed.startsWith("/") && document.getElementById(trimmed.replace(/^#/, ""));
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth" });
        return;
      }

      router.push(trimmed.startsWith("/") ? trimmed : `/${trimmed}`);
    },
    [router]
  );

  if (!totalSlides) return null;

  const primaryLabel = getCtaLabel(activeSlide.ctaPrimary);
  const secondaryLabel = getCtaLabel(activeSlide.ctaSecondary);
  const navButtons = [
    { label: "Previous slide", onClick: prevSlide, iconRef: prevIconRef, Icon: ChevronLeftIcon },
    { label: "Next slide", onClick: nextSlide, iconRef: nextIconRef, Icon: ChevronRightIcon },
  ];

  const isGlobeMode = data?.visualMode === "globe";
  const prefixText = String(activeSlide.headlinePrefix || "");
  const highlightText = String(activeSlide.headlineHighlight || "");
  const needsHeadlineSpace =
    Boolean(prefixText) &&
    Boolean(highlightText) &&
    !/\s$/.test(prefixText) &&
    !/^\s/.test(highlightText);
  const formattedPrefix = needsHeadlineSpace ? `${prefixText} ` : prefixText;

  return (
    <section
      ref={sectionRef}
      style={{ "--hero-slide-duration": `${HERO_SLIDE_DURATION_MS}ms` }}
      className="relative z-10 isolate bg-[#0c1033] text-white min-h-[580px] sm:min-h-[640px] lg:min-h-[calc(100vh-116px)] flex flex-col justify-between overflow-hidden [contain:layout_paint]"
      aria-roledescription="carousel"
      aria-label="Featured digital solutions"
    >
      {isGlobeMode ? (
        <>
          <div className="absolute inset-0 z-0 pointer-events-none bg-gradient-to-br from-[#0c1033] via-[#101640] to-[#1a2260]" />
          <HeroInteractiveGrid
            sectionRef={sectionRef}
            palette={data?.globeConfig?.palette || "gold"}
            cellSize={48}
          />
          <div
            className="absolute inset-0 z-[15] pointer-events-none"
            style={{
              background:
                data?.globeConfig?.palette === "violet"
                  ? "radial-gradient(circle at 76% 46%, rgba(135,91,255,0.16) 0%, rgba(12,16,51,0) 58%)"
                  : "radial-gradient(circle at 76% 46%, rgba(255,190,24,0.12) 0%, rgba(12,16,51,0) 58%)",
            }}
          />
        </>
      ) : (
        <>
          <HeroSlideMedia slides={slides} currentSlide={currentSlide} />
          <div className="absolute inset-0 z-[15] pointer-events-none bg-gradient-to-b from-[#0c1033]/90 via-[#0c1033]/65 to-[#0c1033]/95 lg:bg-gradient-to-r lg:from-[#0c1033]/95 lg:via-[#0c1033]/60 lg:via-[50%] lg:to-transparent" />
        </>
      )}
      <div className="absolute inset-x-0 bottom-0 h-28 sm:h-36 z-[15] pointer-events-none bg-gradient-to-t from-[#0c1033] via-[#0c1033]/40 to-transparent" />
      <div
        className={`hidden sm:block absolute -top-24 -right-16 w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-3xl pointer-events-none z-[15] ${
          isGlobeMode && data?.globeConfig?.palette === "violet"
            ? "bg-[#875BFF]/20"
            : "bg-[#ffbe18]/15"
        }`}
      />

      <div className={`relative z-20 w-full ${CONTAINER_CLASS} flex-1 flex items-center pt-6 pb-4 sm:pt-8 sm:pb-6 lg:pt-8 lg:pb-6`}>
        <div
          className={
            isGlobeMode
              ? "w-full grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center"
              : "w-full"
          }
        >
        <div
          aria-live="polite"
          className={`${isGlobeMode ? "lg:col-span-7 max-w-3xl" : "max-w-4xl"} flex flex-col items-start gap-2.5 sm:gap-4`}
        >
          {activeSlide.badge && (
            <div
              {...bindHoverAnimation(badgeIconRef)}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:pl-3 sm:pr-3.5 py-1 sm:py-1.5 rounded-full bg-[#ffbe18]/10 border border-[#ffbe18]/40 text-[#ffbe18] text-[11px] sm:text-xs md:text-sm font-semibold backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ffbe18] opacity-70" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#ffbe18]" />
              </span>
              <span>{activeSlide.badge}</span>
              <SparklesIcon ref={badgeIconRef} size={14} />
            </div>
          )}

          {(prefixText || highlightText) && (
            <h1 className="relative text-[1.75rem] sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.2] sm:leading-[1.15]">
              <span className="invisible select-none pointer-events-none block" aria-hidden="true">
                <span>{formattedPrefix}</span>
                <span className="text-[#ffbe18]">{highlightText}</span>
              </span>
              <span className="sr-only">
                {formattedPrefix}
                {highlightText}
              </span>
              <span className="absolute inset-0" aria-hidden="true">
                <span>{formattedPrefix}</span>
                <span className="text-[#ffbe18]">{displayedHighlight}</span>
                {showCursor && (
                  <span
                    className={`inline-block w-[2.5px] sm:w-[3px] h-[0.82em] ml-1 bg-[#ffbe18] rounded-sm align-baseline ${isTypingDone ? "animate-pulse" : "opacity-100"
                      }`}
                  />
                )}
              </span>
            </h1>
          )}

          {activeSlide.description && (
            <p className="text-xs sm:text-base lg:text-lg text-slate-200 leading-relaxed max-w-3xl line-clamp-3 sm:line-clamp-none">
              {activeSlide.description}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-4 pt-1">
            {primaryLabel && (
              <button
                type="button"
                onClick={() => handleCtaClick(activeSlide.ctaPrimaryLink)}
                {...bindHoverAnimation(ctaIconRef)}
                className="group inline-flex items-center gap-2 sm:gap-3 rounded-full bg-[#ffbe18] hover:bg-[#ffcb45] text-[#0c1033] font-bold text-xs sm:text-sm md:text-base pl-4 sm:pl-5 md:pl-6 pr-1.5 sm:pr-2 py-1.5 sm:py-2 shadow-[0_10px_34px_rgba(255,190,24,0.4)] hover:shadow-[0_12px_40px_rgba(255,190,24,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c1033] transition-all duration-300 cursor-pointer"
              >
                <span>{primaryLabel}</span>
                <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#0c1033] text-[#ffbe18] flex items-center justify-center group-hover:translate-x-0.5 transition-transform duration-300">
                  <ArrowRightIcon ref={ctaIconRef} size={16} />
                </span>
              </button>
            )}

            {secondaryLabel && (
              <button
                type="button"
                onClick={() => handleCtaClick(activeSlide.ctaSecondaryLink)}
                className="text-white font-semibold text-xs sm:text-sm md:text-base underline decoration-white/40 decoration-2 underline-offset-[6px] hover:decoration-[#ffbe18] hover:text-[#ffbe18] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded transition-colors duration-300 cursor-pointer px-1 py-1.5 sm:py-2"
              >
                {secondaryLabel}
              </button>
            )}
          </div>

          {activeFeatures.length > 0 && (
            <ul className="flex flex-wrap gap-x-4 sm:gap-x-6 gap-y-2 border-t border-white/15 w-full mt-1 pt-3 sm:pt-4 text-xs sm:text-sm font-medium text-slate-100">
              {activeFeatures.slice(0, 4).map((point, idx) => (
                <li key={idx} className="flex items-center gap-1.5 sm:gap-2">
                  <CircleCheckIcon size={16} className="text-[#ffbe18] shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {isGlobeMode && (
          <div className="lg:col-span-5 flex items-center justify-center w-full">
            <HeroGlobeVisual config={data?.globeConfig} />
          </div>
        )}
        </div>
      </div>

      <div className={`relative z-20 w-full ${CONTAINER_CLASS} pb-3 sm:pb-5 lg:pb-6`}>
        {totalSlides > 1 && (
          <div className="flex items-end gap-1.5 sm:gap-3 mb-2.5 sm:mb-4">
            {slides.map((slide, idx) => {
              const isActive = currentSlide === idx;
              return (
                <button
                  key={slide.id || idx}
                  type="button"
                  onClick={() => setCurrentSlide(idx)}
                  aria-label={`Go to slide ${idx + 1}: ${slide.badge}`}
                  aria-current={isActive}
                  className="group flex-1 text-left cursor-pointer focus-visible:outline-none"
                >
                  <span
                    className={`hidden md:block mb-1.5 sm:mb-2 text-xs font-medium truncate transition-colors duration-300 ${isActive ? "text-white" : "text-white/45 group-hover:text-white/80"
                      }`}
                  >
                    {slide.badge || `Slide #${idx + 1}`}
                  </span>
                  <span className="block h-[3px] rounded-full bg-white/20 overflow-hidden group-focus-visible:ring-2 group-focus-visible:ring-[#ffbe18]">
                    {isActive && (
                      <span
                        key={`fill-${currentSlide}`}
                        className="hero-progress-fill block h-full bg-[#ffbe18]"
                        onAnimationEnd={nextSlide}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        <div className="flex flex-col lg:flex-row lg:items-center gap-3 sm:gap-4 lg:gap-6">
          {stats.length > 0 && (
            <div className="flex-1 grid grid-cols-2 lg:grid-cols-4 rounded-xl sm:rounded-2xl bg-[#0c1033]/60 backdrop-blur-xl border border-white/12 shadow-[0_8px_32px_rgba(0,0,0,0.35)] divide-white/10 divide-x divide-y lg:divide-y-0 overflow-hidden">
              {stats.map((s, idx) => {
                const Icon = STAT_ICONS[s.icon] || SunIcon;
                return (
                  <div
                    key={s.id || idx}
                    className="flex items-center gap-2 sm:gap-3 px-3 py-2 sm:px-4 sm:py-3 lg:px-5 lg:py-4"
                  >
                    <Icon size={20} className="text-[#ffbe18] shrink-0" />
                    <div className="min-w-0 leading-tight">
                      <p className="text-sm sm:text-lg lg:text-xl font-bold text-white tracking-tight">
                        {s.value}
                      </p>
                      <p className="text-[10px] sm:text-xs text-slate-300 truncate">{s.label}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {totalSlides > 1 && (
            <div className="hidden sm:flex items-center gap-3 justify-end">
              <span className="text-xs font-semibold tabular-nums text-slate-300 mr-1">
                {String(currentSlide + 1).padStart(2, "0")} / {String(totalSlides).padStart(2, "0")}
              </span>
              {navButtons.map(({ label, onClick, iconRef, Icon }) => (
                <button
                  key={label}
                  type="button"
                  onClick={onClick}
                  aria-label={label}
                  {...bindHoverAnimation(iconRef)}
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/25 bg-white/[0.06] text-white flex items-center justify-center hover:bg-[#ffbe18] hover:border-[#ffbe18] hover:text-[#0c1033] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffbe18] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c1033] transition-colors duration-200 cursor-pointer"
                >
                  <Icon ref={iconRef} size={18} />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
