import RenderImage from "@/components/global/render-image";
import { ArrowRightIcon, ShieldCheckIcon, CircleCheckIcon } from "@animateicons/react/lucide";
import SectionHeading from "@/components/global/section-heading";
import { CONTAINER_CLASS, SCHEME_INQUIRY_ANCHOR } from "@/utils/const";

const SchemeProcess = ({ process }) => {
  if (!process?.steps?.length) return null;

  return (
    <section className="py-6 sm:py-8 lg:py-10 bg-gradient-to-b from-slate-50/70 via-white to-slate-50/70 relative overflow-hidden">
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className={CONTAINER_CLASS}>
        <SectionHeading
          tag_title={process?.tag_title}
          title_dark={process?.title_dark}
          title_light={process?.title_light}
          desc={process?.desc}
          align="center"
          className="max-w-7xl"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6 items-stretch">
            {
              process.steps.map((step, idx) => (
                <div
                  key={idx}
                  className="group relative flex flex-col bg-white rounded-3xl p-3 sm:p-5 border border-slate-200/80 shadow-xs hover:shadow-2xl hover:border-amber-400 hover:-translate-y-1.5 transition-all duration-300 overflow-hidden"
                >
                  <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-amber-400 via-orange-500 to-amber-300 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left ease-out z-20" />
                  <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-amber-400/0 rounded-full blur-2xl group-hover:bg-amber-400/20 transition-all duration-500 pointer-events-none" />

                    { step?.img && (
                      <div className="relative h-44 sm:h-48 w-full rounded-2xl overflow-hidden bg-slate-100 shadow-xs">
                        <RenderImage
                          fileKey={step?.img}
                          alt={step?.title}
                          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/15 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300" />
                        <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none z-10" />
                      </div>
                    )}

                  <div className="pt-4 flex flex-col flex-1 justify-between relative z-10">
                    <div>
                        { step?.number && (
                          <span className="block text-2xl sm:text-3xl font-extrabold text-amber-500/80 tracking-tight mb-1">
                            {step?.number}
                          </span>
                        )}
                      <h4 className="text-base sm:text-lg font-bold text-[#1b1969] group-hover:text-amber-600 transition-colors duration-200 mb-2 leading-snug">
                        {step?.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 font-semibold leading-relaxed text-justify">
                        {step?.desc}
                      </p>
                    </div>

                    {step?.tag && (
                      <div className="pt-3 flex items-center justify-between text-xs font-bold">
                        <span className="inline-flex items-center gap-1.5 text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200/60">
                          <CircleCheckIcon className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          {step?.tag}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              ))
            }
        </div>

          {process?.cta && (
            <div className="mt-4 sm:mt-10 p-3 sm:p-6 lg:p-8 rounded-3xl bg-gradient-to-r from-[#131943] via-[#1b1969] to-[#131943] border border-blue-900/50 flex flex-col lg:flex-row items-center justify-between gap-3 sm:gap-6 shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-amber-500/20 transition-all duration-700" />
              <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 relative z-10">
                      <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center shrink-0 text-amber-400 shadow-md">
                        <ShieldCheckIcon className="w-7 h-7 text-amber-400" />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          {process?.cta?.title && (
                            <h5 className="text-base sm:text-lg font-bold text-white">
                              {process?.cta?.title}
                            </h5>
                          )}
                          {process?.cta?.badge && (
                            <span className="px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30 text-[11px] font-bold">
                              {process?.cta?.badge}
                            </span>
                          )}
                        </div>
                        {process?.cta?.desc && (
                          <p className="text-xs sm:text-sm text-slate-300 font-medium max-w-2xl leading-relaxed text-justify">
                            {process?.cta?.desc}
                          </p>
                        )}
                      </div>
                    </div>

                    {process?.cta?.btn_text && (
                      <a
                        href={process?.cta?.btn_link || SCHEME_INQUIRY_ANCHOR}
                        className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold text-sm sm:text-base shadow-lg hover:shadow-amber-500/25 transition-all duration-300 relative z-10 hover:-translate-y-0.5 active:translate-y-0"
                      >
                        {process?.cta?.btn_text}
                        <ArrowRightIcon className="w-4 h-4" />
                      </a>
                    )}
                  </div>
        )}
              </div>
            </section>
          );
};

          export default SchemeProcess;
