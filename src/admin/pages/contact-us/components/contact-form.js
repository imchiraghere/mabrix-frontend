import { Formik, Form } from "formik";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import ToggleSwitch from "../../../components/toggle";
import { FormikInput } from "../../../components/input";
import { usePageProvider } from "../provider";
import {
  CONTACT_FORM,
  getInitialContactForm,
} from "../helper";
import {
  FileTextIcon,
  CheckIcon,
  SendIcon,
} from "@animateicons/react/lucide";

const CONTACT_FIELD_ROWS = [
  { key: "first_name", label: "First Name" },
  { key: "last_name", label: "Last Name" },
  { key: "email", label: "Email" },
  { key: "contact_number", label: "Phone Number" },
  { key: "country", label: "Country" },
  { key: "state", label: "State" },
  { key: "city", label: "City" },
  { key: "message", label: "Message" },
];

const ContactForm = () => {
  const {
    contactForm,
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
        index={5}
        title="Send Us Your Project Details"
        subtitle="Manage public contact form tag, heading, field titles, placeholders, and submission messages."
        icon={FileTextIcon}
        isOpen={openAccordion === CONTACT_FORM}
        onToggle={() => toggleAccordion(CONTACT_FORM)}
        onEdit={() => setActiveModal(CONTACT_FORM)}
        isActive={isSectionActive(CONTACT_FORM)}
        onStatusToggle={() =>
          toggleSectionStatus(CONTACT_FORM, "Contact Form")
        }
      >
        <div className="bg-slate-50 dark:bg-[#0c102c] p-4 sm:p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="space-y-1.5">
            {contactForm?.tag_title && (
              <span className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30">
                {contactForm.tag_title}
              </span>
            )}
            <h4 className="text-base font-bold text-slate-900 dark:text-white">
              {contactForm?.title_dark || contactForm?.title}{" "}
              {contactForm?.title_light && (
                <span className="text-amber-500">{contactForm.title_light}</span>
              )}
            </h4>
            {contactForm?.desc && (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {contactForm.desc}
              </p>
            )}
          </div>

          <div className="shrink-0">
            <Button size="xs" variant="primary" leftIcon={<SendIcon size={12} />}>
              {contactForm?.button_text || "Send Message"}
            </Button>
          </div>
        </div>
      </Accordion>

      <Modal
        isOpen={activeModal === CONTACT_FORM}
        onClose={() => setActiveModal(null)}
        title="Edit Contact Form Settings"
        subtitle="Update the contact form tag, heading, field labels, placeholders, and messages."
        icon={FileTextIcon}
        maxWidth="max-w-4xl"
      >
        <Formik
          initialValues={getInitialContactForm(contactForm)}
          enableReinitialize
          onSubmit={async (values) => {
            await updateSection(CONTACT_FORM, getInitialContactForm(values));
            setActiveModal(null);
          }}
        >
          {({ isSubmitting }) => (
            <Form id="contact-form-settings" className="space-y-5 py-3">
              <Modal.Section
                title="Form Heading"
                description="Tag title, heading, and description shown above the contact form."
                badge="Header"
              >
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <FormikInput
                    name="tag_title"
                    label="Tag Title"
                    placeholder="e.g. Project Inquiry"
                  />
                  <FormikInput
                    name="title_dark"
                    label="Title (Dark)"
                    placeholder="e.g. Send Us Your"
                    required
                  />
                  <FormikInput
                    name="title_light"
                    label="Title (Light / Highlight)"
                    placeholder="e.g. Project Details"
                  />
                </div>

                <FormikInput
                  as="textarea"
                  rows={2}
                  name="desc"
                  label="Form Description"
                  placeholder="Submit your rooftop specifications to receive an accurate feasibility report and consultation."
                  required
                />
              </Modal.Section>

              <Modal.Section
                title="Form Field Labels, Placeholders & Submission Messages"
                description="Customize every input label, placeholder, button label, and success/error message."
                badge="Fields & Messages"
              >
                <div className="rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden bg-white dark:bg-slate-900">
                  <div className="hidden sm:grid grid-cols-[130px_1fr_1fr_90px] gap-3 px-3 py-2 bg-slate-100 dark:bg-slate-800/60 text-[10px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <span>Field</span>
                    <span>Title (Label)</span>
                    <span>Placeholder</span>
                    <span className="text-center">Required</span>
                  </div>
                  {CONTACT_FIELD_ROWS.map(({ key, label }) => (
                    <div
                      key={key}
                      className="grid grid-cols-1 sm:grid-cols-[130px_1fr_1fr_90px] gap-2 sm:gap-3 px-3 py-2.5 border-t border-slate-200 dark:border-slate-800 sm:items-start"
                    >
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-300 sm:pt-2.5">
                        {label}
                      </span>
                      <FormikInput
                        name={`fields.${key}.label`}
                        aria-label={`${label} field label`}
                        placeholder="Title"
                      />
                      <FormikInput
                        name={`fields.${key}.placeholder`}
                        aria-label={`${label} field placeholder`}
                        placeholder="Placeholder"
                      />
                      <div className="flex items-center justify-between sm:justify-center sm:pt-2">
                        <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 sm:hidden">
                          Required
                        </span>
                        <ToggleSwitch
                          name={`fields.${key}.required`}
                          aria-label={`${label} field required`}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  <FormikInput
                    name="button_text"
                    label="Submit Button Text"
                    placeholder="e.g. Send Message"
                    required
                  />
                  <FormikInput
                    name="submitting_text"
                    label="Submitting State Text"
                    placeholder="e.g. Sending Message..."
                  />
                  <FormikInput
                    name="reset_button_text"
                    label="Reset Button Text"
                    placeholder="e.g. Submit Another Inquiry"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <FormikInput
                    name="success_title"
                    label="Success Message Title"
                    placeholder="e.g. Inquiry Received Successfully!"
                  />
                  <FormikInput
                    name="error_text"
                    label="Error Message"
                    placeholder="e.g. Unable to submit right now..."
                  />
                </div>

                <FormikInput
                  as="textarea"
                  rows={2}
                  name="success_desc"
                  label="Success Message Description"
                  placeholder="Thank you! Our team has received your message..."
                />
              </Modal.Section>

              <Modal.Footer>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setActiveModal(null)}
                  disabled={isSaving || isSubmitting}
                >
                  Cancel
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  type="submit"
                  loading={isSaving || isSubmitting}
                  leftIcon={<CheckIcon size={14} />}
                >
                  Save Form Settings
                </Button>
              </Modal.Footer>
            </Form>
          )}
        </Formik>
      </Modal>
    </>
  );
};

export default ContactForm;
