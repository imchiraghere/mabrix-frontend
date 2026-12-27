import React, { useState, useMemo } from "react";
import { Formik, Form } from "formik";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import { FormikInput } from "../../../components/input";
import { usePageProvider } from "../provider";
import {
  CalculatorIcon,
  SunIcon,
  IndianRupeeIcon,
  ZapIcon,
  LeafIcon,
} from "@animateicons/react/lucide";
import { SOLAR_CALCULATOR } from "../helper";

const SolarCalculator = () => {
  const {
    solarCalculator,
    openAccordion,
    toggleAccordion,
    activeModal,
    setActiveModal,
    updateSection,
    isSectionActive,
    toggleSectionStatus,
  } = usePageProvider();

  const calcData = solarCalculator || {
    defaultBill: 6000,
    minBill: 1500,
    maxBill: 50000,
    unitPrice: 7.0,
  };

  const [bill, setBill] = useState(Number(calcData.defaultBill) || 6000);

  const stats = useMemo(() => {
    const unitPrice = Number(calcData.unitPrice) || 7.0;
    const monthlyUnits = bill / unitPrice;
    const dailyUnits = monthlyUnits / 30;
    const systemKw = Math.max(1, Math.round(dailyUnits / 4));
    const roofArea = systemKw * 10;
    const unitsPerYear = systemKw * 4 * 360;
    const yearlySavings = Math.round(unitsPerYear * unitPrice);
    const co2Avoided = ((unitsPerYear * 0.705) / 1000).toFixed(1);

    return {
      systemKw: `${systemKw} kW`,
      roofArea: `${roofArea} sq.ft`,
      unitsPerYear: `${unitsPerYear.toLocaleString("en-IN")} kWh`,
      yearlySavings: `₹${yearlySavings.toLocaleString("en-IN")}`,
      co2Avoided: `${co2Avoided} T`,
    };
  }, [bill, calcData.unitPrice]);

  return (
    <>
      <Accordion
        index={12}
        title="ROI / Savings Calculator"
        subtitle="Interactive monthly electricity bill savings & required system size estimator."
        icon={CalculatorIcon}
        isOpen={openAccordion === SOLAR_CALCULATOR}
        onToggle={() => toggleAccordion(SOLAR_CALCULATOR)}
        onEdit={() => setActiveModal(SOLAR_CALCULATOR)}
        isActive={isSectionActive(SOLAR_CALCULATOR)}
        onStatusToggle={() =>
          toggleSectionStatus(SOLAR_CALCULATOR, "Solar Calculator")
        }
      >
        <div className="bg-[#f8fafc] dark:bg-[#0c102b] rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-xs text-slate-800 dark:text-slate-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-5 space-y-3">
              <div>
                {calcData.tag_title && (
                  <span className="inline-flex items-center text-[11px] font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/20">
                    {calcData.tag_title}
                  </span>
                )}
                <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight mt-1">
                  <span>{calcData.title_dark}</span>{" "}
                  <span className="text-amber-500">{calcData.title_light}</span>
                </h2>
                {calcData.desc && (
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {calcData.desc}
                  </p>
                )}
              </div>

              <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200/80 dark:border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-600 dark:text-slate-400">
                    Monthly Bill
                  </span>
                  <span className="text-sm font-bold text-amber-500">
                    ₹{bill.toLocaleString("en-IN")}
                  </span>
                </div>
                <input
                  type="range"
                  min={Number(calcData.minBill) || 1500}
                  max={Number(calcData.maxBill) || 50000}
                  step={500}
                  value={bill}
                  onChange={(e) => setBill(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer h-1.5 rounded-lg bg-slate-200 dark:bg-slate-700"
                />
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-center shadow-2xs">
                <SunIcon size={18} className="text-amber-500 mx-auto mb-1" />
                <p className="text-xs font-bold text-slate-900 dark:text-white">
                  {stats.systemKw}
                </p>
                <p className="text-[10px] text-slate-400 font-medium">
                  System Size
                </p>
              </div>

              <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-center shadow-2xs">
                <ZapIcon size={18} className="text-blue-500 mx-auto mb-1" />
                <p className="text-xs font-bold text-slate-900 dark:text-white">
                  {stats.unitsPerYear}
                </p>
                <p className="text-[10px] text-slate-400 font-medium">
                  Annual Output
                </p>
              </div>

              <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-center shadow-2xs">
                <IndianRupeeIcon size={18} className="text-emerald-500 mx-auto mb-1" />
                <p className="text-xs font-bold text-slate-900 dark:text-white">
                  {stats.yearlySavings}
                </p>
                <p className="text-[10px] text-slate-400 font-medium">
                  Annual Savings
                </p>
              </div>

              <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-center shadow-2xs">
                <LeafIcon size={18} className="text-emerald-600 mx-auto mb-1" />
                <p className="text-xs font-bold text-slate-900 dark:text-white">
                  {stats.co2Avoided}
                </p>
                <p className="text-[10px] text-slate-400 font-medium">
                  CO2 Offset
                </p>
              </div>
            </div>
          </div>
        </div>
      </Accordion>

      <Modal
        isOpen={activeModal === SOLAR_CALCULATOR}
        onClose={() => setActiveModal(null)}
        title="Edit ROI / Savings Calculator"
        subtitle="Configure headline, description, and calculator coefficients."
        icon={CalculatorIcon}
      >
        <Formik
          initialValues={calcData}
          onSubmit={(values) => updateSection("solarCalculator", values)}
          enableReinitialize
        >
          {({ isSubmitting }) => (
            <Form className="flex-1 flex flex-col justify-between space-y-4">
              <FormikInput
                name="tag_title"
                label="Section Tag Title"
                placeholder="e.g. Savings estimator"
                isRequired
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <FormikInput
                  name="title_dark"
                  label="Heading Dark Prefix"
                  placeholder="e.g. Estimate your rooftop"
                  isRequired
                />
                <FormikInput
                  name="title_light"
                  label="Heading Amber Highlight"
                  placeholder="e.g. solar size & savings"
                  isRequired
                />
              </div>

              <FormikInput
                as="textarea"
                rows={2}
                name="desc"
                label="Description Subtitle"
                placeholder="Move the monthly bill slider to estimate your required system size..."
              />

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <FormikInput
                  type="number"
                  name="defaultBill"
                  label="Default Bill Value (₹)"
                  placeholder="6000"
                />
                <FormikInput
                  type="number"
                  name="minBill"
                  label="Minimum Bill (₹)"
                  placeholder="1500"
                />
                <FormikInput
                  type="number"
                  name="maxBill"
                  label="Maximum Bill (₹)"
                  placeholder="50000"
                />
              </div>

              <FormikInput
                type="number"
                step="0.1"
                name="unitPrice"
                label="Electricity Tariff Rate (₹ per kWh)"
                placeholder="7.0"
              />

              <Modal.Footer className="-mx-4 -mb-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setActiveModal(null)}
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  size="sm"
                  disabled={isSubmitting}
                >
                  Save Section Changes
                </Button>
              </Modal.Footer>
            </Form>
          )}
        </Formik>
      </Modal>
    </>
  );
};

export default SolarCalculator;
