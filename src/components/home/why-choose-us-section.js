import RenderIcon from "@/components/global/render-icon";
import SectionHeading from "@/components/global/section-heading";
import { CONTAINER_CLASS } from "@/utils/const";

const WhyChooseUsSection = ({ data }) => {
  if (!data) return null;
  const content = data;
  const items = Array.isArray(content?.items)
    ? content.items
    : Array.isArray(content?.cards)
      ? content.cards
      : [];

  if (items.length === 0) return null;

  return (
    <section id="why-choose-us" className="py-6 sm:py-8 lg:py-10 bg-[#f8fafc] text-slate-800 relative overflow-hidden">
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className={CONTAINER_CLASS}>
        <SectionHeading
          tag_title={content?.tag_title}
          title_dark={content?.title_dark}
          title_light={content?.title_light}
          desc={content?.desc}
          align="center"
          className="max-w-7xl"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 items-stretch">
          {items.map((card, idx) => (
            <div
              key={card?.id || idx}
              className="group relative bg-white rounded-3xl p-3 sm:p-6 lg:p-7 border border-slate-200/80 hover:border-amber-400 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between overflow-hidden"
            >
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-amber-400 via-orange-500 to-amber-300 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left ease-out z-20" />

              <div className="absolute -bottom-2 right-4 text-7xl font-black text-slate-100 group-hover:text-amber-500/10 select-none pointer-events-none transition-colors duration-500 ease-in-out tracking-tighter">
                0{idx + 1}
              </div>

              <div className="relative z-10 flex flex-col items-start gap-4">
                {card?.icon && (
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200/70 p-3 flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 group-hover:bg-amber-100/80 group-hover:border-amber-300 transition-all duration-500 ease-in-out">
                    <RenderIcon
                      name={card.icon}
                      size={26}
                      className="text-amber-600 transition-transform duration-700 ease-in-out group-hover:rotate-[360deg]"
                    />
                  </div>
                )}

                <div className="flex flex-col gap-2">
                  <h3 className="text-base sm:text-lg font-bold text-[#1b1969] group-hover:text-amber-600 transition-colors duration-200 tracking-tight leading-snug">
                    {card?.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
                    {card?.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
