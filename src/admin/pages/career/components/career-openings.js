import React from "react";
import { Formik, Form, FieldArray } from "formik";
import { BriefcaseIcon, CheckIcon, PlusIcon, Trash2Icon } from "@animateicons/react/lucide";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import SectionHeading from "../../../components/section-heading";
import { FormikInput } from "../../../components/input";
import { usePageProvider } from "../provider";
import { CAREER_OPENINGS, getBlankJob } from "../helper";

const toLines = (arr) => (Array.isArray(arr) ? arr.join("\n") : "");
const fromLines = (val) =>
  String(val || "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

const CareerOpenings = () => {
  const {
    openings,
    openAccordion,
    toggleAccordion,
    activeModal,
    setActiveModal,
    updateSection,
    isSectionActive,
    toggleSectionStatus,
    isSaving,
  } = usePageProvider();

  const jobs = openings.jobs || [];

  return (
    <>
      <Accordion
        index={5}
        title="Open Positions (Career Openings)"
        subtitle="Manage open job roles, departments, locations, salary ranges, and requirements."
        icon={BriefcaseIcon}
        isOpen={openAccordion === CAREER_OPENINGS}
        onToggle={() => toggleAccordion(CAREER_OPENINGS)}
        onEdit={() => setActiveModal(CAREER_OPENINGS)}
        isActive={isSectionActive(CAREER_OPENINGS)}
        onStatusToggle={() => toggleSectionStatus(CAREER_OPENINGS, "Career Openings")}
      >
        <div className="bg-[#f8fafc] dark:bg-[#0c102c] rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-4">
          <SectionHeading
            tag_title={openings.tag_title}
            title_dark={openings.title_dark}
            title_light={openings.title_light}
            desc={openings.desc}
            align="center"
          />

          <div className="space-y-2.5">
            {jobs.map((job, idx) => (
              <div
                key={job.id || idx}
                className="rounded-xl bg-white dark:bg-[#10163b] border border-slate-200 dark:border-slate-800 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">{job.title}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-300">
                    {[job.department, job.location, job.experience, job.salary].filter(Boolean).join(" • ")}
                  </p>
                </div>
                {job.type && (
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-amber-400/15 text-amber-600 dark:text-amber-300 w-fit">
                    {job.type}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </Accordion>

      <Modal
        isOpen={activeModal === CAREER_OPENINGS}
        onClose={() => setActiveModal(null)}
        title="Edit Open Positions"
        subtitle="Add, edit, or delete job openings. Enter one bullet per line for responsibilities & requirements."
        maxWidth="max-w-4xl"
      >
        <Formik
          initialValues={{
            ...openings,
            jobs: jobs.map((job) => ({
              ...job,
              responsibilitiesText: toLines(job.responsibilities),
              requirementsText: toLines(job.requirements),
            })),
          }}
          enableReinitialize
          onSubmit={(values) => {
            const payload = {
              tag_title: values.tag_title,
              title_dark: values.title_dark,
              title_light: values.title_light,
              desc: values.desc,
              jobs: (values.jobs || []).map(({ responsibilitiesText, requirementsText, ...rest }) => ({
                ...rest,
                responsibilities: fromLines(responsibilitiesText),
                requirements: fromLines(requirementsText),
              })),
            };
            updateSection("openings", payload);
          }}
        >
          {({ values }) => (
            <Form className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormikInput name="tag_title" label="Tag Title" placeholder="Open Positions" />
                <FormikInput name="title_dark" label="Title (Primary)" placeholder="Explore Current" />
                <FormikInput name="title_light" label="Title (Highlighted)" placeholder="Opportunities" />
                <FormikInput name="desc" label="Description" />
              </div>

              <FieldArray name="jobs">
                {({ push, remove }) => (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Job Roles ({values.jobs?.length || 0})
                      </span>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        leftIcon={<PlusIcon size={14} />}
                        onClick={() => push({ ...getBlankJob(), responsibilitiesText: "", requirementsText: "" })}
                      >
                        Add Job Role
                      </Button>
                    </div>

                    <div className="space-y-3 max-h-[45vh] overflow-y-auto pr-1">
                      {(values.jobs || []).map((job, idx) => (
                        <div
                          key={job.id || idx}
                          className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 bg-slate-50/70 dark:bg-[#0c102c] space-y-3"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-amber-500">Role #{idx + 1}</span>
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
                            <FormikInput name={`jobs.${idx}.title`} label="Job Title" placeholder="Solar PV Design Engineer" />
                            <FormikInput name={`jobs.${idx}.department`} label="Department" placeholder="Engineering" />
                            <FormikInput name={`jobs.${idx}.location`} label="Location" placeholder="Dehradun, Uttarakhand" />
                            <FormikInput name={`jobs.${idx}.type`} label="Employment Type" placeholder="Full-Time" />
                            <FormikInput name={`jobs.${idx}.experience`} label="Experience" placeholder="2–4 Years" />
                            <FormikInput name={`jobs.${idx}.salary`} label="Salary Range" placeholder="₹4.5 – ₹7.5 LPA" />
                          </div>

                          <FormikInput name={`jobs.${idx}.summary`} label="Role Summary" as="textarea" rows={2} />

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <FormikInput
                              name={`jobs.${idx}.responsibilitiesText`}
                              label="Responsibilities (one per line)"
                              as="textarea"
                              rows={3}
                            />
                            <FormikInput
                              name={`jobs.${idx}.requirementsText`}
                              label="Requirements (one per line)"
                              as="textarea"
                              rows={3}
                            />
                          </div>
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
                  Save Openings
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </Modal>
    </>
  );
};

export default CareerOpenings;
