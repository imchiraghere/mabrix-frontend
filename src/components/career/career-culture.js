import React from "react";
import SectionHeading from "@/components/global/section-heading";
import RenderIcon from "@/components/global/render-icon";
import { CONTAINER_CLASS } from "@/utils/const";

const CareerCulture = ({ data }) => {
  const cards = Array.isArray(data?.cards) ? data.cards : [];
  if (!data || cards.length === 0) return null;

  return (
    <section className="py-6 lg:py-10 bg-white">
      <div className={CONTAINER_CLASS}>
        <SectionHeading data={data} align="center" className="max-w-3xl" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {cards.map((item, idx) => (
            <div
              key={item?.id || idx}
              className="group relative rounded-3xl bg-slate-50/80 hover:bg-white border border-slate-200/90 hover:border-amber-400 p-5 sm:p-6 shadow-xs hover:shadow-[0_18px_40px_rgba(27,25,105,0.08)] transition-all duration-300 text-left"
            >
              <div className="flex items-center justify-between gap-3 mb-3.5">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#1b1969] group-hover:bg-[#ffbe18] text-[#ffbe18] group-hover:text-[#0c1033] flex items-center justify-center transition-colors duration-300 shrink-0">
                  <RenderIcon name={item?.icon} size={20} />
                </div>
                {item?.metric && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-[#1b1969] text-[11px] sm:text-xs font-bold">
                    {item?.metric}
                  </span>
                )}
              </div>

              <h3 className="text-base sm:text-lg lg:text-xl font-bold text-[#1b1969] group-hover:text-amber-600 transition-colors">
                {item?.title}
              </h3>
              {item?.desc && (
                <p className="text-xs sm:text-sm text-slate-600 font-semibold leading-relaxed mt-1.5 text-justify sm:text-left">
                  {item?.desc}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CareerCulture;
