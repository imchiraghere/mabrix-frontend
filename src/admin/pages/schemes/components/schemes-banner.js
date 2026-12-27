import React from "react";
import { Formik, Form } from "formik";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import Label from "../../../components/label";
import { FormikInput } from "../../../components/input";
import MediaCardUploader from "../../../components/media-card-uploader";
import RenderImage from "../../../components/render-image";
import { usePageProvider } from "../provider";
import { ShieldCheckIcon, CheckIcon } from "@animateicons/react/lucide";

export default function SchemesBanner() {
  const {
    banner,
    openAccordion,
    toggleAccordion,
    activeModal,
    setActiveModal,
    updateBanner,
    isSectionActive,
    toggleSectionStatus,
  } = usePageProvider();

  return (
    <>
      <Accordion
        index={2}
        title="Schemes Page Hero Banner"
        subtitle="Top banner title, description, badge tag, and hero media."
        icon={ShieldCheckIcon}
        isOpen={openAccordion === "schemes-banner"}
        onToggle={() => toggleAccordion("schemes-banner")}
        onEdit={() => setActiveModal("schemes-banner")}
        isActive={isSectionActive("schemes-banner")}
        onStatusToggle={() =>
          toggleSectionStatus("schemes-banner", "Schemes Banner")
        }
      >
        <div className="bg-slate-50 dark:bg-[#0c102c] p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-sm flex flex-col md:flex-row items-center gap-5">
          <div className="w-full md:w-56 h-32 rounded-xl overflow-hidden bg-slate-900 border border-slate-200 dark:border-slate-700/80 shrink-0 relative flex items-center justify-center">
            {banner?.bg_img || banner?.bgImage ? (
              <RenderImage
                fileKey={banner.bg_img || banner.bgImage}
                alt="Banner"
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Banner Background
              </span>
            )}
            {banner?.tag_title && (
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent flex items-end p-2.5">
                <span className="text-xs font-bold text-amber-400 bg-amber-500/20 px-2.5 py-0.5 rounded-full border border-amber-500/30">
                  {banner.tag_title}
                </span>
              </div>
            )}
          </div>

          <div className="flex-1 space-y-2">
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
              <span>{banner?.title_dark} </span>
              <span className="text-amber-600 dark:text-amber-400">{banner?.title_light}</span>
            </h3>
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 leading-relaxed line-clamp-3">
              {banner?.desc}
            </p>
          </div>
        </div>
      </Accordion>

      <Modal
        isOpen={activeModal === "schemes-banner"}
        onClose={() => setActiveModal(null)}
        title="Edit Schemes Hero Banner"
        subtitle="Configure the top banner for the Industries & Solutions page."
        icon={ShieldCheckIcon}
        maxWidth="max-w-4xl"
      >
        <Formik
          initialValues={banner || {}}
          enableReinitialize
          onSubmit={(values) => updateBanner(values)}
        >
          {({ values, setFieldValue }) => (
            <Form className="space-y-4">
              <FormikInput
                name="tag_title"
                label="Header Tag Badge"
                placeholder="e.g. Industry Expertise"
                required
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <FormikInput
                  name="title_dark"
                  label="Title (Primary Dark)"
                  placeholder="e.g. Industries We"
                  required
                />
                <FormikInput
                  name="title_light"
                  label="Title (Amber Highlight)"
                  placeholder="e.g. Help Grow"
                  required
                />
              </div>

              <FormikInput
                as="textarea"
                rows={3}
                name="desc"
                label="Introductory Description"
                placeholder="Enter description..."
                required
              />

              <div>
                <Label text="Banner Background Media" />
                <MediaCardUploader
                  type="image"
                  value={values.bg_img || values.bgImage}
                  onUpload={(url) => {
                    setFieldValue("bg_img", url);
                    setFieldValue("bgImage", url);
                  }}
                  onRemove={() => {
                    setFieldValue("bg_img", "");
                    setFieldValue("bgImage", "");
                  }}
                  label="Background Banner Image"
                  sublabel="Recommended: 1920x600px"
                />
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-2">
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
                  leftIcon={<CheckIcon size={14} />}
                >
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
