import { Formik, Form, FieldArray } from "formik";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import Label from "../../../components/label";
import { FormikInput } from "../../../components/input";
import IconSelector, { RenderIcon } from "../../../components/icon-selector";
import { usePageProvider } from "../provider";
import { getBlankStat, getInitialStats } from "../helper";
import { ZapIcon, CheckIcon, PlusIcon, Trash2Icon } from "@animateicons/react/lucide";

export default function AboutStats() {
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

  const stats = aboutData?.stats || [];

  return (
    <>
      <Accordion
        index={4}
        title="Company Milestones & Numerical Track Record"
        subtitle="Live animated counters: happy consumers, turnkey installations, MW engineered, and warranty guarantee."
        icon={ZapIcon}
        isOpen={openAccordion === "about-stats"}
        onToggle={() => toggleAccordion("about-stats")}
        onEdit={() => setActiveModal("about-stats")}
        isActive={isSectionActive("about-stats")}
        onStatusToggle={() => toggleSectionStatus("about-stats", "Milestone Stats")}
      >
        <div className="bg-slate-50 dark:bg-[#0c102c] p-4 sm:p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200/80 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Milestones Configured:
              </span>
              <span className="text-xs font-extrabold text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
                {stats.length} Total
              </span>
            </div>
              <span className="text-[11px] text-slate-400 font-semibold">
                Preview showing key highlights
              </span>
          </div>

          {stats.length === 0 ? (
            <div className="py-4 text-center text-xs text-slate-400 italic">
              No milestone counters added yet.
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {stats.slice(0, 4).map((st, idx) => (
                <div
                  key={st.id || idx}
                  className="p-3 rounded-xl bg-white dark:bg-[#101438] border border-slate-200/80 dark:border-slate-800 text-center shadow-2xs space-y-1"
                >
                  <div className="w-6 h-6 mx-auto rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center">
                    <RenderIcon name={st.icon} size={13} />
                  </div>
                  <div className="text-lg font-black text-amber-500">
                    {st.target}{st.suffix}
                  </div>
                  <div className="text-xs font-bold text-slate-800 dark:text-white truncate">
                    {st.label}
                  </div>
                  {st.highlight && (
                    <div className="text-[10px] font-semibold text-slate-400 line-clamp-1">
                      {st.highlight}
                    </div>
                  )}
                </div>
              ))}

              {stats.length > 4 && (
                <div className="p-3 rounded-xl bg-amber-500/5 dark:bg-amber-500/10 border border-dashed border-amber-400/40 flex flex-col items-center justify-center text-center">
                  <span className="text-base font-extrabold text-amber-500">
                    +{stats.length - 4} More
                  </span>
                  <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                    Milestones
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      </Accordion>

      <Modal
        isOpen={activeModal === "about-stats"}
        onClose={() => setActiveModal(null)}
        title="Edit Numerical Milestones"
        subtitle="Modify counter targets, labels, suffixes (+, MW, Yrs, %), icons, and subtitle highlights."
        icon={ZapIcon}
        maxWidth="max-w-4xl"
      >
        <Formik
          initialValues={getInitialStats(stats)}
          enableReinitialize
          onSubmit={(values) => updateSection("stats", values.stats)}
        >
          {({ values, isSubmitting }) => (
            <Form className="space-y-4">
              <FieldArray name="stats">
                {({ push, remove }) => (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label label={`Active Milestone Counters (${(values.stats || []).length})`} />
                      <Button
                        type="button"
                        variant="outline"
                        size="xs"
                        leftIcon={<PlusIcon size={12} />}
                        onClick={() => push(getBlankStat())}
                      >
                        Add Counter
                      </Button>
                    </div>

                    <div className="space-y-3 max-h-96 overflow-y-auto">
                      {(values.stats || []).map((_, idx) => (
                        <div
                          key={idx}
                          className="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 flex items-start gap-3 relative"
                        >
                          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 flex-1 pr-6">
                            <FormikInput
                              type="number"
                              name={`stats.${idx}.target`}
                              label="Target Number"
                              required
                            />
                            <FormikInput
                              name={`stats.${idx}.suffix`}
                              label="Suffix (+, MW, %)"
                              required
                            />
                            <FormikInput
                              name={`stats.${idx}.label`}
                              label="Counter Title"
                              required
                            />
                            <FormikInput
                              name={`stats.${idx}.highlight`}
                              label="Subtitle Text"
                            />
                            <IconSelector
                              name={`stats.${idx}.icon`}
                              label="Counter Icon"
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() => remove(idx)}
                            className="p-1.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-lg mt-6 cursor-pointer"
                            title="Remove Counter"
                          >
                            <Trash2Icon size={16} />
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
                  Save Milestone Counters
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </Modal>
    </>
        );
}
