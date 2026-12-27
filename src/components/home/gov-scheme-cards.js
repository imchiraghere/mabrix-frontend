import React from "react";
import Link from "next/link";
import { CircleCheckIcon } from "@animateicons/react/lucide";
import { CONTAINER_CLASS, PAGES_SLUG } from "@/utils/const";
import SectionHeading from "@/components/global/section-heading";
import RenderImage from "@/components/global/render-image";
import RenderIcon from "@/components/global/render-icon";

const DEFAULT_SCHEMES_COUNT = 3;

const GovSchemeCards = ({ data }) => {
  const schemes = Array.isArray(data?.schemes) ? data.schemes : [];
  if (schemes.length === 0) return null;

  const limit = Number(data?.count) > 0 ? Number(data.count) : DEFAULT_SCHEMES_COUNT;

  return (
    <section
      id="gov-schemes"
      suppressHydrationWarning
      className="py-6 sm:py-8 lg:py-10 bg-slate-50 relative overflow-hidden text-slate-800"
    >
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className={CONTAINER_CLASS}>
        <SectionHeading
          tag_title={data?.tag_title}
          title_dark={data?.title_dark}
          title_light={data?.title_light}
          desc={data?.desc}
          align="left"
          mb="mb-6 sm:mb-8"
        />

        <div
          className={`grid grid-cols-1 md:grid-cols-2 ${limit >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
            } gap-6 items-stretch`}
        >
            {
              schemes.slice(0, limit).map((scheme, idx) => (
                <Link
                  key={scheme?.id || scheme?.slug_url || idx}
                  href={`${PAGES_SLUG.SCHEMES}/${scheme?.slug_url || ""}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex flex-col bg-white rounded-2xl sm:rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-[0_20px_40px_-15px_rgba(255,190,24,0.22)] hover:border-amber-400/60 transition-all duration-500 ease-in-out overflow-hidden hover:-translate-y-1.5 h-full cursor-pointer"
                >
                  <div className="h-1.5 w-full gradient-line-animated" />

                  <div className="relative block h-56 sm:h-60 w-full overflow-hidden bg-slate-950">
                    <RenderImage
                      fileKey={scheme?.cardImage}
                      alt={scheme?.title}
                      className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-700 ease-in-out"
                    />

                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-slate-950/30 group-hover:opacity-50 transition-opacity duration-500 ease-in-out" />

                        {scheme?.badge && (
                          <div className="absolute top-3 left-3 z-10">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold backdrop-blur-md bg-slate-950/70 text-amber-300 border border-white/15 shadow-sm">
                              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                              {scheme.badge}
                            </span>
                          </div>
                        )}
                    </div>

                          <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between gap-3 bg-gradient-to-b from-white to-slate-50/30">
                            <div>
                              {scheme?.subsidyHighlight && (
                                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/60 mb-2">
                                  <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                                  </span>
                                  {scheme.subsidyHighlight}
                                </div>
                              )}

                  <h3 className="text-base sm:text-lg lg:text-xl font-bold text-[#1b1969] group-hover:text-amber-600 transition-colors duration-300 ease-in-out leading-snug line-clamp-1 mb-1.5">
                    {scheme?.title_dark ? (
                      <>
                        <span>{scheme.title_dark} </span>
                        <span className="text-amber-500">{scheme?.title_light}</span>
                      </>
                    ) : (
                      scheme?.title
                    )}
                  </h3>

                  <p className="text-slate-500 text-xs sm:text-sm font-medium leading-relaxed line-clamp-2">
                    {scheme?.shortDesc}
                  </p>
                </div>

                            <div className="flex flex-col gap-3 mt-auto pt-1">
                              {scheme?.targetAudience && (
                                <div className="rounded-xl px-3 py-2 bg-amber-50/60 border border-amber-200/50 flex items-center gap-2 text-xs text-slate-700 font-semibold group-hover:bg-amber-100/50 transition-colors duration-300">
                                  <CircleCheckIcon className="w-4 h-4 text-amber-600 shrink-0" />
                                  <span className="truncate">
                                    <strong className="text-[#1b1969] font-bold">
                                      Eligibility:
                                    </strong>{" "}
                                    {scheme.targetAudience}
                                  </span>
                                </div>
                              )}

                  <span className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 sm:py-3 rounded-xl bg-[#1b1969] group-hover:bg-amber-400 text-white group-hover:text-[#1b1969] font-bold text-xs sm:text-sm shadow-sm group-hover:shadow-md transition-all duration-300">
                    <span>{scheme?.card_cta_text}</span>
                    {scheme?.card_cta_icon && (
                      <RenderIcon
                        name={scheme.card_cta_icon}
                        size={14}
                        className="w-3.5 h-3.5 shrink-0"
                      />
                    )}
                  </span>
                            </div>
                          </div>
                        </Link>
          ))}
                      </div>
      </div>
                </section>
              );
            };

            export default GovSchemeCards;
