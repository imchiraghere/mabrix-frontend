import React, { useState, useMemo } from "react";
import { CONTAINER_CLASS } from "@/utils/const";
import SectionHeading from "@/components/global/section-heading";
import { trackEvent } from "@/utils/analytics";

const SolarCalculator = ({ data }) => {
  if (!data) return null;
  const content = data;

  const minBill = Number(content?.min_bill || content?.minBill || 1500);
  const maxBill = Number(content?.max_bill || content?.maxBill || 50000);
  const stepBill = Number(content?.step_bill || content?.stepBill || 500);

  const minUnitPrice = Number(content?.min_unit_price || content?.minUnitPrice || 4.0);
  const maxUnitPrice = Number(content?.max_unit_price || content?.maxUnitPrice || 15.0);
  const stepUnitPrice = Number(content?.step_unit_price || content?.stepUnitPrice || 0.5);

  const [bill, setBill] = useState(Number(content?.default_bill || content?.defaultBill || 6000));
  const [unitPrice, setUnitPrice] = useState(Number(content?.unit_price || content?.unitPrice || 7.0));

  const stats = useMemo(() => {
    const monthlyUnits = bill / (unitPrice || 7.0);
    const dailyUnits = monthlyUnits / 30;
    const systemKw = Math.max(1, Math.round(dailyUnits / 4));
    const roofArea = systemKw * 10;
    const unitsPerYear = systemKw * 4 * 360;
    const yearlySavings = Math.round(unitsPerYear * unitPrice);
    const co2Avoided = ((unitsPerYear * 0.705) / 1000).toFixed(1);

    return {
      systemKw,
      roofArea,
      unitsPerYear: unitsPerYear.toLocaleString("en-IN"),
      yearlySavings: `₹${yearlySavings.toLocaleString("en-IN")}`,
      co2Avoided,
    };
  }, [bill, unitPrice]);

  const billPercent = Math.min(
    100,
    Math.max(0, ((bill - minBill) / (maxBill - minBill)) * 100)
  );

  const unitPercent = Math.min(
    100,
    Math.max(0, ((unitPrice - minUnitPrice) / (maxUnitPrice - minUnitPrice)) * 100)
  );

  const handleGetQuote = () => {
    trackEvent("calculator_quote_click", {
      monthly_bill: bill,
      unit_price: unitPrice,
      recommended_kw: stats.systemKw,
    });
    const el = document.getElementById("contact") || document.getElementById("contact-us");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = "/contact-us";
    }
  };

  return (
      <section className="py-6 sm:py-8 lg:py-10 bg-[#f8fafc] text-slate-800">
        <div className={CONTAINER_CLASS}>
          <SectionHeading
            tag_title={content.tag_title}
            title_dark={content.title_dark}
            title_light={content.title_light}
            desc={content.desc}
            align="left"
            mb="mb-4 sm:mb-4"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            <div className="bg-white rounded-2xl border border-slate-200/90 p-3 sm:p-4 flex flex-col justify-between shadow-xs">
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label
                      htmlFor="monthly-bill-slider"
                      className="text-sm font-semibold text-slate-800"
                    >
                      Monthly electricity bill
                    </label>
                    <span className="text-base sm:text-lg font-bold text-[#1b1969]">
                      ₹{bill.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <div className="relative py-1">
                    <input
                      id="monthly-bill-slider"
                      type="range"
                      min={minBill}
                      max={maxBill}
                      step={stepBill}
                      value={bill}
                      onChange={(e) => setBill(Number(e.target.value))}
                      aria-label="Monthly electricity bill"
                      className="custom-range-slider w-full h-[8px] border border-[#b2b2b2] rounded-full appearance-none cursor-pointer"
                      style={{
                        background: `linear-gradient(to right, #1b1969 ${billPercent}%, #efefef ${billPercent}%)`,
                      }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label
                      htmlFor="unit-rate-slider"
                      className="text-sm font-semibold text-slate-800"
                    >
                      Current per-unit electricity rate
                    </label>
                    <span className="text-base sm:text-lg font-bold text-[#1b1969]">
                      ₹{unitPrice.toFixed(1)} / kWh
                    </span>
                  </div>

                  <div className="relative py-1">
                    <input
                      id="unit-rate-slider"
                      type="range"
                      min={minUnitPrice}
                      max={maxUnitPrice}
                      step={stepUnitPrice}
                      value={unitPrice}
                      onChange={(e) => setUnitPrice(Number(e.target.value))}
                      aria-label="Per-unit electricity rate"
                      className="custom-range-slider w-full h-[8px] border border-[#b2b2b2] rounded-full appearance-none cursor-pointer"
                      style={{
                        background: `linear-gradient(to right, #1b1969 ${unitPercent}%, #efefef ${unitPercent}%)`,
                      }}
                    />
                  </div>
                </div>
              </div>

              <p className="text-[11px] sm:text-xs text-slate-500 font-medium mt-4">
                *Rough estimate for grid-tied rooftop solar. Actual generation and savings vary by roof shadow, orientation, and discom rules.
              </p>
            </div>

            <div className="bg-[#101438] text-white rounded-2xl p-3 sm:p-6 lg:p-7 flex flex-col justify-between shadow-md">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-amber-400 mb-4 sm:mb-5">
                  Estimated System & Savings
                </h3>

                <div className="grid grid-cols-2 gap-4 sm:gap-5 mb-5 sm:mb-6">
                  <div className="bg-white/5 rounded-xl p-3 sm:p-4 border border-white/10">
                    <span className="block text-[11px] sm:text-xs text-slate-300 font-medium mb-1">
                      Recommended System
                    </span>
                    <span className="text-xl sm:text-2xl font-bold text-white">
                      {stats.systemKw} kW
                    </span>
                  </div>

                  <div className="bg-white/5 rounded-xl p-3 sm:p-4 border border-white/10">
                    <span className="block text-[11px] sm:text-xs text-slate-300 font-medium mb-1">
                      Roof Area Required
                    </span>
                    <span className="text-xl sm:text-2xl font-bold text-white">
                      ~{stats.roofArea} sq.m
                    </span>
                  </div>

                  <div className="bg-white/5 rounded-xl p-3 sm:p-4 border border-white/10">
                    <span className="block text-[11px] sm:text-xs text-slate-300 font-medium mb-1">
                      Annual Units Produced
                    </span>
                    <span className="text-xl sm:text-2xl font-bold text-white">
                      ~{stats.unitsPerYear} kWh
                    </span>
                  </div>

                  <div className="bg-white/5 rounded-xl p-3 sm:p-4 border border-white/10">
                    <span className="block text-[11px] sm:text-xs text-slate-300 font-medium mb-1">
                      Estimated Annual Savings
                    </span>
                    <span className="text-xl sm:text-2xl font-bold text-amber-400">
                      {stats.yearlySavings}
                    </span>
                  </div>
                </div>

                <div className="text-xs sm:text-sm text-slate-300 flex items-center gap-2 mb-6">
                  <span>🌱 CO₂ avoided:</span>
                  <span className="font-semibold text-white">~{stats.co2Avoided} tonnes / year</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleGetQuote}
                className="w-full inline-flex items-center justify-center py-3 px-5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#1b1969] font-bold text-xs sm:text-sm transition-all duration-300 shadow-sm cursor-pointer"
              >
                Get accurate quote for this size
              </button>
            </div>
          </div>
        </div>
      </section>
      );
};

      export default SolarCalculator;
