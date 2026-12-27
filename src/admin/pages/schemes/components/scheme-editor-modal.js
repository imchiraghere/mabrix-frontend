import { useEffect, useRef, useState } from "react";
import { Formik, Form, FieldArray, getIn } from "formik";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import Label from "../../../components/label";
import ToggleSwitch from "../../../components/toggle";
import { FormikInput } from "../../../components/input";
import MediaCardUploader from "../../../components/media-card-uploader";
import { IconSelector } from "../../../components/icon-selector";
import { slugify } from "../../../hooks/use-slugify";
import { toaster } from "../../../components/alert";
import { usePageProvider } from "../provider";
import { SCHEME_EDITOR_TABS } from "../helper";
import {
  ShieldCheckIcon,
  SparklesIcon,
  CheckIcon,
  FileTextIcon,
  ListOrderedIcon,
  LayersIcon,
  CircleQuestionMarkIcon,
  SearchIcon,
  PlusIcon,
  Trash2Icon,
} from "@animateicons/react/lucide";

const TAB_ICONS = {
  ShieldCheckIcon,
  SparklesIcon,
  CheckIcon,
  FileTextIcon,
  ListOrderedIcon,
  LayersIcon,
  CircleQuestionMarkIcon,
  SearchIcon,
};

function SectionBlock({ title, subtitle, badge, children }) {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0c102c] p-4 sm:p-5 space-y-4 shadow-2xs">
      {(title || subtitle || badge) && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
          <div>
            {title && (
              <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white tracking-tight">
                {title}
              </h4>
            )}
            {subtitle && (
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                {subtitle}
              </p>
            )}
          </div>
          {badge && (
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/25 self-start sm:self-center shrink-0">
              {badge}
            </span>
          )}
        </div>
      )}
      {children}
    </div>
  );
}

function SectionHeadingFields({
  prefix,
  title = "1. Section Heading",
  subtitle = "Customize the section tag, dual-tone heading, and subtitle.",
  tagPlaceholder = "e.g. Tag badge",
  darkPlaceholder = "e.g. Section Title",
  lightPlaceholder = "e.g. Highlight",
  descPlaceholder = "Section subtitle...",
  includeDesc = true,
}) {
  return (
    <SectionBlock title={title} subtitle={subtitle}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <FormikInput
          name={`${prefix}.tag_title`}
          label="Section Tag Badge"
          placeholder={tagPlaceholder}
        />
        <FormikInput
          name={`${prefix}.title_dark`}
          label="Heading (Dark)"
          placeholder={darkPlaceholder}
        />
        <FormikInput
          name={`${prefix}.title_light`}
          label="Heading (Highlight)"
          placeholder={lightPlaceholder}
        />
      </div>
      {includeDesc && (
        <FormikInput
          as="textarea"
          rows={2}
          name={`${prefix}.desc`}
          label="Section Description"
          placeholder={descPlaceholder}
        />
      )}
    </SectionBlock>
  );
}

