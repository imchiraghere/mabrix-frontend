import RenderImage from "@/components/global/render-image";
import SectionHeading from "@/components/global/section-heading";
import IconHelper from "@/components/global/icon-helper";
import { CONTAINER_CLASS } from "@/utils/const";

const SchemeEligibility = ({ eligibility }) => {
  if (!eligibility) return null;

  return (
    <section className="py-6 sm:py-8 lg:py-10 bg-slate-50 relative overflow-hidden border-y border-slate-200/60">
      <div className={CONTAINER_CLASS}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-5 lg:gap-6 items-center">
          {eligibility?.image && (
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white group">
                <div className="relative h-80 sm:h-96 w-full">
                  <RenderImage
                    fileKey={eligibility?.image}
                    alt={eligibility?.tag_title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                </div>

                {(eligibility?.card_title || eligibility?.card_desc) && (
                  <div className="absolute bottom-3 left-3 right-3 sm:bottom-6 sm:left-6 sm:right-6 p-3 sm:p-4 rounded-2xl backdrop-blur-md bg-white/95 border border-white/60 shadow-lg">
                    <div className="flex items-center gap-3.5">
                      {eligibility?.card_icon && (
                        <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-400/30 flex items-center justify-center shrink-0">
                          <IconHelper
                            name={eligibility?.card_icon}
                            size={30}
                            className="text-amber-600"
                          />
                        </div>
                      )}
                      <div>
                        {eligibility?.card_title && (
                          <h4 className="text-sm sm:text-base font-bold text-[#1b1969]">
                            {eligibility?.card_title}
                          </h4>
                        )}
                        {eligibility?.card_desc && (
                          <p className="text-xs sm:text-sm text-slate-500 font-semibold text-justify">
                            {eligibility?.card_desc}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          <div className={`${eligibility?.image ? "lg:col-span-7" : "lg:col-span-12"} order-1 lg:order-2 flex flex-col items-start`}>
            <SectionHeading
              tag_title={eligibility?.tag_title}
              title_dark={eligibility?.title_dark}
              title_light={eligibility?.title_light}
            />

            {eligibility?.paragraphs?.length > 0 && (
              <div className="text-slate-600 text-xs sm:text-sm md:text-base leading-relaxed space-y-2.5 font-semibold mb-3 sm:mb-5">
                {
                  eligibility.paragraphs.map((p, idx) => (
                    <p key={idx} className="text-justify">{p}</p>
                  ))
                }
              </div>
            )}

            {eligibility?.checklist?.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
                {eligibility.checklist.map((item, idx) => (
                  <div
                    key={idx}
                    className="group flex items-center gap-2 p-3 sm:p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:border-amber-400 hover:shadow-md transition-all duration-300"
                  >
                    {item?.icon && (
                      <div className="w-11 h-11 rounded-xl bg-amber-500/10 border border-amber-400/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                        <IconHelper
                          name={item?.icon}
                          size={24}
                          className="text-amber-600 transition-transform duration-700 ease-in-out group-hover:rotate-[360deg]"
                        />
                      </div>
                    )}
                    <span className="text-xs sm:text-sm font-semibold text-slate-600 leading-snug group-hover:text-[#1b1969] transition-colors">
                      {item?.text}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SchemeEligibility;
