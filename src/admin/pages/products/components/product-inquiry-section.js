import React from "react";
import { Formik, Form } from "formik";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import { FormikInput } from "../../../components/input";
import { usePageProvider } from "../provider";
import {
  PhoneCallIcon,
  CheckIcon,
  MailIcon,
  MapPinIcon,
} from "@animateicons/react/lucide";

export default function ProductInquirySection() {
  const {
    inquiry,
    openAccordion,
    toggleAccordion,
    activeModal,
    setActiveModal,
    updateInquiry,
    isSectionActive,
    toggleSectionStatus,
  } = usePageProvider();

  return (
    <>
      <Accordion
        index={5}
        title="Products Consultation CTA"
        subtitle="Contact and engineering feasibility consultation card displayed on the products page."
        icon={PhoneCallIcon}
        isOpen={openAccordion === "products-inquiry"}
        onToggle={() => toggleAccordion("products-inquiry")}
        onEdit={() => setActiveModal("inquiry")}
        isActive={isSectionActive("products-inquiry")}
        onStatusToggle={() =>
          toggleSectionStatus("products-inquiry", "Product Consultation CTA")
        }
      >
        <div className="bg-slate-50 dark:bg-[#0c102c] p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              {inquiry?.badge && (
                <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-500/30">
                  {inquiry.badge}
                </span>
              )}
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mt-1.5">
                <span>{inquiry?.title_dark} </span>
                <span className="text-amber-600 dark:text-amber-400">{inquiry?.title_light}</span>
              </h3>
            </div>
          </div>

          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 leading-relaxed max-w-3xl">
            {inquiry?.desc}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
            {inquiry?.phone && (
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white dark:bg-[#12163a] border border-slate-200/80 dark:border-slate-800">
                <span className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                  <PhoneCallIcon size={16} />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-slate-700 dark:text-slate-300">Direct Helpline</p>
                  <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                    {inquiry.phone}
                  </p>
                </div>
              </div>
            )}

            {inquiry?.email && (
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white dark:bg-[#12163a] border border-slate-200/80 dark:border-slate-800">
                <span className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                  <MailIcon size={16} />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-slate-700 dark:text-slate-300">Technical Inquiries</p>
                  <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                    {inquiry.email}
                  </p>
                </div>
              </div>
            )}

            {inquiry?.address && (
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white dark:bg-[#12163a] border border-slate-200/80 dark:border-slate-800">
                <span className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                  <MapPinIcon size={16} />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-slate-700 dark:text-slate-300">Engineering Office</p>
                  <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                    {inquiry.address}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </Accordion>

      <Modal
        isOpen={activeModal === "inquiry"}
        onClose={() => setActiveModal(null)}
        title="Edit Products Consultation CTA"
        subtitle="Update the consultation card and contact channels shown on the products page."
        icon={PhoneCallIcon}
        size="lg"
      >
        <Formik
          initialValues={inquiry || {}}
          enableReinitialize
          onSubmit={(values) => updateInquiry(values)}
        >
          {() => (
            <Form className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <FormikInput
                  name="badge"
                  label="Badge Tag"
                  placeholder="e.g. Free Engineering Feasibility"
                />
                <FormikInput
                  name="button_text"
                  label="Button CTA Text"
                  placeholder="e.g. Schedule Free Site Survey"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <FormikInput
                  name="title_dark"
                  label="Title (Dark Accent)"
                  placeholder="e.g. Ready to Power Your Site"
                />
                <FormikInput
                  name="title_light"
                  label="Title (Highlight Accent)"
                  placeholder="e.g. with MABRIX?"
                />
              </div>

              <FormikInput
                name="desc"
                label="Intro Narrative"
                type="textarea"
                rows={3}
                placeholder="Description of engineering support and consultation..."
              />

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <FormikInput
                  name="phone"
                  label="Direct Helpline"
                  placeholder="+91 98765 43210"
                />
                <FormikInput
                  name="email"
                  label="Official Email"
                  placeholder="contact@raysteedsenergy.com"
                />
                <FormikInput
                  name="address"
                  label="Office Address"
                  placeholder="Dehradun, Uttarakhand, India"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setActiveModal(null)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  leftIcon={<CheckIcon size={16} />}
                >
                  Save Changes
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </Modal>
    </>
  );
}

