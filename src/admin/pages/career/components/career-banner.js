import { Formik, Form } from "formik";
import { SparklesIcon, CheckIcon } from "@animateicons/react/lucide";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import Label from "../../../components/label";
import RenderImage from "../../../components/render-image";
import { FormikInput } from "../../../components/input";
import MediaCardUploader from "../../../components/media-card-uploader";
import { usePageProvider } from "../provider";
import { CAREER_BANNER } from "../helper";

const CareerBanner = () => {
  const {
    banner,
    openAccordion,
    toggleAccordion,
    activeModal,
    setActiveModal,
    updateSection,
    isSaving,
    isSectionActive,
    toggleSectionStatus,
  } = usePageProvider();

  return (
    <>
      <Accordion
        index={2}
        title="Career Page Banner & Header"
        subtitle="Page pill badge, dual-tone headings, description, and banner background image or video."
        icon={SparklesIcon}
        isOpen={openAccordion === CAREER_BANNER}
        onToggle={() => toggleAccordion(CAREER_BANNER)}
        onEdit={() => setActiveModal(CAREER_BANNER)}
        isActive={isSectionActive(CAREER_BANNER)}
        onStatusToggle={() => toggleSectionStatus(CAREER_BANNER, "Career Banner")}
      >
        <div className="bg-slate-50 dark:bg-[#0c102c] p-4 sm:p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-sm flex flex-col md:flex-row items-center gap-5">
          <div className="w-full md:w-56 h-32 rounded-xl overflow-hidden bg-slate-900 border border-slate-200 dark:border-slate-700/80 shrink-0 relative flex items-center justify-center">
            {banner.bg_img ? (
              <RenderImage fileKey={banner.bg_img} alt="Career Banner" className="w-full h-full object-cover" />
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
        isOpen={activeModal === CAREER_BANNER}
        onClose={() => setActiveModal(null)}
        title="Edit Career Page Banner"
        subtitle="Update the hero banner image/video, pill badge, headings, and description."
        maxWidth="max-w-3xl"
      >
        <Formik
          initialValues={banner}
          enableReinitialize
          onSubmit={(values) => updateSection("banner", values)}
        >
          {({ values, setFieldValue }) => (
            <Form className="space-y-5">
              <div>
                <Label text="Banner Background Media (Image or Video)" />
                <MediaCardUploader
                  type="media"
                  value={values.bg_img}
                  onUpload={(url) => setFieldValue("bg_img", url || "")}
                  onRemove={() => setFieldValue("bg_img", "")}
                  label="Background Banner Media"
                  sublabel="Supports Image & Video (Recommended: 1920x600px)"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormikInput name="tag_title" label="Tag Title" placeholder="Join Our Team" />
                <FormikInput name="title_dark" label="Title (Primary)" placeholder="Power Your Career With" />
              </div>

              <FormikInput name="title_light" label="Title (Highlighted)" placeholder="Clean Energy" />
              <FormikInput name="desc" label="Description" as="textarea" rows={3} />

              <div className="flex justify-end gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
                <Button type="button" variant="outline" onClick={() => setActiveModal(null)} disabled={isSaving}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" isLoading={isSaving} leftIcon={<CheckIcon size={15} />}>
                  Save Banner
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </Modal>
    </>
  );
};

export default CareerBanner;
