import React from "react";
import RenderImage from "@/components/global/render-image";
import RenderIcon from "@/components/global/render-icon";
import Tag from "@/components/global/tag";
import { CONTAINER_CLASS } from "@/utils/const";

const ProductOverview = ({ product = {}, labels = {} }) => {
  const {
    title = "",
    category = "",
    overview = {},
    image,
    cardImage,
    idealFor = "",
    warranty = "",
    roiPeriod = "",
    subsidyText = "",
    glance = [],
  } = product;

  const displayImage = cardImage || image;

  return (
    <section className="py-8 sm:py-12 lg:py-16 bg-white text-slate-800">
      <div className={CONTAINER_CLASS}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden border border-slate-200 shadow-xl bg-slate-900 group">
              <RenderImage
                fileKey={displayImage}
                alt={title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent pointer-events-none" />

              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-slate-950/80 backdrop-blur-md border border-white/10 text-white">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                    <RenderIcon name={labels.overview_badge_icon} size={14} />
                    {warranty}
                  </span>
                  <span className="text-xs text-slate-300 font-semibold">
                    {labels.overview_payback_label} <strong className="text-white">{roiPeriod}</strong>
                  </span>
                </div>
                <p className="text-xs text-slate-200 font-medium">
                  {labels.overview_ideal_label} <span className="text-amber-200 font-semibold">{idealFor}</span>
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {glance.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3.5 sm:p-4 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-amber-400/60 transition-all hover:shadow-xs"
                >
                  <span className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-400 mb-1">
                    {item.label}
                  </span>
                  <span className="text-xs sm:text-sm font-extrabold text-[#1b1969]">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="mb-4">
              <Tag
                text={overview?.badge || category}
                icon={labels.overview_tag_icon}
                dotClassName="!w-2.5 !h-2.5 rounded-full"
              />
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1b1969] tracking-tight leading-tight mb-4 sm:mb-5">
              {overview?.title || title}
            </h2>

            <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed mb-6">
              {overview?.desc || product.desc}
            </p>

            {subsidyText && (
              <div className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-300/60 flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                  <RenderIcon name={labels.overview_subsidy_icon} size={16} />
                </div>
                <div>
                  <span className="text-xs font-bold text-amber-900 uppercase tracking-wider">
                    {labels.overview_subsidy_label}
                  </span>
                  <p className="text-xs sm:text-sm text-slate-800 font-bold mt-0.5">
                    {subsidyText}
                  </p>
                </div>
              </div>
            )}

            <div className="space-y-3 mb-8">
              {(overview?.keyPoints || []).map((point, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                    <RenderIcon name={labels.overview_keypoint_icon} size={13} className="stroke-[3]" />
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                    {point}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#specs"
                className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl bg-[#1b1969] hover:bg-[#252285] text-white font-bold text-sm shadow-md hover:shadow-xl transition-all"
              >
                <span>{labels.overview_cta_text}</span>
                <RenderIcon name={labels.overview_cta_icon} size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default ProductOverview;
