import React from "react";
import { Formik, Form } from "formik";
import Modal from "../modal";
import Button from "../button";
import { FormikInput } from "../input";
import Label from "../label";
import MediaCardUploader from "../media-card-uploader";
import { SearchIcon, SparklesIcon } from "@animateicons/react/lucide";

export default function ModalEditPageSeo({
  isOpen,
  onClose,
  onSave,
  pageTitle = "Page",
  pagePath = "/",
  seoData = {},
  defaultTitle = "MABRIX Digital Connect | International Digital Marketing Agency",
  defaultDescription = "Strategic digital marketing, SEO, paid advertising, branding, and web development for ambitious businesses.",
}) {
  const initialValues = {
    meta_title: seoData?.meta_title || seoData?.title || defaultTitle || "",
    meta_description:
      seoData?.meta_description || seoData?.description || defaultDescription || "",
    meta_keywords: seoData?.meta_keywords || seoData?.keywords || "",
    og_image: seoData?.og_image || seoData?.ogImage || "",
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Edit ${pageTitle} SEO Metadata`}
      subtitle={`Update Google search title, meta description snippet, target keywords, and social share image for ${pagePath}.`}
      icon={SearchIcon}
      maxWidth="max-w-2xl"
    >
      <Formik
        initialValues={initialValues}
        enableReinitialize
        onSubmit={(values) => {
          onSave({
            meta_title: (values.meta_title || "").trim(),
            meta_description: (values.meta_description || "").trim(),
            meta_keywords: (values.meta_keywords || "").trim(),
            og_image: (values.og_image || "").trim(),
          });
        }}
      >
        {({ values, setFieldValue, isSubmitting }) => {
          const titleLen = (values.meta_title || "").length;
          const descLen = (values.meta_description || "").length;

          return (
            <Form className="space-y-4">
              {/* Form Fields: Meta Title, Description, Keywords, OG Image */}
              <div className="space-y-3.5">
                {/* Meta Title */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <Label required>Meta Title</Label>
                    <span
                      className={`text-[10px] font-bold ${titleLen > 65
                          ? "text-rose-500"
                          : titleLen >= 40
                            ? "text-emerald-500"
                            : "text-amber-500"
                        }`}
                    >
                      {titleLen}/60 chars (Recommended 50-60)
                    </span>
                  </div>
                  <FormikInput
                    name="meta_title"
                    placeholder="e.g. MABRIX Digital Connect | International Digital Marketing Agency"
                  />
                </div>

                {/* Meta Description */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <Label required>Meta Description</Label>
                    <span
                      className={`text-[10px] font-bold ${descLen > 165
                          ? "text-rose-500"
                          : descLen >= 120
                            ? "text-emerald-500"
                            : "text-amber-500"
                        }`}
                    >
                      {descLen}/160 chars (Recommended 140-160)
                    </span>
                  </div>
                  <FormikInput
                    name="meta_description"
                    as="textarea"
                    rows={3}
                    placeholder="e.g. We design, build and commission rooftop, ground-mount, hybrid and open access solar plants with subsidy approvals across North India."
                  />
                </div>

                {/* Target Keywords */}
                <div>
                  <Label>Target Keywords</Label>
                  <FormikInput
                    name="meta_keywords"
                    placeholder="e.g. solar energy, rooftop solar, solar EPC Dehradun"
                  />
                  <span className="text-[10px] text-slate-400 mt-1 block">
                    Comma-separated keywords (e.g. solar, rooftop solar, EPC)
                  </span>
                </div>

                {/* OpenGraph Image (Minimized Compact Size) */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <Label>OpenGraph Social Share Image (WhatsApp / Facebook / LinkedIn)</Label>
                    <span className="text-[10px] text-slate-400 font-medium">Recommended: 1200x630</span>
                  </div>
                  <div className="max-w-[260px]">
                    <MediaCardUploader
                      type="image"
                      value={values.og_image}
                      label="OG Share Image"
                      sublabel="1200x630 PNG or JPG"
                      aspectRatio="aspect-[1200/630]"
                      onUpload={(url) => setFieldValue("og_image", url)}
                      onRemove={() => setFieldValue("og_image", "")}
                    />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-200 dark:border-slate-800">
                <Button variant="outline" size="sm" type="button" onClick={onClose}>
                  Cancel
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  type="submit"
                  disabled={isSubmitting}
                  leftIcon={<SparklesIcon size={14} />}
                >
                  Save SEO
                </Button>
              </div>
            </Form>
          );
        }}
      </Formik>
    </Modal>
  );
}
