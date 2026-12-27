import React from "react";
import SectionHeading from "@/components/global/section-heading";
import { CONTAINER_CLASS } from "@/utils/const";
import RenderIcon from "@/components/global/render-icon";

const ProductComponents = ({ components = [], labels = {} }) => {
  return (
    <section className="py-8 sm:py-12 lg:py-16 bg-[#f8fafc] text-slate-800 border-t border-slate-200/80">
      <div className={CONTAINER_CLASS}>
        <SectionHeading
          tag_title={labels.components_tag}
          title_dark={labels.components_title_dark}
          title_light={labels.components_title_light}
          desc={labels.components_desc}
          align="left"
          mb="mb-8 sm:mb-12"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {components.map((comp, index) => (
            <div
              key={index}
              className="group bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-2xs hover:shadow-xl hover:border-amber-400 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="w-10 h-10 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center shrink-0">
                    <RenderIcon name={labels.components_item_icon} size={20} />
                  </span>
                  {comp.badge && (
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#1b1969] text-white">
                      {comp.badge}
                    </span>
                  )}
                </div>

                <h3 className="text-base sm:text-lg font-bold text-[#1b1969] leading-snug mb-2 group-hover:text-amber-600 transition-colors">
                  {comp.name}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
                  {comp.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default ProductComponents;