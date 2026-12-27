import { Formik, Form, FieldArray } from "formik";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import Label from "../../../components/label";
import { FormikInput } from "../../../components/input";
import IconSelector, { RenderIcon } from "../../../components/icon-selector";
import MediaCardUploader from "../../../components/media-card-uploader";
import RenderImage from "../../../components/render-image";
import CtaButtonField from "../../../components/cta-button-field";
import { usePageProvider } from "../provider";
import { getInitialOverview } from "../helper";
import {
  Building2Icon,
  CheckIcon,
  PlusIcon,
  Trash2Icon,
  DownloadIcon,
  ArrowRightIcon,
  ImageIcon,
} from "@animateicons/react/lucide";

const isMediaKey = (val) =>
  typeof val === "string" &&
  val.trim() !== "" &&
  (/[/.]/.test(val) || /^(https?:|blob:|data:)/i.test(val));

export default function AboutOverview() {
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

  const overview = aboutData?.overview || {};

  return (
    <>
      <Accordion
        index={3}
        title="Corporate Profile & Scope of Clean Services"
        subtitle="Top showcase media, dual images, narrative copy, core values, services, and CTA buttons."
        icon={Building2Icon}
        isOpen={openAccordion === "about-overview"}
        onToggle={() => toggleAccordion("about-overview")}
        onEdit={() => setActiveModal("about-overview")}
        isActive={isSectionActive("about-overview")}
        onStatusToggle={() => toggleSectionStatus("about-overview", "Corporate Overview")}
      >
        <div className="bg-white dark:bg-[#0c102c] p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            {/* Left Column: Top Media & Dual Showcase */}
            <div className="lg:col-span-6 flex flex-col gap-3">
              <div className="h-32 sm:h-40 rounded-xl overflow-hidden shadow-sm border border-slate-200/90 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 flex items-center justify-center relative">
                {isMediaKey(overview?.company_details?.icon) ? (
                  <RenderImage
                    fileKey={overview?.company_details?.icon}
                    alt={overview?.title_dark || ""}
                    className="w-full h-full object-cover"
                    controls
                    muted
                    playsInline
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center p-3 text-center">
                    <div className="w-9 h-9 rounded-xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center text-amber-500 mb-1.5">
                      <ImageIcon size={18} />
                    </div>
                    <span className="text-[11px] font-semibold text-slate-400">
                      No Top Image or Video Uploaded
                    </span>
                  </div>
                )}
              </div>

              {/* Dual Media Showcase & Floating Experience Badge */}
              <div className="grid grid-cols-2 gap-2.5 relative">
                <div className="h-28 sm:h-32 rounded-xl overflow-hidden shadow-sm border border-slate-200/90 dark:border-slate-800 group relative bg-slate-100 dark:bg-slate-900 media-zoom-container isolate">
                  <RenderImage
                    fileKey={overview?.images?.main}
                    alt={overview?.images?.main_label || ""}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/10 to-transparent pointer-events-none" />
                  {overview?.images?.main_label && (
                    <span className="absolute bottom-2 left-2 text-[10px] font-semibold text-white tracking-wide bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-md border border-white/20 z-10 pointer-events-none">
                      {overview?.images?.main_label}
                    </span>
                  )}
                </div>

                <div className="h-28 sm:h-32 rounded-xl overflow-hidden shadow-sm border border-slate-200/90 dark:border-slate-800 group relative bg-slate-100 dark:bg-slate-900 media-zoom-container isolate">
                  <RenderImage
                    fileKey={overview?.images?.secondary}
                    alt={overview?.images?.secondary_label || ""}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/10 to-transparent pointer-events-none" />
                  {overview?.images?.secondary_label && (
                    <span className="absolute bottom-2 left-2 text-[10px] font-semibold text-white tracking-wide bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-md border border-white/20 z-10 pointer-events-none">
                      {overview?.images?.secondary_label}
                    </span>
                  )}
                </div>

                {(overview?.company_details?.exp_years || overview?.company_details?.exp_title) && (
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-2 border-amber-400 rounded-lg px-2.5 py-1 shadow-lg text-center hidden sm:flex flex-col items-center z-10 min-w-[110px]">
                    {overview?.company_details?.exp_years && (
                      <span className="text-sm sm:text-base font-bold text-[#1b1969] dark:text-amber-400 leading-tight">
                        {overview?.company_details?.exp_years}
                      </span>
                    )}
                    {overview?.company_details?.exp_title && (
                      <span className="text-[9px] font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                        {overview?.company_details?.exp_title}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Narrative, Badges, Services & Actions */}
            <div className="lg:col-span-6 flex flex-col items-start gap-2.5">
              {overview?.tag_title && (
                <span className="inline-flex items-center text-[11px] font-semibold text-amber-600 dark:text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/20">
                  {overview?.tag_title}
                </span>
              )}

              {(overview?.title_dark || overview?.title_light) && (
                <h3 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white tracking-tight">
                  {overview?.title_dark && <span>{overview?.title_dark}</span>}
                  {overview?.title_dark && overview?.title_light && " "}
                  {overview?.title_light && (
                    <span className="text-amber-500">{overview?.title_light}</span>
                  )}
                </h3>
              )}

              {overview?.desc && (
                <p className="text-[13px] font-semibold text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                  {overview?.desc}
                </p>
              )}

              {overview?.commitment && (
                <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200 leading-relaxed italic border-l-2 border-amber-400 pl-2.5 my-0.5">
                  &quot;{overview?.commitment}&quot;
                </p>
              )}

              {(overview?.tag_badge1 || overview?.tag_badge2 || overview?.tag_badge3) && (
                <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                  {overview?.tag_badge1 && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/30 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800/60 text-[11px] font-semibold">
                      <RenderIcon name={overview?.tag_badge1_icon} size={12} className="text-amber-500 shrink-0" />
                      <span>{overview?.tag_badge1}</span>
                    </span>
                  )}
                  {overview?.tag_badge2 && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60 text-[11px] font-semibold">
                      <RenderIcon name={overview?.tag_badge2_icon} size={12} className="text-emerald-500 shrink-0" />
                      <span>{overview?.tag_badge2}</span>
                    </span>
                  )}
                  {overview?.tag_badge3 && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/30 text-blue-800 dark:text-blue-300 border border-blue-200 dark:border-blue-800/60 text-[11px] font-semibold">
                      <RenderIcon name={overview?.tag_badge3_icon} size={12} className="text-blue-500 shrink-0" />
                      <span>{overview?.tag_badge3}</span>
                    </span>
                  )}
                </div>
              )}

              {Array.isArray(overview?.services) && overview.services.length > 0 && (
                <div className="w-full pt-1">
                  {overview?.services_title && (
                    <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 block mb-1.5">
                      {overview?.services_title}
                    </span>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {overview.services.map((srv, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 p-1.5 px-2.5 rounded-lg bg-slate-50 dark:bg-[#121742] border border-slate-200/90 dark:border-slate-800 text-[11px] font-semibold text-slate-700 dark:text-slate-300"
                      >
                        <RenderIcon
                          name={overview?.services_icon}
                          size={13}
                          className="text-emerald-500 shrink-0"
                        />
                        <span className="truncate">{srv}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {(overview?.download_btn_text || overview?.explore_btn_text) && (
                <div className="flex flex-wrap items-center gap-2 pt-1.5">
                  {overview?.download_btn_text && (
                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold bg-[#1b1969] text-white shadow-2xs opacity-95 cursor-default">
                      <RenderIcon name={overview?.download_btn_icon} size={12} />
                      <span>{overview?.download_btn_text}</span>
                    </div>
                  )}
                  {overview?.explore_btn_text && (
                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold bg-gradient-to-r from-orange-500 via-amber-500 to-[#ffbe18] text-white shadow-2xs opacity-95 cursor-default">
                      <span>{overview?.explore_btn_text}</span>
                      <RenderIcon name={overview?.explore_btn_icon} size={12} />
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </Accordion>

      <Modal
        isOpen={activeModal === "about-overview"}
        onClose={() => setActiveModal(null)}
        title="Edit Corporate Profile & Services"
        subtitle="Organized by page layout (Left Column Media, Right Column Content, Services & Buttons)."
        icon={Building2Icon}
        maxWidth="max-w-5xl"
      >
        <Formik
          initialValues={getInitialOverview(overview)}
          enableReinitialize
          onSubmit={(values) => updateSection("overview", values)}
        >
          {({ values, setFieldValue, isSubmitting }) => (
            <Form className="space-y-4">
              {/* Section 1: Left Top Media Card */}
              <Modal.Section
                title="Left Top — Showcase Media"
                description="Displayed at the top-left above the dual showcase cards."
                badge="Left Top"
              >
                <MediaCardUploader
                  type="media"
                  value={values.company_details?.icon || ""}
                  isActive={Boolean(values.company_details?.icon)}
                  onUpload={(key) => setFieldValue("company_details.icon", key)}
                  onRemove={() => setFieldValue("company_details.icon", "")}
                  label="Top Showcase Media (Image or Video)"
                  sublabel="PNG, JPG, WebP or MP4, WebM"
                  aspectRatio="aspect-[16/9]"
                  maxWidth="max-w-sm"
                />
              </Modal.Section>

              {/* Section 2: Left Bottom Dual Showcase Media & Floating Center Badge */}
              <Modal.Section
                title="Left Bottom — Dual Showcase Media & Floating Experience Badge"
                description="Two side-by-side image/video cards with the experience badge centered between them."
                badge="Left Bottom"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2.5 p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                    <FormikInput
                      name="images.main_label"
                      label="Left Card Floating Label"
                      placeholder="e.g. Solar Infrastructure"
                    />
                    <MediaCardUploader
                      type="media"
                      value={values.images?.main || ""}
                      isActive={Boolean(values.images?.main)}
                      onUpload={(key) => setFieldValue("images.main", key)}
                      onRemove={() => setFieldValue("images.main", "")}
                      label="Left Showcase Media"
                      sublabel="Image (PNG, JPG, WebP) or Video (MP4, WebM)"
                      maxWidth="max-w-full"
                    />
                  </div>

                  <div className="space-y-2.5 p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                    <FormikInput
                      name="images.secondary_label"
                      label="Right Card Floating Label"
                      placeholder="e.g. Clean & Green Future"
                    />
                    <MediaCardUploader
                      type="media"
                      value={values.images?.secondary || ""}
                      isActive={Boolean(values.images?.secondary)}
                      onUpload={(key) => setFieldValue("images.secondary", key)}
                      onRemove={() => setFieldValue("images.secondary", "")}
                      label="Right Showcase Media"
                      sublabel="Image (PNG, JPG, WebP) or Video (MP4, WebM)"
                      maxWidth="max-w-full"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <FormikInput
                    name="company_details.exp_years"
                    label="Center Floating Badge — Years"
                    placeholder="e.g. 8+ Years"
                  />
                  <FormikInput
                    name="company_details.exp_title"
                    label="Center Floating Badge — Subtitle"
                    placeholder="e.g. Turnkey EPC Excellence"
                  />
                </div>
              </Modal.Section>

              {/* Section 3: Right Column Heading, Description & Quote */}
              <Modal.Section
                title="Right Column — Heading, Description & Commitment Quote"
                description="Main editorial heading, paragraph overview, and italic highlighted quote."
                badge="Right Top"
              >
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <FormikInput
                    name="tag_title"
                    label="Section Pill Tag"
                    placeholder="e.g. Who We Are & What We Do"
                    required
                  />
                  <FormikInput
                    name="title_dark"
                    label="Heading (Dark Part)"
                    placeholder="e.g. Delivering Excellence for a"
                    required
                  />
                  <FormikInput
                    name="title_light"
                    label="Heading (Amber Highlight)"
                    placeholder="e.g. Sustainable Future"
                    required
                  />
                </div>

                <FormikInput
                  as="textarea"
                  rows={3}
                  name="desc"
                  label="Company Narrative Overview"
                  required
                />

                <FormikInput
                  as="textarea"
                  rows={2}
                  name="commitment"
                  label="Social & Quality Commitment Quote (Italic Left-Bordered)"
                />
              </Modal.Section>

              {/* Section 4: Right Column 3 Highlight Value Pills */}
              <Modal.Section
                title="Right Column — 3 Core Value Highlight Pills"
                description="Shown as colored pill badges below the commitment quote."
                badge="3 Badges"
              >
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="space-y-2 p-2.5 bg-white dark:bg-slate-800/90 rounded-xl border border-slate-200 dark:border-slate-700">
                    <FormikInput
                      name="tag_badge1"
                      label="Badge 1 (Amber)"
                      placeholder="e.g. Core Value: Trust & Truth"
                    />
                    <IconSelector name="tag_badge1_icon" label="Badge Icon" />
                  </div>
                  <div className="space-y-2 p-2.5 bg-white dark:bg-slate-800/90 rounded-xl border border-slate-200 dark:border-slate-700">
                    <FormikInput
                      name="tag_badge2"
                      label="Badge 2 (Emerald)"
                      placeholder="e.g. 100% Turnkey EPC"
                    />
                    <IconSelector name="tag_badge2_icon" label="Badge Icon" />
                  </div>
                  <div className="space-y-2 p-2.5 bg-white dark:bg-slate-800/90 rounded-xl border border-slate-200 dark:border-slate-700">
                    <FormikInput
                      name="tag_badge3"
                      label="Badge 3 (Blue)"
                      placeholder="e.g. Zero Carbon Mission"
                    />
                    <IconSelector name="tag_badge3_icon" label="Badge Icon" />
                  </div>
                </div>
              </Modal.Section>

              {/* Section 5: Right Column Key Clean Energy Verticals (Services) */}
              <Modal.Section
                title="Right Column — Key Clean Energy Verticals (Services Grid)"
                description="Shown in a 2-column checklist above the action buttons."
                badge="Services"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <FormikInput
                    name="services_title"
                    label="Services Block Heading"
                    placeholder="e.g. Key Clean Energy Verticals"
                  />
                  <IconSelector
                    name="services_icon"
                    label="Shared Service Item Icon"
                  />
                </div>

                <FieldArray name="services">
                  {({ push, remove }) => (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label
                          label={`Service Verticals Offered (${(values.services || []).length})`}
                        />
                        <Button
                          type="button"
                          variant="outline"
                          size="xs"
                          leftIcon={<PlusIcon size={12} />}
                          onClick={() => push("")}
                        >
                          Add Service
                        </Button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
                        {(values.services || []).map((_, idx) => (
                          <div key={idx} className="flex items-center gap-1.5">
                            <div className="flex-1">
                              <FormikInput
                                name={`services.${idx}`}
                                placeholder="e.g. Ground-Mount Utility Scale Solar Plants"
                              />
                            </div>
                            <button
                              type="button"
                              onClick={() => remove(idx)}
                              className="p-2 rounded-lg text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer shrink-0"
                              title="Remove Service"
                            >
                              <Trash2Icon size={14} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </FieldArray>
              </Modal.Section>

              {/* Section 6: Right Column Action Buttons */}
              <Modal.Section
                title="Right Column — Action Buttons (CTA)"
                description="Configure button text, icon (on the right of button text), and target URL or PDF file."
                badge="Buttons"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <CtaButtonField
                    label="Button 1 (Primary Action — Blue)"
                    buttonTextName="download_btn_text"
                    buttonTextPlaceholder="e.g. Download Company Profile"
                    buttonLinkName="download_pdf_file"
                    buttonIconName="download_btn_icon"
                    buttonIconLabel="Button 1 Icon"
                    icon={DownloadIcon}
                    defaultMode="pdf"
                  />

                  <CtaButtonField
                    label="Button 2 (Secondary Action — Solar)"
                    buttonTextName="explore_btn_text"
                    buttonTextPlaceholder="e.g. Explore Solar Projects"
                    buttonLinkName="explore_btn_link"
                    buttonIconName="explore_btn_icon"
                    buttonIconLabel="Button 2 Icon"
                    icon={ArrowRightIcon}
                    defaultMode="url"
                  />
                </div>
              </Modal.Section>

              <Modal.Footer>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setActiveModal(null)}
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  type="submit"
                  leftIcon={<CheckIcon size={14} />}
                  disabled={isSubmitting}
                >
                  Save Overview Changes
                </Button>
              </Modal.Footer>
            </Form>
          )}
        </Formik>
      </Modal>
    </>
  );
}
