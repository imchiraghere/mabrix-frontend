import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ArrowUpRightIcon,
  SunIcon,
} from "@animateicons/react/lucide";
import { CONTAINER_CLASS, PAGES_SLUG } from "@/utils/const";
import Button from "@/components/global/button";
import SectionHeading from "@/components/global/section-heading";
import RenderImage from "@/components/global/render-image";

const PortfolioSlider = ({ data }) => {
  const swiperRef = useRef(null);
  const content = data;
  if (!content) return null;

  const rawItems = Array.isArray(content.cards)
    ? content.cards
    : Array.isArray(content.card)
      ? content.card
      : Array.isArray(content.items)
        ? content.items
        : [];

  const count = Number(content.count) > 0 ? Number(content.count) : 8;
  const items = rawItems.slice(0, count);

  if (!items.length) return null;

  return (
    <section id="portfolio-slider" className="py-6 sm:py-8 lg:py-10">
      <div className={CONTAINER_CLASS}>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-4 sm:mb-6">
          <SectionHeading
            tag_title={content.tag_title}
            title_dark={content.title_dark}
            title_light={content.title_light}
            desc={content.desc}
            align="left"
            mb=""
            className="max-w-3xl"
          />

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Button
              href={PAGES_SLUG.PORTFOLIO}
              variant="outline"
              size="sm"
              rightIcon={<ArrowUpRightIcon size={14} />}
            >
              View all
            </Button>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => swiperRef.current?.slidePrev()}
                aria-label="Previous slide"
                className="w-9 h-9 rounded-xl bg-white hover:bg-[#1b1969] border border-slate-200 hover:border-[#1b1969] text-slate-700 hover:text-white flex items-center justify-center transition-all shadow-xs cursor-pointer active:scale-95"
              >
                <ChevronLeftIcon size={17} />
              </button>
              <button
                type="button"
                onClick={() => swiperRef.current?.slideNext()}
                aria-label="Next slide"
                className="w-9 h-9 rounded-xl bg-white hover:bg-[#1b1969] border border-slate-200 hover:border-[#1b1969] text-slate-700 hover:text-white flex items-center justify-center transition-all shadow-xs cursor-pointer active:scale-95"
              >
                <ChevronRightIcon size={17} />
              </button>
            </div>
          </div>
        </div>

        <Swiper
          onBeforeInit={(swiper) => {
            swiperRef.current = swiper;
          }}
          modules={[Autoplay]}
          spaceBetween={16}
          slidesPerView={1.2}
          loop={items.length > 3}
          speed={600}
          autoplay={
            items.length > 1
              ? { delay: 3000, disableOnInteraction: false, pauseOnMouseEnter: true }
              : false
          }
          breakpoints={{
            640: { slidesPerView: 2.2, spaceBetween: 18 },
            1024: { slidesPerView: 3.2, spaceBetween: 20 },
            1280: { slidesPerView: 3, spaceBetween: 22 },
          }}
          className="w-full -mx-4 sm:mx-0 px-4 sm:px-0"
        >
          {items.map((item, idx) => (
            <SwiperSlide key={item.id ?? idx} className="!h-auto">
              <div className="group relative aspect-[4/3] w-full bg-slate-100 rounded-2xl overflow-hidden border border-slate-200/90 hover:border-amber-400 shadow-xs hover:shadow-xl transition-all duration-300 select-none">
                <RenderImage
                  fileKey={item.img || item.image}
                  alt={item.name || item.title}
                  className="w-full h-full object-fit transition-transform duration-700 ease-out group-hover:scale-108"
                />

                <div className="absolute top-3 left-3 z-10 pointer-events-none">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-[#101438]/85 text-amber-300 backdrop-blur-md shadow-xs border border-white/10">
                    <SunIcon size={13} className="text-amber-400" />
                    #{String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-slate-750/90 via-slate-750/30 to-transparent flex flex-col justify-end p-4 pointer-events-none z-10">
                  <h4 className="text-sm font-bold text-white leading-snug line-clamp-1 mb-1">
                    {item.name || item.title}
                  </h4>
                  <div className="flex items-center justify-between text-[11px] font-medium text-slate-300">
                    <span>{item.location}</span>
                    <span className="font-bold text-amber-400">{item.capacity}</span>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default PortfolioSlider;
