import React from "react";
import { Formik, Form, FieldArray } from "formik";
import { CheckIcon, CircleQuestionMarkIcon, PlusIcon, Trash2Icon } from "@animateicons/react/lucide";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import SectionHeading from "../../../components/section-heading";
import { FormikInput } from "../../../components/input";
import { usePageProvider } from "../provider";
import { CAREER_FAQS, getBlankFaq } from "../helper";

const CareerFaqs = () => {
  const {
    faqs,
    openAccordion,
    toggleAccordion,
    activeModal,
    setActiveModal,
    updateSection,
    isSectionActive,
    toggleSectionStatus,
    isSaving,
  } = usePageProvider();

  const cards = faqs.card || [];

  return (
    <>
      <Accordion
        index={8}
        title="Career FAQs"
        subtitle="Manage section heading and career Q&A cards (ques & ans) displayed on /career."
        icon={CircleQuestionMarkIcon}
        isOpen={openAccordion === CAREER_FAQS}
        onToggle={() => toggleAccordion(CAREER_FAQS)}
        onEdit={() => setActiveModal(CAREER_FAQS)}
        isActive={isSectionActive(CAREER_FAQS)}
        onStatusToggle={() => toggleSectionStatus(CAREER_FAQS, "Career FAQs")}
      >
        <div className="bg-[#f8fafc] dark:bg-[#0c102c] rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-4">
          <SectionHeading
            tag_title={faqs.tag_title}
            title_dark={faqs.title_dark}
            title_light={faqs.title_light}
            desc={faqs.desc}
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {cards.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-white dark:bg-[#10163b] border border-slate-200 dark:border-slate-800 p-4 space-y-1.5"
              >
                <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">{item.ques}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">{item.ans}</p>
              </div>
            ))}
          </div>
        </div>
      </Accordion>

      <Modal
        isOpen={activeModal === CAREER_FAQS}
        onClose={() => setActiveModal(null)}
        title="Edit Career FAQs"
        subtitle="Add, edit, or delete career questions & answers."
        maxWidth="max-w-4xl"
      >
        <Formik
          initialValues={faqs}
          enableReinitialize
          onSubmit={(values) => updateSection("faqs", values)}
        >
          {({ values }) => (
            <Form className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormikInput name="tag_title" label="Tag Title" placeholder="Career FAQs" />
                <FormikInput name="title_dark" label="Title (Primary)" placeholder="Questions About" />
                <FormikInput name="title_light" label="Title (Highlighted)" placeholder="Joining Us" />
                <FormikInput name="desc" label="Description" />
              </div>

              <FieldArray name="card">
                {({ push, remove }) => (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        FAQ Items ({values.card?.length || 0})
                      </span>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        leftIcon={<PlusIcon size={14} />}
                        onClick={() => push(getBlankFaq())}
                      >
                        Add FAQ
                      </Button>
                    </div>

                    <div className="space-y-3 max-h-[45vh] overflow-y-auto pr-1">
                      {(values.card || []).map((_, idx) => (
                        <div
                          key={idx}
                          className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 bg-slate-50/70 dark:bg-[#0c102c] space-y-3"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-amber-500">FAQ #{idx + 1}</span>
                            <button
                              type="button"
                              onClick={() => remove(idx)}
                              className="text-xs text-red-500 hover:text-red-600 font-semibold inline-flex items-center gap-1 cursor-pointer"
                            >
                              <Trash2Icon size={13} />
                              <span>Remove</span>
                            </button>
                          </div>

                          <FormikInput name={`card.${idx}.ques`} label="Question" />
                          <FormikInput name={`card.${idx}.ans`} label="Answer" as="textarea" rows={2} />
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
                  Save FAQs
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </Modal>
    </>
  );
};

export default CareerFaqs;
