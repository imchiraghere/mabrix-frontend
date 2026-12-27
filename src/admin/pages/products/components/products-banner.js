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
import { SunIcon, CheckIcon } from "@animateicons/react/lucide";

export default function ProductsBanner() {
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
        title="Products Page Hero Banner"
        subtitle="Header badge, dual-tone title, introductory narrative, and hero background visual."
        icon={SunIcon}
        isOpen={openAccordion === "products-banner"}
        onToggle={() => toggleAccordion("products-banner")}
        onEdit={() => setActiveModal("products-banner")}
        isActive={isSectionActive("products-banner")}
        onStatusToggle={() =>
          toggleSectionStatus("products-banner", "Products Banner")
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
        isOpen={activeModal === "products-banner"}
        onClose={() => setActiveModal(null)}
        title="Edit Products Page Hero Banner"
        subtitle="Configure the top hero banner for the Products & Services catalog page."
        icon={SunIcon}
        maxWidth="max-w-4xl"
      >
        <Formik
          initialValues={{
            tag_title: banner?.tag_title || "",
            title_dark: banner?.title_dark || "",
            title_light: banner?.title_light || "",
            desc: banner?.desc || "",
            bg_img: banner?.bg_img || banner?.bgImage || "",
            bgImage: banner?.bg_img || banner?.bgImage || "",
          }}
          enableReinitialize
          onSubmit={(values) => updateBanner(values)}
        >
          {({ values, setFieldValue }) => (
            <Form className="space-y-4">
              <FormikInput
                name="tag_title"
                label="Header Tag Badge"
                placeholder="e.g. Our Services & Solutions"
                required
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <FormikInput
                  name="title_dark"
                  label="Title (Dark Accent)"
                  placeholder="e.g. High-Impact Digital"
                  required
                />
                <FormikInput
                  name="title_light"
                  label="Title (Highlight Accent)"
                  placeholder="e.g. Power Solutions"
                  required
                />
              </div>

              <FormikInput
                name="desc"
                label="Intro Narrative"
                type="textarea"
                rows={3}
                placeholder="Description of your products & services..."
                required
              />

              <div>
                <Label text="Hero Banner Background Visual" />
                <MediaCardUploader
                  type="media"
                  value={values.bg_img || values.bgImage || ""}
                  onUpload={(url) => {
                    setFieldValue("bg_img", url);
                    setFieldValue("bgImage", url);
                  }}
                  onRemove={() => {
                    setFieldValue("bg_img", "");
                    setFieldValue("bgImage", "");
                  }}
                  label="Hero Banner Background Visual"
                  sublabel="Upload Image (PNG, JPG, WebP) or Video (MP4, WebM)"
                  aspectRatio="aspect-video"
                  className="w-full"
                  maxWidth="max-w-md"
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
