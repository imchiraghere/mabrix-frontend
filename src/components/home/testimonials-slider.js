import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { ChevronLeftIcon, ChevronRightIcon, ArrowUpRightIcon, CircleCheckIcon } from "@animateicons/react/lucide";
import { CONTAINER_CLASS, PAGES_SLUG } from "@/utils/const";
import Button from "@/components/global/button";
import SectionHeading from "@/components/global/section-heading";
import RenderImage from "@/components/global/render-image";

const TestimonialsSlider = ({ data }) => {
  const swiperRef = useRef(null);
  const content = data;
  if (!content) return null;

  const rawItems = Array.isArray(content.items)
    ? content.items
    : Array.isArray(content.testimonials)
      ? content.testimonials
      : [];

  const count = Number(content.count) > 0 ? Number(content.count) : 8;
  const items = rawItems.slice(0, count);

  if (!items.length) return null;

  return (
      <section id="testimonials" className="py-6 sm:py-8 lg:py-10 bg-white text-slate-800">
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
                href={PAGES_SLUG.TESTIMONIALS || "/testimonials"}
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
                  className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-[#1b1969] border border-slate-200 hover:border-[#1b1969] text-slate-700 hover:text-white flex items-center justify-center transition-all shadow-xs cursor-pointer active:scale-95"
                >
                  <ChevronLeftIcon size={17} />
                </button>
                <button
                  type="button"
                  onClick={() => swiperRef.current?.slideNext()}
                  aria-label="Next slide"
                  className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-[#1b1969] border border-slate-200 hover:border-[#1b1969] text-slate-700 hover:text-white flex items-center justify-center transition-all shadow-xs cursor-pointer active:scale-95"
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
            slidesPerView={1.15}
            loop={items.length > 3}
            speed={650}
            autoplay={
              items.length > 1
                ? { delay: 3000, disableOnInteraction: false, pauseOnMouseEnter: true }
                : false
            }
            breakpoints={{
              640: { slidesPerView: 2.1, spaceBetween: 18 },
              1024: { slidesPerView: 3.1, spaceBetween: 20 },
              1280: { slidesPerView: 3.5, spaceBetween: 22 },
            }}
            className="w-full -mx-4 sm:mx-0 px-4 sm:px-0"
          >
            {items.map((item, idx) => (
              <SwiperSlide key={item.id ?? idx} className="!h-auto">
                <div className="group relative aspect-[4/3] w-full bg-slate-100 rounded-2xl overflow-hidden border border-slate-200/90 hover:border-amber-400 shadow-xs hover:shadow-xl transition-all duration-300 select-none">
                  <RenderImage
                    fileKey={item.image || item.img}
                    alt={item.alt || item.title || item.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  <div className="absolute top-3 left-3 z-10 pointer-events-none">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-[#101438]/85 text-amber-300 backdrop-blur-md shadow-xs border border-white/10">
                      <CircleCheckIcon size={13} className="text-amber-400" />
                      {item.rating || 5}★ Verified Review
                    </span>
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/45 to-transparent backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-4 pointer-events-none z-20">
                    <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                      <p className="text-[11px] font-semibold text-amber-300 tracking-wider uppercase mb-1">
                        {item.role || "Verified Client"}
                      </p>
                      <h4 className="text-sm sm:text-base font-bold text-white mb-2 leading-snug">
                        {item.title || item.name}
                      </h4>
                      <p className="text-xs text-slate-200 line-clamp-3 leading-relaxed">
                        "{item.review || item.feedback || item.quote || item.desc}"
                      </p>
                    </div>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent pointer-events-none group-hover:opacity-0 transition-opacity duration-300 z-10">
                    <h4 className="text-sm font-bold text-white leading-snug line-clamp-1">
                      {item.title || item.name}
                    </h4>
                    <p className="text-[11px] font-medium text-amber-300 mt-0.5">
                      {item.role || "Verified Client"}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
      );
  };

      export default TestimonialsSlider;
