import React from "react";
import { CONTAINER_CLASS } from "@/utils/const";
import Tag from "@/components/global/tag";
import RenderImage from "@/components/global/render-image";
import { RenderIcon } from "@/components/global/render-icon";

const EnvironmentImpactSection = ({ data }) => {
  if (!data) return null;

  const orbitPillars = Array.isArray(data.orbit_pillars)
    ? data.orbit_pillars
    : [];
  const impactPoints = Array.isArray(data.impact_points)
    ? data.impact_points
    : [];
  const metrics = Array.isArray(data.metrics) ? data.metrics : [];

  return (
    <section
      id="environment-impact"
      className="py-6 sm:py-8 lg:py-10 bg-white text-slate-800 relative overflow-hidden"
    >
      <div className="absolute top-12 left-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-12 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className={`${CONTAINER_CLASS} relative z-10 space-y-8 sm:space-y-10`}>
        {/* Upper 3-Column Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-5 items-center">
          {/* Left Column: Heading, Copy & Clean Energy Pledge */}
          <div className="lg:col-span-3 flex flex-col items-start">
            {data.tag_title && <Tag text={data.tag_title} className="mb-3" />}

            {(data.title_dark || data.title_light) && (
              <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-[#1b1969]">
            {data.title_dark && (
              <span className="block text-[#1b1969]">{data.title_dark}</span>
            )}
            {data.title_light && (
              <span className="block gradient-text">{data.title_light}</span>
            )}
          </h2>
            )}

          <div className="flex items-center w-32 h-[3px] my-3.5 rounded-full overflow-hidden">
            <span className="h-full w-1/2 bg-[#1b1969]" />
            <span className="h-full w-1/2 bg-gradient-to-r from-orange-500 to-amber-400" />
          </div>

          {(data.subtitle_dark || data.subtitle_light) && (
            <p className="text-xs sm:text-sm font-bold mb-3">
              {data.subtitle_dark && (
                <span className="block text-[#1b1969]">
                  {data.subtitle_dark}
                </span>
              )}
              {data.subtitle_light && (
                <span className="block text-amber-600">
                  {data.subtitle_light}
                </span>
              )}
            </p>
          )}

          {data.desc && (
            <p className="text-xs sm:text-sm md:text-base text-slate-600 font-semibold leading-relaxed text-justify">
              {data.desc}
            </p>
          )}

          {(data.pledge_image ||
            data.pledge_line1 ||
            data.pledge_line2 ||
            data.pledge_line3) && (
              <div className="mt-5 w-full sm:w-auto flex items-center gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200/80">
                {data.pledge_image && (
                  <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0 border border-slate-200/80 bg-white">
                    <RenderImage
                      fileKey={data.pledge_image}
                      alt={data.pledge_line1 || "Clean Energy"}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="text-[11px] lg:text-sm font-bold leading-snug">
                  {data.pledge_line1 && (
                    <p className="text-amber-600">{data.pledge_line1}</p>
                  )}
                  {data.pledge_line2 && (
                    <p className="text-[#1b1969]">{data.pledge_line2}</p>
                  )}
                  {data.pledge_line3 && (
                    <p className="text-slate-600">{data.pledge_line3}</p>
                  )}
                </div>
              </div>
            )}
        </div>

        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-xl lg:max-w-none h-[420px] sm:h-[460px] lg:h-[470px]">
            <svg
              viewBox="0 0 560 470"
              className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-20"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <clipPath id="env-impact-clip" clipPathUnits="objectBoundingBox">
                  <path d="M 0.24,0 L 0.955,0 Q 1,0 1,0.05 L 1,0.95 Q 1,1 0.955,1 L 0.16,1 Q -0.02,0.52 0.24,0 Z" />
                </clipPath>
              </defs>

              <path
                d="M 114,0 Q -26,245 72,470 L 82,470 Q -14,245 123,0 Z"
                fill="#f59e0b"
              />
            </svg>

            <div className="relative w-full h-full rounded-3xl lg:rounded-none overflow-hidden shadow-lg lg:shadow-none">
              <div className="relative w-full h-full rounded-3xl overflow-hidden bg-[#0b1742] lg:bg-transparent flex flex-col justify-between p-5 sm:p-6 lg:pl-16">
                {data.center_image && (
                  <>
                    <div
                      className="hidden lg:block absolute inset-0"
                      style={{ clipPath: "url(#env-impact-clip)" }}
                    >
                      <RenderImage
                        fileKey={data.center_image}
                        alt={data.quote_highlight1 || "Environment Impact"}
                        className="w-full h-full object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-b from-[#0b1742]/70 via-transparent to-[#091236]/85"
                      />
                    </div>

                    <div className="lg:hidden absolute inset-0">
                      <RenderImage
                        fileKey={data.center_image}
                        alt={data.quote_highlight1 || "Environment Impact"}
                        className="w-full h-full object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-b from-[#0b1742]/70 via-transparent to-[#091236]/85"
                      />
                    </div>
                  </>
                )}

                {/* Top Orbital Icons */}
                {orbitPillars.length > 0 && (
                  <div className="relative z-10 pt-1">
                    <svg
                      viewBox="0 0 400 70"
                      className="hidden sm:block absolute inset-x-4 top-2 w-[calc(100%-2rem)] h-16 pointer-events-none"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M 28,58 Q 200,-12 372,58"
                        stroke="rgba(255,255,255,0.45)"
                        strokeWidth="1.2"
                        strokeDasharray="4 4"
                      />
                    </svg>
                    <div className="relative grid grid-cols-4 gap-1.5 sm:gap-2 items-start">
                      {orbitPillars.map((pillar, idx) => {
                        const stagger =
                          idx === 0 || idx === orbitPillars.length - 1
                            ? "sm:mt-6"
                            : "sm:mt-0";
                        return (
                          <div
                            key={pillar.id || pillar.label || idx}
                            className={`flex flex-col items-center text-center gap-1 ${stagger}`}
                          >
                            {pillar.icon && (
                              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/60 bg-[#0d1c4d]/80 backdrop-blur-xs text-amber-300 flex items-center justify-center shadow-xs">
                                <RenderIcon name={pillar.icon} size={16} />
                              </div>
                            )}
                            {pillar.label && (
                              <span className="text-[8px] sm:text-[9px] font-extrabold uppercase tracking-wider text-white leading-tight drop-shadow-xs">
                                {pillar.label}
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Bottom Center Bracketed Quote */}
                {(data.quote_line1 ||
                  data.quote_highlight1 ||
                  data.quote_line2 ||
                  data.quote_highlight2) && (
                    <div className="relative z-10 mt-auto pb-1">
                      <div className="relative mx-auto max-w-[320px] px-4 py-3 text-center">
                        <span
                          aria-hidden="true"
                          className="absolute left-0 top-1 bottom-1 w-3 border-l-2 border-t-2 border-b-2 border-amber-400/80 rounded-l-md"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute right-0 top-1 bottom-1 w-3 border-r-2 border-t-2 border-b-2 border-amber-400/80 rounded-r-md"
                        />

                        <p className="text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-white leading-snug">
                          {data.quote_line1}
                          {data.quote_highlight1 && (
                            <span className="block text-sm sm:text-base font-black text-amber-400 tracking-wide">
                              {data.quote_highlight1}
                            </span>
                          )}
                          {data.quote_line2}
                          {data.quote_highlight2 && (
                            <span className="block text-sm sm:text-base font-bold text-amber-400 tracking-wide">
                              {data.quote_highlight2}
                            </span>
                          )}
                        </p>

                        {data.quote_icon && (
                          <div className="mt-2 flex items-center justify-center gap-2">
                            <span className="h-px w-10 bg-amber-400/60" />
                            <RenderIcon
                              name={data.quote_icon}
                              size={13}
                              className="text-amber-400"
                            />
                            <span className="h-px w-10 bg-amber-400/60" />
                          </div>
                        )}
                      </div>
                    </div>
                  )}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Numbered Impact Points */}
        {impactPoints.length > 0 && (
          <div className="lg:col-span-4 divide-y divide-slate-200/90 bg-white rounded-3xl border border-slate-200/90 shadow-xs px-4 sm:px-5">
            {impactPoints.map((item, idx) => {
              const isAmber = idx % 2 === 0;
              const numberLabel =
                item.number || String(idx + 1).padStart(2, "0");
              return (
                <div
                  key={item.id || numberLabel || idx}
                  className="py-4 flex items-start gap-3.5"
                >
                  {item.icon && (
                    <div
                      className={`w-12 h-12 rounded-full border-2 flex items-center justify-center shrink-0 ${isAmber
                        ? "border-amber-500 bg-amber-50/70 text-amber-600"
                        : "border-[#1b1969] bg-[#1b1969]/5 text-[#1b1969]"
                        }`}
                    >
                      <RenderIcon name={item.icon} size={22} />
                    </div>
                  )}

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className={`px-2 py-0.5 rounded-md text-[11px] font-black tracking-wider ${isAmber
                          ? "bg-amber-500 text-white"
                          : "bg-[#1b1969] text-amber-400"
                          }`}
                      >
                        {numberLabel}
                      </span>
                      {item.title && (
                        <h3 className="text-xs sm:text-base font-bold  text-[#1b1969] leading-tight">
                          {item.title}
                        </h3>
                      )}
                    </div>
                    {item.desc && (
                      <p className="text-xs lg:text-sm text-slate-600 font-semibold leading-relaxed text-justify">
                        {item.desc}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )
        }
      </div>

      {/* Bottom Metric Impact Strip */}
      {
        metrics.length > 0 && (
          <div className="rounded-3xl border border-slate-200/90 bg-white shadow-xs overflow-hidden">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/90">
              {metrics.map((metric, idx) => {
                const isAmber = idx % 2 === 1;
                return (
                  <div
                    key={metric.id || metric.value || idx}
                    className="p-4 sm:p-5 flex items-center gap-3.5"
                  >
                    {metric.icon && (
                      <div
                        className={`w-11 h-11 rounded-full border-2 flex items-center justify-center shrink-0 ${isAmber
                          ? "border-amber-500 bg-amber-50/70 text-amber-600"
                          : "border-[#1b1969] bg-[#1b1969]/5 text-[#1b1969]"
                          }`}
                      >
                        <RenderIcon name={metric.icon} size={19} />
                      </div>
                    )}
                    <div className="min-w-0">
                      {metric.value && (
                        <p
                          className={`text-xl sm:text-2xl font-black tracking-tight leading-none ${isAmber ? "text-amber-600" : "text-[#1b1969]"
                            }`}
                        >
                          {metric.value}
                        </p>
                      )}
                      {metric.label && (
                        <p className="text-[10px] sm:text-[11px] font-bold text-slate-600 leading-snug mt-1">
                          {metric.label}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )
      }
    </div >
        </section >
        );
};

export default EnvironmentImpactSection;
