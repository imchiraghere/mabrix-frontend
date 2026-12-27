import React from "react";
import { Formik, Form } from "formik";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import SectionHeading from "../../../components/section-heading";
import { FormikInput } from "../../../components/input";
import IconSelector, { RenderIcon } from "../../../components/icon-selector";
import { usePageProvider } from "../provider";
import {
  CONTACT_MAP,
  getInitialContactMap,
} from "../helper";
import { MapPinIcon, CheckIcon } from "@animateicons/react/lucide";

const ContactMap = () => {
  const {
    contactMap,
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
        index={6}
        title="Corporate Office Interactive Google Map Embed"
        subtitle="GPS coordinates, directions link, and embedded Google Map for 3rd Floor, Indira Nagar, Vasant Vihar, Dehradun."
        icon={MapPinIcon}
        isOpen={openAccordion === CONTACT_MAP}
        onToggle={() => toggleAccordion(CONTACT_MAP)}
        onEdit={() => setActiveModal(CONTACT_MAP)}
        isActive={isSectionActive(CONTACT_MAP)}
        onStatusToggle={() =>
          toggleSectionStatus(CONTACT_MAP, "Office Map")
        }
      >
        <div className="bg-slate-50 dark:bg-[#0c102c] p-4 sm:p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4">
          <SectionHeading
            tag_title={contactMap?.tag_title}
            title_dark={contactMap?.title_dark}
            title_light={contactMap?.title_light}
            desc={contactMap?.desc}
            align="left"
            descClassName="text-slate-600 dark:text-slate-300 line-clamp-2"
          />

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-2">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
                <RenderIcon name={contactMap?.icon} size={16} />
              </div>
              <div>
                <h5 className="text-xs font-bold text-slate-800 dark:text-white">
                  {contactMap?.company_name}
                </h5>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {contactMap?.address}
                </p>
              </div>
            </div>

            {contactMap?.map_link && contactMap?.button_text && (
              <a
                href={contactMap.map_link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-blue-500 hover:underline flex items-center gap-1 shrink-0"
              >
                <span>{contactMap.button_text}</span>
                <RenderIcon name={contactMap.button_icon} size={12} />
              </a>
            )}
          </div>

          <div className="h-48 sm:h-56 rounded-xl overflow-hidden bg-slate-200 dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 shadow-inner">
            {contactMap?.embed_url ? (
              <iframe
                src={contactMap.embed_url}
                title="Office Map Preview"
                className="w-full h-full border-0 pointer-events-none"
                loading="lazy"
              />
            ) : (
              <div className="h-full flex items-center justify-center text-xs text-slate-400 font-medium">
                Google Map Embed Preview
              </div>
            )}
          </div>
        </div>
      </Accordion>

      <Modal
        isOpen={activeModal === CONTACT_MAP}
        onClose={() => setActiveModal(null)}
        title="Edit Google Maps Embed"
        subtitle="Update office location title, address, directions URL, and embedded map iframe source."
        icon={MapPinIcon}
        maxWidth="max-w-3xl"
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
              form="contact-map-form"
              isLoading={isSaving}
              leftIcon={<CheckIcon size={14} />}
            >
              Save Map Settings
            </Button>
          </>
        }
      >
        <Formik
          initialValues={getInitialContactMap(contactMap)}
          enableReinitialize
          onSubmit={async (values) => {
            await updateSection(CONTACT_MAP, getInitialContactMap(values));
            setActiveModal(null);
          }}
        >
          {() => (
            <Form id="contact-map-form" className="space-y-4 py-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <FormikInput
                  name="tag_title"
                  label="Tag Title"
                  placeholder="e.g. Our Location"
                />
                <FormikInput
                  name="title_dark"
                  label="Title (Dark)"
                  placeholder="e.g. Locate Our Corporate"
                />
                <FormikInput
                  name="title_light"
                  label="Title (Highlight)"
                  placeholder="e.g. Headquarters"
                />
              </div>

              <FormikInput
                as="textarea"
                rows={2}
                name="desc"
                label="Location Description"
                placeholder="Visit Raysteeds Energy Private Limited at..."
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <FormikInput
                  name="company_name"
                  label="Company Name"
                  placeholder="e.g. RAYSTEEDS ENERGY PRIVATE LIMITED"
                  required
                />
                <IconSelector name="icon" label="Location Icon" />
                <FormikInput
                  name="map_link"
                  label="Direct Google Maps Direction URL"
                  placeholder="https://maps.google.com/..."
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <FormikInput
                  name="button_text"
                  label="Map Button Text"
                  placeholder="e.g. Open in Google Maps"
                />
                <IconSelector name="button_icon" label="Map Button Icon" />
              </div>

              <FormikInput
                as="textarea"
                rows={2}
                name="address"
                label="Full Physical Address"
                placeholder="3rd Floor, Indira Nagar..."
                required
              />

              <FormikInput
                as="textarea"
                rows={3}
                name="embed_url"
                label="Google Maps Iframe Embed Source URL (src)"
                placeholder="https://www.google.com/maps/embed?pb=..."
                required
              />
            </Form>
          )}
        </Formik>
      </Modal>
    </>
  );
};

export default ContactMap;
