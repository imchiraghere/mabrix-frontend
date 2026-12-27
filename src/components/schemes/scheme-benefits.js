import { useState, useEffect } from "react";
import RenderImage from "@/components/global/render-image";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  SparklesIcon,
  CircleCheckIcon,
  ArrowUpRightIcon,
  ArrowRightIcon,
} from "@animateicons/react/lucide";
import SectionHeading from "@/components/global/section-heading";
import {
  CONTAINER_CLASS,
  SCHEME_BENEFITS_SLIDE_MS,
  SCHEME_INQUIRY_ANCHOR,
} from "@/utils/const";

const SchemeBenefits = ({ benefits }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const items = benefits?.items || [];
  const totalItems = items.length;

  useEffect(() => {
    if (isPaused || totalItems <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalItems);
    }, SCHEME_BENEFITS_SLIDE_MS);
    return () => clearInterval(timer);
  }, [isPaused, totalItems]);

  if (totalItems === 0) return null;

  const activeItem = items[activeIndex];
  const nextIdx1 = (activeIndex + 1) % totalItems;
  const nextIdx2 = (activeIndex + 2) % totalItems;

  return (
    <section className="py-6 sm:py-8 lg:py-10 bg-gradient-to-b from-white via-slate-50/50 to-white relative overflow-hidden">
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className={CONTAINER_CLASS}>
        <SectionHeading
          tag_title={benefits?.tag_title}
          title_dark={benefits?.title_dark}
          title_light={benefits?.title_light}
          desc={benefits?.desc}
          align="center"
          className="max-w-7xl"
        />

        <div
          className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-5 lg:gap-6 items-stretch"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="lg:col-span-7 xl:col-span-8 flex flex-col">
            <div className="group relative w-full h-full min-h-[460px] sm:min-h-[500px] rounded-3xl overflow-hidden shadow-xl border border-slate-200/80 flex flex-col justify-between p-3 sm:p-6 transition-all duration-500">
              <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-amber-400 via-orange-500 to-amber-300 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left ease-out z-30" />

              {activeItem?.image && (
                <RenderImage
                  key={activeItem?.image}
                  fileKey={activeItem?.image}
                  alt={activeItem?.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-black/35 z-10" />
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none z-20" />

              <div className="relative z-20 flex items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-950/75 backdrop-blur-md border border-white/20 text-amber-300 text-xs sm:text-sm font-bold shadow-lg">
                  <SparklesIcon className="w-4 h-4 text-amber-400 animate-pulse" />
                  <span>{benefits?.advantage_label || "Advantage"} 0{activeIndex + 1}</span>
                </div>

                {activeItem?.badge && (
                  <div className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-xs font-semibold">
                    <CircleCheckIcon className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{activeItem?.badge}</span>
                  </div>
                )}
              </div>

              <div className="relative z-20 pt-8">
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight mb-3">
                  {activeItem?.title}
                </h3>
                <p className="text-xs sm:text-sm md:text-base text-slate-200 leading-relaxed font-normal mb-3 sm:mb-6 text-justify">
                  {activeItem?.description}
                </p>

                {(activeItem?.tag || activeItem?.btn_text) && (
                  <div className="pt-4 border-t border-white/20 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm font-semibold text-slate-300">
                    {activeItem?.tag && (
                      <div className="inline-flex items-center gap-2 text-emerald-400 font-bold">
                        <CircleCheckIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{activeItem?.tag}</span>
                      </div>
                    )}
                    {activeItem?.btn_text && (
                      <a
                        href={activeItem?.btn_link || SCHEME_INQUIRY_ANCHOR}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold transition-all hover:scale-105 active:scale-95 shadow-md"
                      >
                        <span>{activeItem?.btn_text}</span>
                        <ArrowRightIcon className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 xl:col-span-4 flex flex-col gap-3 sm:gap-5 justify-between">
            {[
              { item: items[nextIdx1], index: nextIdx1, label: benefits?.next_label || "Next Advantage" },
              { item: items[nextIdx2], index: nextIdx2, label: benefits?.upcoming_label || "Upcoming Advantage" },
            ].map(({ item, index, label }) => (
              <div
                key={index}
                onClick={() => setActiveIndex(index)}
                role="button"
                tabIndex={0}
                aria-label={`Switch to benefit ${item?.title}`}
                className="group relative flex-1 min-h-[220px] rounded-3xl overflow-hidden border border-slate-200/80 hover:border-amber-400/90 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer p-3 sm:p-5 flex flex-col justify-between"
              >
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-amber-400 to-orange-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left z-30" />

                {item?.image && (
                  <RenderImage
                    fileKey={item?.image}
                    alt={item?.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-108 transition-all duration-500 ease-out"
                  />
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/60 to-black/35 group-hover:via-slate-950/50 transition-colors duration-300 z-10" />

                <div className="relative z-20 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/20 text-slate-200 text-xs font-bold">
                    <span className="w-2 h-2 rounded-full bg-amber-400" />
                    {label} • 0{index + 1}
                  </span>

                  <div className="w-8 h-8 rounded-xl bg-white/20 backdrop-blur-md border border-white/30 text-white flex items-center justify-center group-hover:bg-amber-400 group-hover:text-slate-950 group-hover:rotate-45 transition-all duration-300 shadow-xs">
                    <ArrowUpRightIcon className="w-3.5 h-3.5" />
                  </div>
                </div>

                <div className="relative z-20">
                  <h4 className="text-base sm:text-lg font-bold text-white group-hover:text-amber-300 transition-colors duration-200 mb-1 leading-snug line-clamp-1">
                    {item?.title}
                  </h4>
                  <p className="text-xs lg:text-sm text-slate-300 line-clamp-2 leading-relaxed font-semibold mb-2.5 text-justify">
                    {item?.description}
                  </p>

                  <div className="pt-2 border-t border-white/15 flex items-center justify-between text-[11px] font-bold text-slate-300">
                    <span className="text-slate-400">0{index + 1} / 0{totalItems}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 mt-4 sm:mt-8 pt-3 sm:pt-5 border-t border-slate-200/80">
          <div className="flex items-center gap-1.5 sm:gap-2">
            {items.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Go to advantage ${idx + 1}`}
                className={`transition-all duration-500 rounded-full cursor-pointer h-2.5 ${activeIndex === idx
                  ? "w-10 bg-gradient-to-r from-amber-500 to-orange-500 shadow-[0_0_12px_rgba(251,191,36,0.5)]"
                  : "w-2.5 bg-slate-200 hover:bg-slate-300"
                  }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-500 mr-2">
              {String(activeIndex + 1).padStart(2, "0")} / {String(totalItems).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev - 1 + totalItems) % totalItems)}
              aria-label="Previous advantage"
              className="w-10 h-10 rounded-xl bg-slate-50 hover:bg-[#1b1969] border border-slate-200 hover:border-[#1b1969] text-slate-700 hover:text-white flex items-center justify-center transition-all duration-300 shadow-xs cursor-pointer active:scale-95"
            >
              <ChevronLeftIcon className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev + 1) % totalItems)}
              aria-label="Next advantage"
              className="w-10 h-10 rounded-xl bg-slate-50 hover:bg-[#1b1969] border border-slate-200 hover:border-[#1b1969] text-slate-700 hover:text-white flex items-center justify-center transition-all duration-300 shadow-xs cursor-pointer active:scale-95"
            >
              <ChevronRightIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SchemeBenefits;
