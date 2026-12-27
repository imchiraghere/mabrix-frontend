import { useState } from "react";
import SectionHeading from "@/components/global/section-heading";
import RenderIcon from "@/components/global/render-icon";
import { ABOUT_ANATOMY_CARDS, CONTAINER_CLASS } from "@/utils/const";
import LoaderLogo from "@/components/global/loader-logo";

export default function AboutLogoStory({ data }) {
  const [isAccelerated, setIsAccelerated] = useState(false);

  if (!data) return null;

  return (
    <section className="py-6 sm:py-8 lg:py-10 bg-slate-50/80 relative overflow-hidden">
      <div className="absolute top-1/3 -right-20 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className={CONTAINER_CLASS}>
        <SectionHeading
          tag_title={data?.tag_title}
          title_dark={data?.title_dark}
          title_light={data?.title_light}
          desc={data?.desc}
          align="center"
        />

        <div className="bg-gradient-to-br from-slate-900 via-[#101438] to-[#1b1969] rounded-3xl p-3 sm:p-6 lg:p-10 text-white relative overflow-hidden shadow-2xl border border-slate-800 my-8">
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
            {/* Animated SVG Emblem Showcase */}
            <div
              className="lg:col-span-5 flex flex-col items-center justify-center text-center p-3 sm:p-6 bg-white/[0.04] hover:bg-white/[0.07] backdrop-blur-md rounded-3xl border border-white/10 hover:border-amber-400/50 transition-all duration-500 shadow-xl group cursor-pointer"
              onMouseEnter={() => setIsAccelerated(true)}
              onMouseLeave={() => setIsAccelerated(false)}
            >
              <div className="relative mb-3">
                <LoaderLogo
                  size={150}
                  speed={isAccelerated ? "fast" : "normal"}
                  glow={true}
                />
              </div>

              <div className="mt-2">
                {data?.emblem_title && (
                  <h4 className="text-xl sm:text-2xl font-black tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-200">
                    {data.emblem_title}
                  </h4>
                )}
                {data?.emblem_subtitle && (
                  <p className="text-xs sm:text-sm text-amber-300 font-semibold tracking-wider uppercase mt-1">
                    {data.emblem_subtitle}
                  </p>
                )}
                {data?.emblem_badge && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-[11px] font-semibold mt-3">
                    <RenderIcon name={data?.emblem_badge_icon} size={12} className="text-amber-400" />
                    <span>{data.emblem_badge}</span>
                  </span>
                )}
              </div>
            </div>

            {/* Narrative & Symbolic Dual Breakdown */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              {data?.mythology_tag && (
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-400 text-xs sm:text-sm font-semibold w-fit mb-4">
                  <RenderIcon name={data?.mythology_icon} size={16} />
                  <span>{data.mythology_tag}</span>
                </div>
              )}

              {data?.content && (
                <p className="text-xs sm:text-sm md:text-base text-slate-200 leading-relaxed font-semibold mb-6 text-justify">
                  {data.content}
                </p>
              )}

              {/* Dual Brand Anatomy Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {
                    ABOUT_ANATOMY_CARDS.map(({ key, iconKey, titleKey, descKey }) => {
                      const title = data?.[titleKey];
                      const desc = data?.[descKey];
                      if (!title && !desc) return null;
                      return (
                        <div
                          key={key}
                          className="bg-white/[0.05] border border-white/10 hover:border-amber-400/60 rounded-2xl p-4 transition-all duration-300"
                        >
                          <div className="flex items-center gap-2 text-amber-400 font-bold text-sm mb-1">
                            <RenderIcon name={data?.[iconKey]} size={18} />
                            <span>{title}</span>
                          </div>
                          {desc && (
                            <p className="text-xs sm:text-sm font-semibold text-slate-300 leading-snug text-justify">
                              {desc}
                            </p>
                          )}
                        </div>
                      );
                    })
                  }
              </div>
            </div>
          </div>
        </div>

        {/* Core Brand Pillars */}
        {data?.pillars?.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {
              data.pillars.map((pillar, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl sm:rounded-3xl p-4 border border-slate-200 hover:border-amber-400 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1.5 group flex flex-col"
                >
                  <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 border border-amber-200/60 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-amber-400 group-hover:text-slate-950 transition-all duration-300">
                    <RenderIcon name={pillar?.icon} size={22} />
                  </div>

                  <h4 className="text-sm sm:text-base font-bold text-[#1b1969] mb-2 group-hover:text-amber-600 transition-colors">
                    {pillar?.title}
                  </h4>

                  {pillar?.desc && (
                    <p className="text-xs lg:text-sm text-slate-700 leading-relaxed font-semibold text-justify">
                      {pillar.desc}
                    </p>
                  )}
                </div>
              ))
            }
          </div>
        )}
      </div>
    </section>
  );
}
