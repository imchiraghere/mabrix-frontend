
import { Formik, Form, FieldArray } from "formik";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import Label from "../../../components/label";
import SectionHeading from "../../../components/section-heading";
import { FormikInput } from "../../../components/input";
import IconSelector, { RenderIcon } from "../../../components/icon-selector";
import { usePageProvider } from "../provider";
import { getBlankValue, getInitialVisionMission } from "../helper";
import {
  LayersIcon,
  CheckIcon,
  PlusIcon,
  Trash2Icon,
} from "@animateicons/react/lucide";

export default function AboutVisionMission() {
  const {
    aboutData,
    openAccordion,
    toggleAccordion,
    activeModal,
    setActiveModal,
    updateSection,
    isSectionActive,
    toggleSectionStatus,
  } = usePageProvider();

  const data = aboutData?.vision_mission || {};
  const vision = data?.vision || {};
  const commitment = data?.commitment || {};
  const values = data?.values || [];

  return (
    <>
      <Accordion
        index={6}
        title="Vision, Social Commitment & 4 Guiding Core Values"
        subtitle="Universal clean energy vision, environmental commitment pledge, and four values: Trust & Truth, Customer Centricity, Turnkey Precision, Innovation."
        icon={LayersIcon}
        isOpen={openAccordion === "about-vision-mission"}
        onToggle={() => toggleAccordion("about-vision-mission")}
        onEdit={() => setActiveModal("about-vision-mission")}
        isActive={isSectionActive("about-vision-mission")}
        onStatusToggle={() => toggleSectionStatus("about-vision-mission", "Vision & Mission")}
      >
        <div className="bg-slate-50 dark:bg-[#0c102c] p-4 sm:p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4">
          <SectionHeading
            title_dark={data.title_dark}
            title_light={data.title_light}
            desc={data.desc}
            align="left"
            titleClassName="text-sm font-bold"
            descClassName="text-slate-600 dark:text-slate-300 text-xs leading-relaxed"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Vision Card Preview */}
            <div className="p-4 rounded-xl bg-amber-50/50 dark:bg-[#101438] border border-amber-300/80 dark:border-slate-800 space-y-2 shadow-2xs flex flex-col justify-between">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950 font-bold text-[10px] w-fit">
                  <RenderIcon name={vision.badge_icon} size={11} />
                  <span>{vision.badge_tag}</span>
                </div>
                <h4 className="text-xs font-bold text-amber-900 dark:text-amber-400 tracking-wide uppercase">
                  {vision.title}
                </h4>
                <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                  {vision.desc}
                </p>
              </div>

              <div className="pt-2 border-t border-amber-200/70 dark:border-slate-700/60 flex items-center justify-between text-[11px] font-semibold text-amber-800 dark:text-amber-300">
                <span>{vision.tag1}</span>
                <span>{vision.tag2}</span>
              </div>
            </div>

            {/* Commitment Card Preview */}
            <div className="p-4 rounded-xl bg-blue-50/50 dark:bg-[#101438] border border-blue-200/90 dark:border-slate-800 space-y-2 shadow-2xs flex flex-col justify-between">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#1b1969] text-white font-bold text-[10px] w-fit">
                  <RenderIcon name={commitment.badge_icon} size={11} />
                  <span>{commitment.badge_tag}</span>
                </div>
                <h4 className="text-xs font-bold text-blue-900 dark:text-blue-400 tracking-wide uppercase">
                  {commitment.title}
                </h4>
                <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                  {commitment.desc}
                </p>
              </div>

              <div className="pt-2 border-t border-blue-200/70 dark:border-slate-700/60 flex items-center justify-between text-[11px] font-semibold text-blue-800 dark:text-blue-300">
                <span>{commitment.tag1}</span>
                <span>{commitment.tag2}</span>
              </div>
            </div>
          </div>

          {/* Values Cards Preview */}
          <div className="space-y-1.5">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
              Guiding Core Values ({values.length})
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {values.map((val, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-white dark:bg-[#121742] border border-slate-200/80 dark:border-slate-800 space-y-1.5 shadow-2xs"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
                      <RenderIcon name={val.icon} size={14} />
                    </div>
                    <span className="text-xs font-bold text-slate-900 dark:text-white leading-tight">
                      {val.title}
                    </span>
                  </div>
                  <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Accordion>

      <Modal
        isOpen={activeModal === "about-vision-mission"}
        onClose={() => setActiveModal(null)}
        title="Edit Vision, Mission & Values"
        subtitle="Modify foundational corporate vision statement, social action commitment, and core operating values."
        icon={LayersIcon}
        maxWidth="max-w-4xl"
      >
        <Formik
          initialValues={getInitialVisionMission(data)}
          enableReinitialize
          onSubmit={(values) => updateSection("vision_mission", values)}
        >
          {({ values, isSubmitting }) => (
            <Form className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <FormikInput name="tag_title" label="Section Tag" required />
                <FormikInput name="title_dark" label="Title (Dark Part)" required />
                <FormikInput name="title_light" label="Title (Amber Highlight)" required />
              </div>

              <FormikInput
                as="textarea"
                rows={2}
                name="desc"
                label="Section Tagline"
                required
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Vision Box */}
                <div className="p-3.5 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2.5">
                  <span className="text-xs font-bold text-amber-500 uppercase tracking-wider block">
                    Left Card: Corporate Vision
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <FormikInput name="vision.badge_tag" label="Badge Tag" placeholder="e.g. Future Horizon" />
                    <IconSelector name="vision.badge_icon" label="Badge Icon" />
                  </div>
                  <FormikInput name="vision.title" label="Vision Title" required />
                  <FormikInput as="textarea" rows={3} name="vision.desc" label="Vision Statement" required />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <FormikInput name="vision.tag1" label="Bottom Tag 1" placeholder="e.g. Goal: 500 GW Clean India Mission" />
                    <FormikInput name="vision.tag2" label="Bottom Tag 2" placeholder="e.g. Universal Clean Energy" />
                  </div>
                </div>

                {/* Commitment Box */}
                <div className="p-3.5 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2.5">
                  <span className="text-xs font-bold text-emerald-500 uppercase tracking-wider block">
                    Right Card: Social & Ecological Commitment
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <FormikInput name="commitment.badge_tag" label="Badge Tag" placeholder="e.g. Beyond Profit" />
                    <IconSelector name="commitment.badge_icon" label="Badge Icon" />
                  </div>
                  <FormikInput name="commitment.title" label="Commitment Title" required />
                  <FormikInput as="textarea" rows={3} name="commitment.desc" label="Commitment Statement" required />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <FormikInput name="commitment.tag1" label="Bottom Tag 1" placeholder="e.g. Community Development" />
                    <FormikInput name="commitment.tag2" label="Bottom Tag 2" placeholder="e.g. Ecological Stewardship" />
                  </div>
                </div>
              </div>

              {/* Guiding Values FieldArray */}
              <FieldArray name="values">
                {({ push, remove }) => (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label label={`Guiding Core Values (${(values.values || []).length})`} />
                      <Button
                        type="button"
                        variant="outline"
                        size="xs"
                        leftIcon={<PlusIcon size={12} />}
                        onClick={() => push(getBlankValue())}
                      >
                        Add Value
                      </Button>
                    </div>

                    <div className="space-y-2.5 max-h-60 overflow-y-auto">
                      {(values.values || []).map((_, idx) => (
                        <div
                          key={idx}
                          className="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 flex items-start gap-2.5"
                        >
                          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 flex-1">
                            <div className="sm:col-span-4">
                              <FormikInput name={`values.${idx}.title`} label="Value Name" required />
                            </div>
                            <div className="sm:col-span-3">
                              <IconSelector name={`values.${idx}.icon`} label="Value Icon" />
                            </div>
                            <div className="sm:col-span-5">
                              <FormikInput
                                as="textarea"
                                rows={2}
                                name={`values.${idx}.desc`}
                                label="Value Meaning"
                                required
                              />
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => remove(idx)}
                            className="p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-lg mt-6 cursor-pointer shrink-0"
                            title="Remove Value"
                          >
                            <Trash2Icon size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </FieldArray>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-2">
                <Button variant="outline" size="sm" onClick={() => setActiveModal(null)} disabled={isSubmitting}>
                  Cancel
                </Button>
                <Button variant="primary" size="sm" type="submit" leftIcon={<CheckIcon size={14} />} disabled={isSubmitting}>
                  Save Vision & Values
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </Modal>
    </>
  );
}
