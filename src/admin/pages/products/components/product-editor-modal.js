import { useEffect, useRef, useState } from "react";
import { Formik, Form, FieldArray } from "formik";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import Label from "../../../components/label";
import ToggleSwitch from "../../../components/toggle";
import { FormikInput } from "../../../components/input";
import MediaCardUploader from "../../../components/media-card-uploader";
import CtaButtonField from "../../../components/cta-button-field";
import QuillEditor from "../../../components/quill-editor";
import { IconSelector } from "../../../components/icon-selector";
import { slugify } from "../../../hooks/use-slugify";
import { toaster } from "../../../components/alert";
import { usePageProvider } from "../provider";
import { PRODUCT_EDITOR_TABS } from "../helper";
import {
  SunIcon,
  SparklesIcon,
  SlidersHorizontalIcon,
  ZapIcon,
  LayersIcon,
  CheckIcon,
  CircleQuestionMarkIcon,
  PhoneCallIcon,
  SearchIcon,
  PlusIcon,
  Trash2Icon,
  DownloadIcon,
  FileTextIcon,
} from "@animateicons/react/lucide";

const TAB_ICONS = {
  SunIcon,
  SparklesIcon,
  SlidersHorizontalIcon,
  ZapIcon,
  LayersIcon,
  CheckIcon,
  CircleQuestionMarkIcon,
  PhoneCallIcon,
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
  subtitle = "Tag badge, dual-tone heading, and subtitle displayed above this section.",
  tagPlaceholder = "e.g. Tag badge",
  darkPlaceholder = "e.g. Section Title",
  lightPlaceholder = "e.g. Highlight",
  descPlaceholder = "Use {title} for the product name...",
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
      <FormikInput
        as="textarea"
        rows={2}
        name={`${prefix}.desc`}
        label="Section Description"
        placeholder={descPlaceholder}
      />
    </SectionBlock>
  );
}

