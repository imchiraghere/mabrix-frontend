import React from "react";
import { Formik, Form } from "formik";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import Label from "../../../components/label";
import { FormikInput } from "../../../components/input";
import RenderImage from "../../../components/render-image";
import MediaCardUploader from "../../../components/media-card-uploader";
import { usePageProvider } from "../provider";
import { SparklesIcon } from "@animateicons/react/lucide";

export default function BlogBanner() {
  const {
    blogBanner,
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
        title="Blog Hero Banner"
        subtitle="Main header banner of the blogs page with background video or image."
        icon={SparklesIcon}
        isOpen={openAccordion === "blog-banner"}
        onToggle={() => toggleAccordion("blog-banner")}
        onEdit={() => setActiveModal("blog-banner")}
        isActive={isSectionActive("blog-banner")}
        onStatusToggle={() =>
          toggleSectionStatus("blog-banner", "Blog Hero Banner")
        }
      >
        <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#0c1033] via-[#101438] to-[#1a1f50] border border-slate-200/90 dark:border-slate-800 text-white p-4 sm:p-6 shadow-sm">
          <div className="absolute inset-0 z-0 opacity-25">
            {blogBanner.bg_img ? (
              <RenderImage
                fileKey={blogBanner.bg_img}
                alt="Banner Background"
                className="w-full h-full object-cover"
                autoPlay
                loop
                muted
                playsInline
              />
            ) : null}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0c1033] via-[#0c1033]/90 to-transparent" />
          </div>

          <div className="relative z-10 max-w-2xl space-y-2">
            <div className="flex items-center gap-2">
              {blogBanner.tag_title && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-400 border border-amber-500/30">
                  <SparklesIcon size={11} />
                  {blogBanner.tag_title}
                </span>
              )}
            </div>

            <h1 className="text-lg sm:text-xl font-bold tracking-tight text-white leading-tight">
              <span>{blogBanner.title_dark}</span>{" "}
              <span className="text-amber-400">{blogBanner.title_light}</span>
            </h1>

            {blogBanner.desc && (
              <p className="text-xs text-slate-300 font-medium leading-relaxed max-w-xl">
                {blogBanner.desc}
              </p>
            )}
          </div>
        </div>
      </Accordion>

      <Modal
        isOpen={activeModal === "blog-banner"}
        onClose={() => setActiveModal(null)}
        title="Edit Blog Hero Banner"
        subtitle="Customize header typography and upload background image or video."
        icon={SparklesIcon}
      >
        <Formik
          initialValues={blogBanner}
          onSubmit={(values) => updateBanner(values)}
          enableReinitialize
        >
            {
              ({ values, setFieldValue, isSubmitting }) => (
                <Form className="flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-4">
                    <FormikInput
                      name="tag_title"
                      label="Tag Title / Badge"
                      placeholder="e.g. Solar Knowledge & Insights"
                    />

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <FormikInput
                            name="title_dark"
                            label="Title Dark (Prefix)"
                            placeholder="e.g. Solar Energy News,"
                          />
                          <FormikInput
                            name="title_light"
                            label="Title Light (Amber Highlight)"
                            placeholder="e.g. Guides & Policy Updates"
                          />
                        </div>

                            <FormikInput
                              as="textarea"
                              rows={2}
                              name="desc"
                              label="Description Narrative"
                              placeholder="Stay informed with expert insights on rooftop solar adoption..."
                            />

                        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2">
                          <Label label="Background Media (Upload Image or Video)" />
                          <MediaCardUploader
                            type="media"
                            value={values.bg_img || ""}
                            onUpload={(url) => setFieldValue("bg_img", url)}
                            onRemove={() => setFieldValue("bg_img", "")}
                            label="Background Banner Media"
                            sublabel="Upload Image (PNG, JPG, WebP) or Video (MP4, WebM)"
                            aspectRatio="aspect-[16/10] max-h-36"
                          />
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
                        Save Banner Changes
                      </Button>
                    </Modal.Footer>
                </Form>
              )
            }
        </Formik>
      </Modal>
    </>
  );
}
