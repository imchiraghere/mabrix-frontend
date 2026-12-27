import React from "react";
import SectionHeading from "@/components/global/section-heading";
import { CONTAINER_CLASS } from "@/utils/const";

const CareerProcess = ({ data }) => {
  const steps = Array.isArray(data?.steps) ? data.steps : [];
  if (!data || steps.length === 0) return null;

  return (
    <section className="py-6 lg:py-10 bg-[#0c1033] text-white relative overflow-hidden">
      <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#ffbe18]/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#1b1969]/60 blur-3xl pointer-events-none" />

      <div className={`relative z-10 ${CONTAINER_CLASS}`}>
        <SectionHeading
          data={data}
          align="center"
          className="max-w-3xl"
          titleClassName="!text-white"
          descClassName="!text-slate-300"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {steps.map((item, idx) => (
            <div
              key={item?.step || idx}
              className="relative rounded-3xl bg-white/[0.05] hover:bg-white/[0.09] border border-white/12 hover:border-[#ffbe18]/60 p-5 sm:p-6 transition-all duration-300 text-left"
            >
              <div className="flex items-center justify-between gap-3 mb-3.5">
                <span className="inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-[#ffbe18] text-[#0c1033] text-sm sm:text-base font-bold shadow-md">
                  {item?.step || `0${idx + 1}`}
                </span>
                {item?.duration && (
                  <span className="px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-bold">
                    {item?.duration}
                  </span>
                )}
              </div>

              <h3 className="text-base sm:text-lg font-bold text-white">{item?.title}</h3>
              {item?.desc && (
                <p className="text-xs sm:text-sm text-slate-300 font-semibold leading-relaxed mt-1.5 text-justify sm:text-left">
                  {item?.desc}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CareerProcess;
