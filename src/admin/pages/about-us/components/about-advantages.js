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
import { getBlankAdvantage, getInitialAdvantages } from "../helper";
import {
  SparklesIcon,
  CheckIcon,
  PlusIcon,
  Trash2Icon,
} from "@animateicons/react/lucide";

export default function AboutAdvantages() {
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

  const advantages = aboutData?.advantages || {};
  const items = advantages?.items || [];

  return (
    <>
      <Accordion
        index={10}
        title="The Raysteeds Advantage & Engineering Differentiators"
        subtitle="Core differentiators, equipment quality guarantees, and the free site visit call-to-action banner."
        icon={SparklesIcon}
        isOpen={openAccordion === "about-advantages"}
        onToggle={() => toggleAccordion("about-advantages")}
        onEdit={() => setActiveModal("about-advantages")}
        isActive={isSectionActive("about-advantages")}
        onStatusToggle={() => toggleSectionStatus("about-advantages", "Raysteeds Advantage")}
      >
        <div className="bg-slate-50 dark:bg-[#0c102c] p-4 sm:p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4">
          <SectionHeading
            title_dark={advantages.title_dark}
            title_light={advantages.title_light}
            desc={advantages.desc}
            align="left"
            titleClassName="text-sm font-bold"
            descClassName="text-slate-600 dark:text-slate-300 text-xs leading-relaxed"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {items.map((it, idx) => (
              <div
                key={it.id || idx}
                className="p-3.5 rounded-xl bg-white dark:bg-[#101438] border border-slate-200/80 dark:border-slate-800 space-y-2 shadow-2xs"
              >
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
                  <RenderIcon name={it.icon} size={16} />
                </div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                  {it.title}
                </h4>
                <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                  {it.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Bottom CTA Card Preview */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-amber-500/15 via-amber-400/10 to-transparent border border-amber-300 dark:border-amber-500/30 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-2xs">
            <div className="space-y-0.5 text-center sm:text-left">
              <span className="text-xs font-bold text-amber-950 dark:text-amber-300 block">
                {advantages.cta_title}
              </span>
              <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                {advantages.cta_desc}
              </p>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1b1969] text-white text-xs font-bold shrink-0 shadow-xs">
              <span>{advantages.cta_btn_text}</span>
              <RenderIcon name={advantages.cta_btn_icon} size={13} />
            </div>
          </div>
        </div>
      </Accordion>

      <Modal
        isOpen={activeModal === "about-advantages"}
        onClose={() => setActiveModal(null)}
        title="Edit The Raysteeds Advantage"
        subtitle="Modify key differentiators, icons, and client benefit descriptions."
        icon={SparklesIcon}
        maxWidth="max-w-4xl"
      >
        <Formik
          initialValues={getInitialAdvantages(advantages)}
          enableReinitialize
          onSubmit={(values) => updateSection("advantages", values)}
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

              <FieldArray name="items">
                {({ push, remove }) => (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label label={`Advantage Items (${(values.items || []).length})`} />
                      <Button
                        type="button"
                        variant="outline"
                        size="xs"
                        leftIcon={<PlusIcon size={12} />}
                        onClick={() => push(getBlankAdvantage())}
                      >
                        Add Item
                      </Button>
                    </div>

                    <div className="space-y-3 max-h-72 overflow-y-auto">
                      {(values.items || []).map((_, idx) => (
                        <div
                          key={idx}
                          className="p-3.5 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2.5 relative"
                        >
                          <button
                            type="button"
                            onClick={() => remove(idx)}
                            className="absolute top-2.5 right-2.5 p-1 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-lg cursor-pointer"
                            title="Remove Item"
                          >
                            <Trash2Icon size={14} />
                          </button>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pr-8">
                            <FormikInput name={`items.${idx}.title`} label="Advantage Title" required />
                            <IconSelector name={`items.${idx}.icon`} label="Select Icon" />
                          </div>

                          <FormikInput
                            as="textarea"
                            rows={2}
                            name={`items.${idx}.desc`}
                            label="Advantage Description"
                            required
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </FieldArray>

              {/* Bottom CTA Card Configuration */}
              <div className="p-3.5 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
                <Label label="Bottom Call to Action (CTA) Card" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <FormikInput name="cta_title" label="CTA Title" placeholder="e.g. Ready to Switch to Zero-Cost Solar Energy?" />
                  <FormikInput name="cta_btn_text" label="Button Text" placeholder="e.g. Book Free Site Visit" />
                </div>
                <FormikInput
                  as="textarea"
                  rows={2}
                  name="cta_desc"
                  label="CTA Description"
                  placeholder="e.g. Book a free rooftop assessment with our certified engineers in Dehradun today."
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <FormikInput name="cta_btn_url" label="Button Link / URL" placeholder="/contact" />
                  <IconSelector name="cta_btn_icon" label="Button Icon" />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-2">
                <Button variant="outline" size="sm" onClick={() => setActiveModal(null)} disabled={isSubmitting}>
                  Cancel
                </Button>
                <Button variant="primary" size="sm" type="submit" leftIcon={<CheckIcon size={14} />} disabled={isSubmitting}>
                  Save Differentiators
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </Modal>
    </>
  );
}
