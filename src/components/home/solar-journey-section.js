import React from "react";
import { CONTAINER_CLASS } from "@/utils/const";
import SectionHeading from "@/components/global/section-heading";
import RenderImage from "@/components/global/render-image";

const SolarJourneySection = ({ data, steps }) => {
  if (!data && !steps) return null;
  const content = data || {};
  const stepList = Array.isArray(steps)
    ? steps
    : Array.isArray(content?.steps)
      ? content.steps
      : [];

  if (stepList.length === 0) return null;

  return (
      <section id="solar-journey" className="py-6 sm:py-8 lg:py-10 bg-white text-slate-800">
        <div className={CONTAINER_CLASS}>
          <SectionHeading
            tag_title={content.tag_title}
            title_dark={content.title_dark}
            title_light={content.title_light}
            desc={content.desc}
            align="center"
            mb="mb-8 sm:mb-10"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {stepList.map((item, idx) => (
              <div
                key={item.step || idx}
                className="group relative bg-white rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-shadow duration-300 flex flex-col"
              >
                <div className="relative w-full">
                  <div className="relative h-48 sm:h-52 w-full rounded-t-2xl overflow-hidden bg-slate-100">
                    <RenderImage
                      fileKey={item.image || item.img}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                  </div>

                  <div className="absolute -bottom-5 right-5 z-20 w-11 h-11 rounded-full bg-[#ffbe18] text-[#1b1969] font-bold text-base sm:text-lg flex items-center justify-center shadow-md border-2 border-white select-none">
                    {item.step || idx + 1}
                  </div>
                </div>

                <div className="p-2 sm:p-4 pt-7 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="text-base sm:text-base font-bold text-[#1b1969] leading-snug mb-1">
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 font-semibold leading-relaxed">
                      {item.desc}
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

      export default SolarJourneySection;
