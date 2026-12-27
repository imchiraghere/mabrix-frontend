import React, { useState } from "react";
import { Formik, Form } from "formik";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import Label from "../../../components/label";
import SectionHeading from "../../../components/section-heading";
import { FormikInput } from "../../../components/input";
import { usePageProvider } from "../provider";
import { FAQS_SECTION, getBlankFaq } from "../helper";
import {
  CircleQuestionMarkIcon,
  PlusIcon,
  MinusIcon,
  CheckIcon,
  XIcon,
} from "@animateicons/react/lucide";

const FaqsList = () => {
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

  const [openPreviewId, setOpenPreviewId] = useState(null);
  const cards = faqs.card || [];

  return (
    <>
      <Accordion
        index={3}
        title="Frequently Asked Questions (FAQs)"
        subtitle="Manage section heading and Q&A cards (ques & ans) displayed on the /faqs page."
        icon={CircleQuestionMarkIcon}
        isOpen={openAccordion === FAQS_SECTION}
        onToggle={() => toggleAccordion(FAQS_SECTION)}
        onEdit={() => setActiveModal(FAQS_SECTION)}
        isActive={isSectionActive(FAQS_SECTION)}
        onStatusToggle={() => toggleSectionStatus(FAQS_SECTION, "FAQs Section")}
      >
        <div className="bg-[#f8fafc] dark:bg-[#0c102c] rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-xs text-slate-800 dark:text-slate-200 space-y-4">
          <SectionHeading
            tag_title={faqs.tag_title}
            title_dark={faqs.title_dark}
            title_light={faqs.title_light}
            desc={faqs.desc}
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full">
            {cards.map((item, idx) => {
              const isOpen = openPreviewId === idx;
              return (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111638] overflow-hidden transition-all duration-200 shadow-2xs self-start w-full"
                >
                  <button
                    type="button"
                    onClick={() => setOpenPreviewId((prev) => (prev === idx ? null : idx))}
                    className="w-full flex items-center justify-between gap-3 p-3.5 sm:p-4 text-left font-bold text-xs sm:text-sm text-[#1b1969] dark:text-amber-400 hover:text-amber-600 transition-colors cursor-pointer"
                  >
                    <span>
                      {idx + 1}. {item.ques || "Untitled Question"}
                    </span>
                    <span className="p-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 shrink-0">
                      {isOpen ? <MinusIcon size={14} /> : <PlusIcon size={14} />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 pt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/40">
                      {item.ans || "No answer provided yet."}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </Accordion>

      <Modal
        isOpen={activeModal === FAQS_SECTION}
        onClose={() => setActiveModal(null)}
        title="Edit FAQs Section"
        subtitle="Manage section heading and Q&A cards displayed on the /faqs page."
        icon={CircleQuestionMarkIcon}
        maxWidth="max-w-4xl"
      >
        <Formik
          initialValues={faqs}
          enableReinitialize
          onSubmit={async (values) => {
            await updateSection("faqs", values);
          }}
        >
          {({ values, setFieldValue }) => {
            const list = values?.card || [];
            const handleAdd = () => setFieldValue("card", [...list, getBlankFaq()]);
            const handleRemove = (index) => {
              const next = [...list];
              next.splice(index, 1);
              setFieldValue("card", next);
            };

            return (
              <Form className="space-y-4">
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 space-y-3">
                  <span className="text-[11px] font-bold text-amber-500 uppercase tracking-wider">
                    FAQs Section Heading
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <FormikInput name="tag_title" label="Tag Title" placeholder="e.g. Solar Knowledge Base" />
                    <FormikInput name="title_dark" label="Title (Dark)" placeholder="e.g. Common Solar" />
                    <FormikInput name="title_light" label="Title (Light / Amber)" placeholder="e.g. Questions" />
                  </div>
                  <FormikInput
                    as="textarea"
                    rows={2}
                    name="desc"
                    label="Description"
                    placeholder="Short description for FAQs section..."
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label text={`FAQ Questions (${list.length} Total)`} required />
                    <Button type="button" variant="primary" size="xs" leftIcon={<PlusIcon size={12} />} onClick={handleAdd}>
                      Add Question
                    </Button>
                  </div>

                  <div className="space-y-3 max-h-[48vh] overflow-y-auto pr-1">
                    {list.map((faqItem, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2 relative"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-[#1b1969] dark:text-amber-400">
                            Q#{idx + 1}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleRemove(idx)}
                            className="p-1 rounded-md text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors cursor-pointer"
                            title="Delete this Question"
                          >
                            <XIcon size={14} />
                          </button>
                        </div>

                        <FormikInput
                          name={`card.${idx}.ques`}
                          label="Question (ques)"
                          placeholder="Enter question..."
                          required
                        />

                        <FormikInput
                          as="textarea"
                          rows={2}
                          name={`card.${idx}.ans`}
                          label="Answer (ans)"
                          placeholder="Enter answer..."
                          required
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-2">
                  <Button variant="outline" size="sm" onClick={() => setActiveModal(null)}>
                    Cancel
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    type="submit"
                    leftIcon={<CheckIcon size={14} />}
                    disabled={isSaving}
                  >
                    {isSaving ? "Saving..." : "Save FAQs to Database"}
                  </Button>
                </div>
              </Form>
            );
          }}
        </Formik>
      </Modal>
    </>
  );
};

export default FaqsList;
