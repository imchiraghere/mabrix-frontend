import React from "react";
import SectionHeading from "@/components/global/section-heading";
import { CONTAINER_CLASS } from "@/utils/const";
import RenderIcon from "@/components/global/render-icon";
import { tpl } from "@/utils/labels";

const ProductHowItWorks = ({ howItWorks = [], title = "", labels = {} }) => {
  return (
    <section className="py-8 sm:py-12 lg:py-16 bg-white text-slate-800">
      <div className={CONTAINER_CLASS}>
        <SectionHeading
          tag_title={labels.steps_tag}
          title_dark={labels.steps_title_dark}
          title_light={labels.steps_title_light}
          desc={tpl(labels.steps_desc, { title })}
          align="left"
          mb="mb-8 sm:mb-12"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {howItWorks.map((item, index) => (
            <div
              key={index}
              className="group relative bg-[#f8fafc] rounded-3xl p-6 sm:p-7 border border-slate-200/80 hover:border-amber-400/80 hover:bg-white hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="w-12 h-12 rounded-2xl bg-[#1b1969] text-white group-hover:bg-amber-500 group-hover:text-slate-950 font-black text-sm flex items-center justify-center transition-colors shadow-sm">
                    {item.step}
                  </span>
                  {index < howItWorks.length - 1 && (
                    <span className="hidden lg:block text-slate-300 group-hover:text-amber-500 transition-colors">
                      <RenderIcon name={labels.steps_arrow_icon} size={20} />
                    </span>
                  )}
                </div>

                <h3 className="text-base sm:text-lg font-bold text-[#1b1969] leading-snug mb-3 group-hover:text-amber-600 transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default ProductHowItWorks;