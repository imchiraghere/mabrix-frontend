import React from "react";
import { Formik, Form, FieldArray } from "formik";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import { FormikInput } from "../../../components/input";
import { FormikIconSelector, getIconComponent } from "../../../components/icon-selector";
import { usePageProvider } from "../provider";
import { SparklesIcon, CheckIcon, ShieldCheckIcon } from "@animateicons/react/lucide";

export default function SchemesTrustStrip() {
  const {
    trustStrip,
    openAccordion,
    toggleAccordion,
    activeModal,
    setActiveModal,
    updateTrustStrip,
    isSectionActive,
    toggleSectionStatus,
  } = usePageProvider();

  return (
    <>
      <Accordion
        index={3}
        title="Schemes Trust Badges"
        subtitle="Key credentials and assurance badges displayed on the schemes page."
        icon={SparklesIcon}
        isOpen={openAccordion === "schemes-trust-strip"}
        onToggle={() => toggleAccordion("schemes-trust-strip")}
        onEdit={() => setActiveModal("trust-strip")}
        isActive={isSectionActive("schemes-trust-strip")}
        onStatusToggle={() =>
          toggleSectionStatus("schemes-trust-strip", "Scheme Trust Badges")
        }
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {(trustStrip || []).map((item, idx) => {
            const IconComp = getIconComponent(item.icon) || ShieldCheckIcon;
            return (
              <div
                key={item.id || idx}
                className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0c102c] shadow-2xs flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 flex items-center justify-center shrink-0">
                  <IconComp size={20} />
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">
                    {item.title}
                  </h4>
                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 truncate">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Accordion>

      <Modal
        isOpen={activeModal === "trust-strip"}
        onClose={() => setActiveModal(null)}
        title="Edit Scheme Trust Badges"
        subtitle="Configure the trust credentials displayed on the Industries page."
        icon={SparklesIcon}
        maxWidth="max-w-4xl"
      >
        <Formik
          initialValues={{ items: trustStrip || [] }}
          enableReinitialize
          onSubmit={(values) => updateTrustStrip(values.items)}
        >
          {() => (
            <Form className="space-y-4">
              <FieldArray name="items">
                {() => (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {(trustStrip || []).map((_, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 space-y-3"
                      >
                        <span className="text-xs font-bold text-slate-900 dark:text-slate-200">
                          Guarantee Badge #{idx + 1}
                        </span>

                        <FormikInput
                          name={`items[${idx}].title`}
                          label="Badge Title"
                          placeholder="e.g. MNRE Empanelled"
                          required
                        />

                        <FormikInput
                          name={`items[${idx}].desc`}
                          label="Badge Subtitle"
                          placeholder="e.g. Trusted Growth Partner"
                          required
                        />

                        <div>
                          <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
                            Badge Icon
                          </label>
                          <FormikIconSelector
                            name={`items[${idx}].icon`}
                            label="Select Icon"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </FieldArray>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-2">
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
                  leftIcon={<CheckIcon size={14} />}
                >
                  Save Badges
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </Modal>
    </>
  );
}
