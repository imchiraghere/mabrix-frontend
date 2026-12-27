import React from "react";
import { Formik, Form, FieldArray } from "formik";
import { MedalIcon, CheckIcon, PlusIcon, Trash2Icon } from "@animateicons/react/lucide";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import SectionHeading from "../../../components/section-heading";
import { FormikInput } from "../../../components/input";
import IconSelector, { RenderIcon } from "../../../components/icon-selector";
import { usePageProvider } from "../provider";
import { CAREER_CULTURE, getBlankCultureCard } from "../helper";

const CareerCulture = () => {
  const {
    culture,
    openAccordion,
    toggleAccordion,
    activeModal,
    setActiveModal,
    updateSection,
    isSectionActive,
    toggleSectionStatus,
    isSaving,
  } = usePageProvider();

  const cards = culture.cards || [];

  return (
    <>
      <Accordion
        index={3}
        title="Career Culture (Why Build Your Career Here)"
        subtitle="Manage section heading and culture benefit cards with custom icons."
        icon={MedalIcon}
        isOpen={openAccordion === CAREER_CULTURE}
        onToggle={() => toggleAccordion(CAREER_CULTURE)}
        onEdit={() => setActiveModal(CAREER_CULTURE)}
        isActive={isSectionActive(CAREER_CULTURE)}
        onStatusToggle={() => toggleSectionStatus(CAREER_CULTURE, "Career Culture")}
      >
        <div className="bg-[#f8fafc] dark:bg-[#0c102c] rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-4">
          <SectionHeading
            tag_title={culture.tag_title}
            title_dark={culture.title_dark}
            title_light={culture.title_light}
            desc={culture.desc}
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {cards.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-white dark:bg-[#10163b] border border-slate-200 dark:border-slate-800 p-4 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="w-9 h-9 rounded-lg bg-[#1b1969] text-[#ffbe18] flex items-center justify-center shrink-0">
                    <RenderIcon name={item.icon} size={17} />
                  </span>
                  {item.metric && (
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-400/15 text-amber-600 dark:text-amber-300 text-[11px] font-bold">
                      {item.metric}
                    </span>
                  )}
                </div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">{item.title}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </Accordion>

      <Modal
        isOpen={activeModal === CAREER_CULTURE}
        onClose={() => setActiveModal(null)}
        title="Edit Career Culture Section"
        subtitle="Update heading and add, edit, or remove culture pillar cards."
        maxWidth="max-w-4xl"
      >
        <Formik
          initialValues={culture}
          enableReinitialize
          onSubmit={(values) => updateSection("culture", values)}
        >
          {({ values }) => (
            <Form className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormikInput name="tag_title" label="Tag Title" placeholder="Life at Raysteeds" />
                <FormikInput name="title_dark" label="Title (Primary)" placeholder="Why Build Your" />
                <FormikInput name="title_light" label="Title (Highlighted)" placeholder="Career Here" />
                <FormikInput name="desc" label="Description" />
              </div>

              <FieldArray name="cards">
                {({ push, remove }) => (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Culture Cards ({values.cards?.length || 0})
                      </span>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        leftIcon={<PlusIcon size={14} />}
                        onClick={() => push(getBlankCultureCard())}
                      >
                        Add Card
                      </Button>
                    </div>

                    <div className="space-y-3 max-h-[45vh] overflow-y-auto pr-1">
                      {(values.cards || []).map((_, idx) => (
                        <div
                          key={idx}
                          className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 bg-slate-50/70 dark:bg-[#0c102c] space-y-3"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-amber-500">Card #{idx + 1}</span>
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
                            <IconSelector name={`cards.${idx}.icon`} label="Card Icon" />
                            <FormikInput name={`cards.${idx}.metric`} label="Badge / Metric" placeholder="500+ Projects" />
                            <FormikInput name={`cards.${idx}.title`} label="Card Title" placeholder="Real-World Impact" />
                          </div>
                          <FormikInput name={`cards.${idx}.desc`} label="Description" as="textarea" rows={2} />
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
                  Save Culture
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </Modal>
    </>
  );
};

export default CareerCulture;