export default function SchemeEditorModal() {
  const {
    activeModal,
    handleCloseEditor,
    activeSchemeTab,
    setActiveSchemeTab,
    currentScheme,
    isEditing,
    handleSaveScheme,
    isSaving,
  } = usePageProvider();

  const tabButtonRefs = useRef({});
  const panelBodyRef = useRef(null);
  const [isSlugAutoSync, setIsSlugAutoSync] = useState(true);

  useEffect(() => {
    if (activeModal !== "scheme-editor") return;
    setIsSlugAutoSync(!isEditing || !currentScheme?.slug_url);
  }, [activeModal, isEditing, currentScheme?.id, currentScheme?.slug_url]);

  useEffect(() => {
    if (activeModal !== "scheme-editor") return;
    const activeBtn = tabButtonRefs.current[activeSchemeTab];
    if (activeBtn && typeof activeBtn.scrollIntoView === "function") {
      activeBtn.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    }
    if (panelBodyRef.current) {
      panelBodyRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [activeSchemeTab, activeModal]);

  if (activeModal !== "scheme-editor") return null;

  return (
    <Modal
      isOpen={activeModal === "scheme-editor"}
      onClose={handleCloseEditor}
      title={
        isEditing
          ? `Edit Industry: ${currentScheme?.title || "Industry"}`
          : "Add New Industry / Solution"
      }
      subtitle="Tabs follow the exact Scheme Detail Page order (Banner → Overview → Eligibility → Documents → Steps → Benefits → Highlights → FAQs → SEO)."
      icon={ShieldCheckIcon}
      maxWidth="max-w-[96vw] sm:max-w-[90rem]"
      bodyClassName="flex flex-col overflow-hidden"
    >
      <Formik
        initialValues={currentScheme || {}}
        enableReinitialize
        onSubmit={(formValues) => {
          const titleText = String(formValues.title || "").trim();
          const slug = slugify(formValues.slug_url || titleText || "industry");
          if (!titleText) {
            setActiveSchemeTab("hero");
            toaster.error("Scheme full name is required.");
            return;
          }
          if (!slug) {
            setActiveSchemeTab("hero");
            toaster.error("Valid URL slug is required.");
            return;
          }

          const bg_img =
            formValues.bg_img || formValues.bgImage || formValues.bannerImage || "";

          const metaTitle = formValues.seo?.meta_title || formValues.seo?.title || "";
          const metaDesc = formValues.seo?.meta_description || formValues.seo?.description || "";
          const metaKeywords = formValues.seo?.meta_keywords || formValues.seo?.keywords || "";

          handleSaveScheme({
            ...formValues,
            slug_url: slug,
            bg_img,
            bgImage: bg_img,
            bannerImage: formValues.bannerImage || bg_img,
            seo: {
              ...formValues.seo,
              meta_title: metaTitle,
              title: metaTitle,
              meta_description: metaDesc,
              description: metaDesc,
              meta_keywords: metaKeywords,
              keywords: metaKeywords,
            },
            faq: {
              tag_title: formValues.faq?.tag_title || "",
              title_dark: formValues.faq?.title_dark || "",
              title_light: formValues.faq?.title_light || "",
              desc: formValues.faq?.desc || "",
            },
          });
        }}
      >
        {({ values, setFieldValue }) => (
          <Form className="flex flex-col flex-1 min-h-0">
            {/* Simple Horizontal Tabs (No Accordions) */}
            <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3 mb-4 overflow-x-auto no-scrollbar shrink-0">
              {SCHEME_EDITOR_TABS.map((tab) => {
                const Icon = TAB_ICONS[tab.iconKey] || ShieldCheckIcon;
                const isActive = activeSchemeTab === tab.id;
                const tabArr = tab.countKey ? getIn(values, tab.countKey) : null;
                const count = Array.isArray(tabArr) ? tabArr.length : null;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabButtonRefs.current[tab.id] = el;
                    }}
                    type="button"
                    onClick={() => setActiveSchemeTab(tab.id)}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap border ${isActive
                      ? "bg-amber-500 text-slate-950 border-amber-500 shadow-sm"
                      : "bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 border-transparent hover:bg-slate-200 dark:hover:bg-slate-700"
                      }`}
                  >
                    <Icon size={13} />
                    <span>{tab.title}</span>
                    {count !== null && (
                      <span
                        className={`px-1.5 py-0.5 rounded-full text-[10px] font-extrabold ${isActive
                          ? "bg-slate-950/15 text-slate-950"
                          : "bg-white/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-300"
                          }`}
                      >
                        {count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Active Tab Body */}
            <div ref={panelBodyRef} className="flex-1 overflow-y-auto pr-1 space-y-4">
              {/* TAB 1: Hero Banner & Card Info */}
              {activeSchemeTab === "hero" && (
                <>
                  <SectionBlock
                    title="1. Scheme Identity & URL Slug"
                    subtitle="Controls the page title, URL path (/schemes/:slug), badges, and publication state."
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
                      <div className="lg:col-span-4">
                        <FormikInput
                          name="title"
                          label="Scheme Full Name"
                          placeholder="e.g. E-commerce & Retail"
                          required
                          onChange={(e) => {
                            if (isSlugAutoSync) {
                              setFieldValue("slug_url", slugify(e.target.value));
                            }
                          }}
                        />
                      </div>
                      <div className="lg:col-span-5">
                        <FormikInput
                          name="slug_url"
                          label="URL Slug (/schemes/:slug)"
                          placeholder="e.g. pm-suryaghar-muft-bijli-yojana"
                          required
                          onChange={(e) => {
                            const cleaned = slugify(e.target.value);
                            setIsSlugAutoSync(!e.target.value.trim());
                            setFieldValue("slug_url", cleaned);
                          }}
                        />
                      </div>
                      <div className="lg:col-span-3 flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40">
                        <div>
                          <p className="text-xs font-bold text-slate-800 dark:text-slate-100">
                            Publish Status
                          </p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            {values.status === "Draft"
                              ? "Hidden from website"
                              : "Published on website"}
                          </p>
                        </div>
                        <ToggleSwitch
                          enabled={values.status !== "Draft"}
                          label={values.status === "Draft" ? "Draft" : "Published"}
                          onChange={(val) => setFieldValue("status", val ? "Published" : "Draft")}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <FormikInput
                        name="badge"
                        label="Authority Tag Badge"
                        placeholder="e.g. Growth Vertical"
                      />
                      <FormikInput
                        name="subsidyHighlight"
                        label="Key Highlight Tag"
                        placeholder="e.g. High-ROI Campaigns"
                      />
                      <FormikInput
                        name="targetAudience"
                        label="Target Beneficiaries"
                        placeholder="e.g. Residential Homeowners"
                      />
                    </div>
                  </SectionBlock>

                  <SectionBlock
                    title="2. Detail Page Hero Banner & Card Summary"
                    subtitle="Displayed at the top banner of /schemes/:slug and on listing cards."
                  >
                    <div className="flex flex-col sm:flex-row gap-3 items-start">
                      <IconSelector
                        compact
                        allowImage
                        name="tag_icon"
                        label="Tag Icon"
                        placeholder="Select icon"
                        wrapperClassName="shrink-0"
                      />
                      <FormikInput
                        name="tag_title"
                        label="Detail Banner Tag"
                        placeholder="e.g. Industry Solution"
                        wrapperClassName="w-full sm:flex-1"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormikInput
                        name="title_dark"
                        label="Hero Heading (Primary Dark)"
                        placeholder="e.g. E-commerce"
                      />
                      <FormikInput
                        name="title_light"
                        label="Hero Heading (Amber Highlight)"
                        placeholder="e.g. Muft Bijli Yojana"
                      />
                    </div>

                    <FormikInput
                      as="textarea"
                      rows={2}
                      name="desc"
                      label="Detail Banner Description"
                      placeholder="Short line shown under the banner heading..."
                    />

                    <FormikInput
                      as="textarea"
                      rows={2}
                      name="shortDesc"
                      label="Catalog Card Short Summary"
                      placeholder="Brief overview shown on the /schemes listing card..."
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormikInput
                        name="card_cta_text"
                        label="Card Bottom Button Text"
                        placeholder="e.g. Explore Scheme Details"
                      />
                      <IconSelector
                        name="card_cta_icon"
                        label="Card Bottom Button Icon"
                        placeholder="Select arrow/button icon (optional)"
                      />
                    </div>
                  </SectionBlock>

                  <SectionBlock
                    title="3. Scheme Photos"
                    subtitle="Listing thumbnail and detail hero banner background."
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <Label text="Catalog Card Media (Image or Video)" />
                        <MediaCardUploader
                          type="media"
                          value={values.cardImage}
                          onUpload={(url) => setFieldValue("cardImage", url)}
                          onRemove={() => setFieldValue("cardImage", "")}
                          label="Listing Card Thumbnail"
                        />
                      </div>
                      <div>
                        <Label text="Detail Hero Banner Media (Image or Video)" />
                        <MediaCardUploader
                          type="media"
                          value={values.bg_img || values.bgImage || values.bannerImage}
                          onUpload={(url) => {
                            setFieldValue("bg_img", url);
                            setFieldValue("bgImage", url);
                            setFieldValue("bannerImage", url);
                          }}
                          onRemove={() => {
                            setFieldValue("bg_img", "");
                            setFieldValue("bgImage", "");
                            setFieldValue("bannerImage", "");
                          }}
                          label="Detail Hero Banner"
                        />
                      </div>
                    </div>
                  </SectionBlock>
                </>
              )}

              {/* TAB 2: Overview & Live Portal Stats */}
              {activeSchemeTab === "overview" && (
                <>
                  <SectionHeadingFields
                    prefix="overview"
                    title="1. Overview Heading"
                    subtitle="Section tag badge and dual-tone heading in SchemeOverview."
                    tagPlaceholder="e.g. About The Scheme"
                    darkPlaceholder="e.g. National Rooftop Solar"
                    lightPlaceholder="e.g. Subsidy Program"
                    includeDesc={false}
                  />

                  <SectionBlock
                    title="2. Overview Narrative, Portal Button & Image"
                    subtitle="Narrative paragraphs, portal link, and featured overview card."
                  >
                    <FormikInput
                      as="textarea"
                      rows={4}
                      name="overview.description"
                      label="Overview Description (separate paragraphs with blank line)"
                      placeholder="Detailed scheme overview..."
                    />

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <FormikInput
                        name="overview.portalLink.text"
                        label="Official Portal Button Text"
                        placeholder="e.g. Visit National Portal"
                      />
                      <FormikInput
                        name="overview.portalLink.url"
                        label="Official Portal URL"
                        placeholder="e.g. https://pmsuryaghar.gov.in/"
                      />
                      <FormikInput
                        name="overview.apply_text"
                        label="Apply Button Text"
                        placeholder="e.g. Apply via Raysteeds"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100 dark:border-slate-800 items-start">
                      <div>
                        <Label text="Overview Featured Photo" />
                        <MediaCardUploader
                          type="image"
                          value={values.overview?.image}
                          onUpload={(url) => setFieldValue("overview.image", url)}
                          onRemove={() => setFieldValue("overview.image", "")}
                          label="Overview Photo"
                        />
                      </div>
                      <FormikInput
                        name="overview.image_label"
                        label="Overview Image Overlay Label"
                        placeholder="e.g. MNRE / State Approved Implementation"
                      />
                    </div>
                  </SectionBlock>

                  <SectionBlock
                    title="3. Live Portal Stats Cards"
                    subtitle="Stat cards displayed under the overview photo."
                  >
                    <FieldArray name="overview.stats">
                      {({ push, remove }) => (
                        <div className="space-y-3">
                          {(values.overview?.stats || []).map((_, idx) => (
                            <div
                              key={idx}
                              className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 space-y-2.5"
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-bold text-slate-900 dark:text-white">
                                  Stat Card #{idx + 1}
                                </span>
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="xs"
                                  className="!text-red-700 dark:!text-red-400 font-bold"
                                  onClick={() => remove(idx)}
                                >
                                  <Trash2Icon size={13} />
                                </Button>
                              </div>
                              <div className="flex flex-col sm:flex-row gap-3 items-start">
                                <IconSelector
                                  compact
                                  allowImage
                                  name={`overview.stats[${idx}].icon`}
                                  label="Icon"
                                  placeholder="Select icon"
                                  wrapperClassName="shrink-0"
                                />
                                <FormikInput
                                  name={`overview.stats[${idx}].value`}
                                  label="Stat Value"
                                  placeholder="e.g. ₹78,000"
                                  wrapperClassName="w-full sm:w-48"
                                />
                                <FormikInput
                                  name={`overview.stats[${idx}].label`}
                                  label="Stat Label"
                                  placeholder="e.g. Max Central Subsidy"
                                  wrapperClassName="w-full sm:flex-1"
                                />
                              </div>
                            </div>
                          ))}
                          <Button
                            type="button"
                            variant="outline"
                            size="xs"
                            className="font-bold text-amber-700 dark:text-amber-400"
                            onClick={() => push({ icon: "SparklesIcon", value: "", label: "" })}
                            leftIcon={<PlusIcon size={12} />}
                          >
                            Add Stat Card
                          </Button>
                        </div>
                      )}
                    </FieldArray>
                  </SectionBlock>
                </>
              )}

              {/* TAB 3: Beneficiary Eligibility */}
              {activeSchemeTab === "eligibility" && (
                <>
                  <SectionHeadingFields
                    prefix="eligibility"
                    title="1. Eligibility Section Heading"
                    subtitle="Tag badge and dual-tone heading for SchemeEligibility."
                    tagPlaceholder="e.g. Eligibility Criteria"
                    darkPlaceholder="e.g. Who Can"
                    lightPlaceholder="e.g. Apply?"
                    includeDesc={false}
                  />

                  <SectionBlock
                    title="2. Eligibility Media & Verification Card"
                    subtitle="Left photo and overlay verification badge card."
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
                      <div>
                        <Label text="Eligibility Section Photo" />
                        <MediaCardUploader
                          type="image"
                          value={values.eligibility?.image}
                          onUpload={(url) => setFieldValue("eligibility.image", url)}
                          onRemove={() => setFieldValue("eligibility.image", "")}
                          label="Eligibility Photo"
                        />
                      </div>
                      <div className="space-y-3">
                        <div className="flex flex-col sm:flex-row gap-3 items-start">
                          <IconSelector
                            compact
                            allowImage
                            name="eligibility.card_icon"
                            label="Badge Icon"
                            placeholder="Select icon"
                            wrapperClassName="shrink-0"
                          />
                          <FormikInput
                            name="eligibility.card_title"
                            label="Overlay Card Title"
                            placeholder="e.g. 100% Verified Eligibility"
                            wrapperClassName="w-full sm:flex-1"
                          />
                        </div>
                        <FormikInput
                          as="textarea"
                          rows={2}
                          name="eligibility.card_desc"
                          label="Overlay Card Description"
                          placeholder="e.g. Free pre-screening by Raysteeds solar team"
                        />
                      </div>
                    </div>
                  </SectionBlock>

                  <SectionBlock
                    title="3. Eligibility Intro Paragraphs"
                    subtitle="Short narrative paragraphs displayed above the checklist."
                  >
                    <FieldArray name="eligibility.paragraphs">
                      {({ push, remove }) => (
                        <div className="space-y-2.5">
                          {(values.eligibility?.paragraphs || []).map((_, idx) => (
                            <div key={idx} className="flex items-start gap-2.5">
                              <FormikInput
                                as="textarea"
                                rows={2}
                                name={`eligibility.paragraphs[${idx}]`}
                                placeholder={`Paragraph #${idx + 1}`}
                                wrapperClassName="flex-1"
                              />
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                className="!text-red-700 dark:!text-red-400 font-bold mt-1"
                                onClick={() => remove(idx)}
                              >
                                <Trash2Icon size={14} />
                              </Button>
                            </div>
                          ))}
                          <Button
                            type="button"
                            variant="outline"
                            size="xs"
                            className="font-bold text-amber-700 dark:text-amber-400"
                            onClick={() => push("")}
                            leftIcon={<PlusIcon size={12} />}
                          >
                            Add Paragraph
                          </Button>
                        </div>
                      )}
                    </FieldArray>
                  </SectionBlock>

                  <SectionBlock
                    title="4. Eligibility Checklist Items"
                    subtitle="Checklist cards displayed in a 2-column grid."
                  >
                    <FieldArray name="eligibility.checklist">
                      {({ push, remove }) => (
                        <div className="space-y-2.5">
                          {(values.eligibility?.checklist || []).map((_, idx) => (
                            <div
                              key={idx}
                              className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 flex flex-col sm:flex-row gap-3 items-start sm:items-end"
                            >
                              <IconSelector
                                compact
                                allowImage
                                name={`eligibility.checklist[${idx}].icon`}
                                label="Icon"
                                placeholder="Select icon"
                                wrapperClassName="shrink-0"
                              />
                              <FormikInput
                                name={`eligibility.checklist[${idx}].text`}
                                label={`Requirement #${idx + 1}`}
                                placeholder="e.g. Must be an Indian citizen with valid electricity connection"
                                wrapperClassName="w-full sm:flex-1"
                              />
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                className="!text-red-700 dark:!text-red-400 font-bold shrink-0"
                                onClick={() => remove(idx)}
                              >
                                <Trash2Icon size={14} />
                              </Button>
                            </div>
                          ))}
                          <Button
                            type="button"
                            variant="outline"
                            size="xs"
                            className="font-bold text-amber-700 dark:text-amber-400"
                            onClick={() => push({ icon: "CircleCheckIcon", text: "" })}
                            leftIcon={<PlusIcon size={12} />}
                          >
                            Add Eligibility Point
                          </Button>
                        </div>
                      )}
                    </FieldArray>
                  </SectionBlock>
                </>
              )}

              {/* TAB 4: Required Documents */}
              {activeSchemeTab === "documents" && (
                <>
                  <SectionHeadingFields
                    prefix="documents"
                    title="1. Documents Section Heading"
                    subtitle="Tag badge, dual-tone heading, and subtitle for SchemeDocuments."
                    tagPlaceholder="e.g. Document Checklist"
                    darkPlaceholder="e.g. Required"
                    lightPlaceholder="e.g. Documents"
                    descPlaceholder="Documents needed to apply and claim subsidy..."
                  />

                  <SectionBlock
                    title="2. Required Document Cards"
                    subtitle="Icon, title, and description for each required document."
                  >
                    <FieldArray name="documents.items">
                      {({ push, remove }) => (
                        <div className="space-y-3">
                          {(values.documents?.items || []).map((_, idx) => (
                            <div
                              key={idx}
                              className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 space-y-2.5"
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-bold text-slate-900 dark:text-white">
                                  Document #{idx + 1}
                                </span>
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="xs"
                                  className="!text-red-700 dark:!text-red-400 font-bold"
                                  onClick={() => remove(idx)}
                                >
                                  <Trash2Icon size={13} />
                                </Button>
                              </div>
                              <div className="flex flex-col sm:flex-row gap-3 items-start">
                                <IconSelector
                                  compact
                                  allowImage
                                  name={`documents.items[${idx}].icon`}
                                  label="Icon"
                                  placeholder="Select icon"
                                  wrapperClassName="shrink-0"
                                />
                                <FormikInput
                                  name={`documents.items[${idx}].title`}
                                  label="Document Title"
                                  placeholder="e.g. Latest Electricity Bill"
                                  wrapperClassName="w-full sm:flex-1"
                                />
                                <FormikInput
                                  name={`documents.items[${idx}].desc`}
                                  label="Details"
                                  placeholder="e.g. Showing consumer number and sanctioned load"
                                  wrapperClassName="w-full sm:flex-[1.35]"
                                />
                              </div>
                            </div>
                          ))}
                          <Button
                            type="button"
                            variant="outline"
                            size="xs"
                            className="font-bold text-amber-700 dark:text-amber-400"
                            onClick={() => push({ icon: "FileTextIcon", title: "", desc: "" })}
                            leftIcon={<PlusIcon size={12} />}
                          >
                            Add Required Document
                          </Button>
                        </div>
                      )}
                    </FieldArray>
                  </SectionBlock>

                  <SectionBlock
                    title="3. Document Help Banner CTA"
                    subtitle="Bottom callout banner below the document cards."
                  >
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <FormikInput
                        name="documents.cta.title"
                        label="Banner Title"
                        placeholder="e.g. Need Help Verifying Documents?"
                      />
                      <FormikInput
                        name="documents.cta.btn_text"
                        label="Button Text"
                        placeholder="e.g. Get Document Help"
                      />
                      <FormikInput
                        name="documents.cta.btn_link"
                        label="Button Link"
                        placeholder="e.g. #scheme-inquiry"
                      />
                    </div>
                    <FormikInput
                      as="textarea"
                      rows={2}
                      name="documents.cta.desc"
                      label="Banner Description"
                      placeholder="e.g. Raysteeds specialists provide free pre-screening to eliminate portal delays."
                    />
                  </SectionBlock>
                </>
              )}

              {/* TAB 5: Application Roadmap */}
              {activeSchemeTab === "roadmap" && (
                <>
                  <SectionHeadingFields
                    prefix="process"
                    title="1. Application Roadmap Heading"
                    subtitle="Tag badge, dual-tone heading, and subtitle for SchemeProcess."
                    tagPlaceholder="e.g. Application Roadmap"
                    darkPlaceholder="e.g. Step-by-Step"
                    lightPlaceholder="e.g. Application Process"
                    descPlaceholder="How to apply and receive direct subsidy..."
                  />

                  <SectionBlock
                    title="2. Application Step Cards"
                    subtitle="Step number, title, stage badge, image, and explanation."
                  >
                    <FieldArray name="process.steps">
                      {({ push, remove }) => (
                        <div className="space-y-3">
                          {(values.process?.steps || []).map((_, idx) => (
                            <div
                              key={idx}
                              className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 space-y-3"
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-bold text-slate-900 dark:text-white">
                                  Step #{idx + 1}
                                </span>
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="xs"
                                  className="!text-red-700 dark:!text-red-400 font-bold"
                                  onClick={() => remove(idx)}
                                >
                                  <Trash2Icon size={13} />
                                </Button>
                              </div>
                              <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                                <div className="md:col-span-2">
                                  <FormikInput
                                    name={`process.steps[${idx}].number`}
                                    label="Step No."
                                    placeholder="01"
                                  />
                                </div>
                                <div className="md:col-span-5">
                                  <FormikInput
                                    name={`process.steps[${idx}].title`}
                                    label="Step Title"
                                    placeholder="e.g. Register on National Portal"
                                  />
                                </div>
                                <div className="md:col-span-3">
                                  <FormikInput
                                    name={`process.steps[${idx}].tag`}
                                    label="Stage Badge"
                                    placeholder="e.g. Turnkey Support"
                                  />
                                </div>
                                <div className="md:col-span-2">
                                  <FormikInput
                                    name={`process.steps[${idx}].cta_text`}
                                    label="Link Label"
                                    placeholder="Explore"
                                  />
                                </div>
                              </div>
                              <FormikInput
                                as="textarea"
                                rows={2}
                                name={`process.steps[${idx}].desc`}
                                label="Step Description"
                                placeholder="Detailed explanation of this application stage..."
                              />
                              <div className="max-w-xs">
                                <Label text="Step Card Image (Optional)" />
                                <MediaCardUploader
                                  type="image"
                                  value={values.process?.steps?.[idx]?.img}
                                  onUpload={(url) => setFieldValue(`process.steps[${idx}].img`, url)}
                                  onRemove={() => setFieldValue(`process.steps[${idx}].img`, "")}
                                  label="Step Image"
                                />
                              </div>
                            </div>
                          ))}
                          <Button
                            type="button"
                            variant="outline"
                            size="xs"
                            className="font-bold text-amber-700 dark:text-amber-400"
                            onClick={() =>
                              push({
                                number: `0${(values.process?.steps?.length || 0) + 1}`,
                                title: "",
                                desc: "",
                                tag: "Turnkey Support",
                                cta_text: "Explore",
                                img: "",
                              })
                            }
                            leftIcon={<PlusIcon size={12} />}
                          >
                            Add Application Step
                          </Button>
                        </div>
                      )}
                    </FieldArray>
                  </SectionBlock>

                  <SectionBlock
                    title="3. Turnkey Support Banner CTA"
                    subtitle="Dark gradient CTA banner below the application steps."
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormikInput
                        name="process.cta.badge"
                        label="Banner Badge"
                        placeholder="e.g. Direct Subsidy"
                      />
                      <FormikInput
                        name="process.cta.title"
                        label="Banner Title"
                        placeholder="e.g. 100% Turnkey Support from Application to Commissioning"
                      />
                    </div>
                    <FormikInput
                      as="textarea"
                      rows={2}
                      name="process.cta.desc"
                      label="Banner Description"
                      placeholder="Our certified engineering team handles portal uploads, DISCOM approvals..."
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormikInput
                        name="process.cta.btn_text"
                        label="Button Text"
                        placeholder="e.g. Apply with Raysteeds"
                      />
                      <FormikInput
                        name="process.cta.btn_link"
                        label="Button Link"
                        placeholder="e.g. #scheme-inquiry"
                      />
                    </div>
                  </SectionBlock>
                </>
              )}

              {/* TAB 6: Scheme Benefits */}
              {activeSchemeTab === "benefits" && (
                <>
                  <SectionHeadingFields
                    prefix="benefits"
                    title="1. Benefits Section Heading"
                    subtitle="Tag badge, dual-tone heading, and subtitle for SchemeBenefits."
                    tagPlaceholder="e.g. Scheme Advantages"
                    darkPlaceholder="e.g. Key Financial &"
                    lightPlaceholder="e.g. Solar Benefits"
                    descPlaceholder="Direct subsidy, net metering, and long-term savings..."
                  />

                  <SectionBlock
                    title="2. Slider Labels"
                    subtitle="Labels displayed inside the interactive benefits showcase."
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                      <FormikInput
                        name="benefits.advantage_label"
                        label="Counter Label"
                        placeholder="e.g. Advantage"
                      />
                      <FormikInput
                        name="benefits.next_label"
                        label="Next Card Label"
                        placeholder="e.g. Next Advantage"
                      />
                      <FormikInput
                        name="benefits.upcoming_label"
                        label="Upcoming Card Label"
                        placeholder="e.g. Upcoming Advantage"
                      />
                      <FormikInput
                        name="benefits.view_hint"
                        label="Card Hint Text"
                        placeholder="e.g. View Benefit"
                      />
                    </div>
                  </SectionBlock>

                  <SectionBlock
                    title="3. Scheme Benefit Cards"
                    subtitle="Benefit slides shown in the interactive showcase."
                  >
                    <FieldArray name="benefits.items">
                      {({ push, remove }) => (
                        <div className="space-y-3">
                          {(values.benefits?.items || []).map((_, idx) => (
                            <div
                              key={idx}
                              className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 space-y-3"
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-bold text-slate-900 dark:text-white">
                                  Benefit #{idx + 1}
                                </span>
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="xs"
                                  className="!text-red-700 dark:!text-red-400 font-bold"
                                  onClick={() => remove(idx)}
                                >
                                  <Trash2Icon size={13} />
                                </Button>
                              </div>
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                <FormikInput
                                  name={`benefits.items[${idx}].title`}
                                  label="Benefit Title"
                                  placeholder="e.g. Up to ₹78,000 Direct Bank Subsidy"
                                />
                                <FormikInput
                                  name={`benefits.items[${idx}].badge`}
                                  label="Top Right Badge"
                                  placeholder="e.g. Raysteeds Empanelled"
                                />
                                <FormikInput
                                  name={`benefits.items[${idx}].tag`}
                                  label="Bottom Highlight Tag"
                                  placeholder="e.g. Direct Central & State Benefit"
                                />
                              </div>
                              <FormikInput
                                as="textarea"
                                rows={2}
                                name={`benefits.items[${idx}].description`}
                                label="Benefit Description"
                                placeholder="Detailed explanation of this benefit..."
                              />
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-start">
                                <FormikInput
                                  name={`benefits.items[${idx}].btn_text`}
                                  label="CTA Button Text"
                                  placeholder="e.g. Claim Scheme Subsidy"
                                />
                                <FormikInput
                                  name={`benefits.items[${idx}].btn_link`}
                                  label="CTA Button Link"
                                  placeholder="e.g. #scheme-inquiry"
                                />
                                <div>
                                  <Label text="Background Image" />
                                  <MediaCardUploader
                                    type="image"
                                    value={values.benefits?.items?.[idx]?.image}
                                    onUpload={(url) => setFieldValue(`benefits.items[${idx}].image`, url)}
                                    onRemove={() => setFieldValue(`benefits.items[${idx}].image`, "")}
                                    label="Benefit Image"
                                  />
                                </div>
                              </div>
                            </div>
                          ))}
                          <Button
                            type="button"
                            variant="outline"
                            size="xs"
                            className="font-bold text-amber-700 dark:text-amber-400"
                            onClick={() =>
                              push({
                                title: "",
                                description: "",
                                badge: "",
                                tag: "",
                                btn_text: "",
                                btn_link: "#scheme-inquiry",
                                image: "",
                              })
                            }
                            leftIcon={<PlusIcon size={12} />}
                          >
                            Add Benefit Card
                          </Button>
                        </div>
                      )}
                    </FieldArray>
                  </SectionBlock>
                </>
              )}

              {/* TAB 7: Framework Highlights */}
              {activeSchemeTab === "highlights" && (
                <>
                  <SectionHeadingFields
                    prefix="components"
                    title="1. Framework Highlights Heading"
                    subtitle="Tag badge, dual-tone heading, and subtitle for SchemeHighlights."
                    tagPlaceholder="e.g. Scheme Framework"
                    darkPlaceholder="e.g. Why Choose"
                    lightPlaceholder="e.g. Raysteeds?"
                    descPlaceholder="End-to-end compliance, MNRE hardware, and fast approvals..."
                  />

                  <SectionBlock
                    title="2. Framework Highlight Cards"
                    subtitle="Icon, title, and description in a single-row grid."
                  >
                    <FieldArray name="components.items">
                      {({ push, remove }) => (
                        <div className="space-y-3">
                          {(values.components?.items || []).map((_, idx) => (
                            <div
                              key={idx}
                              className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 space-y-2.5"
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-bold text-slate-900 dark:text-white">
                                  Highlight #{idx + 1}
                                </span>
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="xs"
                                  className="!text-red-700 dark:!text-red-400 font-bold"
                                  onClick={() => remove(idx)}
                                >
                                  <Trash2Icon size={13} />
                                </Button>
                              </div>
                              <div className="flex flex-col sm:flex-row gap-3 items-start">
                                <IconSelector
                                  compact
                                  allowImage
                                  name={`components.items[${idx}].icon`}
                                  label="Icon"
                                  placeholder="Select icon"
                                  wrapperClassName="shrink-0"
                                />
                                <FormikInput
                                  name={`components.items[${idx}].title`}
                                  label="Title"
                                  placeholder="e.g. ALMM & DCR Certified Panels"
                                  wrapperClassName="w-full sm:flex-1"
                                />
                                <FormikInput
                                  name={`components.items[${idx}].text`}
                                  label="Description"
                                  placeholder="Short explanation..."
                                  wrapperClassName="w-full sm:flex-[1.35]"
                                />
                              </div>
                            </div>
                          ))}
                          <Button
                            type="button"
                            variant="outline"
                            size="xs"
                            className="font-bold text-amber-700 dark:text-amber-400"
                            onClick={() => push({ icon: "CircleCheckIcon", title: "", text: "" })}
                            leftIcon={<PlusIcon size={12} />}
                          >
                            Add Framework Highlight
                          </Button>
                        </div>
                      )}
                    </FieldArray>
                  </SectionBlock>
                </>
              )}

              {/* TAB 8: FAQs */}
              {activeSchemeTab === "faqs" && (
                <>
                  <SectionHeadingFields
                    prefix="faq"
                    title="1. FAQ Section Heading"
                    subtitle="Tag badge, dual-tone heading, and subtitle displayed above FAQ cards."
                    tagPlaceholder="e.g. Got Questions?"
                    darkPlaceholder="e.g. Frequently Asked"
                    lightPlaceholder="e.g. Questions"
                    descPlaceholder="Use {title} for the scheme name (e.g. Everything you need to know about {title})"
                  />

                  <SectionBlock
                    title="2. Questions & Answers"
                    subtitle="Each FAQ renders in FaqSection on the scheme detail page."
                  >
                    <FieldArray name="faqs">
                      {({ push, remove }) => (
                        <div className="space-y-3">
                          {(values.faqs || []).map((_, idx) => (
                            <div
                              key={idx}
                              className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 space-y-2.5"
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-bold text-slate-900 dark:text-white">
                                  FAQ #{idx + 1}
                                </span>
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="xs"
                                  className="!text-red-700 dark:!text-red-400 font-bold"
                                  onClick={() => remove(idx)}
                                >
                                  <Trash2Icon size={13} />
                                </Button>
                              </div>

                              <FormikInput
                                name={`faqs[${idx}].question`}
                                label="Question"
                                placeholder="e.g. Who is eligible for PM Surya Ghar subsidy?"
                              />

                              <FormikInput
                                as="textarea"
                                rows={2}
                                name={`faqs[${idx}].answer`}
                                label="Answer"
                                placeholder="Detailed answer..."
                              />
                            </div>
                          ))}
                          <Button
                            type="button"
                            variant="outline"
                            size="xs"
                            className="font-bold text-amber-700 dark:text-amber-400"
                            onClick={() => push({ question: "", answer: "" })}
                            leftIcon={<PlusIcon size={12} />}
                          >
                            Add FAQ Item
                          </Button>
                        </div>
                      )}
                    </FieldArray>
                  </SectionBlock>
                </>
              )}

              {/* TAB 9: SEO Metadata */}
              {activeSchemeTab === "seo" && (
                <SectionBlock
                  title="Search Engine & Social Share Metadata"
                  subtitle="Controls Google Search snippet, Scheme JSON-LD meta, and OpenGraph previews."
                >
                  <FormikInput
                    name="seo.meta_title"
                    label="Meta Page Title"
                    placeholder="e.g. PM Surya Ghar Muft Bijli Yojana | Raysteeds Energy"
                  />

                  <FormikInput
                    as="textarea"
                    rows={3}
                    name="seo.meta_description"
                    label="Meta Page Description"
                    placeholder="e.g. Apply for PM Surya Ghar solar subsidy in Uttarakhand with Raysteeds Energy..."
                  />

                  <FormikInput
                    name="seo.meta_keywords"
                    label="Meta Keywords"
                    placeholder="e.g. pm surya ghar, solar subsidy, rooftop solar scheme"
                  />

                  <div className="max-w-xs">
                    <Label text="Social Share (OG) Image (1200x630)" />
                    <MediaCardUploader
                      type="image"
                      value={values.seo?.og_image}
                      onUpload={(url) => setFieldValue("seo.og_image", url)}
                      onRemove={() => setFieldValue("seo.og_image", "")}
                      label="Social Share Preview"
                    />
                  </div>
                </SectionBlock>
              )}
            </div>

            {/* Modal Sticky Footer */}
            <div className="pt-4 mt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
              <div className="text-xs font-bold text-slate-600 dark:text-slate-300">
                Public URL:{" "}
                <code className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-600 dark:text-amber-400 font-mono">
                  /schemes/{slugify(values.slug_url || values.title) || "new-scheme"}
                </code>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleCloseEditor}
                  disabled={isSaving}
                >
                  Cancel
                </Button>
                <Button type="submit" variant="primary" size="sm" isLoading={isSaving}>
                  {isEditing ? "Save Scheme Changes" : "Publish Scheme"}
                </Button>
              </div>
            </div>
          </Form>
        )}
      </Formik>
    </Modal>
  );
}
