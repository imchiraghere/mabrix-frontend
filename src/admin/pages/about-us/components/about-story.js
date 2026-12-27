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
import { getBlankPillar, getInitialStory } from "../helper";
import {
  ShieldCheckIcon,
  CheckIcon,
  PlusIcon,
  Trash2Icon,
} from "@animateicons/react/lucide";

export default function AboutStory() {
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

  const story = aboutData?.story || {};
  const pillars = story?.pillars || [];

  return (
    <>
      <Accordion
        index={5}
        title="Brand Lore: The Celestial Steeds & Core Pillars"
        subtitle="Surya Dev celestial chariot lore, emblem identity, dual brand anatomy (RAY & STEEDS), and the 4 engineering pillars."
        icon={ShieldCheckIcon}
        isOpen={openAccordion === "about-story"}
        onToggle={() => toggleAccordion("about-story")}
        onEdit={() => setActiveModal("about-story")}
        isActive={isSectionActive("about-story")}
        onStatusToggle={() => toggleSectionStatus("about-story", "Brand Lore")}
      >
        <div className="bg-slate-50 dark:bg-[#0c102c] p-4 sm:p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4">
          <SectionHeading
            title_dark={story.title_dark}
            title_light={story.title_light}
            desc={story.content || story.desc}
            align="left"
            titleClassName="text-sm font-bold"
            descClassName="text-slate-600 dark:text-slate-300 text-xs leading-relaxed"
          />

          {/* Emblem & Mythology UI Preview Card */}
                  <div className="p-4 rounded-xl bg-gradient-to-r from-slate-900 via-[#101438] to-[#1b1969] text-white border border-slate-800 shadow-md space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                      <div>
                        <span className="text-sm font-black text-amber-400 tracking-wider">
                          {story.emblem_title}
                        </span>
                        <p className="text-[11px] font-semibold text-amber-200 tracking-wide uppercase">
                          {story.emblem_subtitle}
                        </p>
                        {story.emblem_badge && (
                          <span className="inline-flex items-center gap-1 mt-1 text-[10px] font-semibold text-amber-300">
                            <RenderIcon name={story.emblem_badge_icon} size={11} />
                            <span>{story.emblem_badge}</span>
                          </span>
                        )}
                      </div>

                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-[11px] font-semibold">
                        <RenderIcon name={story.mythology_icon} size={12} />
                        <span>{story.mythology_tag}</span>
                      </div>
                    </div>

                    {/* Dual Brand Anatomy Preview */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                      <div className="p-3 rounded-lg bg-white/[0.05] border border-white/10 space-y-1">
                        <div className="flex items-center gap-1.5 text-amber-400 font-bold text-xs">
                          <RenderIcon name={story.anatomy_ray_icon} size={14} />
                          <span>{story.anatomy_ray_title}</span>
                        </div>
                        <p className="text-[11px] font-semibold text-slate-300 line-clamp-2 leading-relaxed">
                          {story.anatomy_ray_desc}
                        </p>
                      </div>

                          <div className="p-3 rounded-lg bg-white/[0.05] border border-white/10 space-y-1">
                            <div className="flex items-center gap-1.5 text-amber-400 font-bold text-xs">
                              <RenderIcon name={story.anatomy_steeds_icon} size={14} />
                              <span>{story.anatomy_steeds_title}</span>
                            </div>
                            <p className="text-[11px] font-semibold text-slate-300 line-clamp-2 leading-relaxed">
                              {story.anatomy_steeds_desc}
                            </p>
                          </div>
                        </div>
                    </div>

                    {/* Pillars List Preview */}
                                <div className="space-y-1.5">
                                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                                    Engineering Pillars ({pillars.length})
                                  </span>
                                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                                    {pillars.map((pil, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-white dark:bg-[#101438] border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-1.5"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
                      <RenderIcon name={pil.icon} size={14} />
                    </div>
                    <span className="text-xs font-bold text-slate-900 dark:text-white leading-tight">
                      {pil.title}
                    </span>
                  </div>
                  <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {pil.desc}
                  </p>
                </div>
              ))}
                                </div>
                              </div>
                            </div>
      </Accordion>

                        <Modal
                          isOpen={activeModal === "about-story"}
                          onClose={() => setActiveModal(null)}
                          title="Edit Brand Lore & Pillars"
                          subtitle="Modify celestial steeds mythological lore, emblem headings, dual anatomy cards, and engineering pillars."
                          icon={ShieldCheckIcon}
                          maxWidth="max-w-4xl"
                        >
                          <Formik
                            initialValues={getInitialStory(story)}
                            enableReinitialize
                            onSubmit={(values) => updateSection("story", values)}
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
                                  label="Brief Tagline / Subtitle"
                                  required
                                />

                                <FormikInput
                                  as="textarea"
                                  rows={3}
                                  name="content"
                                  label="Full Celestial Steeds Lore Narrative"
                                  required
                                />

                                {/* Emblem & Mythology Badge Settings */}
                                <div className="p-3.5 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
                                  <Label label="Emblem Banner & Mythology Badge" />
                                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                    <FormikInput name="emblem_title" label="Emblem Title" placeholder="e.g. RAY • STEEDS" />
                                    <FormikInput name="emblem_subtitle" label="Emblem Subtitle" placeholder="e.g. Surya Dev’s 7 Celestial Steeds" />
                                    <FormikInput name="emblem_badge" label="Emblem Extra Badge / Hint" placeholder="e.g. Hover to accelerate solar spin" />
                                  </div>
                                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                    <IconSelector name="emblem_badge_icon" label="Emblem Badge Icon" />
                                  </div>
                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <FormikInput name="mythology_tag" label="Mythology Badge Tag" placeholder="e.g. Mythology & Meaning Behind Our Emblem" />
                                    <IconSelector name="mythology_icon" label="Mythology Badge Icon" />
                                  </div>
                                </div>

                                {/* Dual Brand Anatomy Cards (RAY & STEEDS) */}
                                <div className="p-3.5 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
                                  <Label label="Dual Brand Anatomy Cards (RAY & STEEDS)" />
                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {/* RAY Card */}
                                    <div className="p-3 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-2">
                                      <span className="text-xs font-bold text-amber-500 uppercase tracking-wider block">
                                        Left Card: RAY
                                      </span>
                                      <FormikInput name="anatomy_ray_title" label="Card Title" placeholder="e.g. RAY (Solar Radiance)" />
                                      <IconSelector name="anatomy_ray_icon" label="Card Icon" />
                                      <FormikInput
                                        as="textarea"
                                        rows={2}
                                        name="anatomy_ray_desc"
                                        label="Card Description"
                                        placeholder="e.g. Represents the infinite, clean cosmic light..."
                                      />
                                    </div>

                                    {/* STEEDS Card */}
                                    <div className="p-3 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-2">
                                      <span className="text-xs font-bold text-amber-500 uppercase tracking-wider block">
                                        Right Card: STEEDS
                                      </span>
                                      <FormikInput name="anatomy_steeds_title" label="Card Title" placeholder="e.g. STEEDS (Celestial Momentum)" />
                                      <IconSelector name="anatomy_steeds_icon" label="Card Icon" />
                                      <FormikInput
                                        as="textarea"
                                        rows={2}
                                        name="anatomy_steeds_desc"
                                        label="Card Description"
                                        placeholder="e.g. Represents the 7 horses pulling Lord Sun's celestial chariot..."
                                      />
                                    </div>
                                  </div>
                                </div>

                                {/* Engineering Pillars Array */}
                                <FieldArray name="pillars">
                                  {({ push, remove }) => (
                                    <div className="space-y-3">
                                      <div className="flex items-center justify-between">
                                        <Label label={`Engineering Pillars (${(values.pillars || []).length})`} />
                                        <Button
                                          type="button"
                                          variant="outline"
                                          size="xs"
                                          leftIcon={<PlusIcon size={12} />}
                                          onClick={() => push(getBlankPillar())}
                                        >
                                          Add Pillar
                                        </Button>
                                      </div>

                                      <div className="space-y-2.5 max-h-64 overflow-y-auto">
                                        {(values.pillars || []).map((_, idx) => (
                                          <div
                                            key={idx}
                                            className="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 flex items-start gap-2.5"
                                          >
                                            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 flex-1">
                                              <div className="sm:col-span-4">
                                                <FormikInput
                                                  name={`pillars.${idx}.title`}
                                                  label="Pillar Title"
                                                  required
                                                />
                                              </div>
                                              <div className="sm:col-span-3">
                                                <IconSelector
                                                  name={`pillars.${idx}.icon`}
                                                  label="Pillar Icon"
                                                />
                                              </div>
                                              <div className="sm:col-span-5">
                                                <FormikInput
                                                  as="textarea"
                                                  rows={2}
                                                  name={`pillars.${idx}.desc`}
                                                  label="Pillar Description"
                                                  required
                                                />
                                              </div>
                                            </div>
                                            <button
                                              type="button"
                                              onClick={() => remove(idx)}
                                              className="p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-lg mt-6 cursor-pointer shrink-0"
                                              title="Remove Pillar"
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
                                    Save Story Changes
                                  </Button>
                                </div>
                              </Form>
                            )}
                          </Formik>
                        </Modal>
                      </>
                    );
}
