import React from "react";
import {
  ChevronsRightIcon,
  ChevronRightIcon,
} from "@animateicons/react/lucide";
import { CONTAINER_CLASS } from "@/utils/const";
import Tag from "@/components/global/tag";
import RenderImage from "@/components/global/render-image";
import { RenderIcon } from "@/components/global/render-icon";

const SectionDividerHeading = ({ children, className = "" }) => {
  if (!children) return null;
  return (
    <div className={`flex items-center gap-3 sm:gap-4 ${className}`}>
      <div className="flex-1 flex items-center">
        <div className="h-px flex-1 bg-slate-200" />
        <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
      </div>
      <h3 className="text-[11px] sm:text-sm md:text-[15px] font-bold text-[#1b1969] text-center">
        {children}
      </h3>
      <div className="flex-1 flex items-center">
        <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
        <div className="h-px flex-1 bg-slate-200" />
      </div>
    </div>
  );
};

const EnergyAsAServiceSection = ({ data }) => {
  if (!data) return null;

  const solutions = Array.isArray(data.solutions) ? data.solutions : [];
  const raysteedsSteps = Array.isArray(data.raysteeds_steps)
    ? data.raysteeds_steps
    : [];
  const customerSteps = Array.isArray(data.customer_steps)
    ? data.customer_steps
    : [];
  const customerBadge = data.customer_badge || {};

  return (
    <section
      id="energy-as-a-service"
      className="py-6 sm:py-8 lg:py-10 bg-[#f8fafc] text-slate-800 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className={`${CONTAINER_CLASS} relative z-10 space-y-4 sm:space-y-10`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-6 items-center">
          <div className="lg:col-span-5 flex flex-col items-start">
            {data.tag_title && <Tag text={data.tag_title} className="mb-3" />}

            {(data.title_dark || data.title_light) && (
              <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-[#1b1969] ">
                {data.title_dark && (
                  <span className="block text-[#1b1969]">{data.title_dark}</span>
                )}
                {data.title_light && (
                  <span className="block gradient-text">{data.title_light}</span>
                )}
              </h2>
            )}

            <div className="flex items-center w-36 h-[3px] my-3.5 rounded-full overflow-hidden">
              <span className="h-full w-1/2 bg-[#1b1969]" />
              <span className="h-full w-1/2 bg-gradient-to-r from-orange-500 to-amber-400" />
            </div>

            {data.subtitle && (
              <p className="text-xs sm:text-sm md:text-base font-bold  text-[#1b1969] leading-snug mb-2.5">
                {data.subtitle}
              </p>
            )}

            {data.desc && (
              <p className="text-xs sm:text-sm md:text-base text-slate-500 font-semibold leading-relaxed max-w-xl text-justify">
                {data.desc}
              </p>
            )}
          </div>

          <div className="lg:col-span-7">
            <div className="relative w-full">
              {data.image && (
                <>
                  <div className="hidden lg:block relative w-full h-[300px] xl:h-[340px]">
                    <svg
                      viewBox="0 0 820 330"
                      className="absolute inset-0 w-full h-full pointer-events-none z-10"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <defs>
                        <clipPath id="eaas-hero-clip" clipPathUnits="objectBoundingBox">
                          <path d="M 0.1415,0 L 0.9756,0 Q 1,0 1,0.0606 L 1,0.9394 Q 1,1 0.9756,1 L 0.1171,1 Q 0.0341,0.515 0.1415,0 Z" />
                        </clipPath>
                      </defs>

                      <path
                        d="M 94,0 Q 4,170 72,330 L 82,330 Q 14,170 102,0 Z"
                        fill="#f59e0b"
                      />
                      <path
                        d="M 46,75 Q -12,195 44,330 L 58,330 Q 2,195 52,75 Z"
                        fill="#1b1969"
                      />
                    </svg>

                    <div
                      className="w-full h-full overflow-hidden shadow-md"
                      style={{ clipPath: "url(#eaas-hero-clip)" }}
                    >
                      <RenderImage
                        fileKey={data.image}
                        alt={data.title_light || data.title_dark || "Energy as a Service"}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Mobile / Tablet clean rounded card */}
                  <div className="lg:hidden relative aspect-[16/9] w-full rounded-3xl overflow-hidden border border-slate-200/80 shadow-md bg-white">
                    <RenderImage
                      fileKey={data.image}
                      alt={data.title_light || data.title_dark || "Energy as a Service"}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </>
              )}

              {(data.image_caption_dark || data.image_caption_light) && (
                <p className="text-center lg:text-right text-xs sm:text-sm md:text-[15px] font-bold mt-3 lg:pr-2">
                  {data.image_caption_dark && (
                    <span className="text-[#1b1969]">
                      {data.image_caption_dark}{" "}
                    </span>
                  )}
                  {data.image_caption_light && (
                    <span className="text-amber-600">
                      {data.image_caption_light}
                    </span>
                  )}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Middle Section: 3 Separate Rounded Solution Cards */}
        {(data.solutions_heading || solutions.length > 0) && (
          <div className="space-y-5 sm:space-y-6">
            <SectionDividerHeading>{data.solutions_heading}</SectionDividerHeading>

            {solutions.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 items-stretch">
                {solutions.map((item, idx) => {
                  const isAmberBadge = idx % 2 === 1;
                  const numberLabel =
                    item.number || String(idx + 1).padStart(2, "0");
                  return (
                    <article
                      key={item.id || numberLabel || idx}
                      className="group bg-white rounded-3xl border border-slate-200/90 hover:border-amber-400 hover:shadow-xl transition-all duration-300 p-3 sm:p-5 flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-3.5">
                        <div className="grid grid-cols-12 gap-3 items-stretch">
                          <div className="col-span-6 relative rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/70 min-h-[108px] sm:min-h-[116px]">
                            {item.image && (
                              <RenderImage
                                fileKey={item.image}
                                alt={item.title || ""}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              />
                            )}
                            <span
                              className={`absolute top-0 left-0 px-2.5 py-1 rounded-tl-2xl rounded-br-2xl text-xs sm:text-sm font-black tracking-wide shadow-xs ${isAmberBadge
                                ? "bg-amber-500 text-white"
                                : "bg-[#1b1969] text-amber-400"
                                }`}
                            >
                              {numberLabel}
                            </span>
                          </div>

                          <div className="col-span-6 flex flex-col justify-between gap-1.5">
                            <div>
                              {item.title && (
                                <h4 className="text-[13px] sm:text-base font-bold text-[#1b1969] leading-tight">
                                  {item.title}
                                </h4>
                              )}
                              {item.tagline && (
                                <p className="text-[11px] sm:text-sm font-bold text-amber-600 leading-snug mt-1">
                                  {item.tagline}
                                </p>
                              )}
                            </div>

                            {item.icon && (
                              <div className="flex justify-end pt-1">
                                <div className="w-10 h-10 rounded-full border border-amber-300 bg-amber-50/70 text-amber-600 flex items-center justify-center shrink-0">
                                  <RenderIcon name={item.icon} size={18} />
                                </div>
                              </div>
                            )}
                          </div>
                        </div>

                        {item.desc && (
                          <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed text-justify">
                            {item.desc}
                          </p>
                        )}
                      </div>

                      {item.ideal_for && (
                        <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center gap-2.5">
                          {item.ideal_icon && (
                            <div className="w-8 h-8 rounded-full border border-amber-300 bg-white text-amber-600 flex items-center justify-center shrink-0">
                              <RenderIcon name={item.ideal_icon} size={15} />
                            </div>
                          )}
                          <p className="text-xs sm:text-sm text-slate-700 font-semibold leading-snug">
                            <span className="font-bold text-[#1b1969]">
                              Ideal for:{" "}
                            </span>
                            {item.ideal_for}
                          </p>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )
        }

        {/* Bottom Section: The Raysteeds EaaS Model */}
        {(data.model_heading ||
          raysteedsSteps.length > 0 ||
          customerSteps.length > 0) && (
            <div className="relative rounded-3xl border border-slate-200/90 bg-white shadow-xs pb-6 px-4 sm:px-6 pt-0">
              {data.model_heading && (
                <div className="flex justify-center -mt-3 sm:-mt-3.5 px-3">
                  <div className="inline-flex items-center gap-2 sm:gap-2.5 bg-white px-3 rounded-full">
                    <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
                    <h3 className="text-[11px] sm:text-base md:text-base font-bold text-[#1b1969] text-center whitespace-nowrap">
                      {data.model_heading}
                    </h3>
                    <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-col xl:flex-row items-center justify-between gap-6 xl:gap-3">
                {/* Left Lifecycle Circles */}
                {raysteedsSteps.length > 0 && (
                  <div className="w-full xl:flex-[1.2] grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-2">
                    {raysteedsSteps.map((step, idx) => (
                      <div
                        key={step.id || step.title || idx}
                        className="relative flex flex-col items-center text-center px-1"
                      >
                        {step.icon && (
                          <div className="w-12 h-12 rounded-full border-2 border-[#1b1969] bg-white text-[#1b1969] flex items-center justify-center mb-2 shadow-2xs">
                            <RenderIcon name={step.icon} size={20} />
                          </div>
                        )}
                        {step.title && (
                          <span className="text-[11px] sm:text-sm font-bold text-[#1b1969]">
                            {step.title}
                          </span>
                        )}
                        {step.desc && (
                          <p className="text-[11px] sm:text-xs text-slate-600 font-medium leading-snug mt-0.5 max-w-[135px]">
                            {step.desc}
                          </p>
                        )}

                        {idx < raysteedsSteps.length - 1 && (
                          <ChevronsRightIcon
                            size={17}
                            className="hidden sm:block text-amber-500 absolute -right-2.5 top-4 pointer-events-none"
                          />
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* Center Arrow + Navy/Amber CUSTOMER Pill */}
                {(customerBadge.title || customerBadge.subtitle) && (
                  <div className="flex items-center justify-center gap-2 shrink-0 w-full sm:w-auto">
                    <ChevronRightIcon
                      size={26}
                      className="hidden xl:block text-[#1b1969] shrink-0"
                    />
                    <div className="w-full sm:w-auto rounded-2xl bg-gradient-to-r from-[#1b1969] via-[#1e266d] to-[#131943] text-white px-5 py-3.5 shadow-md border border-amber-400/30 flex items-center justify-center gap-3.5">
                      {customerBadge.icon && (
                        <div className="w-11 h-11 rounded-full border border-amber-400/50 bg-amber-400/10 text-amber-400 flex items-center justify-center shrink-0">
                          <RenderIcon name={customerBadge.icon} size={21} />
                        </div>
                      )}
                      <div className="text-left pr-1">
                        {customerBadge.title && (
                          <p className="text-sm sm:text-base font-extrabold tracking-wide leading-tight uppercase">
                            {customerBadge.title}
                          </p>
                        )}
                        {customerBadge.subtitle && (
                          <p className="text-[10px] sm:text-[11px] font-bold tracking-wider text-amber-300 uppercase mt-0.5">
                            {customerBadge.subtitle}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Right Customer Circles */}
                {
                  customerSteps.length > 0 && (
                    <div className="w-full xl:flex-1 relative grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-2">
                      <div
                        aria-hidden="true"
                        className="hidden sm:block absolute left-[16%] right-[16%] top-6 border-t-2 border-dotted border-amber-400/80 pointer-events-none"
                      />
                      {customerSteps.map((step, idx) => (
                        <div
                          key={step.id || step.title || idx}
                          className="relative flex flex-col items-center text-center px-1"
                        >
                          {step.icon && (
                            <div className="relative z-10 w-12 h-12 rounded-full border-2 border-amber-500 bg-white text-amber-600 flex items-center justify-center mb-2 shadow-2xs">
                              <RenderIcon name={step.icon} size={20} />
                            </div>
                          )}
                          {step.title && (
                            <span className="text-[11px] sm:text-xs font-black uppercase tracking-wide text-amber-600">
                              {step.title}
                            </span>
                          )}
                          {step.desc && (
                            <p className="text-[11px] text-slate-600 font-medium leading-snug mt-0.5 max-w-[125px]">
                              {step.desc}
                            </p>
                          )}
                          {idx < customerSteps.length - 1 && (
                            <span
                              aria-hidden="true"
                              className="hidden sm:block w-1.5 h-1.5 rounded-full bg-amber-500 absolute -right-1 top-[21px] z-10"
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  )}
              </div>
            </div>
          )}
      </div>
    </section>
  );
};

export default EnergyAsAServiceSection;
