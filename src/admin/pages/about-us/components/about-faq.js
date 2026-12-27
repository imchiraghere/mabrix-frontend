import React, { useState } from "react";
import { Formik, Form } from "formik";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import Label from "../../../components/label";
import SectionHeading from "../../../components/section-heading";
import Input, { FormikInput } from "../../../components/input";
import { usePageProvider } from "../provider";
import {
  CircleQuestionMarkIcon,
  PlusIcon,
  MinusIcon,
  CheckIcon,
  XIcon,
} from "@animateicons/react/lucide";

export default function AboutFaq() {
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

  const faqData = aboutData?.faq || { items: [] };
  const [openPreviewId, setOpenPreviewId] = useState(null);

  const togglePreviewFaq = (id) => {
    setOpenPreviewId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      <Accordion
        index={11}
        title="Frequently Asked Questions (FAQ)"
        subtitle="Expandable Q&A accordion cards covering company registration, empanelments, and solar EPC capabilities."
        icon={CircleQuestionMarkIcon}
        isOpen={openAccordion === "about-faq"}
        onToggle={() => toggleAccordion("about-faq")}
        onEdit={() => setActiveModal("about-faq")}
        isActive={isSectionActive("about-faq")}
        onStatusToggle={() => toggleSectionStatus("about-faq", "About FAQ")}
      >
        <div className="bg-[#f8fafc] dark:bg-[#0c102b] rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-xs text-slate-800 dark:text-slate-200 space-y-3.5">
          <SectionHeading
            tag_title={faqData?.tag_title}
            title_dark={faqData?.title_dark}
            title_light={faqData?.title_light}
            desc={faqData?.desc}
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {(faqData.items || []).map((item, idx) => {
              const isOpen = openPreviewId === (item.id || idx);
              return (
                <div
                  key={item.id || idx}
                  className={`bg-white dark:bg-slate-900 rounded-xl p-3 border transition-all shadow-2xs ${
                    isOpen
                      ? "border-amber-400 dark:border-amber-500"
                      : "border-slate-200/80 dark:border-slate-800"
                  }`}
                >
                  <div
                    onClick={() => togglePreviewFaq(item.id || idx)}
                    className="flex items-center justify-between gap-2 cursor-pointer select-none"
                  >
                    <span
                      className={`text-xs font-bold transition-colors ${
                        isOpen
                          ? "text-amber-600 dark:text-amber-400"
                          : "text-slate-900 dark:text-white"
                      }`}
                    >
                      {item.question}
                    </span>
                    <span className="w-5 h-5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center shrink-0">
                      {isOpen ? <MinusIcon size={11} /> : <PlusIcon size={11} />}
                    </span>
                  </div>
                  {isOpen && (
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-2 pt-2 border-t border-slate-100 dark:border-slate-800 leading-relaxed">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </Accordion>

      <Modal
        isOpen={activeModal === "about-faq"}
        onClose={() => setActiveModal(null)}
        title="Edit About Frequently Asked Questions"
        subtitle="Manage questions, answers, and educational accordion items for the About Us page."
        icon={CircleQuestionMarkIcon}
      >
        <Formik
          initialValues={faqData}
          onSubmit={(values) => updateSection("faq", values)}
          enableReinitialize
        >
          {({ values, setFieldValue, isSubmitting }) => (
            <Form className="flex-1 flex flex-col justify-between space-y-4">
              <FormikInput
                name="tag_title"
                label="Section Tag Title"
                placeholder="e.g. Frequently Asked Questions"
                required
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <FormikInput
                  name="title_dark"
                  label="Heading Dark Prefix"
                  placeholder="e.g. About MABRIX Digital Connect"
                  required
                />
                <FormikInput
                  name="title_light"
                  label="Heading Amber Highlight"
                  placeholder="e.g. Clear Answers & Transparency"
                  required
                />
              </div>

              <FormikInput
                as="textarea"
                rows={2}
                name="desc"
                label="Section Description"
                placeholder="Common questions about our legal registrations, empanelments..."
              />

              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <Label label="FAQ Questions & Answers List" />
                  <Button
                    type="button"
                    variant="ghost"
                    size="xs"
                    leftIcon={<PlusIcon size={12} />}
                    onClick={() => {
                      const newFaq = {
                        id: `faq-${Date.now()}`,
                        question: "",
                        answer: "",
                      };
                      setFieldValue("items", [
                        ...(values.items || []),
                        newFaq,
                      ]);
                    }}
                    className="text-amber-500 hover:text-amber-600"
                  >
                    Add Question
                  </Button>
                </div>

                <div className="space-y-3 max-h-80 overflow-y-auto">
                  {(values.items || []).map((faq, idx) => (
                    <div
                      key={faq.id || idx}
                      className="p-3 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-2 relative"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-amber-500">
                          FAQ Item #{idx + 1}
                        </span>
                        {(values.items || []).length > 1 && (
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={() => {
                              const next = (values.items || []).filter(
                                (_, i) => i !== idx
                              );
                              setFieldValue("items", next);
                            }}
                            className="text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 w-6 h-6 p-0 cursor-pointer"
                          >
                            <XIcon size={14} />
                          </Button>
                        )}
                      </div>

                      <Input
                        label="Question Title"
                        value={faq.question}
                        onChange={(e) =>
                          setFieldValue(`items.${idx}.question`, e.target.value)
                        }
                        placeholder="e.g. Is MABRIX Digital Connect an official registered solar company?"
                        className="!py-1.5 !text-xs font-medium"
                      />

                      <div>
                        <Label label="Detailed Answer Narrative" />
                        <textarea
                          rows={2}
                          value={faq.answer}
                          onChange={(e) =>
                            setFieldValue(`items.${idx}.answer`, e.target.value)
                          }
                          placeholder="Provide clear, transparent answer..."
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-normal text-slate-800 dark:text-slate-200 focus:border-amber-500 focus:outline-hidden"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-2">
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
                  leftIcon={<CheckIcon size={14} />}
                  disabled={isSubmitting}
                >
                  Save FAQ Changes
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </Modal>
    </>
  );
}
