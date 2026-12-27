import React from "react";
import { Formik, Form } from "formik";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import Label from "../../../components/label";
import Input from "../../../components/input";
import { usePageProvider } from "../provider";
import { SERVICES_MARQUEE } from "../helper";
import {
  SparklesIcon,
  SunIcon,
  ZapIcon,
  PlusIcon,
  XIcon,
} from "@animateicons/react/lucide";

const ICONS = [SunIcon, SparklesIcon, ZapIcon];

const ServicesMarquee = () => {
  const {
    servicesMarquee,
    openAccordion,
    toggleAccordion,
    activeModal,
    setActiveModal,
    updateSection,
    isSectionActive,
    toggleSectionStatus,
  } = usePageProvider();

  const marqueeData = servicesMarquee || { items: [] };
  const items = marqueeData.items || [];

  return (
    <>
      <Accordion
        index={3}
        title="Services Marquee Ticker"
        subtitle="Continuous moving ticker of core solar services and certifications."
        icon={SparklesIcon}
        isOpen={openAccordion === SERVICES_MARQUEE}
        onToggle={() => toggleAccordion(SERVICES_MARQUEE)}
        onEdit={() => setActiveModal(SERVICES_MARQUEE)}
        isActive={isSectionActive(SERVICES_MARQUEE)}
        onStatusToggle={() =>
          toggleSectionStatus(SERVICES_MARQUEE, "Services Marquee")
        }
      >
        <div className="bg-[#0c1033] rounded-lg border border-white/10 p-3 overflow-hidden select-none shadow-xs">
          <div className="flex items-center gap-4 overflow-x-auto no-scrollbar py-1">
            {items.slice(0, 5).map((item, idx) => {
              const Icon = ICONS[idx % ICONS.length];
              return (
                <div
                  key={idx}
                  className="flex items-center gap-2 shrink-0 whitespace-nowrap"
                >
                  <span className="text-[10px] sm:text-[11px] font-semibold tracking-wide uppercase text-white/95">
                    {item}
                  </span>

                  <span className="w-4 h-4 rounded-full bg-amber-400/15 text-[#ffbe18] flex items-center justify-center shrink-0">
                    <Icon size={9} />
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </Accordion>

      <Modal
        isOpen={activeModal === SERVICES_MARQUEE}
        onClose={() => setActiveModal(null)}
        title="Edit Services Marquee Ticker"
        subtitle="Manage ticker text chips displayed continuously beneath the hero banner."
        icon={SparklesIcon}
      >
        <Formik
          initialValues={marqueeData}
          onSubmit={(values) => updateSection("servicesMarquee", values)}
          enableReinitialize
        >
          {({ values, setFieldValue, isSubmitting }) => (
            <Form className="flex-1 flex flex-col justify-between space-y-4">
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <Label label="Marquee Service Items (Continuous Ticker)" />
                  <Button
                    type="button"
                    variant="ghost"
                    size="xs"
                    leftIcon={<PlusIcon size={12} />}
                    onClick={() =>
                      setFieldValue("items", [...(values.items || []), ""])
                    }
                    className="text-amber-500 hover:text-amber-600"
                  >
                    Add Service
                  </Button>
                </div>

                <div className="space-y-2">
                  {(values.items || [""]).map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <SparklesIcon
                        size={15}
                        className="text-amber-500 shrink-0"
                      />
                      <Input
                        value={item}
                        onChange={(e) => {
                          const next = [...(values.items || [])];
                          next[idx] = e.target.value;
                          setFieldValue("items", next);
                        }}
                        placeholder="e.g. Residential Rooftop Solar"
                        className="!py-1.5 !text-xs font-medium"
                        wrapperClassName="flex-1"
                      />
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
                        className="text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 w-7 h-7 p-0"
                      >
                        <XIcon size={14} />
                      </Button>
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

export default ServicesMarquee;

