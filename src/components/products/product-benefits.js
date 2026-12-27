import React from "react";
import SectionHeading from "@/components/global/section-heading";
import { CONTAINER_CLASS } from "@/utils/const";
import RenderIcon from "@/components/global/render-icon";
import { tpl } from "@/utils/labels";

const ProductBenefits = ({ benefits = [], title = "", labels = {} }) => {
  return (
    <section className="py-8 sm:py-12 lg:py-16 bg-white text-slate-800 border-t border-slate-200/80">
      <div className={CONTAINER_CLASS}>
        <SectionHeading
          tag_title={labels.benefits_tag}
          title_dark={labels.benefits_title_dark}
          title_light={tpl(labels.benefits_title_light, { title })}
          desc={labels.benefits_desc}
          align="left"
          mb="mb-8 sm:mb-12"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group p-6 sm:p-7 rounded-3xl bg-slate-50 border border-slate-200/80 hover:border-amber-400 hover:bg-white hover:shadow-lg transition-all duration-300 flex items-start gap-4"
            >
              <div className="w-9 h-9 rounded-2xl bg-amber-500/10 text-amber-600 group-hover:bg-amber-500 group-hover:text-slate-950 flex items-center justify-center shrink-0 transition-colors mt-0.5">
                <RenderIcon name={labels.benefits_item_icon} size={18} className="stroke-[2.5]" />
              </div>
              <div>
                <p className="text-xs sm:text-sm text-slate-700 font-bold leading-relaxed group-hover:text-[#1b1969] transition-colors">
                  {benefit}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default ProductBenefits;