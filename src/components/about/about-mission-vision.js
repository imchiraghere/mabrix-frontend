import SectionHeading from "@/components/global/section-heading";
import RenderIcon from "@/components/global/render-icon";
import { ABOUT_HIGHLIGHT_CARDS, CONTAINER_CLASS } from "@/utils/const";

export default function AboutMissionVision({ data }) {
  if (!data) return null;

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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 my-8">
            {
              ABOUT_HIGHLIGHT_CARDS.map(({ key, cardClass, glowClass, badgeClass, footerClass }) => {
                const card = data?.[key];
                if (!card) return null;

                return (
                  <div
                    key={key}
                    className={`bg-gradient-to-br ${cardClass} to-transparent rounded-3xl p-3 sm:p-7 lg:p-9 border shadow-md relative overflow-hidden flex flex-col justify-between`}
                  >
                    <div
                      className={`absolute top-0 right-0 w-40 h-40 ${glowClass} rounded-full blur-2xl pointer-events-none`}
                    />

                    <div>
                      {card?.badge_tag && (
                        <div
                          className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full ${badgeClass} font-bold text-xs sm:text-sm mb-4 shadow-sm`}
                        >
                          <RenderIcon name={card?.badge_icon} size={16} />
                          <span>{card.badge_tag}</span>
                        </div>
                      )}

                      {card?.title && (
                        <h3 className="text-xl sm:text-2xl font-black text-[#1b1969] tracking-tight mb-3">
                          {card.title}
                        </h3>
                      )}

                      {card?.desc && (
                        <p className="text-xs sm:text-sm lg:text-base text-slate-700 leading-relaxed font-semibold text-justify">
                          {card.desc}
                        </p>
                      )}
                    </div>

                    {(card?.tag1 || card?.tag2) && (
                      <div
                        className={`mt-6 pt-5 border-t ${footerClass} flex items-center justify-between text-xs sm:text-sm font-semibold`}
                      >
                        <span>{card?.tag1}</span>
                        <span>{card?.tag2}</span>
                      </div>
                    )}
                  </div>
                );
              })
            }
        </div>

        {/* Guiding Core Values */}
        {data?.values?.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {
              data.values.map((value, index) => (
                <div
                  key={index}
                  className="bg-slate-50 hover:bg-white rounded-2xl p-3 sm:p-6 border border-slate-200 hover:border-amber-400 shadow-xs hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 flex flex-col"
                >
                  <div className="w-11 h-11 rounded-xl bg-amber-400/20 text-[#1b1969] flex items-center justify-center mb-4">
                    <RenderIcon name={value?.icon} size={20} />
                  </div>
                  <h4 className="text-sm sm:text-base font-bold text-slate-900 mb-2">
                    {value?.title}
                  </h4>
                  {value?.desc && (
                    <p className="text-xs lg:text-sm text-slate-700 leading-relaxed font-semibold text-justify">
                      {value.desc}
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
