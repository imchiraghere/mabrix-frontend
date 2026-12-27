import { Formik, Form, FieldArray } from "formik";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import Label from "../../../components/label";
import SectionHeading from "../../../components/section-heading";
import { FormikInput } from "../../../components/input";
import Select from "../../../components/select";
import IconSelector, { RenderIcon } from "../../../components/icon-selector";
import { usePageProvider } from "../provider";
import {
  CONTACT_INFO,
  getBlankContactCard,
  getInitialContactInfo,
} from "../helper";
import {
  Building2Icon,
  CheckIcon,
  PlusIcon,
  Trash2Icon,
} from "@animateicons/react/lucide";

const StringListField = ({
  name,
  items = [],
  label,
  addLabel,
  placeholder,
  multiline = false,
  emptyLabel,
}) => (
  <FieldArray name={name}>
    {({ push, remove }) => (
      <div className="space-y-2.5 pt-1">
        <div className="flex items-center justify-between gap-2">
          <Label text={`${label} (${items.length})`} />
          <Button
            type="button"
            variant="outline"
            size="xs"
            leftIcon={<PlusIcon size={12} />}
            onClick={() => push("")}
          >
            {addLabel}
          </Button>
        </div>

        {items.length === 0 ? (
          <p className="text-xs text-slate-400 dark:text-slate-500 italic py-2 px-3 rounded-lg border border-dashed border-slate-200 dark:border-slate-800">
            {emptyLabel}
          </p>
        ) : (
          <div className="space-y-2">
            {items.map((_, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <div className="flex-1">
                  <FormikInput
                    as={multiline ? "textarea" : "input"}
                    rows={multiline ? 2 : undefined}
                    name={`${name}.${idx}`}
                    placeholder={placeholder}
                  />
                </div>
                <button
                  type="button"
                  onClick={() => remove(idx)}
                  className="mt-1 p-2 rounded-lg text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer shrink-0"
                  title="Delete"
                >
                  <Trash2Icon size={15} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    )}
  </FieldArray>
);

const ContactInfo = () => {
  const {
    contactInfo,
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
        index={4}
        title="Contact Directory & Office Information"
        subtitle="Manage corporate office address, direct support phone lines, and email desks."
        icon={Building2Icon}
        isOpen={openAccordion === CONTACT_INFO}
        onToggle={() => toggleAccordion(CONTACT_INFO)}
        onEdit={() => setActiveModal(CONTACT_INFO)}
        isActive={isSectionActive(CONTACT_INFO)}
        onStatusToggle={() =>
          toggleSectionStatus(CONTACT_INFO, "Contact Directory")
        }
      >
        <div className="bg-slate-50 dark:bg-[#0c102c] p-4 sm:p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4">
          <SectionHeading
            tag_title={contactInfo?.tag_title}
            title_dark={contactInfo?.title_dark}
            title_light={contactInfo?.title_light}
            desc={contactInfo?.desc}
            align="left"
            descClassName="text-slate-600 dark:text-slate-300 line-clamp-2"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-2">
            {(Array.isArray(contactInfo?.cards)
              ? contactInfo.cards
              : [
                contactInfo?.office ? { type: "office", ...contactInfo.office } : null,
                contactInfo?.phone ? { type: "phone", ...contactInfo.phone } : null,
                contactInfo?.email ? { type: "email", ...contactInfo.email } : null,
              ].filter(Boolean)
            ).map((card, idx) => {
              const type = card?.type || "office";
              const toneClass =
                type === "phone"
                  ? "bg-emerald-500/10 text-emerald-500"
                  : type === "email"
                    ? "bg-purple-500/10 text-purple-500"
                    : "bg-amber-500/10 text-amber-500";
              const addresses = card?.addresses?.length
                ? card.addresses
                : card?.address
                  ? [card.address]
                  : [];

              return (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-white dark:bg-[#101438] border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-2 flex flex-col justify-between"
                >
                  <div className="space-y-1.5">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${toneClass}`}>
                      <RenderIcon name={card?.icon} size={16} />
                    </div>
                    {card?.badge && (
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                        {card.badge}
                      </span>
                    )}
                    {card?.title && (
                      <span className="text-xs font-bold text-slate-900 dark:text-white block">
                        {card.title}
                      </span>
                    )}

                    {type === "office" && (
                      <div className="space-y-1">
                        {addresses.map((addr, aIdx) => (
                          <p
                            key={aIdx}
                            className="text-xs font-bold text-slate-800 dark:text-white leading-snug line-clamp-3"
                          >
                            {addr}
                          </p>
                        ))}
                      </div>
                    )}

                    {type === "phone" && (
                      <>
                        <p className="text-xs font-bold text-slate-800 dark:text-white leading-snug">
                          {(card?.numbers || []).join(", ")}
                        </p>
                        {card?.toll_free && (
                          <p className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                            {card.toll_free_label} {card.toll_free}
                          </p>
                        )}
                      </>
                    )}

                    {type === "email" && (
                      <>
                        <p className="text-xs font-bold text-slate-800 dark:text-white leading-snug">
                          {(card?.emails || []).join(", ")}
                        </p>
                        {card?.hours_text && (
                          <p className="text-[11px] font-semibold text-slate-500 inline-flex items-center gap-1">
                            <RenderIcon name={card.hours_icon} size={12} />
                            <span>{card.hours_text}</span>
                          </p>
                        )}
                      </>
                    )}
                  </div>

                  {type === "office" && card?.map_link && card?.map_link_text && (
                    <a
                      href={card.map_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] font-bold text-blue-500 hover:underline inline-flex items-center gap-1 pt-1"
                    >
                      <span>{card.map_link_text}</span>
                      <RenderIcon name={card.map_link_icon} size={11} />
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </Accordion>

      <Modal
        isOpen={activeModal === CONTACT_INFO}
        onClose={() => setActiveModal(null)}
        title="Edit Contact Directory & Addresses"
        subtitle="Add, edit, or delete corporate office, phone line, and email desk cards."
        icon={Building2Icon}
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
              form="contact-info-form"
              isLoading={isSaving}
              leftIcon={<CheckIcon size={14} />}
            >
              Save Directory Changes
            </Button>
          </>
        }
      >
        <Formik
          initialValues={getInitialContactInfo(contactInfo)}
          enableReinitialize
          onSubmit={async (values) => {
            const cleanList = (arr) =>
              (Array.isArray(arr) ? arr : [])
                .map((s) => (s || "").trim())
                .filter(Boolean);

            const cleanedCards = (values.cards || []).map((card) => {
              const type = card?.type || "office";
              if (type === "phone") {
                return { ...card, type: "phone", numbers: cleanList(card.numbers) };
              }
              if (type === "email") {
                return { ...card, type: "email", emails: cleanList(card.emails) };
              }
              const addresses = cleanList(card.addresses);
              return {
                ...card,
                type: "office",
                addresses,
                address: addresses[0] || "",
              };
            });

            const payload = {
              tag_title: values.tag_title,
              title_dark: values.title_dark,
              title_light: values.title_light,
              desc: values.desc,
              cards: cleanedCards,
            };

            await updateSection(CONTACT_INFO, payload);
            setActiveModal(null);
          }}
        >
          {({ values, setFieldValue }) => (
            <Form id="contact-info-form" className="space-y-5 py-3">
              {/* Section Heading Settings */}
              <div className="space-y-3 p-4 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-200 dark:border-slate-800">
                <Label text="Section Header Texts" />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <FormikInput
                    name="tag_title"
                    label="Tag Title"
                    placeholder="e.g. Our Contact Information"
                  />
                  <FormikInput
                    name="title_dark"
                    label="Title (Dark)"
                    placeholder="e.g. Talk to Our"
                  />
                  <FormikInput
                    name="title_light"
                    label="Title (Light / Accent)"
                    placeholder="e.g. Solar Team"
                  />
                </div>
                <FormikInput
                  as="textarea"
                  rows={2}
                  name="desc"
                  label="Section Description"
                  placeholder="Introductory description..."
                />
              </div>

              <FieldArray name="cards">
                {({ push, remove }) => (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Label text={`Contact Directory Cards (${(values.cards || []).length})`} />
                      <Button
                        type="button"
                        variant="outline"
                        size="xs"
                        leftIcon={<PlusIcon size={12} />}
                        onClick={() => push(getBlankContactCard("office"))}
                      >
                        Add Card
                      </Button>
                    </div>

                    {(values.cards || []).length === 0 ? (
                      <p className="text-xs text-slate-400 dark:text-slate-500 italic py-4 px-4 text-center rounded-xl border border-dashed border-slate-200 dark:border-slate-800">
                        No contact cards configured. Click Add Card above to create a card.
                      </p>
                    ) : (
                      (values.cards || []).map((card, idx) => {
                        const type = card?.type || "office";
                        const headingLabel =
                          type === "phone"
                            ? "Direct Phone Lines & Toll Free"
                            : type === "email"
                              ? "Email Desks"
                              : "Corporate Office Location & Addresses";

                        return (
                          <div
                            key={idx}
                            className="space-y-3 p-4 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-200 dark:border-slate-800"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-800">
                              <Label text={`${headingLabel}${card?.title ? ` — ${card.title}` : ""}`} />
                              <div className="flex items-center gap-2">
                                <Select
                                  value={type}
                                  onChange={(val) => {
                                    const blank = getBlankContactCard(val);
                                    setFieldValue(`cards.${idx}`, {
                                      ...blank,
                                      badge: card?.badge || "",
                                      icon: card?.icon || blank.icon,
                                      title: card?.title || "",
                                    });
                                  }}
                                  options={[
                                    { value: "office", label: "Office & Addresses" },
                                    { value: "phone", label: "Phone Lines & Toll Free" },
                                    { value: "email", label: "Email Desks" },
                                  ]}
                                  searchable={false}
                                  size="sm"
                                  wrapperClassName="w-48"
                                />
                                <button
                                  type="button"
                                  onClick={() => remove(idx)}
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer"
                                  title="Delete Card"
                                >
                                  <Trash2Icon size={14} />
                                  <span>Delete Card</span>
                                </button>
                              </div>
                            </div>

                            {type === "office" && (
                              <>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                  <FormikInput name={`cards.${idx}.badge`} label="Badge Text" placeholder="e.g. Corporate Office (HQ)" />
                                  <FormikInput
                                    name={`cards.${idx}.title`}
                                    label="Card Title"
                                    placeholder="e.g. Raysteeds Corporate Office Address"
                                    required
                                  />
                                  <FormikInput name={`cards.${idx}.company_name`} label="Company Name" placeholder="e.g. Raysteeds Energy Pvt. Ltd." />
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                  <IconSelector name={`cards.${idx}.icon`} label="Card Icon" />
                                  <FormikInput name={`cards.${idx}.map_link_text`} label="Direction Link Text" placeholder="e.g. Get Driving Directions" />
                                  <IconSelector name={`cards.${idx}.map_link_icon`} label="Direction Link Icon" />
                                </div>
                                <FormikInput
                                  name={`cards.${idx}.map_link`}
                                  label="Google Maps Direction URL"
                                  placeholder="https://maps.google.com/..."
                                />
                                <StringListField
                                  name={`cards.${idx}.addresses`}
                                  items={card?.addresses || []}
                                  label="Office Addresses"
                                  addLabel="Add Address"
                                  placeholder="Full office address..."
                                  emptyLabel="No addresses added yet. Click Add Address to add one."
                                  multiline
                                />
                              </>
                            )}

                            {type === "phone" && (
                              <>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                  <FormikInput name={`cards.${idx}.badge`} label="Badge Text" placeholder="e.g. Direct Support" />
                                  <IconSelector name={`cards.${idx}.icon`} label="Card Icon" />
                                  <FormikInput name={`cards.${idx}.toll_free_label`} label="Toll Free Label" placeholder="e.g. Toll Free:" />
                                  <FormikInput name={`cards.${idx}.number_prefix`} label="Number Prefix" placeholder="e.g. Mob." />
                                  <FormikInput
                                    name={`cards.${idx}.title`}
                                    label="Title"
                                    placeholder="e.g. Direct Phone Lines"
                                  />
                                  <FormikInput
                                    name={`cards.${idx}.toll_free`}
                                    label="Toll Free Number"
                                    placeholder="1800 890 6121"
                                  />
                                </div>
                                <StringListField
                                  name={`cards.${idx}.numbers`}
                                  items={card?.numbers || []}
                                  label="Phone Numbers"
                                  addLabel="Add Phone"
                                  placeholder="e.g. +91-7830777735"
                                  emptyLabel="No phone numbers added yet. Click Add Phone to add one."
                                />
                              </>
                            )}

                            {type === "email" && (
                              <>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                  <FormikInput name={`cards.${idx}.badge`} label="Email Badge Text" placeholder="e.g. Email Support" />
                                  <IconSelector name={`cards.${idx}.icon`} label="Email Card Icon" />
                                  <FormikInput name={`cards.${idx}.hours_text`} label="Business Hours Text" placeholder="e.g. Mon - Sat: 9:30 AM - 6:30 PM" />
                                  <IconSelector name={`cards.${idx}.hours_icon`} label="Business Hours Icon" />
                                  <FormikInput
                                    name={`cards.${idx}.title`}
                                    label="Email Card Title"
                                    placeholder="e.g. Email Support Desk"
                                  />
                                </div>
                                <StringListField
                                  name={`cards.${idx}.emails`}
                                  items={card?.emails || []}
                                  label="Email Addresses"
                                  addLabel="Add Email"
                                  placeholder="e.g. info@raysteedsenergy.com"
                                  emptyLabel="No email addresses added yet. Click Add Email to add one."
                                />
                              </>
                            )}
                          </div>
                        );
                      })
                    )}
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

export default ContactInfo;
