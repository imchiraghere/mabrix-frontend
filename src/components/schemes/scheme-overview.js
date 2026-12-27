import RenderImage from "@/components/global/render-image";
import { ExternalLinkIcon, MedalIcon, SparklesIcon } from "@animateicons/react/lucide";
import SectionHeading from "@/components/global/section-heading";
import Button from "@/components/global/button";
import IconHelper from "@/components/global/icon-helper";
import { CONTAINER_CLASS, SCHEME_INQUIRY_ANCHOR } from "@/utils/const";

const SchemeOverview = ({ overview, subsidyHighlight }) => {
  if (!overview) return null;

  return (
    <section className="py-6 sm:py-8 lg:py-10 bg-white relative overflow-hidden">
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-72 h-72 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className={CONTAINER_CLASS}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-5 items-center">
          <div className="lg:col-span-6 flex flex-col items-start">
            <SectionHeading
              tag_title={overview?.tag_title}
              title_dark={overview?.title_dark}
              title_light={overview?.title_light}
            />

            {subsidyHighlight && (
              <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-bold mb-3 sm:mb-5">
                <SparklesIcon className="w-4 h-4 text-emerald-600 animate-spin" />
                <span>{subsidyHighlight}</span>
              </div>
            )}

            {overview?.description && (
              <div className="text-slate-600 text-xs sm:text-sm md:text-base leading-relaxed space-y-3 mb-3 sm:mb-5 font-semibold">
                {overview.description.split("\n\n").map((para, idx) => (
                  <p key={idx} className="text-justify">{para}</p>
                ))}
              </div>
            )}

            {(overview?.portalLink?.text || overview?.apply_text) && (
              <div className="flex flex-wrap items-center gap-4">
                {overview?.portalLink?.text && (
                  <Button
                    href={overview?.portalLink?.url}
                    target="_blank"
                    variant="orange"
                    size="lg"
                    className="text-sm sm:text-base font-bold"
                    rightIcon={<ExternalLinkIcon className="w-4 h-4" />}
                  >
                    {overview?.portalLink?.text}
                  </Button>
                )}
                {overview?.apply_text && (
                  <Button
                    href={SCHEME_INQUIRY_ANCHOR}
                    variant="outline"
                    size="lg"
                    className="text-sm sm:text-base font-bold"
                  >
                    {overview?.apply_text}
                  </Button>
                )}
              </div>
            )}
          </div>

          <div className="lg:col-span-6 flex flex-col gap-3 sm:gap-6">
            {overview?.image && (
              <div className="relative w-full h-72 sm:h-80 md:h-96 rounded-3xl overflow-hidden shadow-lg border border-slate-100 group">
                <RenderImage
                  fileKey={overview?.image}
                  alt={overview?.tag_title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-60" />
                {overview?.image_label && (
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs sm:text-sm font-bold">
                    <span className="backdrop-blur-md bg-black/40 px-3.5 py-1.5 rounded-xl border border-white/20">
                      {overview?.image_label}
                    </span>
                    <MedalIcon className="w-5 h-5 text-amber-400" />
                  </div>
                )}
              </div>
            )}

            {overview?.stats?.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
                {overview.stats.map((stat, idx) => (
                  <div
                    key={idx}
                    className="group p-2 sm:p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col items-center text-center shadow-xs hover:border-amber-400/80 hover:bg-amber-50/40 transition-colors"
                  >
                    <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-white shadow-xs border border-slate-200/80 flex items-center justify-center mb-3 shrink-0 text-amber-500 group-hover:scale-105 transition-transform">
                      <IconHelper
                        name={stat?.icon}
                        size={32}
                        className="text-amber-500 transition-transform duration-700 ease-in-out group-hover:rotate-[360deg]"
                      />
                    </div>
                    <span className="text-sm sm:text-base font-bold text-[#1b1969] tracking-tight">
                      {stat?.value}
                    </span>
                    <span className="text-xs sm:text-sm text-slate-600 font-semibold leading-snug">
                      {stat?.label}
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

export default SchemeOverview;
