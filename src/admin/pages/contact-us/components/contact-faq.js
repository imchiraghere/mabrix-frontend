import React, { useState } from "react";
import { Formik, Form } from "formik";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import Label from "../../../components/label";
import SectionHeading from "../../../components/section-heading";
import { FormikInput } from "../../../components/input";
import { usePageProvider } from "../provider";
import {
  FAQ_SECTION,
  getInitialFaqSection,
} from "../helper";
import {
  CircleQuestionMarkIcon,
  PlusIcon,
  MinusIcon,
  CheckIcon,
  XIcon,
} from "@animateicons/react/lucide";

const ContactFaq = () => {
  const {
    faqSection,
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

  const togglePreviewFaq = (id) => {
    setOpenPreviewId((prev) => (prev === id ? null : id));
  };

  const faqData = getInitialFaqSection(faqSection);
  const faqList = faqData.items || [];

  return (
    <>
      <Accordion
        index={7}
        title="Frequently Asked Questions (FAQ Section)"
        subtitle="Common questions and answers regarding site visits, rooftop solar installation feasibility, government subsidies, and warranty support."
        icon={CircleQuestionMarkIcon}
        isOpen={openAccordion === FAQ_SECTION}
        onToggle={() => toggleAccordion(FAQ_SECTION)}
        onEdit={() => setActiveModal(FAQ_SECTION)}
        isActive={isSectionActive(FAQ_SECTION)}
        onStatusToggle={() =>
          toggleSectionStatus(FAQ_SECTION, "Contact FAQ")
        }
      >
        <div className="bg-[#f8fafc] dark:bg-[#0c102c] rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-xs text-slate-800 dark:text-slate-200 space-y-4">
          <SectionHeading
            tag_title={faqData?.tag_title}
            title_dark={faqData?.title_dark}
            title_light={faqData?.title_light}
            desc={faqData?.desc}
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full">
            {faqList.map((item, idx) => {
              const itemId = idx;
              const isOpen = openPreviewId === itemId;
              return (
                <div
                  key={itemId}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111638] overflow-hidden transition-all duration-200 shadow-2xs self-start w-full"
                >
                  <button
                    type="button"
                    onClick={() => togglePreviewFaq(itemId)}
                    className="w-full flex items-center justify-between gap-3 p-3.5 sm:p-4 text-left font-bold text-xs sm:text-sm text-[#1b1969] dark:text-amber-400 hover:text-amber-600 transition-colors cursor-pointer"
                  >
                    <span>
                      {idx + 1}. {item.question || "Untitled Question"}
                    </span>
                    <span className="p-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 shrink-0">
                      {isOpen ? <MinusIcon size={14} /> : <PlusIcon size={14} />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 pt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/40">
                      {item.answer || "No answer provided yet."}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </Accordion>

      <Modal
        isOpen={activeModal === FAQ_SECTION}
        onClose={() => setActiveModal(null)}
        title="Edit Contact Frequently Asked Questions"
        subtitle="Manage questions, answers, and educational accordion items for the Contact page."
        icon={CircleQuestionMarkIcon}
        maxWidth="max-w-4xl"
        footer={
          <>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setActiveModal(null)}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              size="sm"
              type="submit"
              form="contact-faq-form"
              isLoading={isSaving}
              leftIcon={<CheckIcon size={14} />}
            >
              Save FAQs to Database
            </Button>
          </>
        }
      >
        <Formik
          initialValues={faqData}
          enableReinitialize
          onSubmit={async (values) => {
            await updateSection(FAQ_SECTION, getInitialFaqSection(values));
            setActiveModal(null);
          }}
        >
          {({ values, setFieldValue }) => {
            const handleAddFaqItem = () => {
              const currentList = values?.items || [];
              setFieldValue("items", [...currentList, { question: "", answer: "" }]);
            };

            const handleRemoveFaqItem = (index) => {
              const currentList = [...(values?.items || [])];
              currentList.splice(index, 1);
              setFieldValue("items", currentList);
            };

            return (
              <Form id="contact-faq-form" className="space-y-4 py-3">
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 space-y-3">
                  <span className="text-[11px] font-bold text-amber-500 uppercase tracking-wider">
                    FAQ Section Heading
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <FormikInput
                      name="tag_title"
                      label="Tag Title"
                      placeholder="e.g. Frequently Asked Questions"
                    />
                    <FormikInput
                      name="title_dark"
                      label="Title (Dark)"
                      placeholder="e.g. Solar Consultation"
                    />
                    <FormikInput
                      name="title_light"
                      label="Title (Light / Amber)"
                      placeholder="e.g. & Support FAQ"
                    />
                  </div>
                  <FormikInput
                    as="textarea"
                    rows={2}
                    name="desc"
                    label="Description"
                    placeholder="Short description for FAQ section..."
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label
                      text={`FAQ Questions (${(values?.items || []).length} Total)`}
                      required
                    />
                    <Button
                      type="button"
                      variant="primary"
                      size="xs"
                      leftIcon={<PlusIcon size={12} />}
                      onClick={handleAddFaqItem}
                    >
                      Add Question
                    </Button>
                  </div>

                  <div className="space-y-3 max-h-[46vh] overflow-y-auto pr-1">
                    {(values?.items || []).map((faqItem, idx) => (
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
                            onClick={() => handleRemoveFaqItem(idx)}
                            className="p-1 rounded-md text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors cursor-pointer"
                            title="Delete this Question"
                          >
                            <XIcon size={14} />
                          </button>
                        </div>

                        <FormikInput
                          name={`items.${idx}.question`}
                          label="Question"
                          placeholder="e.g. How do I apply for the PM Surya Ghar Muft Bijli Yojana subsidy?"
                          required
                        />

                        <FormikInput
                          as="textarea"
                          rows={2}
                          name={`items.${idx}.answer`}
                          label="Answer"
                          placeholder="Provide a comprehensive and clear answer..."
                          required
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </Form>
            );
          }}
        </Formik>
      </Modal>
    </>
  );
};

export default ContactFaq;
