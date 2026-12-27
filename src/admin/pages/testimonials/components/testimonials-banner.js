import { Formik, Form } from "formik";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import Label from "../../../components/label";
import RenderImage from "../../../components/render-image";
import { FormikInput } from "../../../components/input";
import MediaCardUploader from "../../../components/media-card-uploader";
import { usePageProvider } from "../provider";
import { SparklesIcon, CheckIcon } from "@animateicons/react/lucide";

const TestimonialsBanner = () => {
  const {
    banner,
    openAccordion,
    toggleAccordion,
    activeModal,
    setActiveModal,
    updateBanner,
    isSaving,
    isSectionActive,
    toggleSectionStatus,
  } = usePageProvider();

  return (
    <>
      <Accordion
        index={2}
        title="Testimonials Page Banner & Header"
        subtitle="Page pill badge, dual-tone headings, description, and banner background image."
        icon={SparklesIcon}
        isOpen={openAccordion === "testimonials-banner"}
        onToggle={() => toggleAccordion("testimonials-banner")}
        onEdit={() => setActiveModal("banner")}
        isActive={isSectionActive("testimonials-banner")}
        onStatusToggle={() => toggleSectionStatus("testimonials-banner", "Testimonials Banner")}
      >
        <div className="bg-slate-50 dark:bg-[#0c102c] p-4 sm:p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-sm flex flex-col md:flex-row items-center gap-5">
          <div className="w-full md:w-56 h-32 rounded-xl overflow-hidden bg-slate-900 border border-slate-200 dark:border-slate-700/80 shrink-0 relative flex items-center justify-center">
            {banner.bg_img || banner.bgImage ? (
              <RenderImage
                fileKey={banner.bg_img || banner.bgImage}
                alt="Banner"
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-xs font-bold text-slate-400">Banner Background</span>
            )}
            {banner.tag_title && (
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent flex items-end p-2.5">
                <span className="text-[10px] font-bold text-amber-400 bg-amber-500/20 px-2 py-0.5 rounded-full border border-amber-500/30">
                  {banner.tag_title}
                </span>
              </div>
            )}
          </div>

          <div className="flex-1 space-y-2">
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
              <span>{banner.title_dark} </span>
              <span className="text-amber-500">{banner.title_light}</span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
              {banner.desc}
            </p>
          </div>
        </div>
      </Accordion>

      <Modal
        isOpen={activeModal === "banner"}
        onClose={() => setActiveModal(null)}
        title="Edit Testimonials Page Banner"
        subtitle="Update banner tag, dual-tone headings, description, and background media."
        icon={SparklesIcon}
      >
        <Formik
          initialValues={banner}
          enableReinitialize
          onSubmit={(values) => {
            const media = values.bg_img || values.bgImage || "";
            updateBanner({
              ...values,
              bg_img: media,
              bgImage: media,
            });
          }}
        >
          {({ values, setFieldValue }) => (
            <Form className="space-y-4">
              <FormikInput
                name="tag_title"
                label="Tag Badge Title"
                placeholder="Enter tag title"
                required
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <FormikInput
                  name="title_dark"
                  label="Heading (Primary Text)"
                  placeholder="Enter primary heading"
                  required
                />
                <FormikInput
                  name="title_light"
                  label="Heading (Amber Highlight)"
                  placeholder="Enter highlighted heading"
                  required
                />
              </div>

              <FormikInput
                as="textarea"
                rows={3}
                name="desc"
                label="Banner Description"
                placeholder="Enter description..."
                required
              />

              <div>
                <Label text="Banner Background Media" />
                <MediaCardUploader
                  type="media"
                  value={values.bg_img || values.bgImage}
                  onUpload={(url) => {
                    setFieldValue("bg_img", url || "");
                    setFieldValue("bgImage", url || "");
                  }}
                  onRemove={() => {
                    setFieldValue("bg_img", "");
                    setFieldValue("bgImage", "");
                  }}
                  label="Background Banner Media"
                  sublabel="Recommended: 1920x600px"
                />
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-2">
                <Button variant="outline" size="sm" onClick={() => setActiveModal(null)} disabled={isSaving}>
                  Cancel
                </Button>
                <Button variant="primary" size="sm" type="submit" isLoading={isSaving} leftIcon={<CheckIcon size={14} />}>
                  Save Banner Changes
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </Modal>
    </>
  );
};

export default TestimonialsBanner;
