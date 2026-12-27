import SectionHeading from "@/components/global/section-heading";
import Button from "@/components/global/button";
import RenderIcon from "@/components/global/render-icon";
import { CONTAINER_CLASS } from "@/utils/const";

export default function AboutDifferentiators({ data }) {
  if (!data) return null;

  return (
    <section className="py-6 sm:py-8 lg:py-10 bg-gradient-to-b from-slate-900 to-[#101438] text-white relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className={CONTAINER_CLASS}>
        <SectionHeading
          tag_title={data?.tag_title}
          title_dark={data?.title_dark}
          title_light={data?.title_light}
          desc={data?.desc}
          align="center"
          titleClassName="!text-white"
          descClassName="!text-slate-200"
        />

        {data?.items?.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 my-8">
            {data.items.map((diff, idx) => (
              <div
                key={diff?.id ?? idx}
                className="bg-white/[0.05] hover:bg-white/[0.08] border border-white/10 hover:border-amber-400/60 rounded-3xl p-2 sm:p-5 transition-all duration-300 transform hover:-translate-y-1.5 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-amber-400/20 text-amber-400 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-360 group-hover:bg-amber-400 group-hover:text-slate-950 transition-all duration-500">
                    <RenderIcon name={diff?.icon} size={24} />
                  </div>

                  <h4 className="text-base sm:text-lg font-bold text-white mb-2 leading-snug">
                    {diff?.title}
                  </h4>

                  {diff?.desc && (
                    <p className="text-xs lg:text-sm text-slate-200 leading-relaxed font-semibold text-justify">
                      {diff.desc}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Bottom Call to Action Card */}
        {(data?.cta_title || data?.cta_desc || data?.cta_btn_text) && (
          <div className="bg-gradient-to-r from-amber-500 to-amber-400 rounded-3xl p-3 sm:p-6 lg:p-8 text-slate-950 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
            <div className="text-center sm:text-left">
              {data?.cta_title && (
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-950">
                  {data.cta_title}
                </h3>
              )}
              {data?.cta_desc && (
                <p className="text-xs sm:text-sm lg:text-base font-semibold text-slate-900 mt-1 text-justify">
                  {data.cta_desc}
                </p>
              )}
            </div>

            {data?.cta_btn_text && (
              <Button
                href={data?.cta_btn_url}
                variant="blue"
                size="lg"
                rightIcon={
                  data?.cta_btn_icon ? <RenderIcon name={data.cta_btn_icon} size={18} /> : null
                }
                className="px-8 py-3.5 rounded-full font-bold shadow-lg shrink-0"
              >
                {data.cta_btn_text}
              </Button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
