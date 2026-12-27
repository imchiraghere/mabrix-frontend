import React from "react";
import { Formik, Form } from "formik";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import Label from "../../../components/label";
import Input, { FormikInput } from "../../../components/input";
import { RenderIcon, FormikIconSelector } from "../../../components/icon-selector";
import { usePageProvider } from "../provider";
import { TRUST_BADGES } from "../helper";
import {
  MedalIcon,
  PlusIcon,
  XIcon,
} from "@animateicons/react/lucide";

const TrustBadgesBar = () => {
  const {
    trustBadges,
    openAccordion,
    toggleAccordion,
    activeModal,
    setActiveModal,
    updateSection,
    isSectionActive,
    toggleSectionStatus,
  } = usePageProvider();

  const trustData = trustBadges || { items: [] };

  return (
    <>
      <Accordion
        index={10}
        title="Trust Badges Bar"
        subtitle="Empanelment badges ribbon highlighting certifications and compliance."
        icon={MedalIcon}
        isOpen={openAccordion === TRUST_BADGES}
        onToggle={() => toggleAccordion(TRUST_BADGES)}
        onEdit={() => setActiveModal(TRUST_BADGES)}
        isActive={isSectionActive(TRUST_BADGES)}
        onStatusToggle={() =>
          toggleSectionStatus(TRUST_BADGES, "Trust Badges")
        }
      >
        <div className="bg-[#101438] rounded-xl border-t-2 border-amber-400 p-3.5 select-none shadow-xs">
          <div className="flex flex-col sm:flex-row items-center justify-around gap-3 sm:gap-4">
            {(trustData.items || []).map((item, idx) => (
              <div key={item.id || idx} className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-amber-400/10 border border-amber-400/20 flex items-center justify-center text-amber-400 shrink-0">
                  <RenderIcon name={item.icon} size={14} fallback={MedalIcon} />
                </div>
                <span className="text-xs font-semibold text-white tracking-wide">
                  {item.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Accordion>

      <Modal
        isOpen={activeModal === TRUST_BADGES}
        onClose={() => setActiveModal(null)}
        title="Edit Trust Badges Bar"
        subtitle="Manage government approval and compliance badge ribbons."
        icon={MedalIcon}
      >
        <Formik
          initialValues={trustData}
          onSubmit={(values) => updateSection("trustBadges", values)}
          enableReinitialize
        >
          {({ values, setFieldValue, isSubmitting }) => (
            <Form className="flex-1 flex flex-col justify-between space-y-4">
              <FormikInput
                name="tag_title"
                label="Section Tag Title"
                placeholder="e.g. Certifications & Empanellments"
              />

              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <Label label="Trust Badges List" />
                  <Button
                    type="button"
                    variant="ghost"
                    size="xs"
                    leftIcon={<PlusIcon size={12} />}
                    onClick={() => {
                      const newBadge = {
                        id: `badge-${Date.now()}`,
                        title: "",
                        icon: "MedalIcon",
                      };
                      setFieldValue("items", [
                        ...(values.items || []),
                        newBadge,
                      ]);
                    }}
                    className="text-amber-500 hover:text-amber-600"
                  >
                    Add Badge
                  </Button>
                </div>

                <div className="space-y-2.5">
                  {(values.items || []).map((item, idx) => (
                    <div
                      key={item.id || idx}
                      className="p-2.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center gap-2.5"
                    >
                      <Input
                        value={item.title || ""}
                        onChange={(e) =>
                          setFieldValue(
                            `items.${idx}.title`,
                            e.target.value
                          )
                        }
                        placeholder="e.g. Govt-approved solar vendor"
                        className="!py-1.5 !text-xs font-medium"
                        wrapperClassName="flex-1"
                      />

                      <div className="w-64 shrink-0">
                        <FormikIconSelector
                          name={`items.${idx}.icon`}
                          placeholder="Select Badge Icon"
                          modalTitle="Select Trust Badge Icon"
                        />
                      </div>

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
                          className="text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 w-7 h-7 p-0 shrink-0"
                        >
                          <XIcon size={14} />
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <Modal.Footer className="-mx-4 -mb-4">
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
                  disabled={isSubmitting}
                >
                  Save Section Changes
                </Button>
              </Modal.Footer>
            </Form>
          )}
        </Formik>
      </Modal>
    </>
  );
};

export default TrustBadgesBar;

