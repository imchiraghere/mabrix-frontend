import React from "react";
import { Formik, Form } from "formik";
import { CheckIcon, MailIcon } from "@animateicons/react/lucide";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import SectionHeading from "../../../components/section-heading";
import { FormikInput } from "../../../components/input";
import { usePageProvider } from "../provider";
import { CAREER_APPLY_CTA } from "../helper";

const CareerApplyCta = () => {
  const {
    applyCta,
    openAccordion,
    toggleAccordion,
    activeModal,
    setActiveModal,
    updateSection,
    isSectionActive,
    toggleSectionStatus,
    isSaving,
  } = usePageProvider();

  return (
    <>
      <Accordion
        index={7}
        title="Send Your CV CTA Section"
        subtitle="Manage the HR email, office timing, location, subject line, and CTA button text."
        icon={MailIcon}
        isOpen={openAccordion === CAREER_APPLY_CTA}
        onToggle={() => toggleAccordion(CAREER_APPLY_CTA)}
        onEdit={() => setActiveModal(CAREER_APPLY_CTA)}
        isActive={isSectionActive(CAREER_APPLY_CTA)}
        onStatusToggle={() => toggleSectionStatus(CAREER_APPLY_CTA, "Send CV CTA")}
      >
        <div className="bg-[#f8fafc] dark:bg-[#0c102c] rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3">
          <SectionHeading
            tag_title={applyCta.tag_title}
            title_dark={applyCta.title_dark}
            title_light={applyCta.title_light}
            desc={applyCta.desc}
            align="left"
          />
          <div className="flex flex-wrap gap-4 text-xs font-semibold text-slate-600 dark:text-slate-300">
            <span>Email: {applyCta.email}</span>
            <span>Timing: {applyCta.timing}</span>
            <span>Location: {applyCta.address}</span>
          </div>
        </div>
      </Accordion>

      <Modal
        isOpen={activeModal === CAREER_APPLY_CTA}
        onClose={() => setActiveModal(null)}
        title="Edit Send CV CTA Section"
        subtitle="Update HR email, contact details, default email subject, and CTA button label."
        maxWidth="max-w-3xl"
      >
        <Formik
          initialValues={applyCta}
          enableReinitialize
          onSubmit={(values) => updateSection("apply_cta", values)}
        >
          <Form className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormikInput name="tag_title" label="Tag Title" placeholder="Send Your CV" />
              <FormikInput name="title_dark" label="Title (Primary)" placeholder="Ready to Grow" />
              <FormikInput name="title_light" label="Title (Highlighted)" placeholder="With Us?" />
              <FormikInput name="email" label="HR Email Address" placeholder="hr@mabrixdigital.com" />
              <FormikInput name="timing" label="Office Timing" placeholder="Mon – Sat • 9:30 AM – 6:30 PM" />
              <FormikInput name="address" label="Location" placeholder="Dehradun, Uttarakhand" />
              <FormikInput name="subject" label="Default Email Subject" placeholder="Career Application - MABRIX Digital Connect" />
              <FormikInput name="button_text" label="Button Text" placeholder="Send CV via Email" />
            </div>

            <FormikInput name="desc" label="Description" as="textarea" rows={3} />

            <div className="flex justify-end gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
              <Button type="button" variant="outline" onClick={() => setActiveModal(null)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary" isLoading={isSaving} leftIcon={<CheckIcon size={15} />}>
                Save CTA
              </Button>
            </div>
          </Form>
        </Formik>
      </Modal>
    </>
  );
};

export default CareerApplyCta;
