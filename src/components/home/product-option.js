import React, { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { HouseIcon, CheckIcon } from "@animateicons/react/lucide";
import { CONTAINER_CLASS } from "@/utils/const";
import SectionHeading from "@/components/global/section-heading";
import RenderImage from "@/components/global/render-image";
import { RenderIcon } from "@/components/global/render-icon";

const AUTO_SLIDE_DELAY_MS = 4500;
const SLIDE_SPEED_MS = 550;

export default function ProductOption({ data }) {
  const plants = Array.isArray(data?.plants) ? data.plants : [];
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef(null);
  const tabStripRef = useRef(null);
  const tabRefs = useRef([]);

  const totalPlants = plants.length;
  const safeActiveIndex = activeIndex < totalPlants ? activeIndex : 0;

  const hasMountedRef = useRef(false);

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    const strip = tabStripRef.current;
    const activeButton = tabRefs.current[safeActiveIndex];
    if (!strip || !activeButton) return;

    const targetLeft =
      activeButton.offsetLeft - strip.clientWidth / 2 + activeButton.offsetWidth / 2;
    strip.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
  }, [safeActiveIndex]);

  const handleTabSelect = useCallback(
    (index) => {
      setActiveIndex(index);
      const swiper = swiperRef.current;
      if (!swiper) return;
      if (totalPlants > 1) {
        swiper.slideToLoop(index);
      } else {
        swiper.slideTo(index);
      }
    },
    [totalPlants]
  );

  const handlePauseAutoplay = useCallback(() => {
    swiperRef.current?.autoplay?.stop();
  }, []);

  const handleResumeAutoplay = useCallback(() => {
    if (totalPlants > 1) {
      swiperRef.current?.autoplay?.start();
    }
  }, [totalPlants]);

  if (totalPlants === 0) return null;

  return (
    <section
      id="product-options"
      className="py-6 sm:py-8 lg:py-10 bg-white text-slate-800"
    >
      <div className={CONTAINER_CLASS}>
        <SectionHeading
          tag_title={data?.tag_title}
          title_dark={data?.title_dark}
          title_light={data?.title_light}
          desc={data?.desc}
          align="left"
          mb="mb-3 sm:mb-4"
        />

        <div
          onMouseEnter={handlePauseAutoplay}
          onMouseLeave={handleResumeAutoplay}
        >
          <div
            ref={tabStripRef}
            className="flex flex-nowrap gap-2 sm:gap-3 overflow-x-auto pb-2 mb-3 sm:mb-4 no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0"
          >
            {plants.map((plant, idx) => {
              const isActive = idx === safeActiveIndex;
              return (
                <button
                  key={plant.id ?? idx}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => handleTabSelect(idx)}
                  className={
                    "flex items-center justify-center gap-2 px-3.5 py-2.5 sm:px-4 sm:py-3.5 rounded-xl border text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer whitespace-nowrap select-none shrink-0 sm:flex-1 sm:min-w-fit " +
                    (isActive
                      ? "bg-[#1b1969] text-white border-t-transparent border-x-transparent border-b-4 border-b-amber-400 shadow-sm"
                      : "bg-white text-[#1b1969] border-slate-200/90 hover:bg-slate-50 hover:border-slate-300")
                  }
                >
                  <RenderIcon
                    name={plant.iconName}
                    size={17}
                    fallback={HouseIcon}
                    className={
                      "transition-colors duration-300 " +
                      (isActive ? "text-amber-400" : "text-[#1b1969]")
                    }
                  />
                  <span>{plant.tabLabel}</span>
                </button>
              );
            })}
          </div>

          <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 p-4 sm:p-4 lg:p-6 shadow-xs overflow-hidden">
            <Swiper
              modules={[Autoplay]}
              slidesPerView={1}
              spaceBetween={24}
              speed={SLIDE_SPEED_MS}
              loop={totalPlants > 1}
              autoHeight
              autoplay={
                totalPlants > 1
                  ? {
                    delay: AUTO_SLIDE_DELAY_MS,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                  }
                  : false
              }
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
              onSlideChange={(swiper) => {
                setActiveIndex(swiper.realIndex);
              }}
              className="w-full"
            >
              {plants.map((plant, idx) => (
                <SwiperSlide key={plant.id ?? idx}>
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-10">
                    <div className="lg:col-span-5">
                      <div className="lg:sticky lg:top-28">
                        <div className="relative w-full aspect-[16/10] sm:aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/60 shadow-xs">
                          {plant?.image && (
                            <RenderImage
                              fileKey={plant.image}
                              alt={plant.title}
                              className="w-full h-full object-cover"
                            />
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-7 flex flex-col">
                      <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-[#1b1969] leading-snug mb-1.5 sm:mb-2">
                        {plant?.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed mb-4">
                        {plant?.desc}
                      </p>

                      {plant?.bestFor && (
                        <div className="bg-amber-50/90 border border-amber-200/70 rounded-xl p-3 sm:px-4 sm:py-3 flex items-start gap-2.5 mb-4 sm:mb-5">
                          <CheckIcon className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span className="text-xs sm:text-sm font-semibold text-slate-800 leading-snug">
                            <strong className="text-[#1b1969] font-bold">
                              Best for:
                            </strong>{" "}
                            {plant.bestFor}
                          </span>
                        </div>
                      )}

                      {plant?.howItWorks?.length > 0 && (
                        <div className="mb-4 sm:mb-5">
                          <h4 className="text-[11px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                            How it works
                          </h4>
                          <div className="space-y-2">
                            {plant.howItWorks.map((step, stepIdx) => (
                              <div
                                key={stepIdx}
                                className="bg-slate-50 border border-slate-100 rounded-xl px-3 py-2 sm:px-3.5 sm:py-2.5 flex items-start sm:items-center gap-2.5 sm:gap-3"
                              >
                                <span className="w-5 h-5 rounded-full bg-amber-400 text-[#1b1969] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
                                  {stepIdx + 1}
                                </span>
                                <span className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                                  {step}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {plant?.ctaLabel && (
                        <div>
                          <Link
                            href={plant?.ctaLink || "#"}
                            className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-xl bg-[#1b1969] text-white hover:bg-amber-400 hover:text-[#1b1969] font-bold text-xs sm:text-sm transition-all duration-300 shadow-sm text-center"
                          >
                            {plant.ctaLabel}
                          </Link>
                        </div>
                      )}
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
}
