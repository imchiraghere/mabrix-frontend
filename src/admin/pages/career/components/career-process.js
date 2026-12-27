import React from "react";
import { Formik, Form, FieldArray } from "formik";
import { CheckIcon, ListChecksIcon, PlusIcon, Trash2Icon } from "@animateicons/react/lucide";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import SectionHeading from "../../../components/section-heading";
import { FormikInput } from "../../../components/input";
import { usePageProvider } from "../provider";
import { CAREER_PROCESS, getBlankProcessStep } from "../helper";

const CareerProcess = () => {
  const {
    hiringProcess,
    openAccordion,
    toggleAccordion,
    activeModal,
    setActiveModal,
    updateSection,
    isSectionActive,
    toggleSectionStatus,
    isSaving,
  } = usePageProvider();

  const steps = hiringProcess.steps || [];

  return (
    <>
      <Accordion
        index={6}
        title="Hiring Process Steps"
        subtitle="Manage section heading and step-by-step hiring timeline cards."
        icon={ListChecksIcon}
        isOpen={openAccordion === CAREER_PROCESS}
        onToggle={() => toggleAccordion(CAREER_PROCESS)}
        onEdit={() => setActiveModal(CAREER_PROCESS)}
        isActive={isSectionActive(CAREER_PROCESS)}
        onStatusToggle={() => toggleSectionStatus(CAREER_PROCESS, "Hiring Process")}
      >
        <div className="bg-[#f8fafc] dark:bg-[#0c102c] rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-4">
          <SectionHeading
            tag_title={hiringProcess.tag_title}
            title_dark={hiringProcess.title_dark}
            title_light={hiringProcess.title_light}
            desc={hiringProcess.desc}
            align="center"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {steps.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-white dark:bg-[#10163b] border border-slate-200 dark:border-slate-800 p-4 space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded-md bg-[#ffbe18] text-[#0c1033] text-xs font-bold">
                    {item.step}
                  </span>
                  <span className="text-[11px] font-semibold text-amber-500">{item.duration}</span>
                </div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">{item.title}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </Accordion>

      <Modal
        isOpen={activeModal === CAREER_PROCESS}
        onClose={() => setActiveModal(null)}
        title="Edit Hiring Process"
        subtitle="Update heading and manage hiring timeline steps."
        maxWidth="max-w-4xl"
      >
        <Formik
          initialValues={hiringProcess}
          enableReinitialize
          onSubmit={(values) => updateSection("hiring_process", values)}
        >
          {({ values }) => (
            <Form className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormikInput name="tag_title" label="Tag Title" placeholder="How We Hire" />
                <FormikInput name="title_dark" label="Title (Primary)" placeholder="Simple, Transparent" />
                <FormikInput name="title_light" label="Title (Highlighted)" placeholder="Hiring Process" />
                <FormikInput name="desc" label="Description" />
              </div>

              <FieldArray name="steps">
                {({ push, remove }) => (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Steps ({values.steps?.length || 0})
                      </span>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        leftIcon={<PlusIcon size={14} />}
                        onClick={() => push(getBlankProcessStep(values.steps?.length || 0))}
                      >
                        Add Step
                      </Button>
                    </div>

                    <div className="space-y-3 max-h-[45vh] overflow-y-auto pr-1">
                      {(values.steps || []).map((_, idx) => (
                        <div
                          key={idx}
                          className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 bg-slate-50/70 dark:bg-[#0c102c] space-y-3"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-amber-500">Step #{idx + 1}</span>
                            <button
                              type="button"
                              onClick={() => remove(idx)}
                              className="text-xs text-red-500 hover:text-red-600 font-semibold inline-flex items-center gap-1 cursor-pointer"
                            >
                              <Trash2Icon size={13} />
                              <span>Remove</span>
                            </button>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <FormikInput name={`steps.${idx}.step`} label="Step Number" placeholder="01" />
                            <FormikInput name={`steps.${idx}.duration`} label="Duration" placeholder="1–2 Days" />
                            <FormikInput name={`steps.${idx}.title`} label="Step Title" placeholder="CV Review" />
                          </div>
                          <FormikInput name={`steps.${idx}.desc`} label="Description" as="textarea" rows={2} />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </FieldArray>

              <div className="flex justify-end gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
                <Button type="button" variant="outline" onClick={() => setActiveModal(null)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" isLoading={isSaving} leftIcon={<CheckIcon size={15} />}>
                  Save Process
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </Modal>
    </>
  );
};

export default CareerProcess;
