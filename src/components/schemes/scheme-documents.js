import { ShieldCheckIcon } from "@animateicons/react/lucide";
import SectionHeading from "@/components/global/section-heading";
import IconHelper from "@/components/global/icon-helper";
import { CONTAINER_CLASS, SCHEME_INQUIRY_ANCHOR } from "@/utils/const";

const SchemeDocuments = ({ documents }) => {
  if (!documents?.items?.length) return null;

  return (
    <section className="py-6 sm:py-8 lg:py-10 bg-gradient-to-b from-white via-slate-50/60 to-white relative overflow-hidden">
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className={CONTAINER_CLASS}>
        <SectionHeading
          tag_title={documents?.tag_title}
          title_dark={documents?.title_dark}
          title_light={documents?.title_light}
          desc={documents?.desc}
          align="center"
          className="max-w-7xl"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5 lg:gap-6 items-stretch">
            {
              documents.items.map((item, idx) => (
                <div
                  key={idx}
                  className="group relative bg-white rounded-3xl p-3 sm:p-6 lg:p-7 border border-slate-200/90 shadow-xs hover:shadow-xl hover:border-amber-400 hover:-translate-y-1.5 transition-all duration-300 flex flex-col overflow-hidden"
                >
                  <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-amber-400 via-orange-500 to-amber-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute -top-10 -right-10 w-28 h-28 bg-amber-400/10 rounded-full blur-2xl group-hover:bg-amber-400/20 transition-all pointer-events-none" />
                  <div className="absolute -bottom-2 right-4 text-7xl font-black text-slate-100/90 group-hover:text-amber-500/10 select-none transition-colors duration-300 pointer-events-none tracking-tighter">
                    0{idx + 1}
                  </div>

                  <div className="relative z-10">
                    <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200/70 p-2.5 flex items-center justify-center shadow-xs group-hover:scale-105 group-hover:-rotate-6 group-hover:border-amber-400 group-hover:shadow-[0_8px_20px_-6px_rgba(251,191,36,0.35)] transition-all duration-500 ease-out mb-5">
                      <IconHelper
                        name={item?.icon}
                        size={36}
                        className="text-amber-500 transition-transform duration-500 ease-out group-hover:rotate-12 group-hover:scale-110"
                      />
                    </div>

                    <h4 className="text-base sm:text-lg font-bold text-[#1b1969] group-hover:text-amber-600 transition-colors duration-200 mb-2.5 leading-snug">
                      {item?.title}
                    </h4>

                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-semibold text-justify">
                        {item?.desc}
                      </p>
                  </div>
                </div>
              ))
            }
        </div>

              {documents?.cta && (
          <div className="mt-4 sm:mt-10 p-3 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-50/80 via-slate-50 to-orange-50/80 border border-amber-200/80 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 shadow-xs">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-400/40 flex items-center justify-center shrink-0 text-amber-600">
                <ShieldCheckIcon className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                {documents?.cta?.title && (
                  <h5 className="text-sm sm:text-base font-bold text-[#1b1969]">
                    {documents?.cta?.title}
                  </h5>
                )}
                {documents?.cta?.desc && (
                  <p className="text-xs sm:text-sm text-slate-600 font-medium text-justify">
                    {documents?.cta?.desc}
                  </p>
                )}
              </div>
            </div>
            {documents?.cta?.btn_text && (
              <a
                href={documents?.cta?.btn_link || SCHEME_INQUIRY_ANCHOR}
                className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1b1969] hover:bg-amber-600 text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all duration-300"
              >
                {documents?.cta?.btn_text}
              </a>
            )}
          </div>
        )}
          </div>
        </section>
        );
};

        export default SchemeDocuments;
