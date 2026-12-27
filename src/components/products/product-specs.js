import React from "react";
import SectionHeading from "@/components/global/section-heading";
import { CONTAINER_CLASS } from "@/utils/const";
import RenderIcon from "@/components/global/render-icon";
import { tpl } from "@/utils/labels";

const ProductSpecs = ({ specifications = [], title = "", labels = {} }) => {
  const hasNote =
    labels.specs_note_title ||
    labels.specs_note_desc ||
    labels.specs_note_badge ||
    labels.specs_note_icon;

  return (
    <section
      id="specs"
      className="py-12 sm:py-16 lg:py-20 bg-[#0c1033] text-white relative overflow-hidden"
    >
      <div className="h-[3px] w-full gradient-line-loop absolute top-0 inset-x-0" />
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#ffbe18]/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-indigo-500/15 blur-3xl pointer-events-none" />

      <div className={`${CONTAINER_CLASS} relative z-10`}>
        {/* Header Row + Inline Certification Strip */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
          <SectionHeading
            tag_title={labels.specs_tag}
            title_dark={labels.specs_title_dark}
            title_light={labels.specs_title_light}
            desc={tpl(labels.specs_desc, { title })}
            color="#ffbe18"
            align="left"
            mb="mb-0"
            className="max-w-2xl"
            titleClassName="!text-white"
            descClassName="!text-slate-300"
          />

          {hasNote && (
            <div className="flex items-center gap-3.5 px-4 py-3.5 rounded-2xl bg-white/[0.06] border border-white/15 backdrop-blur-md lg:max-w-md shrink-0">
              {labels.specs_note_icon && (
                <div className="w-10 h-10 rounded-xl bg-[#ffbe18]/15 border border-[#ffbe18]/30 text-[#ffbe18] flex items-center justify-center shrink-0">
                  <RenderIcon name={labels.specs_note_icon} size={20} />
                </div>
              )}
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  {labels.specs_note_title && (
                    <h4 className="text-xs sm:text-sm font-bold text-white leading-snug">
                      {labels.specs_note_title}
                    </h4>
                  )}
                  {labels.specs_note_badge && (
                    <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#ffbe18] text-[#0c1033] whitespace-nowrap">
                      {labels.specs_note_badge}
                    </span>
                  )}
                </div>
                {labels.specs_note_desc && (
                  <p className="text-xs text-slate-300 font-medium leading-relaxed mt-0.5">
                    {labels.specs_note_desc}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Full-Width 2-Column Architectural Spec Matrix */}
        <div className="rounded-3xl bg-white/[0.04] border border-white/10 backdrop-blur-sm p-5 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-10 lg:gap-x-14">
            {specifications.map((spec, index) => (
              <div
                key={index}
                className="group flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-4 py-4 border-b border-white/10 hover:bg-white/[0.03] px-3 -mx-3 rounded-xl transition-colors"
              >
                <div className="flex items-center gap-2.5 shrink-0 sm:max-w-[48%]">
                  <span className="w-6 h-6 rounded-lg bg-[#ffbe18]/15 text-[#ffbe18] group-hover:bg-[#ffbe18] group-hover:text-[#0c1033] flex items-center justify-center shrink-0 transition-colors">
                    {labels.specs_item_icon ? (
                      <RenderIcon name={labels.specs_item_icon} size={13} />
                    ) : (
                      <span className="w-1.5 h-1.5 rounded-full bg-current" />
                    )}
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-slate-300 group-hover:text-[#ffbe18] transition-colors">
                    {spec.label}
                  </span>
                </div>

                <span className="text-xs sm:text-sm font-bold text-white leading-relaxed sm:text-right pl-8 sm:pl-0">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
export default ProductSpecs;