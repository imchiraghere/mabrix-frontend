import SectionHeading from "@/components/global/section-heading";
import RenderIcon from "@/components/global/render-icon";
import { CONTAINER_CLASS } from "@/utils/const";

export default function AboutAwards({ data = {} }) {
  const awards = data?.list ?? data?.awards ?? [];

  return (
    <section className="py-6 sm:py-8 lg:py-10 bg-white relative overflow-hidden">
      <div className={CONTAINER_CLASS}>
        <SectionHeading
          tag_title={data?.tag_title}
          title_dark={data?.title_dark}
          title_light={data?.title_light}
          desc={data?.desc}
          align="center"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 my-8">
            {
              awards.map((award, idx) => (
                <div
                  key={award?.id ?? idx}
                  className="bg-slate-50 hover:bg-white rounded-2xl sm:rounded-3xl p-3 sm:p-6 border border-slate-200 hover:border-amber-400 shadow-xs hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1.5 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-11 h-11 rounded-2xl bg-amber-400/15 border border-amber-400/30 text-amber-500 flex items-center justify-center group-hover:bg-amber-400 group-hover:text-slate-950 transition-colors duration-300">
                        <RenderIcon name={award?.icon} size={20} />
                      </div>

                        { award?.badge && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-200 text-slate-800 text-xs font-semibold">
                            <RenderIcon
                              name={award?.badge_icon}
                              size={14}
                              className="text-emerald-600"
                            />
                            <span>{award?.badge}</span>
                          </span>
                        )}
                    </div>

                    <h4 className="text-base sm:text-lg font-bold text-[#1b1969] group-hover:text-amber-600 transition-colors mb-1 leading-snug">
                      {award?.title}
                    </h4>

                    <p className="text-xs sm:text-sm font-bold text-amber-600 mb-2.5">
                      {award?.subtitle}
                    </p>

                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-semibold text-justify">
                      {award?.desc}
                    </p>
                  </div>
                </div>
              ))
            }
        </div>
      </div>
    </section>
  );
}