export default function ProductEditorModal() {
  const {
    activeModal,
    handleCloseEditor,
    activeProductTab,
    setActiveProductTab,
    currentProduct,
    isEditing,
    handleSaveProduct,
    isSaving,
  } = usePageProvider();

  const tabButtonRefs = useRef({});
  const panelBodyRef = useRef(null);
  const [isSlugAutoSync, setIsSlugAutoSync] = useState(true);

  useEffect(() => {
    if (activeModal !== "product-editor") return;
    const currentSlug = currentProduct?.slug_url || "";
    const derivedSlug = slugify(currentProduct?.title || "");
    setIsSlugAutoSync(!isEditing || !currentSlug || currentSlug === derivedSlug);
  }, [activeModal, isEditing, currentProduct?.id, currentProduct?.slug_url, currentProduct?.title]);

  useEffect(() => {
    if (activeModal !== "product-editor") return;
    const activeTabEl = tabButtonRefs.current[activeProductTab];
    if (activeTabEl) {
      activeTabEl.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
    if (panelBodyRef.current) {
      panelBodyRef.current.scrollTop = 0;
    }
  }, [activeModal, activeProductTab]);

  if (activeModal !== "product-editor") return null;

  return (
    <Modal
      isOpen={activeModal === "product-editor"}
      onClose={handleCloseEditor}
      title={
        isEditing
          ? `Edit Product / Service: ${currentProduct?.title || "Service"}`
          : "Add New Product / Service"
      }
      subtitle="Tabs & fields are ordered identically to the live Website Product Detail Page."
      icon={SunIcon}
      maxWidth="max-w-[96vw] sm:max-w-[90rem]"
      footer={
        <>
          <Button variant="outline" size="sm" onClick={handleCloseEditor}>
            Cancel
          </Button>
          <Button
            variant="primary"
            size="sm"
            type="submit"
            form="product-editor-form"
            isLoading={isSaving}
            leftIcon={<CheckIcon size={14} />}
          >
            Save Product / Service
          </Button>
        </>
      }
    >
      <Formik
        initialValues={currentProduct || {}}
        enableReinitialize
        validate={(values) => {
          const errors = {};
          if (!String(values.title || "").trim()) errors.title = "Product name is required.";
          if (!String(values.shortDesc || "").trim()) errors.shortDesc = "Short summary is required.";
          return errors;
        }}
        onSubmit={(values) => {
          const titleText = String(values.title || "").trim();
          const shortDescText = String(values.shortDesc || "").trim();
          if (!titleText || !shortDescText) {
            setActiveProductTab("hero");
            toaster.error(
              "Missing Required Fields",
              !titleText
                ? "Please enter a Product / Solution Name in Tab 1."
                : "Please enter a Card Short Summary in Tab 1.",
            );
            return;
          }

          const slug = slugify(values.slug_url || titleText || "product-service");
          handleSaveProduct({ ...values, slug_url: slug });
        }}
      >
        {({ values, setFieldValue }) => (
          <Form id="product-editor-form" className="flex flex-col h-full max-h-[78vh]">
            {/* Scrollable Tabs Bar matching Web Section Sequence */}
            <div
              role="tablist"
              aria-label="Product editor sections"
              className="flex items-end gap-1 border-b border-slate-200 dark:border-slate-800 overflow-x-auto no-scrollbar shrink-0"
            >
              {PRODUCT_EDITOR_TABS.map((tab) => {
                const Icon = TAB_ICONS[tab.iconKey] || SunIcon;
                const isActive = activeProductTab === tab.id;
                const itemCount = tab.countKey ? (values?.[tab.countKey] || []).length : null;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabButtonRefs.current[tab.id] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveProductTab(tab.id)}
                    className={`relative flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap shrink-0 rounded-t-lg ${isActive
                      ? "border-amber-500 text-amber-600 dark:text-amber-400 bg-amber-500/10"
                      : "border-transparent text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/70 dark:hover:bg-slate-800/50"
                      }`}
                  >
                    <Icon size={13} />
                    <span>{tab.title}</span>
                    {itemCount !== null && (
                      <span
                        className={`ml-0.5 px-1.5 py-0.2 rounded-full text-[10px] font-extrabold ${isActive
                          ? "bg-amber-500 text-slate-950"
                          : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200"
                          }`}
                      >
                        {itemCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Active Tab Body */}
            <div
              ref={panelBodyRef}
              role="tabpanel"
              className="flex-1 overflow-y-auto pt-4 pr-1 space-y-4"
            >
              {/* TAB 1: Hero Banner, Meta Bar, Media & Sidebar Snapshot */}
              {activeProductTab === "hero" && (
                <>
                  <SectionBlock
                    title="Visibility, Product Title & URL Slug"
                    subtitle="Displayed in Hero Banner, Listing Card, and URL route."
                    badge="Top of Page"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
                      <div className="lg:col-span-4">
                        <FormikInput
                          name="title"
                          label="Product / Solution Full Name"
                          placeholder="e.g. Rooftop Solar for Residential"
                          isRequired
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
                          label="URL Slug (/products/:slug)"
                          placeholder="e.g. rooftop-grid-connected-solar-power-plant"
                          isRequired
                          labelRight={
                            <button
                              type="button"
                              onClick={() => {
                                const nextAuto = !isSlugAutoSync;
                                setIsSlugAutoSync(nextAuto);
                                if (nextAuto) {
                                  setFieldValue("slug_url", slugify(values.title || ""));
                                }
                              }}
                              className={`text-[11px] font-bold px-2 py-0.5 rounded-md border cursor-pointer transition ${isSlugAutoSync
                                ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30"
                                : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                                }`}
                            >
                              {isSlugAutoSync ? "Auto-synced from Title" : "Manual (Sync from Title)"}
                            </button>
                          }
                          onChange={() => setIsSlugAutoSync(false)}
                          onBlur={(e) => {
                            setFieldValue("slug_url", slugify(e.target.value || values.title || ""));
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
                          onChange={(active) =>
                            setFieldValue("status", active ? "Published" : "Draft")
                          }
                        />
                      </div>
                    </div>
                  </SectionBlock>

                  <SectionBlock
                    title="Hero Banner Heading & Descriptions"
                    subtitle="Shown in the top dark Hero Banner and on Catalog Cards."
                  >
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <FormikInput
                        name="tag_title"
                        label="Banner Tag Pill"
                        placeholder="e.g. Residential Solar System"
                      />
                      <FormikInput
                        name="title_dark"
                        label="Banner Heading (White/Dark)"
                        placeholder="e.g. Rooftop Grid-Connected"
                      />
                      <FormikInput
                        name="title_light"
                        label="Banner Heading (Amber Highlight)"
                        placeholder="e.g. Solar for Residential"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                      <FormikInput
                        as="textarea"
                        rows={2}
                        name="shortDesc"
                        label="Card & Banner Short Summary"
                        placeholder="Concise summary displayed on catalog card and detail banner..."
                        isRequired
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormikInput
                        name="card_cta_text"
                        label="Card Bottom Link Text"
                        placeholder="e.g. Explore Product"
                      />
                      <IconSelector
                        name="card_cta_icon"
                        label="Card Bottom Link Icon"
                        placeholder="Select arrow/link icon (optional)"
                      />
                    </div>
                  </SectionBlock>

                  <SectionBlock
                    title="Product Images (Detail Featured Visual & Banner Background)"
                    subtitle="Top meta bar featured visual uses Card Image; Banner uses Hero Background."
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label text="Featured Article & Catalog Card Image" />
                        <MediaCardUploader
                          type="image"
                          value={values.cardImage || values.image}
                          onUpload={(url) => {
                            setFieldValue("cardImage", url);
                            setFieldValue("image", url);
                          }}
                          onRemove={() => {
                            setFieldValue("cardImage", "");
                            setFieldValue("image", "");
                          }}
                          label="Featured Visual & Listing Thumbnail"
                        />
                      </div>
                      <div>
                        <Label text="Page Banner Background Visual" />
                        <MediaCardUploader
                          type="image"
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
                          label="Hero Banner Background"
                        />
                      </div>
                    </div>
                  </SectionBlock>

                  <SectionBlock
                    title="Top Meta Bar & Card Badges"
                    subtitle="Rendered in the pill bar above the featured image and on the listing card."
                  >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <FormikInput
                          name="category"
                          label="Category Pill"
                          placeholder="e.g. Residential Rooftop"
                        />
                        <FormikInput
                          name="badge"
                          label="Highlight Badge"
                          placeholder="e.g. Most Popular For Homes"
                        />
                        <FormikInput
                          name="capacityRange"
                          label="Capacity Scale"
                          placeholder="e.g. 1 kW to 10 kW+"
                        />
                        <FormikInput
                          name="warranty"
                          label="Warranty Coverage"
                          placeholder="e.g. 25 Years Performance Guarantee"
                        />
                      </div>
                  </SectionBlock>
                </>
              )}

              {/* TAB 2: Key System Highlights & System Overview (Ordered exactly as Web!) */}
              {activeProductTab === "overview" && (
                <>
                  <SectionBlock
                    title="1. Government Subsidy & Key System Highlights Callout"
                    subtitle="Shown first in the amber highlight box right below the featured photo."
                    badge="Web Order #1"
                  >
                    <FormikInput
                      name="subsidyText"
                      label="Government Subsidy / Tax Benefit Callout Text"
                      placeholder="e.g. Eligible for PM Surya Ghar DBT subsidy up to ₹78,000 (leave blank to hide)"
                    />

                    <div className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                      <Label text="Key System Highlights (Bullet Points inside Amber Box)" />
                      <FieldArray name="overview.keyPoints">
                        {({ push, remove }) => (
                          <div className="space-y-2.5">
                            {(values.overview?.keyPoints || []).map((_, idx) => (
                              <div key={idx} className="grid grid-cols-12 gap-2.5 items-center">
                                <div className="col-span-11">
                                  <FormikInput
                                    name={`overview.keyPoints[${idx}]`}
                                    placeholder={`Key highlight point #${idx + 1}`}
                                  />
                                </div>
                                <div className="col-span-1 flex justify-end">
                                  <Button
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    className="!text-red-700 dark:!text-red-400 hover:!bg-red-50 dark:hover:!bg-red-950/30 font-bold"
                                    onClick={() => remove(idx)}
                                  >
                                    <Trash2Icon size={14} />
                                  </Button>
                                </div>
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
                              Add Key System Highlight
                            </Button>
                          </div>
                        )}
                      </FieldArray>
                    </div>
                  </SectionBlock>

                  <SectionBlock
                    title="2. System Overview Narrative (Heading, Intro & ReactQuill)"
                    subtitle="Rendered immediately after the Key System Highlights box."
                    badge="Web Order #2"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                      <div className="md:col-span-4">
                        <FormikInput
                          name="overview.badge"
                          label="Overview Pill Badge"
                          placeholder="e.g. System Overview"
                        />
                      </div>
                      <div className="md:col-span-8">
                        <FormikInput
                          name="overview.title"
                          label="Overview Section Title (H2)"
                          placeholder="e.g. Turn Your Empty Roof into a Clean Power Generator"
                        />
                      </div>
                    </div>

                    <FormikInput
                      as="textarea"
                      rows={2}
                      name="overview.desc"
                      label="Overview Short Intro Paragraph"
                      placeholder="Brief introductory paragraph above the rich overview document..."
                    />

                    <div className="space-y-1.5">
                      <Label text="Detailed Overview Content (ReactQuill)" />
                      <QuillEditor
                        value={values.overview?.doc || ""}
                        onChange={(html) => setFieldValue("overview.doc", html)}
                        placeholder="Write formatted overview paragraphs, headings, lists, and links..."
                        minHeight="210px"
                      />
                    </div>
                  </SectionBlock>

                  <SectionBlock
                    title="3. Quick-Stat Glance Strip"
                    subtitle="4-column compact metric tiles displayed directly below System Overview."
                    badge="Web Order #3"
                  >
                    <FieldArray name="glance">
                      {({ push, remove }) => (
                        <div className="space-y-2.5">
                          {(values.glance || []).map((_, idx) => (
                            <div
                              key={idx}
                              className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 grid grid-cols-12 gap-2.5 items-center"
                            >
                              <div className="col-span-12 sm:col-span-5">
                                <FormikInput
                                  name={`glance[${idx}].label`}
                                  placeholder="Metric Label (e.g. Space Needed)"
                                />
                              </div>
                              <div className="col-span-10 sm:col-span-6">
                                <FormikInput
                                  name={`glance[${idx}].value`}
                                  placeholder="Metric Value (e.g. ~80–100 sq.ft per kW)"
                                />
                              </div>
                              <div className="col-span-2 sm:col-span-1 flex justify-end">
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="sm"
                                  className="!text-red-700 dark:!text-red-400 font-bold"
                                  onClick={() => remove(idx)}
                                >
                                  <Trash2Icon size={14} />
                                </Button>
                              </div>
                            </div>
                          ))}
                          <Button
                            type="button"
                            variant="outline"
                            size="xs"
                            className="font-bold text-amber-700 dark:text-amber-400"
                            onClick={() => push({ label: "", value: "" })}
                            leftIcon={<PlusIcon size={12} />}
                          >
                            Add Quick Stat Tile
                          </Button>
                        </div>
                      )}
                    </FieldArray>
                  </SectionBlock>

                  <SectionBlock
                    title="4. Core Feature Highlight Cards"
                    subtitle="2-column highlight cards rendered right under Glance Stats."
                    badge="Web Order #4"
                  >
                    <FieldArray name="highlights">
                      {({ push, remove }) => (
                        <div className="space-y-3">
                          {(values.highlights || []).map((_, idx) => (
                            <div
                              key={idx}
                              className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 space-y-2.5"
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-bold text-slate-900 dark:text-white">
                                  Feature Highlight #{idx + 1}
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
                                  name={`highlights[${idx}].icon`}
                                  label="Icon"
                                  placeholder="Select icon"
                                  wrapperClassName="shrink-0"
                                />
                                <FormikInput
                                  name={`highlights[${idx}].title`}
                                  label="Title"
                                  placeholder="e.g. Up to 90% Bill Reduction"
                                  wrapperClassName="w-full sm:flex-1"
                                />
                                <FormikInput
                                  name={`highlights[${idx}].desc`}
                                  label="Description"
                                  placeholder="Short explanation shown on the feature highlight card..."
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
                            onClick={() => push({ title: "", desc: "", icon: "ShieldCheckIcon" })}
                            leftIcon={<PlusIcon size={12} />}
                          >
                            Add Feature Highlight Card
                          </Button>
                        </div>
                      )}
                    </FieldArray>
                  </SectionBlock>
                </>
              )}

              {/* TAB 3: Technical Specifications */}
              {activeProductTab === "specs" && (
                <>
                  <SectionHeadingFields
                    prefix="specs_heading"
                    subtitle="Tag badge, dual-tone heading, and subtitle displayed above the specifications table."
                    tagPlaceholder="e.g. Technical Specifications"
                    darkPlaceholder="e.g. Technical"
                    lightPlaceholder="e.g. Specifications"
                    descPlaceholder="Use {title} for the product name (e.g. Key design metrics for {title})"
                  />

                  <SectionBlock
                    title="2. Specifications Overview (ReactQuill)"
                    subtitle="Formatted narrative rendered above the Parameter / Value table."
                  >
                    <QuillEditor
                      value={values.specs_doc || ""}
                      onChange={(html) => setFieldValue("specs_doc", html)}
                      placeholder="Add detailed specification overview or engineering notes..."
                      minHeight="170px"
                    />
                  </SectionBlock>

                  <SectionBlock
                    title="3. Specifications Table Rows"
                    subtitle="Parameter / Specification rows rendered in the comparison table."
                  >
                    <FieldArray name="specifications">
                      {({ push, remove }) => (
                        <div className="space-y-2.5">
                          {(values.specifications || []).map((_, idx) => (
                            <div
                              key={idx}
                              className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 grid grid-cols-12 gap-2.5 items-center"
                            >
                              <div className="col-span-12 sm:col-span-5">
                                <FormikInput
                                  name={`specifications[${idx}].label`}
                                  placeholder="Parameter (e.g. Solar Module Type)"
                                />
                              </div>
                              <div className="col-span-10 sm:col-span-6">
                                <FormikInput
                                  name={`specifications[${idx}].value`}
                                  placeholder="Specification Value (e.g. Mono PERC Half-Cut 550Wp)"
                                />
                              </div>
                              <div className="col-span-2 sm:col-span-1 flex justify-end">
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="sm"
                                  className="!text-red-700 dark:!text-red-400 font-bold"
                                  onClick={() => remove(idx)}
                                >
                                  <Trash2Icon size={14} />
                                </Button>
                              </div>
                            </div>
                          ))}
                          <Button
                            type="button"
                            variant="outline"
                            size="xs"
                            className="font-bold text-amber-700 dark:text-amber-400"
                            onClick={() => push({ label: "", value: "" })}
                            leftIcon={<PlusIcon size={12} />}
                          >
                            Add Specification Row
                          </Button>
                        </div>
                      )}
                    </FieldArray>
                  </SectionBlock>

                  <SectionBlock
                    title="4. Engineering & Compliance Note Box"
                    subtitle="Callout shown below the Specifications table."
                  >
                    <div className="flex flex-col sm:flex-row gap-3 items-start">
                      <IconSelector
                        compact
                        name="specs_note.icon"
                        label="Icon"
                        placeholder="Select icon"
                        wrapperClassName="shrink-0"
                      />
                      <FormikInput
                        name="specs_note.title"
                        label="Note Title"
                        placeholder="e.g. Engineering & Compliance Note"
                        wrapperClassName="w-full sm:flex-1"
                      />
                      <FormikInput
                        name="specs_note.badge"
                        label="Compliance Badge"
                        placeholder="e.g. Verified Design"
                        wrapperClassName="w-full sm:w-56"
                      />
                    </div>
                    <FormikInput
                      as="textarea"
                      rows={2}
                      name="specs_note.desc"
                      label="Note Description"
                      placeholder="e.g. Final DC string sizing and earthing layout are finalized after site shadow analysis."
                    />
                  </SectionBlock>
                </>
              )}

              {/* TAB 4: Step-by-Step Mechanism */}
              {activeProductTab === "mechanism" && (
                <>
                  <SectionHeadingFields
                    prefix="steps_heading"
                    subtitle="Tag badge, dual-tone heading, and subtitle displayed above the operational steps."
                    tagPlaceholder="e.g. How It Works"
                    darkPlaceholder="e.g. How It"
                    lightPlaceholder="e.g. Works"
                    descPlaceholder="Use {title} for the product name (e.g. How {title} converts solar irradiance into clean power)"
                  />

                  <SectionBlock
                    title="2. Working Mechanism Content (ReactQuill)"
                    subtitle="Formatted technical narrative rendered above the numbered steps."
                  >
                    <QuillEditor
                      value={values.mechanism_doc || ""}
                      onChange={(html) => setFieldValue("mechanism_doc", html)}
                      placeholder="Explain how the solar power plant operates step by step..."
                      minHeight="170px"
                    />
                  </SectionBlock>

                  <SectionBlock
                    title="3. Operational Step Cards"
                    subtitle="Step number, heading, and full explanation rendered below the narrative."
                  >
                    <FieldArray name="howItWorks">
                      {({ push, remove }) => (
                        <div className="space-y-3">
                          {(values.howItWorks || []).map((_, idx) => (
                            <div
                              key={idx}
                              className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 space-y-2.5"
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
                                <div className="md:col-span-3">
                                  <FormikInput
                                    name={`howItWorks[${idx}].step`}
                                    label="Step Number"
                                    placeholder="e.g. 01"
                                  />
                                </div>
                                <div className="md:col-span-9">
                                  <FormikInput
                                    name={`howItWorks[${idx}].title`}
                                    label="Step Title"
                                    placeholder="e.g. Solar Panels Capture Sunlight"
                                  />
                                </div>
                              </div>

                              <FormikInput
                                as="textarea"
                                rows={2}
                                name={`howItWorks[${idx}].desc`}
                                label="Step Description"
                                placeholder="Detailed operational explanation..."
                              />
                            </div>
                          ))}
                          <Button
                            type="button"
                            variant="outline"
                            size="xs"
                            className="font-bold text-amber-700 dark:text-amber-400"
                            onClick={() =>
                              push({
                                step: `0${(values.howItWorks?.length || 0) + 1}`,
                                title: "",
                                desc: "",
                              })
                            }
                            leftIcon={<PlusIcon size={12} />}
                          >
                            Add Operational Step
                          </Button>
                        </div>
                      )}
                    </FieldArray>
                  </SectionBlock>
                </>
              )}

              {/* TAB 5: Key System Components */}
              {activeProductTab === "components" && (
                <>
                  <SectionHeadingFields
                    prefix="components_heading"
                    subtitle="Tag badge, dual-tone heading, and subtitle displayed above the components list."
                    tagPlaceholder="e.g. Bill of Materials"
                    darkPlaceholder="e.g. Key System"
                    lightPlaceholder="e.g. Components"
                    descPlaceholder="e.g. Tier-1 components engineered for {title}"
                  />

                  <SectionBlock
                    title="2. Components & BOM Content (ReactQuill)"
                    subtitle="Formatted narrative rendered above the components list."
                  >
                    <QuillEditor
                      value={values.components_doc || ""}
                      onChange={(html) => setFieldValue("components_doc", html)}
                      placeholder="Describe Tier-1 panels, inverters, structures, and safety gear..."
                      minHeight="170px"
                    />
                  </SectionBlock>

                  <SectionBlock
                    title="3. System Component Rows"
                    subtitle="Component name, certification badge, and technical description."
                  >
                    <FieldArray name="components">
                      {({ push, remove }) => (
                        <div className="space-y-3">
                          {(values.components || []).map((_, idx) => (
                            <div
                              key={idx}
                              className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 space-y-2.5"
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-bold text-slate-900 dark:text-white">
                                  Component #{idx + 1}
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
                                <div className="md:col-span-7">
                                  <FormikInput
                                    name={`components[${idx}].name`}
                                    label="Component Name"
                                    placeholder="e.g. Tier-1 Solar PV Modules"
                                  />
                                </div>
                                <div className="md:col-span-5">
                                  <FormikInput
                                    name={`components[${idx}].badge`}
                                    label="Warranty / Certification Badge"
                                    placeholder="e.g. 25-Yr Warranty"
                                  />
                                </div>
                              </div>

                              <FormikInput
                                as="textarea"
                                rows={2}
                                name={`components[${idx}].desc`}
                                label="Component Description"
                                placeholder="Component engineering details and technical specifications..."
                              />
                            </div>
                          ))}
                          <Button
                            type="button"
                            variant="outline"
                            size="xs"
                            className="font-bold text-amber-700 dark:text-amber-400"
                            onClick={() => push({ name: "", desc: "", badge: "" })}
                            leftIcon={<PlusIcon size={12} />}
                          >
                            Add System Component
                          </Button>
                        </div>
                      )}
                    </FieldArray>
                  </SectionBlock>
                </>
              )}

              {/* TAB 6: Advantages & Benefits */}
              {activeProductTab === "benefits" && (
                <>
                  <SectionHeadingFields
                    prefix="benefits_heading"
                    subtitle="Tag badge, dual-tone heading, and subtitle displayed above the benefits checklist."
                    tagPlaceholder="e.g. Core Advantages"
                    darkPlaceholder="e.g. Why Choose"
                    lightPlaceholder="e.g. {title}"
                    descPlaceholder="e.g. Designed for measurable savings and reliable performance"
                  />

                  <SectionBlock
                    title="2. Advantages & ROI Details (ReactQuill)"
                    subtitle="Formatted narrative rendered above the benefit checklist."
                  >
                    <QuillEditor
                      value={values.benefits_doc || ""}
                      onChange={(html) => setFieldValue("benefits_doc", html)}
                      placeholder="Write formatted ROI, savings, and reliability advantages..."
                      minHeight="170px"
                    />
                  </SectionBlock>

                  <SectionBlock
                    title="3. Benefit Checklist Items"
                    subtitle="Full-width benefit points rendered in a crisp 2-column checklist on Web."
                  >
                    <FieldArray name="benefits">
                      {({ push, remove }) => (
                        <div className="space-y-2.5">
                          {(values.benefits || []).map((_, idx) => (
                            <div key={idx} className="grid grid-cols-12 gap-2.5 items-center">
                              <div className="col-span-11">
                                <FormikInput
                                  name={`benefits[${idx}]`}
                                  placeholder={`Advantage / Benefit point #${idx + 1}`}
                                />
                              </div>
                              <div className="col-span-1 flex justify-end">
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="sm"
                                  className="!text-red-700 dark:!text-red-400 font-bold"
                                  onClick={() => remove(idx)}
                                >
                                  <Trash2Icon size={14} />
                                </Button>
                              </div>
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
                            Add Benefit Point
                          </Button>
                        </div>
                      )}
                    </FieldArray>
                  </SectionBlock>
                </>
              )}

              {/* TAB 7: FAQs */}
              {activeProductTab === "faqs" && (
                <>
                  <SectionHeadingFields
                    prefix="faq"
                    title="1. FAQ Section Heading"
                    subtitle="Tag badge, dual-tone heading, and subtitle displayed above FAQ cards."
                    tagPlaceholder="e.g. FAQs"
                    darkPlaceholder="e.g. Frequently Asked"
                    lightPlaceholder="e.g. Questions"
                    descPlaceholder="Use {title} for the product name (e.g. Common questions about {title})"
                  />

                  <SectionBlock
                    title="2. Questions & Answers"
                    subtitle="Each FAQ renders as a card and emits FAQPage JSON-LD schema for Google Search."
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
                                placeholder="e.g. How much roof space do I need for a residential solar plant?"
                              />

                              <FormikInput
                                as="textarea"
                                rows={2}
                                name={`faqs[${idx}].answer`}
                                label="Answer"
                                placeholder="Detailed answer explaining the solution..."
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

              {/* TAB 8: Sidebar CTA & Catalog */}
              {activeProductTab === "sidebar" && (
                <>
                  <SectionBlock
                    title="Sticky Consultation CTA Card (Sidebar Top)"
                    subtitle="Overrides the global Products Consultation CTA on this product page when filled."
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormikInput
                        name="sidebar.badge"
                        label="Consultation Badge Tag"
                        placeholder="e.g. Free Engineering Consultation"
                      />
                      <FormikInput
                        name="sidebar.title"
                        label="Consultation Heading"
                        placeholder="Use {title} for product name (e.g. Get a Quote for {title})"
                      />
                    </div>

                    <FormikInput
                      as="textarea"
                      rows={2}
                      name="sidebar.desc"
                      label="Consultation Description"
                      placeholder="e.g. Schedule a free rooftop survey, load calculation, and solar ROI estimate..."
                    />

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <FormikInput
                        name="sidebar.button_text"
                        label="Primary Button Text"
                        placeholder="e.g. Book Free Site Survey"
                      />
                      <FormikInput
                        name="sidebar.button_link"
                        label="Primary Button Link"
                        placeholder="e.g. /contact-us"
                      />
                      <FormikInput
                        name="sidebar.phone"
                        label="Direct Phone Number"
                        placeholder="e.g. +91 98765 43210"
                      />
                    </div>
                  </SectionBlock>

                  <SectionBlock
                    title="Catalog Download Card (Sidebar 2 Buttons)"
                    subtitle="Displayed on the right sticky sidebar below the Consultation card. Supports Web URLs or PDF uploads."
                  >
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <FormikInput
                        name="catalog.badge"
                        label="Catalog Badge Tag"
                        placeholder="e.g. Product Catalogs"
                      />
                      <FormikInput
                        name="catalog.title_dark"
                        label="Title (Dark Accent)"
                        placeholder="e.g. Download"
                      />
                      <FormikInput
                        name="catalog.title_light"
                        label="Title (Highlight Accent)"
                        placeholder="e.g. Service Brochures"
                      />
                    </div>

                    <FormikInput
                      as="textarea"
                      rows={2}
                      name="catalog.desc"
                      label="Catalog Description"
                      placeholder="e.g. Download our detailed product & service brochures and specification sheets."
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <CtaButtonField
                        label="Catalog Button 1 (Primary)"
                        buttonTextName="catalog.button1_text"
                        buttonTextPlaceholder="e.g. Download Brochure"
                        buttonLinkName="catalog.button1_link"
                        buttonIconName="catalog.button1_icon"
                        icon={DownloadIcon}
                      />
                      <CtaButtonField
                        label="Catalog Button 2 (Secondary)"
                        buttonTextName="catalog.button2_text"
                        buttonTextPlaceholder="e.g. Company Profile"
                        buttonLinkName="catalog.button2_link"
                        buttonIconName="catalog.button2_icon"
                        icon={FileTextIcon}
                      />
                    </div>
                  </SectionBlock>
                </>
              )}

              {/* TAB 9: SEO Metadata */}
              {activeProductTab === "seo" && (
                <SectionBlock
                  title="Search Engine & Social Share Metadata"
                  subtitle="Controls Google Search snippet, Product JSON-LD meta, and OpenGraph / Twitter previews."
                >
                  <FormikInput
                    name="seo.meta_title"
                    label="Meta Page Title"
                    placeholder="e.g. Service Name | MABRIX Digital Connect"
                  />

                  <FormikInput
                    as="textarea"
                    rows={3}
                    name="seo.meta_description"
                    label="Meta Page Description"
                    placeholder="e.g. Explore our tailored digital service engineered for measurable growth..."
                  />

                  <FormikInput
                    name="seo.meta_keywords"
                    label="Meta Keywords"
                    placeholder="e.g. digital marketing, seo, growth agency"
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
          </Form>
        )}
      </Formik>
    </Modal>
  );
}
