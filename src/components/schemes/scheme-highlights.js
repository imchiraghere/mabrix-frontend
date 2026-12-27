import SectionHeading from "@/components/global/section-heading";
import IconHelper from "@/components/global/icon-helper";
import { CONTAINER_CLASS } from "@/utils/const";

const SchemeHighlights = ({ highlights }) => {
  if (!highlights?.items?.length) return null;

  return (
    <section className="py-6 sm:py-8 lg:py-10 bg-[#f8fafc] relative overflow-hidden">
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className={CONTAINER_CLASS}>
        <SectionHeading
          tag_title={highlights?.tag_title}
          title_dark={highlights?.title_dark}
          title_light={highlights?.title_light}
          desc={highlights?.desc}
          align="center"
          className="max-w-7xl"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 lg:gap-6 items-stretch">
            {
              highlights.items.map((item, idx) => (
                <div
                  key={idx}
                  className="group relative bg-white rounded-3xl p-3 sm:p-6 border border-slate-200/80 hover:border-amber-400 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex items-start gap-4 sm:gap-6 overflow-hidden"
                >
                  <div className="absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-amber-400 via-orange-500 to-amber-300 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left ease-out" />

                  <div className="absolute -bottom-2 right-4 text-7xl font-black text-slate-100 group-hover:text-amber-500/10 select-none pointer-events-none transition-colors duration-500 ease-in-out tracking-tighter">
                    0{idx + 1}
                  </div>

                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-amber-50/80 border border-amber-200/60 p-3 flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:bg-amber-100/80 group-hover:border-amber-300 transition-all duration-500 ease-in-out shadow-xs relative z-10">
                    <IconHelper
                      name={item?.icon}
                      size={36}
                      className="transition-transform duration-700 ease-in-out group-hover:rotate-[360deg]"
                    />
                  </div>

                  <div className="flex-1 min-w-0 relative z-10">
                    <h4 className="text-lg sm:text-xl font-bold text-[#1b1969] group-hover:text-amber-600 transition-colors duration-200 leading-snug mb-2">
                      {item?.title}
                    </h4>

                    <p className="text-xs sm:text-sm text-slate-700 font-semibold leading-relaxed text-justify">
                      {item?.text}
                    </p>
                  </div>
                </div>
              ))
            }
        </div>
      </div>
    </section>
  );
};

export default SchemeHighlights;
