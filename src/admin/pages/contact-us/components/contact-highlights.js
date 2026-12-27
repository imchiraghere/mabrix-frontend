import React from "react";
import { Formik, Form, FieldArray } from "formik";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import Label from "../../../components/label";
import { FormikInput } from "../../../components/input";
import { FormikIconSelector, RenderIcon } from "../../../components/icon-selector";
import { usePageProvider } from "../provider";
import {
  CONTACT_HIGHLIGHTS,
  getInitialContactHighlights,
} from "../helper";
import {
  TrophyIcon,
  CheckIcon,
  PlusIcon,
  Trash2Icon,
} from "@animateicons/react/lucide";

const ContactHighlights = () => {
  const {
    contactHighlights,
    openAccordion,
    toggleAccordion,
    activeModal,
    setActiveModal,
    updateSection,
    isSectionActive,
    toggleSectionStatus,
    isSaving,
  } = usePageProvider();

  const items = contactHighlights?.items || [];

  return (
    <>
      <Accordion
        index={3}
        title="Contact Highlights & Trust Pillars"
        subtitle="Manage key trust badges such as MNRE Channel Partner, 500+ Rooftop Installations, Subsidy Guidance, and 25-Year Warranty."
        icon={TrophyIcon}
        isOpen={openAccordion === CONTACT_HIGHLIGHTS}
        onToggle={() => toggleAccordion(CONTACT_HIGHLIGHTS)}
        onEdit={() => setActiveModal(CONTACT_HIGHLIGHTS)}
        isActive={isSectionActive(CONTACT_HIGHLIGHTS)}
        onStatusToggle={() =>
          toggleSectionStatus(CONTACT_HIGHLIGHTS, "Contact Highlights")
        }
      >
        <div className="bg-slate-50 dark:bg-[#0c102c] p-4 sm:p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {items.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-white dark:bg-[#101438] border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-2 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
                    <RenderIcon name={item.icon} size={18} />
                  </div>
                  <h4 className="text-xs font-bold text-slate-800 dark:text-white leading-snug">
                    {item.text || item.title || "Highlight Badge"}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Accordion>

      <Modal
        isOpen={activeModal === CONTACT_HIGHLIGHTS}
        onClose={() => setActiveModal(null)}
        title="Edit Contact Highlights & Trust Badges"
        subtitle="Update trust badges, labels, and select animated Lucide icons from the modal picker."
        icon={TrophyIcon}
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
              form="contact-highlights-form"
              isLoading={isSaving}
              leftIcon={<CheckIcon size={14} />}
            >
              Save Highlights Changes
            </Button>
          </>
        }
      >
        <Formik
          initialValues={getInitialContactHighlights(contactHighlights)}
          enableReinitialize
          onSubmit={async (values) => {
            await updateSection(
              CONTACT_HIGHLIGHTS,
              getInitialContactHighlights(values)
            );
            setActiveModal(null);
          }}
        >
          {({ values }) => (
            <Form id="contact-highlights-form" className="space-y-4 py-3">
              <FieldArray name="items">
                {({ push, remove }) => (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between pb-1 border-b border-slate-200 dark:border-slate-800">
                      <Label text={`Trust Badge Highlights (${(values.items || []).length})`} />
                      <Button
                        variant="outline"
                        size="xs"
                        leftIcon={<PlusIcon size={12} />}
                        onClick={() =>
                          push({ text: "", icon: "" })
                        }
                      >
                        Add Highlight Badge
                      </Button>
                    </div>

                    <div className="space-y-3 max-h-[460px] overflow-y-auto pr-1">
                      {(values.items || []).map((_, idx) => (
                        <div
                          key={idx}
                          className="p-3.5 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2.5 relative"
                        >
                          <button
                            type="button"
                            onClick={() => remove(idx)}
                            className="absolute top-2.5 right-2.5 p-1 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-lg cursor-pointer"
                            title="Delete this badge"
                          >
                            <Trash2Icon size={14} />
                          </button>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pr-8">
                            <FormikIconSelector
                              name={`items.${idx}.icon`}
                              label="Select Badge Icon"
                              placeholder="Choose icon from modal..."
                              modalTitle="Select Highlight Icon"
                              required
                            />
                            <FormikInput
                              name={`items.${idx}.text`}
                              label="Highlight Text"
                              placeholder="e.g. MNRE Empanelled Vendor"
                              required
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </FieldArray>
            </Form>
          )}
        </Formik>
      </Modal>
    </>
  );
};

export default ContactHighlights;
