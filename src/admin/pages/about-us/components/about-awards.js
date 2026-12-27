import React from "react";
import { Formik, Form, FieldArray } from "formik";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import Label from "../../../components/label";
import SectionHeading from "../../../components/section-heading";
import { FormikInput } from "../../../components/input";
import IconSelector, { RenderIcon } from "../../../components/icon-selector";
import { usePageProvider } from "../provider";
import { getBlankAward, getInitialAwards } from "../helper";
import {
  TrophyIcon,
  CheckIcon,
  PlusIcon,
  Trash2Icon,
} from "@animateicons/react/lucide";

export default function AboutAwards() {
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

  const awards = aboutData?.awards || {};
  const list = awards?.list || [];

  return (
    <>
      <Accordion
        index={9}
        title="Accreditations, Honors & Government Empanelments"
        subtitle="Manage honors, awards, government empanelments, and certifications with dynamic icons and badges."
        icon={TrophyIcon}
        isOpen={openAccordion === "about-awards"}
        onToggle={() => toggleAccordion("about-awards")}
        onEdit={() => setActiveModal("about-awards")}
        isActive={isSectionActive("about-awards")}
        onStatusToggle={() => toggleSectionStatus("about-awards", "Awards & Empanelments")}
      >
        <div className="bg-slate-50 dark:bg-[#0c102c] p-4 sm:p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4">
          <SectionHeading
            title_dark={awards.title_dark}
            title_light={awards.title_light}
            desc={awards.desc}
            align="left"
            titleClassName="text-sm font-bold"
            descClassName="text-slate-600 dark:text-slate-300 text-xs leading-relaxed"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {list.map((aw, idx) => (
              <div
                key={aw.id || idx}
                className="p-3.5 rounded-xl bg-white dark:bg-[#101438] border border-slate-200/80 dark:border-slate-800 space-y-2 shadow-2xs"
              >
                <div className="flex items-center justify-between">
                  <div className="w-7 h-7 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
                    <RenderIcon name={aw.icon} size={15} />
                  </div>

                  {aw.badge && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                      <RenderIcon name={aw.badge_icon} size={11} />
                      <span>{aw.badge}</span>
                    </span>
                  )}
                </div>

                <h4 className="text-xs font-bold text-slate-900 dark:text-white leading-snug">
                  {aw.title}
                </h4>

                <div className="text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                  {aw.subtitle}
                </div>

                <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                  {aw.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Accordion>

      <Modal
        isOpen={activeModal === "about-awards"}
        onClose={() => setActiveModal(null)}
        title="Edit Accreditations & Recognitions"
        subtitle="Manage government empanelments, CEO honors, state energy awards, and startup certifications."
        icon={TrophyIcon}
        maxWidth="max-w-4xl"
      >
        <Formik
          initialValues={getInitialAwards(awards)}
          enableReinitialize
          onSubmit={(values) => updateSection("awards", values)}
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

              <FieldArray name="list">
                {({ push, remove }) => (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label label={`Awards & Empanelments List (${(values.list || []).length})`} />
                      <Button
                        type="button"
                        variant="outline"
                        size="xs"
                        leftIcon={<PlusIcon size={12} />}
                        onClick={() => push(getBlankAward())}
                      >
                        Add Award
                      </Button>
                    </div>

                    <div className="space-y-3 max-h-[420px] overflow-y-auto">
                      {(values.list || []).map((_, idx) => (
                        <div
                          key={idx}
                          className="p-3.5 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3 relative"
                        >
                          <button
                            type="button"
                            onClick={() => remove(idx)}
                            className="absolute top-2.5 right-2.5 p-1 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-lg cursor-pointer"
                            title="Remove Award"
                          >
                            <Trash2Icon size={14} />
                          </button>

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pr-8">
                            <FormikInput name={`list.${idx}.title`} label="Award Title" required />
                            <FormikInput name={`list.${idx}.subtitle`} label="Subtitle / Presenter" required />
                            <FormikInput name={`list.${idx}.badge`} label="Badge Pill Text" required />
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <IconSelector name={`list.${idx}.icon`} label="Award Main Icon" />
                            <IconSelector name={`list.${idx}.badge_icon`} label="Badge Small Icon" />
                          </div>

                          <FormikInput
                            as="textarea"
                            rows={2}
                            name={`list.${idx}.desc`}
                            label="Recognition Description"
                            required
                          />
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
                  Save Awards Changes
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </Modal>
    </>
        );
}
