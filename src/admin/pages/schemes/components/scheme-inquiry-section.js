import { Formik, Form, FieldArray } from "formik";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import ToggleSwitch from "../../../components/toggle";
import { FormikInput } from "../../../components/input";
import IconSelector, { RenderIcon } from "../../../components/icon-selector";
import { usePageProvider } from "../provider";
import { mergeInquiry } from "../helper";
import {
  PhoneCallIcon,
  CheckIcon,
  PlusIcon,
  Trash2Icon,
  PaletteIcon,
} from "@animateicons/react/lucide";

const INQUIRY_FIELD_ROWS = [
  { key: "salutation", label: "Title" },
  { key: "first_name", label: "First Name" },
  { key: "last_name", label: "Last Name" },
  { key: "email", label: "Email" },
  { key: "phone", label: "Phone Number" },
  { key: "country", label: "Country" },
  { key: "state", label: "State" },
  { key: "city", label: "City" },
  { key: "scheme", label: "Scheme" },
  { key: "consumer", label: "Consumer ID" },
  { key: "message", label: "Message" },
];

export default function SchemeInquirySection() {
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

  const items = Array.isArray(inquiry?.items) ? inquiry.items : [];
  const formCopy = inquiry?.form || {};

  return (
    <>
      <Accordion
        index={5}
        title="Schemes Consultation CTA"
        subtitle="Left info cards (icon, color, title, desc) and right consultation lead form."
        icon={PhoneCallIcon}
        isOpen={openAccordion === "schemes-inquiry"}
        onToggle={() => toggleAccordion("schemes-inquiry")}
        onEdit={() => setActiveModal("inquiry")}
        isActive={isSectionActive("schemes-inquiry")}
        onStatusToggle={() =>
          toggleSectionStatus("schemes-inquiry", "Scheme Consultation CTA")
        }
      >
        <div className="bg-slate-50 dark:bg-[#0c102c] p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left Preview */}
            <div className="lg:col-span-5 space-y-3">
              {inquiry?.tag_title && (
                <span className="inline-block text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-500/30">
                  {inquiry.tag_title}
                </span>
              )}
              {(inquiry?.title_dark || inquiry?.title_light) && (
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  {inquiry?.title_dark}{" "}
                  <span className="text-amber-600 dark:text-amber-400">
                    {inquiry?.title_light}
                  </span>
                </h3>
              )}
              {inquiry?.desc && (
                <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 leading-relaxed">
                  {inquiry.desc}
                </p>
              )}

              {items.length > 0 && (
                <div className="space-y-2 pt-1">
                  {items.map((item, idx) => {
                    const color = item?.color || "#ffbe18";
                    return (
                      <div
                        key={idx}
                        className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center gap-3"
                      >
                        <div
                          className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                          style={{ backgroundColor: `${color}20`, color }}
                        >
                          <RenderIcon name={item?.icon} size={18} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 block truncate">
                            {item?.title}
                          </span>
                          <span className="text-xs font-bold text-slate-900 dark:text-white block truncate">
                            {item?.desc}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Right Preview */}
            <div className="lg:col-span-7 p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2.5">
              {formCopy?.tag_title && (
                <span className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30">
                  {formCopy.tag_title}
                </span>
              )}
              {(formCopy?.title_dark || formCopy?.title_light) && (
                <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                  {formCopy?.title_dark}{" "}
                  <span className="text-amber-500">{formCopy?.title_light}</span>
                </h4>
              )}
              {formCopy?.desc && (
                <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  {formCopy.desc}
                </p>
              )}

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <span className="font-semibold text-slate-500 dark:text-slate-400">
                  Success: <span className="text-emerald-600 dark:text-emerald-400">{formCopy?.success_title}</span>
                </span>
                {formCopy?.submit_text && (
                  <span className="px-3 py-1 rounded-lg bg-[#1b1969] text-white font-bold">
                    {formCopy.submit_text}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </Accordion>

      <Modal
        isOpen={activeModal === "inquiry"}
        onClose={() => setActiveModal(null)}
        title="Edit Scheme Consultation CTA"
        subtitle="Configure the left info cards and right consultation form headings, fields, and success message."
        icon={PhoneCallIcon}
        maxWidth="max-w-5xl"
      >
        <Formik
          initialValues={mergeInquiry(inquiry)}
          enableReinitialize
          onSubmit={(values) => updateInquiry(values)}
        >
          {({ values, setFieldValue, isSubmitting }) => (
            <Form className="space-y-4">
              {/* Left Section Heading */}
              <Modal.Section
                title="Left Section — Heading"
                description="Shown at the top-left of the consultation section."
                badge="Left Top"
              >
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <FormikInput
                    name="tag_title"
                    label="Tag Title"
                    placeholder="e.g. Empanelled Govt Vendor"
                  />
                  <FormikInput
                    name="title_dark"
                    label="Title (Dark / Primary)"
                    placeholder="e.g. Apply for Solar Subsidy"
                  />
                  <FormikInput
                    name="title_light"
                    label="Title (Light / Highlight)"
                    placeholder="e.g. with Raysteeds"
                  />
                </div>

                <FormikInput
                  as="textarea"
                  rows={2}
                  name="desc"
                  label="Description"
                  placeholder="Explain the subsidy consultation service..."
                />
              </Modal.Section>

              {/* Left Section Cards Array */}
              <Modal.Section
                title="Left Section — Info Cards (Icon, Color, Title & Description)"
                description="Add, remove, or customize the cards displayed below the left heading."
                badge={`Cards (${(values.items || []).length})`}
              >
                <FieldArray name="items">
                  {({ push, remove }) => (
                    <div className="space-y-3">
                      <div className="flex justify-end">
                        <Button
                          type="button"
                          variant="outline"
                          size="xs"
                          leftIcon={<PlusIcon size={12} />}
                          onClick={() =>
                            push({ icon: "", color: "#ffbe18", title: "", desc: "" })
                          }
                        >
                          Add Card
                        </Button>
                      </div>

                      <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                        {(values.items || []).map((item, idx) => (
                          <div
                            key={idx}
                            className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 relative"
                          >
                            <button
                              type="button"
                              onClick={() => remove(idx)}
                              className="absolute top-2.5 right-2.5 p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 cursor-pointer"
                              title="Remove Card"
                            >
                              <Trash2Icon size={14} />
                            </button>

                            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pr-8 items-start">
                              <div className="sm:col-span-3">
                                <IconSelector
                                  name={`items.${idx}.icon`}
                                  label="Icon"
                                />
                              </div>

                              <div className="sm:col-span-3 space-y-1.5">
                                <label className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1 tracking-tight">
                                  <PaletteIcon size={13} className="text-amber-500" />
                                  <span>Color</span>
                                </label>
                                <div className="flex items-center gap-2">
                                  <input
                                    type="color"
                                    value={item?.color || "#ffbe18"}
                                    onChange={(e) =>
                                      setFieldValue(`items.${idx}.color`, e.target.value)
                                    }
                                    className="w-10 h-10 p-0.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 cursor-pointer shrink-0"
                                  />
                                  <input
                                    type="text"
                                    value={item?.color || "#ffbe18"}
                                    onChange={(e) =>
                                      setFieldValue(`items.${idx}.color`, e.target.value)
                                    }
                                    placeholder="#ffbe18"
                                    className="w-full text-xs font-mono font-bold uppercase px-2.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080b20] text-slate-800 dark:text-slate-100"
                                  />
                                </div>
                              </div>

                              <div className="sm:col-span-3">
                                <FormikInput
                                  name={`items.${idx}.title`}
                                  label="Title"
                                  placeholder="e.g. Helpline"
                                />
                              </div>

                              <div className="sm:col-span-3">
                                <FormikInput
                                  name={`items.${idx}.desc`}
                                  label="Description / Value"
                                  placeholder="e.g. +91-7830777735"
                                />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </FieldArray>
              </Modal.Section>

              {/* Right Section Heading */}
              <Modal.Section
                title="Right Section — Form Heading"
                description="Tag, title, and description shown above the form on the right."
                badge="Right Top"
              >
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <FormikInput
                    name="form.tag_title"
                    label="Tag Title"
                    placeholder="e.g. Instant Subsidy Help"
                  />
                  <FormikInput
                    name="form.title_dark"
                    label="Title (Dark)"
                    placeholder="e.g. Request Free"
                  />
                  <FormikInput
                    name="form.title_light"
                    label="Title (Light / Highlight)"
                    placeholder="e.g. Subsidy Consultation"
                  />
                </div>

                <FormikInput
                  as="textarea"
                  rows={2}
                  name="form.desc"
                  label="Description"
                  placeholder="e.g. Our solar engineers will verify your eligibility..."
                />
              </Modal.Section>

              {/* Right Section Form Fields & Messages */}
              <Modal.Section
                title="Right Section — Form Field Labels, Placeholders & Submission Messages"
                description="Prefilled field titles and placeholders, plus submit button and success/error messages."
                badge="Form Fields"
              >
                <div className="rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden bg-white dark:bg-slate-900">
                    <div className="hidden sm:grid grid-cols-[130px_1fr_1fr_90px] gap-3 px-3 py-2 bg-slate-100 dark:bg-slate-800/60 text-[10px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      <span>Field</span>
                      <span>Title (Label)</span>
                      <span>Placeholder</span>
                      <span className="text-center">Required</span>
                    </div>
                    {INQUIRY_FIELD_ROWS.map(({ key, label }) => (
                      <div
                        key={key}
                        className="grid grid-cols-1 sm:grid-cols-[130px_1fr_1fr_90px] gap-2 sm:gap-3 px-3 py-2.5 border-t border-slate-200 dark:border-slate-800 sm:items-start"
                      >
                        <span className="text-xs font-bold text-slate-700 dark:text-slate-300 sm:pt-2.5">
                          {label}
                        </span>
                        <FormikInput
                          name={`form.fields.${key}.label`}
                          aria-label={`${label} field label`}
                          placeholder="Title"
                        />
                        <FormikInput
                          name={`form.fields.${key}.placeholder`}
                          aria-label={`${label} field placeholder`}
                          placeholder="Placeholder"
                        />
                        <div className="flex items-center justify-between sm:justify-center sm:pt-2">
                          <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 sm:hidden">
                            Required
                          </span>
                          <ToggleSwitch
                            name={`form.fields.${key}.required`}
                            aria-label={`${label} field required`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <FormikInput
                      name="form.submit_text"
                      label="Submit Button Text"
                      placeholder="e.g. Submit Application Request"
                    />
                    <FormikInput
                      name="form.submitting_text"
                      label="Submitting State Text"
                      placeholder="e.g. Submitting..."
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <FormikInput
                      name="form.success_title"
                      label="Success Message Title"
                      placeholder="e.g. Inquiry Received Successfully!"
                    />
                    <FormikInput
                      name="form.error_text"
                      label="Error Message"
                      placeholder="e.g. Unable to submit right now. Please try again."
                    />
                  </div>

                  <FormikInput
                    as="textarea"
                    rows={2}
                    name="form.success_desc"
                    label="Success Message Description"
                    placeholder="e.g. Thank you! Our solar expert will call you shortly..."
                  />
              </Modal.Section>

              <Modal.Footer>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setActiveModal(null)}
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  type="submit"
                  leftIcon={<CheckIcon size={14} />}
                  disabled={isSubmitting}
                >
                  Save Consultation Info
                </Button>
              </Modal.Footer>
            </Form>
          )}
        </Formik>
      </Modal>
    </>
  );
}
