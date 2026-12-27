import React from "react";
import { Formik, Form, FieldArray } from "formik";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import Label from "../../../components/label";
import SectionHeading from "../../../components/section-heading";
import { FormikInput } from "../../../components/input";
import IconSelector, { RenderIcon } from "../../../components/icon-selector";
import MediaCardUploader from "../../../components/media-card-uploader";
import RenderImage from "../../../components/render-image";
import { usePageProvider } from "../provider";
import { getBlankLeader, getInitialLeadership } from "../helper";
import { parseStringToArray } from "../../../utils/array-helpers";
import {
  UsersIcon,
  CheckIcon,
  PlusIcon,
  Trash2Icon,
} from "@animateicons/react/lucide";

export default function AboutLeadership() {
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

  const leadership = aboutData?.leadership || {};
  const members = leadership?.members || [];

  return (
    <>
      <Accordion
        index={7}
        title="Executive Leadership & Foundational Team"
        subtitle="Profiles for CEO Prakhar Srivastav and CMD Satyendra Nath Srivastava, academic credentials, quotes, milestones, and bio narratives."
        icon={UsersIcon}
        isOpen={openAccordion === "about-leadership"}
        onToggle={() => toggleAccordion("about-leadership")}
        onEdit={() => setActiveModal("about-leadership")}
        isActive={isSectionActive("about-leadership")}
        onStatusToggle={() => toggleSectionStatus("about-leadership", "Executive Leadership")}
      >
        <div className="bg-slate-50 dark:bg-[#0c102c] p-4 sm:p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4">
          <SectionHeading
            title_dark={leadership.title_dark}
            title_light={leadership.title_light}
            desc={leadership.desc}
            align="left"
            titleClassName="text-sm font-bold"
            descClassName="text-slate-600 dark:text-slate-300 text-xs leading-relaxed"
          />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {members.map((m, idx) => {
                    const focusAreas = parseStringToArray(m.focus_areas);
                    const achievements = parseStringToArray(m.achievements);

                        return (
                        <div
                          key={m.id || idx}
                          className="p-4 rounded-xl bg-white dark:bg-[#101438] border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center sm:items-start gap-4 shadow-2xs"
                        >
                          {m.image ? (
                            <div className="w-20 h-20 rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 shrink-0">
                              <RenderImage
                                fileKey={m.image}
                                alt={m.name || "Leader"}
                                className="w-full h-full object-cover object-top"
                              />
                            </div>
                          ) : null}

                            <div className="flex-1 text-center sm:text-left space-y-1 w-full">
                              <div className="flex flex-wrap items-center gap-1.5 justify-center sm:justify-start">
                                {m.tag && (
                                  <span className="text-[10px] font-bold text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
                                    {m.tag}
                                  </span>
                                )}
                                {m.company && (
                                  <span className="text-[10px] font-semibold text-slate-500">
                                    {m.company}
                                  </span>
                                )}
                              </div>

                              <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                                {m.name}
                              </h4>

                              {m.role && (
                                <div className="text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                                  {m.role}
                                </div>
                              )}

                              {m.location && (
                                <div className="text-[10px] font-semibold text-slate-500">
                                  • {m.location}
                                </div>
                              )}

                              {m.credentials && (
                                <div className="text-[10px] text-slate-500 dark:text-slate-400 font-mono flex items-center gap-1 justify-center sm:justify-start">
                                  <RenderIcon name={m.credentials_icon} size={11} />
                                  <span>{m.credentials}</span>
                                </div>
                              )}

                              {m.quote && (
                                <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 italic pt-1 line-clamp-2">
                                  &quot;{m.quote}&quot;
                                </p>
                              )}

                            {(focusAreas.length > 0 || achievements.length > 0) && (
                              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-1">
                                {focusAreas.slice(0, 3).map((f, i) => (
                                  <span key={i} className="text-[9px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                                    {f}
                                  </span>
                                ))}
                                {achievements.length > 0 && (
                                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200">
                                    +{achievements.length} milestones
                                  </span>
                                )}
                              </div>
                            )}
                          </div>
                      </div>
                    );
                  })}
                </div>
        </div>
      </Accordion>

      <Modal
        isOpen={activeModal === "about-leadership"}
        onClose={() => setActiveModal(null)}
        title="Edit Executive Leadership Profiles"
        subtitle="Update founder & CMD profiles, photos, qualifications, quotes, milestones, and LinkedIn links."
        icon={UsersIcon}
        maxWidth="max-w-4xl"
      >
        <Formik
          initialValues={getInitialLeadership(leadership)}
          enableReinitialize
          onSubmit={(values) => {
            const transformed = {
              ...values,
              members: (values.members || []).map((m) => ({
                ...m,
                focus_areas: parseStringToArray(m.focus_areas),
                achievements: parseStringToArray(m.achievements),
              })),
            };
            updateSection("leadership", transformed);
          }}
        >
          {({ values, setFieldValue, isSubmitting }) => (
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

              <FieldArray name="members">
                {({ push, remove }) => (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label label={`Executive Leaders (${(values.members || []).length})`} />
                      <Button
                        type="button"
                        variant="outline"
                        size="xs"
                        leftIcon={<PlusIcon size={12} />}
                        onClick={() => push(getBlankLeader())}
                      >
                        Add Leader
                      </Button>
                    </div>

                    <div className="space-y-4 max-h-[460px] overflow-y-auto">
                      {(values.members || []).map((_, idx) => (
                        <div
                          key={idx}
                          className="p-4 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3 relative"
                        >
                          <button
                            type="button"
                            onClick={() => remove(idx)}
                            className="absolute top-3 right-3 p-1.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-lg cursor-pointer"
                            title="Remove Leader"
                          >
                            <Trash2Icon size={14} />
                          </button>

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pr-8">
                            <FormikInput name={`members.${idx}.name`} label="Full Name" required />
                            <FormikInput name={`members.${idx}.role`} label="Designation / Role" required />
                            <FormikInput name={`members.${idx}.tag`} label="Role Badge Pill" placeholder="e.g. Founder & CEO" />
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <IconSelector name={`members.${idx}.tag_icon`} label="Role Badge Icon" />
                            <IconSelector name={`members.${idx}.linkedin_icon`} label="LinkedIn Button Icon" />
                            <IconSelector name={`members.${idx}.achievements_icon`} label="Milestones Icon" />
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <FormikInput name={`members.${idx}.company`} label="Company Name on Photo" placeholder="e.g. Raysteeds Energy Pvt. Ltd." />
                            <FormikInput name={`members.${idx}.location`} label="Location Sub-text" placeholder="e.g. Headquartered in Dehradun" />
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                            <div className="sm:col-span-8">
                              <FormikInput name={`members.${idx}.credentials`} label="Education & Credentials" placeholder="e.g. MBA, Solar Energy Specialist" />
                            </div>
                            <div className="sm:col-span-4">
                              <IconSelector name={`members.${idx}.credentials_icon`} label="Credentials Icon" />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <FormikInput name={`members.${idx}.linkedin`} label="LinkedIn Profile URL" placeholder="https://www.linkedin.com/in/..." />
                            <FormikInput name={`members.${idx}.linkedin_label`} label="LinkedIn Button Text" placeholder="e.g. Connect on LinkedIn" />
                          </div>

                          <FormikInput
                            as="textarea"
                            rows={2}
                            name={`members.${idx}.bio`}
                            label="Biography & Background"
                          />

                          <FormikInput
                            name={`members.${idx}.quote`}
                            label="Personal Quote / Philosophy"
                            placeholder="Personal quote..."
                          />

                          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                            <div className="sm:col-span-4">
                              <FormikInput name={`members.${idx}.focus_areas_label`} label="Focus Areas Label" placeholder="e.g. Focus Areas:" />
                            </div>
                            <div className="sm:col-span-8">
                              <FormikInput name={`members.${idx}.focus_areas`} label="Focus Areas (Comma-separated)" placeholder="e.g. Rooftop Solar, Turnkey EPC" />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                            <div className="sm:col-span-4">
                              <FormikInput name={`members.${idx}.achievements_label`} label="Achievements Label" placeholder="e.g. Key Distinctions & Milestones:" />
                            </div>
                            <div className="sm:col-span-8">
                              <FormikInput
                                as="textarea"
                                rows={2}
                                name={`members.${idx}.achievements`}
                                label="Key Milestones (Comma or Newline separated)"
                                placeholder="e.g. 100+ Commercial Projects Delivered"
                              />
                            </div>
                          </div>

                          <div>
                            <Label label="Executive Portrait Photo" />
                            <MediaCardUploader
                              type="image"
                              value={values.members[idx]?.image}
                              onUpload={(url) => setFieldValue(`members.${idx}.image`, url)}
                              onRemove={() => setFieldValue(`members.${idx}.image`, "")}
                              label="Portrait Photo"
                              sublabel="Recommended: 400x500px"
                            />
                          </div>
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
                  Save Leadership Changes
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </Modal>
    </>
  );
}
