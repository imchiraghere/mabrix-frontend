import React from "react";
import { Formik, Form } from "formik";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import Label from "../../../components/label";
import SectionHeading from "../../../components/section-heading";
import Input, { FormikInput } from "../../../components/input";
import RenderImage from "../../../components/render-image";
import MediaCardUploader from "../../../components/media-card-uploader";
import CtaButtonField from "../../../components/cta-button-field";
import { usePageProvider } from "../provider";
import { ABOUT_SECTION } from "../helper";
import {
  Building2Icon,
  DownloadIcon,
  ShieldIcon,
  CheckIcon,
  LeafIcon,
  ArrowRightIcon,
  PlusIcon,
  XIcon,
  SunIcon,
} from "@animateicons/react/lucide";

const VALUE_ICONS = [ShieldIcon, CheckIcon, LeafIcon];
const VALUE_COLORS = ["text-amber-500", "text-emerald-500", "text-blue-500"];

const AboutSection = () => {
  const {
    aboutSection,
    openAccordion,
    toggleAccordion,
    activeModal,
    setActiveModal,
    updateSection,
    isSectionActive,
    toggleSectionStatus,
    handleAboutValueAdd,
    handleAboutValueRemove,
    handleAboutValueChange,
  } = usePageProvider();

  const aboutData = aboutSection || {};

  return (
    <>
      <Accordion
        index={4}
        title="About Raysteeds Section & Company Profile"
        subtitle="Brand card, feature images, narrative copy, core values, and brochure download actions."
        icon={Building2Icon}
        isOpen={openAccordion === ABOUT_SECTION}
        onToggle={() => toggleAccordion(ABOUT_SECTION)}
        onEdit={() => setActiveModal(ABOUT_SECTION)}
        isActive={isSectionActive(ABOUT_SECTION)}
        onStatusToggle={() => toggleSectionStatus(ABOUT_SECTION, "About Section")}
      >
        <div className="bg-[#fbfcfd] dark:bg-[#0c102b] rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-xs text-slate-800 dark:text-slate-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-5 flex flex-col gap-3">
              <div className="h-28 sm:h-36 rounded-xl overflow-hidden border border-slate-200/80 dark:border-slate-800 bg-slate-950 shadow-2xs relative flex items-center justify-center">
                {aboutData.brand_title ? (
                  <RenderImage
                    fileKey={aboutData.brand_title}
                    alt="Brand Media Preview"
                    className="w-full h-full object-cover"
                    controls
                    muted
                    playsInline
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center p-3 text-center">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#1b1969] to-[#2d2994] flex items-center justify-center text-amber-400 shadow-xs mb-1.5">
                      <SunIcon size={20} />
                    </div>
                    <span className="text-[11px] font-bold text-slate-400">
                      No Brand Media Uploaded
                    </span>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="h-24 sm:h-28 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 shadow-2xs group relative">
                  <RenderImage
                    fileKey={aboutData.image1}
                    alt="About Main 1"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="h-24 sm:h-28 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 shadow-2xs group relative">
                  <RenderImage
                    fileKey={aboutData.image2}
                    alt="About Main 2"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col items-start gap-2">
              <SectionHeading
                tag_title={aboutData?.tag_title}
                title_dark={aboutData?.title_dark}
                title_light={aboutData?.title_light}
                desc={aboutData?.desc}
                align="left"
                descClassName="font-semibold max-w-xl"
              />

              <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                {(aboutData.values || []).map((val, idx) => {
                  const Icon = VALUE_ICONS[idx % VALUE_ICONS.length];
                  const colorClass = VALUE_COLORS[idx % VALUE_COLORS.length];
                  return (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold border border-slate-200 dark:border-slate-700 shadow-2xs"
                    >
                      <Icon size={13} className={colorClass} />
                      <span>{val}</span>
                    </span>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1.5">
                {aboutData.ctaProfile && (
                  <Button size="xs" variant="blue" leftIcon={<DownloadIcon size={12} />}>
                    {aboutData.ctaProfile}
                  </Button>
                )}
                {aboutData.ctaPortfolio && (
                  <Button size="xs" variant="outline" rightIcon={<ArrowRightIcon size={12} />}>
                    {aboutData.ctaPortfolio}
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </Accordion>

      <Modal
        isOpen={activeModal === ABOUT_SECTION}
        onClose={() => setActiveModal(null)}
        title="Edit About Raysteeds Section"
        subtitle="Modify brand showcase media, headlines, feature images, core values, and CTA buttons."
        icon={Building2Icon}
      >
        <Formik
          initialValues={aboutData}
          onSubmit={(values) => updateSection("aboutSection", values)}
          enableReinitialize
        >
          {({ values, setFieldValue, isSubmitting }) => (
            <Form className="flex-1 flex flex-col justify-between space-y-4">
              <FormikInput
                name="tag_title"
                label="Section Tag Title"
                placeholder="e.g. About Raysteeds Energy"
                isRequired
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <FormikInput
                  name="title_dark"
                  label="Heading Part 1 (Dark Text)"
                  placeholder="e.g. Sustainable energy"
                  isRequired
                />
                <FormikInput
                  name="title_light"
                  label="Heading Part 2 (Amber Highlight)"
                  placeholder="e.g. within reach"
                  isRequired
                />
              </div>

              <FormikInput
                as="textarea"
                rows={3}
                name="desc"
                label="Company Profile Narrative"
                placeholder="Raysteeds Energy Pvt. Ltd. is committed to fighting climate change..."
                isRequired
              />

                {/* Brand Card Media Uploader (compact reduced size) */}
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2">
                  <Label label="Brand Card Showcase Media (Upload Image or Video)" />
                  <MediaCardUploader
                    type="media"
                    label="Brand Showcase Media (Image or Video)"
                    sublabel="PNG, JPG, WebP, or MP4, WebM"
                    value={values.brand_title || ""}
                    isActive={Boolean(values.brand_title)}
                    onUpload={(url) => setFieldValue("brand_title", url)}
                    onRemove={() => setFieldValue("brand_title", "")}
                    aspectRatio="aspect-[16/9]"
                    maxWidth="max-w-xs"
                  />
                </div>

                  {/* Feature Images (compact reduced size) */}
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2">
                    <Label label="About Feature Images (Upload Image Cards)" />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <MediaCardUploader
                          type="image"
                          label="Primary Feature Image"
                          value={values.image1 || ""}
                          isActive={Boolean(values.image1)}
                          onUpload={(url) => setFieldValue("image1", url)}
                          onRemove={() => setFieldValue("image1", "")}
                          aspectRatio="aspect-[16/9]"
                          maxWidth="max-w-xs"
                        />
                        <MediaCardUploader
                          type="image"
                          label="Secondary Innovation Image"
                          value={values.image2 || ""}
                          isActive={Boolean(values.image2)}
                          onUpload={(url) => setFieldValue("image2", url)}
                          onRemove={() => setFieldValue("image2", "")}
                          aspectRatio="aspect-[16/9]"
                          maxWidth="max-w-xs"
                        />
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-3">
                      <div className="flex items-center justify-between">
                        <Label label="Core Values / Trust Pillars" />
                        <Button
                          type="button"
                          variant="ghost"
                          size="xs"
                          leftIcon={<PlusIcon size={12} />}
                          onClick={() => handleAboutValueAdd(setFieldValue, values.values || [])}
                          className="text-amber-500 hover:text-amber-600"
                        >
                          Add Value
                        </Button>
                      </div>

                      <div className="space-y-2">
                        {(values.values || [""]).map((val, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <ShieldIcon size={16} className="text-amber-500 shrink-0" />
                            <Input
                              value={val}
                              onChange={(e) =>
                                handleAboutValueChange(
                                  setFieldValue,
                                  values.values || [],
                                  idx,
                                  e.target.value
                                )
                              }
                              placeholder="e.g. Trust & Integrity"
                              className="!py-1.5 !text-xs font-medium"
                              wrapperClassName="flex-1"
                            />
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              onClick={() =>
                                handleAboutValueRemove(
                                  setFieldValue,
                                  values.values || [],
                                  idx
                                )
                              }
                              className="text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 w-7 h-7 p-0"
                            >
                              <XIcon size={14} />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons Section using Global CtaButtonField (defaults to Type URL) */}
                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-3">
                      <div className="flex items-center justify-between pb-1 border-b border-slate-200/60 dark:border-slate-800">
                        <Label label="Call-To-Action (CTA) Action Buttons" />
                        <span className="text-[11px] font-medium text-slate-400">Choose URL route or PDF document</span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <CtaButtonField
                          label="Primary Button (Button 1)"
                          buttonTextName="ctaProfile"
                          buttonTextPlaceholder="e.g. Download company profile"
                          buttonLinkName="ctaProfileLink"
                          icon={DownloadIcon}
                        />

                        <CtaButtonField
                          label="Secondary Button (Button 2)"
                          buttonTextName="ctaPortfolio"
                          buttonTextPlaceholder="e.g. Download portfolio"
                          buttonLinkName="ctaPortfolioLink"
                          icon={ArrowRightIcon}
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
                        Save Section Changes
                      </Button>
                    </Modal.Footer>
                  </Form>
          )}
                </Formik>
              </Modal>
            </>
          );
};

          export default AboutSection;
