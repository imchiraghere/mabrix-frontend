import React from "react";
import { Formik, Form } from "formik";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import Label from "../../../components/label";
import SectionHeading from "../../../components/section-heading";
import { FormikInput } from "../../../components/input";
import IconSelector from "../../../components/icon-selector";
import MediaCardUploader from "../../../components/media-card-uploader";
import RenderImage from "../../../components/render-image";
import { usePageProvider } from "../provider";
import { SparklesIcon, CheckIcon } from "@animateicons/react/lucide";

export default function AboutBanner() {
  const {
    aboutData,
    openAccordion,
    toggleAccordion,
    activeModal,
    setActiveModal,
    updateSection,
    isSectionActive,
    toggleSectionStatus,
  } = usePageProvider();

  const banner = aboutData?.banner || {};

  return (
    <>
      <Accordion
        index={2}
        title="About Page Banner & Hero Statement"
        subtitle="Top page pill badge, dark/light headings, lead intro statement, and banner background image/video."
        icon={SparklesIcon}
        isOpen={openAccordion === "about-banner"}
        onToggle={() => toggleAccordion("about-banner")}
        onEdit={() => setActiveModal("about-banner")}
        isActive={isSectionActive("about-banner")}
        onStatusToggle={() => toggleSectionStatus("about-banner", "About Banner")}
      >
        <div className="bg-slate-50 dark:bg-[#0c102c] p-4 sm:p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-sm flex flex-col md:flex-row items-center gap-5">
          <div className="w-full md:w-56 h-32 rounded-xl overflow-hidden bg-slate-900 border border-slate-200 dark:border-slate-700/80 shrink-0 relative flex items-center justify-center">
            <RenderImage
              fileKey={banner.bg_img || banner.bgImage}
              alt="Banner Media Preview"
              className="w-full h-full object-cover"
              autoPlay
              muted
              loop
              playsInline
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent flex items-end p-2.5">
              {banner.tag_title && (
                <span className="text-[10px] font-bold text-amber-400 bg-amber-500/20 px-2 py-0.5 rounded-full border border-amber-500/30">
                  {banner.tag_title}
                </span>
              )}
            </div>
          </div>

          <div className="flex-1">
            <SectionHeading
              title_dark={banner.title_dark}
              title_light={banner.title_light}
              desc={banner.desc}
              align="left"
              descClassName="text-slate-600 dark:text-slate-300 line-clamp-3"
            />
          </div>
        </div>
      </Accordion>

      <Modal
        isOpen={activeModal === "about-banner"}
        onClose={() => setActiveModal(null)}
        title="Edit About Page Banner"
        subtitle="Update banner tag, dual-tone headings, description, and background media."
        icon={SparklesIcon}
      >
        <Formik
          initialValues={banner}
          enableReinitialize
          onSubmit={(values) => {
            const payload = {
              ...values,
              bg_img: values.bg_img || values.bgImage || "",
            };
            updateSection("banner", payload);
          }}
        >
          {({ values, setFieldValue, isSubmitting }) => (
            <Form className="space-y-4">
              <FormikInput
                name="tag_title"
                label="Tag Badge Title"
                placeholder="e.g. Raysteeds Energy Pvt Ltd"
                required
              />
              <IconSelector name="tag_icon" label="Tag Badge Icon" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <FormikInput
                  name="title_dark"
                  label="Heading (Primary Text)"
                  placeholder="e.g. Pioneering Sustainable"
                  required
                />
                <FormikInput
                  name="title_light"
                  label="Heading (Amber Highlight)"
                  placeholder="e.g. Solar Energy Across India"
                  required
                />
              </div>

              <FormikInput
                as="textarea"
                rows={3}
                name="desc"
                label="Banner Description"
                placeholder="Enter intro description..."
                required
              />

              <div>
                <Label label="Banner Background Media (Upload Image or Video)" />
                <MediaCardUploader
                  type="media"
                  value={values.bg_img || values.bgImage}
                  onUpload={(key) => {
                    setFieldValue("bg_img", key);
                    setFieldValue("bgImage", key);
                  }}
                  onRemove={() => {
                    setFieldValue("bg_img", "");
                    setFieldValue("bgImage", "");
                  }}
                  label="Background Banner Media"
                  sublabel="Upload Image (PNG, JPG, WebP) or Video (MP4, WebM)"
                />
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-2">
                <Button variant="outline" size="sm" onClick={() => setActiveModal(null)} disabled={isSubmitting}>
                  Cancel
                </Button>
                <Button variant="primary" size="sm" type="submit" leftIcon={<CheckIcon size={14} />} disabled={isSubmitting}>
                  Save Banner Changes
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </Modal>
    </>
  );
}
