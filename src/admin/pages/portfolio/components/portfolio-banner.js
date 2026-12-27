import React from "react";
import { Formik, Form } from "formik";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import Label from "../../../components/label";
import SectionHeading from "../../../components/section-heading";
import { FormikInput } from "../../../components/input";
import MediaCardUploader from "../../../components/media-card-uploader";
import RenderImage from "../../../components/render-image";
import { usePageProvider } from "../provider";
import { getInitialBanner, PORTFOLIO_BANNER } from "../helper";
import { SparklesIcon, CheckIcon } from "@animateicons/react/lucide";

  const PortfolioBanner = () => {
    const {
      banner,
      openAccordion,
      toggleAccordion,
      activeModal,
      setActiveModal,
      updateSection,
      isSectionActive,
      toggleSectionStatus,
      isSaving,
    } = usePageProvider();

    const currentMedia = banner?.bg_img || "";

    return (
      <>
        <Accordion
        index={2}
          title="Portfolio Page Banner & Section Heading"
          subtitle="Page pill badge, dual-tone titles, intro tagline, and uploaded banner background media (image or video)."
          icon={SparklesIcon}
          isOpen={openAccordion === PORTFOLIO_BANNER}
          onToggle={() => toggleAccordion(PORTFOLIO_BANNER)}
          onEdit={() => setActiveModal(PORTFOLIO_BANNER)}
          isActive={isSectionActive(PORTFOLIO_BANNER)}
          onStatusToggle={() =>
            toggleSectionStatus(PORTFOLIO_BANNER, "Portfolio Banner")
          }
        >
          <div className="bg-slate-50 dark:bg-[#0c102c] p-4 sm:p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-sm flex flex-col md:flex-row items-center gap-5">
              <div className="w-full md:w-56 h-32 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 shrink-0 relative flex items-center justify-center">
                {currentMedia ? (
                  <RenderImage
                    fileKey={currentMedia}
                    alt="Banner Media"
                    className="w-full h-full object-cover"
                  />
                ) : (
              <span className="text-xs font-bold text-slate-400">
                Banner Background Media
              </span>
                )}
                {banner?.tag_title && (
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent flex items-end p-2.5">
                    <span className="text-[10px] font-bold text-amber-400 bg-amber-500/20 px-2 py-0.5 rounded-full border border-amber-500/30 truncate">
                      {banner.tag_title}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex-1">
                <SectionHeading
                  title_dark={banner?.title_dark}
                  title_light={banner?.title_light}
                  desc={banner?.desc}
                  align="left"
                  descClassName="text-slate-600 dark:text-slate-300 line-clamp-3"
                />
              </div>
            </div>
        </Accordion>

        <Modal
          isOpen={activeModal === PORTFOLIO_BANNER}
          onClose={() => setActiveModal(null)}
          title="Edit Portfolio Page Banner"
          subtitle="Update banner tag, dual-tone headings, description, and background media."
          icon={SparklesIcon}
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
                  form="portfolio-banner-form"
                  isLoading={isSaving}
                  leftIcon={<CheckIcon size={14} />}
                >
                  Save Banner Changes
                </Button>
              </>
        }
      >
              <Formik
                initialValues={getInitialBanner(banner)}
                enableReinitialize
                  onSubmit = { async(values) => {
                await updateSection("banner", getInitialBanner(values));
              setActiveModal(null);
          }}
        >
              {({ values, setFieldValue }) => (
                <Form id="portfolio-banner-form" className="space-y-4 py-5">
                  <div className="flex flex-col md:flex-row gap-4 items-start">
                    <div className="w-full md:w-56 shrink-0 space-y-1.5">
                      <Label text="Banner Media" />
                      <MediaCardUploader
                        type="media"
                        value={values.bg_img}
                        onUpload={(key) => setFieldValue("bg_img", key)}
                        onRemove={() => setFieldValue("bg_img", "")}
                        label="Media"
                        sublabel="Image / Video"
                        aspectRatio="aspect-video"
                        className="w-full"
                      />
                    </div>

                    <div className="flex-1 w-full space-y-3">
                      <FormikInput
                        name="tag_title"
                        label="Tag Badge Title"
                        placeholder="e.g. Our Work & Installations"
                      />

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <FormikInput
                          name="title_dark"
                          label="Heading (Primary Text)"
                          placeholder="e.g. Our Solar Project"
                        />
                        <FormikInput
                          name="title_light"
                          label="Heading (Amber Highlight)"
                          placeholder="e.g. Portfolio & Gallery"
                        />
                      </div>

                      <FormikInput
                        as="textarea"
                        rows={3}
                        name="desc"
                        label="Banner Description"
                        placeholder="Enter description..."
                      />
                    </div>
                  </div>
                </Form>
              )}
            </Formik>
        </Modal>
      </>
    );
};

export default PortfolioBanner;
