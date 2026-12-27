import { useState, useMemo } from "react";
import { Formik, Form } from "formik";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import Label from "../../../components/label";
import Input, { FormikInput } from "../../../components/input";
import Select from "../../../components/select";
import ToggleSwitch from "../../../components/toggle";
import MediaCardUploader from "../../../components/media-card-uploader";
import QuillEditor from "../../../components/quill-editor";
import { useSlugify, slugify } from "../../../hooks/use-slugify";
import {
  BLOG_CATEGORIES,
  BLOG_ARTICLE_LABELS_INITIALS,
  BLOG_ARTICLE_CTA_INITIALS,
  FN_BLOGS,
  pickStringFields,
} from "../helper";
import { usePageProvider } from "../provider";
import {
  FileTextIcon,
  SparklesIcon,
  GlobeIcon,
  UserIcon,
  PlusIcon,
  Trash2Icon,
  CheckIcon,
  TableIcon,
  PhoneIcon,
} from "@animateicons/react/lucide";

export default function BlogDetailEditor({
  article,
  onSave,
  onCancel,
}) {
  const provider = usePageProvider();
  const currentArticle = article || provider?.currentArticle;
  const allArticles = useMemo(() => provider?.articles || [], [provider?.articles]);
  const activeTab = provider?.editorActiveTab || "content";
  const setActiveTab = provider?.setEditorActiveTab;
  const handleSave = onSave || provider?.handleSaveArticle;
  const handleCancel = onCancel || provider?.handleCloseEditor;
  const isSaving = provider?.isSaving || false;

  const initialMergedTitle =
    `${currentArticle?.title_dark || ""} ${currentArticle?.title_light || ""}`.trim() ||
    currentArticle?.title ||
    "";
  const { slug, updateFromMergedTitles } = useSlugify(
    currentArticle?.slug_url || initialMergedTitle
  );

  const [customCategories, setCustomCategories] = useState([]);
  const [newCatInput, setNewCatInput] = useState("");
  const [isAddingCategory, setIsAddingCategory] = useState(false);

  const initialValues = FN_BLOGS(currentArticle);

  const dynamicCategories = useMemo(() => {
    const fromArticles = allArticles.map((a) => a.category).filter(Boolean);
    const set = new Set([...BLOG_CATEGORIES, ...fromArticles, ...customCategories]);
    if (initialValues.category) set.add(initialValues.category);
    return Array.from(set).filter(Boolean);
  }, [allArticles, customCategories, initialValues.category]);

  const articleDisplayName = currentArticle?.title_dark
    ? `${currentArticle.title_dark} ${currentArticle.title_light || ""}`.trim()
    : currentArticle?.title || "";

  const handleFormSubmit = (values) => {
    const rawTitle = `${values.title_dark || ""} ${values.title_light || ""}`.trim();
    const formatted = {
      ...values,
      slug: slugify(values.slug_url || rawTitle),
      tags:
        typeof values.tags === "string"
          ? values.tags
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean)
          : values.tags || [],
      key_takeaways: (values.key_takeaways || []).filter((k) => k && k.trim()),
      sections: (values.sections || []).map((sec) => ({
        heading: (sec.heading || "").trim(),
        content: (sec.content || "").trim(),
        table: {
          headers: Array.isArray(sec.table?.headers)
            ? sec.table.headers.map((h) => String(h).trim()).filter(Boolean)
            : typeof sec.table?.headers === "string"
              ? sec.table.headers.split(",").map((h) => h.trim()).filter(Boolean)
              : [],
          rows: Array.isArray(sec.table?.rows)
            ? sec.table.rows.map((row) =>
              Array.isArray(row)
                ? row.map((cell) => String(cell).trim())
                : typeof row === "string"
                  ? row.split(",").map((c) => c.trim())
                  : []
            )
            : [],
        },
      })),
      faq: {
        tag_title: values.faq?.tag_title || "",
        title_dark: values.faq?.title_dark || "",
        title_light: values.faq?.title_light || "",
        desc: values.faq?.desc || "",
        faq_cards: (values.faq?.faq_cards || [])
          .filter((f) => (f.questions || f.question)?.trim())
          .map((f) => ({
            questions: (f.questions || f.question).trim(),
            answer: (f.answer || "").trim(),
          })),
      },
    };

    // Website reads bg_img; banner_image is written in sync so no stale alias survives a change/removal.
    formatted.banner_image = values.bg_img || "";
    formatted.labels = pickStringFields(BLOG_ARTICLE_LABELS_INITIALS, values.labels, true);
    formatted.sidebar_cta = pickStringFields(BLOG_ARTICLE_CTA_INITIALS, values.sidebar_cta, true);
    formatted.seo = {
      meta_title: (values.seo?.meta_title || "").trim(),
      meta_description: (values.seo?.meta_description || "").trim(),
      meta_keywords: (values.seo?.meta_keywords || "").trim(),
      og_image: values.seo?.og_image || "",
    };

    delete formatted.title;
    delete formatted.subtitle;
    delete formatted.faqs;

    handleSave(formatted);
  };

  return (
    <Modal
      isOpen={true}
      onClose={handleCancel}
      title={
        articleDisplayName
          ? `Edit Article: ${articleDisplayName}`
          : "Create New Blog Article"
      }
      subtitle="Configure article content, slug URL, dual-tone title, and media."
      icon={FileTextIcon}
      maxWidth="max-w-[96vw] sm:max-w-[90rem]"
      footer={
        <>
          <Button
            variant="outline"
            size="sm"
            onClick={handleCancel}
            disabled={isSaving}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            form="blog-article-editor-form"
            variant="primary"
            size="sm"
            isLoading={isSaving}
            leftIcon={<CheckIcon size={14} />}
          >
            Save Blog Article
          </Button>
        </>
      }
    >
      <Formik
        initialValues={initialValues}
        onSubmit={handleFormSubmit}
        enableReinitialize
      >
        {
          ({ values, setFieldValue }) => {
            const handleTitleDarkChange = (e) => {
              const nextDark = e.target.value;
              setFieldValue("title_dark", nextDark);
              const nextSlug = updateFromMergedTitles(nextDark, values.title_light);
              setFieldValue("slug_url", nextSlug);
            };

            const handleTitleLightChange = (e) => {
              const nextLight = e.target.value;
              setFieldValue("title_light", nextLight);
              const nextSlug = updateFromMergedTitles(values.title_dark, nextLight);
              setFieldValue("slug_url", nextSlug);
            };

            return (
              <Form
                id="blog-article-editor-form"
                className="flex-1 flex flex-col justify-between space-y-4 py-2"
              >
                {/* Tab Selector */}
                <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shrink-0 overflow-x-auto no-scrollbar">
                  <Button
                    type="button"
                    size="xs"
                    variant={activeTab === "content" ? "primary" : "ghost"}
                    leftIcon={<FileTextIcon size={12} />}
                    onClick={() => setActiveTab("content")}
                    className="text-xs font-semibold whitespace-nowrap"
                  >
                    Article & Rich Editor
                  </Button>
                  <Button
                    type="button"
                    size="xs"
                    variant={activeTab === "highlights" ? "primary" : "ghost"}
                    leftIcon={<SparklesIcon size={12} />}
                    onClick={() => setActiveTab("highlights")}
                    className="text-xs font-semibold whitespace-nowrap"
                  >
                    Highlights & Overview
                  </Button>
                  <Button
                    type="button"
                    size="xs"
                    variant={activeTab === "sections" ? "primary" : "ghost"}
                    leftIcon={<TableIcon size={12} />}
                    onClick={() => setActiveTab("sections")}
                    className="text-xs font-semibold whitespace-nowrap"
                  >
                    Sections & Tables
                  </Button>
                  <Button
                    type="button"
                    size="xs"
                    variant={activeTab === "meta" ? "primary" : "ghost"}
                    leftIcon={<UserIcon size={12} />}
                    onClick={() => setActiveTab("meta")}
                    className="text-xs font-semibold whitespace-nowrap"
                  >
                    Author & Publication
                  </Button>
                  <Button
                    type="button"
                    size="xs"
                    variant={activeTab === "cta" ? "primary" : "ghost"}
                    leftIcon={<PhoneIcon size={12} />}
                    onClick={() => setActiveTab("cta")}
                    className="text-xs font-semibold whitespace-nowrap"
                  >
                    Sidebar CTA
                  </Button>
                  <Button
                    type="button"
                    size="xs"
                    variant={activeTab === "seo" ? "primary" : "ghost"}
                    leftIcon={<GlobeIcon size={12} />}
                    onClick={() => setActiveTab("seo")}
                    className="text-xs font-semibold whitespace-nowrap"
                  >
                    SEO & FAQs
                  </Button>
                </div>

                {/* Tab 1: Content & Rich Editor */}
                {activeTab === "content" && (
                  <div className="space-y-4 animate-in fade-in duration-150">
                    {/* Dual-Tone Title & Auto Slug */}
                    <div className="space-y-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <Input
                          label="Title Dark (Primary Segment)"
                          name="title_dark"
                          value={values.title_dark}
                          onChange={handleTitleDarkChange}
                          placeholder="e.g. Amazing Benefits of Installing"
                          required
                        />
                        <Input
                          label="Title Light (Accent / Highlight)"
                          name="title_light"
                          value={values.title_light}
                          onChange={handleTitleLightChange}
                          placeholder="e.g. Solar Panels at Home"
                        />
                      </div>

                      {/* Dynamic Slug URL Auto-Typed from Merged Title Dark + Title Light */}
                      <div className="flex flex-col gap-1.5">
                        <div className="flex items-center justify-between">
                          <Label
                            label="Dynamic Slug URL"
                            className="!mb-0"
                          />
                          <span className="text-[11px] font-bold text-amber-500 flex items-center gap-1 bg-amber-500/10 dark:bg-amber-500/20 px-2 py-0.5 rounded-md border border-amber-500/30 select-none">
                            <SparklesIcon size={11} className="text-amber-500" />
                            Auto-typed from merged titles
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-bold text-slate-500 bg-slate-200/60 dark:bg-slate-800 px-3 py-2.5 rounded-xl shrink-0 border border-slate-200 dark:border-slate-700">
                            /blogs/
                          </span>
                          <input
                            type="text"
                            name="slug_url"
                            value={values.slug_url || slug || ""}
                            readOnly
                            tabIndex={-1}
                            placeholder="auto-typed-slug-from-titles"
                            className="flex-1 w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100/90 dark:bg-slate-800/90 text-xs font-mono font-bold text-[#1b1969] dark:text-amber-300 cursor-not-allowed select-all focus:outline-none shadow-xs"
                            title="Dynamic slug automatically updates when you type Title Dark or Title Light"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Category, Status & Tag Badge */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
                      {/* Dynamic Category Selector with Option to Add Dynamic Category */}
                      <div className="flex flex-col gap-1.5">
                        <div className="flex items-center justify-between">
                          <Label label="Category" required />
                          {!isAddingCategory ? (
                            <button
                              type="button"
                              onClick={() => setIsAddingCategory(true)}
                              className="text-[11px] font-bold text-amber-500 hover:text-amber-600 flex items-center gap-1 cursor-pointer"
                            >
                              <PlusIcon size={12} />
                              Add Category
                            </button>
                          ) : null}
                        </div>

                        {!isAddingCategory ? (
                          <Select
                            name="category"
                            value={values.category || dynamicCategories[0] || ""}
                            onChange={(val) => setFieldValue("category", val)}
                            options={dynamicCategories.map((cat) => ({
                              label: cat,
                              value: cat,
                            }))}
                            placeholder="Select Category"
                            searchable
                            triggerClassName="min-h-[42px] !text-xs font-bold"
                          />
                        ) : (
                          <div className="flex items-center gap-1.5 min-h-[42px]">
                            <Input
                              value={newCatInput}
                              onChange={(e) => setNewCatInput(e.target.value)}
                              placeholder="New category..."
                              className="!text-xs font-semibold"
                              autoFocus
                              onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                  e.preventDefault();
                                  const trimmed = newCatInput.trim();
                                  if (trimmed) {
                                    if (!dynamicCategories.includes(trimmed)) {
                                      setCustomCategories((prev) => [...prev, trimmed]);
                                    }
                                    setFieldValue("category", trimmed);
                                    setNewCatInput("");
                                    setIsAddingCategory(false);
                                  }
                                }
                              }}
                            />
                            <Button
                              type="button"
                              size="xs"
                              variant="primary"
                              onClick={() => {
                                const trimmed = newCatInput.trim();
                                if (trimmed) {
                                  if (!dynamicCategories.includes(trimmed)) {
                                    setCustomCategories((prev) => [...prev, trimmed]);
                                  }
                                  setFieldValue("category", trimmed);
                                  setNewCatInput("");
                                  setIsAddingCategory(false);
                                }
                              }}
                            >
                              Add
                            </Button>
                            <Button
                              type="button"
                              size="xs"
                              variant="ghost"
                              onClick={() => {
                                setIsAddingCategory(false);
                                setNewCatInput("");
                              }}
                            >
                              Cancel
                            </Button>
                          </div>
                        )}
                      </div>

                      {/* Global Publish / Draft Toggle Button (Not a dropdown) */}
                      <div className="flex flex-col gap-1.5">
                        <Label label="Publish Status" />
                        <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-100/90 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 min-h-[42px]">
                          <div className="flex items-center gap-2">
                            <span
                              className={`w-2 h-2 rounded-full ${values.status === "Published"
                                ? "bg-emerald-500 animate-pulse"
                                : "bg-slate-400"
                                }`}
                            />
                            <span
                              className={`text-xs font-bold ${values.status === "Published"
                                ? "text-emerald-700 dark:text-emerald-400"
                                : "text-slate-600 dark:text-slate-400"
                                }`}
                            >
                              {values.status === "Published"
                                ? "Published (Live)"
                                : "Draft (Hidden)"}
                            </span>
                          </div>
                          <ToggleSwitch
                            enabled={values.status === "Published"}
                            onChange={(isChecked) =>
                              setFieldValue("status", isChecked ? "Published" : "Draft")
                            }
                            aria-label="Publish Status Toggle"
                          />
                        </div>
                      </div>

                      {/* Tag Badge */}
                      <FormikInput
                        name="tag_title"
                        label="Tag Badge (e.g. Residential Solar)"
                        placeholder="e.g. Residential Solar"
                      />
                    </div>

                    {/* Excerpt */}
                    <FormikInput
                      as="textarea"
                      rows={2}
                      name="desc"
                      label="Summary / Excerpt (Displayed on Blog Card & Detail Hero)"
                      placeholder="Short 2-line summary explaining the core takeaway of this article..."
                      required
                    />

                    {/* Single Unified Media Uploader */}
                    <div className="w-full">
                      <MediaCardUploader
                        type="image"
                        label="Blog Card Image & Detail Page Banner"
                        sublabel="Used across blog cards, search listing, and blog detail page hero banner (Recommended 1200x800)"
                        aspectRatio="aspect-[16/10] max-h-44"
                        className="w-full shadow-xs"
                        value={values.bg_img || ""}
                        isActive={Boolean(values.bg_img)}
                        onUpload={(url) => setFieldValue("bg_img", url)}
                        onRemove={() => setFieldValue("bg_img", "")}
                      />
                    </div>

                    {/* Rich Text Editor for Content */}
                    <div className="space-y-1.5 pt-2">
                      <div className="flex items-center justify-between">
                        <Label label="Article Body Content (WYSIWYG Rich Editor)" />
                        <span className="text-[11px] font-semibold text-slate-400">
                          Supports Headings, Lists, Bold, Quotes, Links & Images
                        </span>
                      </div>

                      <QuillEditor
                        value={values.content || ""}
                        onChange={(html) => setFieldValue("content", html)}
                        placeholder="Write comprehensive article content with headings, paragraphs, lists, links, and images..."
                        minHeight="320px"
                      />
                    </div>
                  </div>
                )}

                {/* Tab 2: Key Takeaways & Overview */}
                {activeTab === "highlights" && (
                  <div className="space-y-4 animate-in fade-in duration-150">
                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-3">
                      <FormikInput
                        as="textarea"
                        rows={3}
                        name="overview"
                        label="Introduction / Overview Narrative"
                        placeholder="Opening introductory summary displayed above key takeaways on the article detail page..."
                      />

                      <FormikInput
                        name="labels.takeaways_heading"
                        label="Key Takeaways Heading"
                        placeholder="e.g. Key Takeaways & Highlights"
                      />

                      <div className="pt-2 border-t border-slate-200/80 dark:border-slate-800">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <Label label="Key Takeaways & Bullet Points" />
                            <p className="text-[11px] text-slate-400">
                              These highlights appear in the featured summary box on the blog slug page.
                            </p>
                          </div>

                          <Button
                            type="button"
                            size="xs"
                            variant="ghost"
                            leftIcon={<PlusIcon size={12} />}
                            onClick={() =>
                              setFieldValue("key_takeaways", [
                                ...(values.key_takeaways || []),
                                "",
                              ])
                            }
                            className="text-amber-500 hover:text-amber-600"
                          >
                            Add Highlight
                          </Button>
                        </div>

                        <div className="space-y-2">
                          {(values.key_takeaways || []).map((point, pIdx) => (
                            <div key={pIdx} className="flex items-center gap-2">
                              <Input
                                value={point}
                                onChange={(e) =>
                                  setFieldValue(
                                    `key_takeaways.${pIdx}`,
                                    e.target.value
                                  )
                                }
                                placeholder="e.g. Slash monthly utility bills by up to 90%..."
                                className="!py-1.5 !text-xs font-medium"
                                wrapperClassName="flex-1"
                              />
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                onClick={() => {
                                  const next = (
                                    values.key_takeaways || []
                                  ).filter((_, i) => i !== pIdx);
                                  setFieldValue("key_takeaways", next);
                                }}
                                className="text-slate-400 hover:text-rose-500 w-7 h-7 p-0"
                              >
                                <Trash2Icon size={13} />
                              </Button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Tab 3: Structured Sections & Comparison Tables */}
                {activeTab === "sections" && (
                  <div className="space-y-4 animate-in fade-in duration-150">
                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <Label label="Article Sections & Comparison Tables" />
                          <p className="text-[11px] text-slate-400">
                            Add structured sections with subheadings, narrative, and optional comparison data tables.
                          </p>
                        </div>

                        <Button
                          type="button"
                          size="xs"
                          variant="ghost"
                          leftIcon={<PlusIcon size={12} />}
                          onClick={() =>
                            setFieldValue("sections", [
                              ...(values.sections || []),
                              {
                                heading: "",
                                content: "",
                                table: { headers: [], rows: [] },
                              },
                            ])
                          }
                          className="text-amber-500 hover:text-amber-600"
                        >
                          Add Section
                        </Button>
                      </div>

                      {(values.sections || []).length === 0 ? (
                        <p className="text-xs text-slate-400 italic text-center py-4">
                          No custom structured sections added. Content from the Rich Editor will be displayed.
                        </p>
                      ) : (
                        <div className="space-y-4">
                          {values.sections.map((section, sIdx) => {
                            const headersStr = Array.isArray(section.table?.headers)
                              ? section.table.headers.join(", ")
                              : section.table?.headers || "";

                            return (
                              <div
                                key={sIdx}
                                className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-3 relative"
                              >
                                <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-700">
                                  <span className="text-xs font-bold text-[#1b1969] dark:text-amber-400">
                                    Section #{sIdx + 1}
                                  </span>
                                  <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => {
                                      const next = values.sections.filter(
                                        (_, i) => i !== sIdx
                                      );
                                      setFieldValue("sections", next);
                                    }}
                                    className="text-slate-400 hover:text-rose-500 w-6 h-6 p-0"
                                  >
                                    <Trash2Icon size={12} />
                                  </Button>
                                </div>

                                <Input
                                  label="Section Subheading"
                                  value={section.heading || ""}
                                  onChange={(e) =>
                                    setFieldValue(
                                      `sections.${sIdx}.heading`,
                                      e.target.value
                                    )
                                  }
                                  placeholder="e.g. Cost Comparison: Grid Electricity vs Rooftop Solar"
                                  className="!py-1.5 !text-xs font-semibold"
                                />

                                <Input
                                  as="textarea"
                                  rows={2}
                                  label="Section Paragraph Narrative"
                                  value={section.content || ""}
                                  onChange={(e) =>
                                    setFieldValue(
                                      `sections.${sIdx}.content`,
                                      e.target.value
                                    )
                                  }
                                  placeholder="Descriptive explanation for this section..."
                                  className="!py-1.5 !text-xs font-medium"
                                />

                                {/* Table Configuration */}
                                <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/50 border border-slate-200/80 dark:border-slate-700/80 space-y-2">
                                  <Label label="Data / Comparison Table (Optional)" />
                                  <Input
                                    label="Table Columns (Comma-separated headers)"
                                    value={headersStr}
                                    onChange={(e) => {
                                      const raw = e.target.value;
                                      const parsed = raw
                                        .split(",")
                                        .map((h) => h.trim());
                                      setFieldValue(
                                        `sections.${sIdx}.table.headers`,
                                        parsed
                                      );
                                    }}
                                    placeholder="e.g. Parameter, Conventional Grid Power, With Rooftop Solar"
                                    className="!py-1.5 !text-xs"
                                  />

                                  <div className="pt-2">
                                    <div className="flex items-center justify-between mb-1.5">
                                      <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
                                        Table Rows ({(section.table?.rows || []).length})
                                      </span>
                                      <Button
                                        type="button"
                                        size="xs"
                                        variant="ghost"
                                        leftIcon={<PlusIcon size={11} />}
                                        onClick={() => {
                                          const currentRows =
                                            section.table?.rows || [];
                                          const colCount =
                                            (section.table?.headers || []).length ||
                                            3;
                                          const newRow = Array(colCount).fill("");
                                          setFieldValue(
                                            `sections.${sIdx}.table.rows`,
                                            [...currentRows, newRow]
                                          );
                                        }}
                                        className="text-amber-500 hover:text-amber-600 text-[11px]"
                                      >
                                        Add Row
                                      </Button>
                                    </div>

                                    <div className="space-y-1.5">
                                      {(section.table?.rows || []).map(
                                        (row, rIdx) => {
                                          const rowStr = Array.isArray(row)
                                            ? row.join(", ")
                                            : row || "";
                                          return (
                                            <div
                                              key={rIdx}
                                              className="flex items-center gap-2"
                                            >
                                              <Input
                                                value={rowStr}
                                                onChange={(e) => {
                                                  const parsedCells = e.target.value
                                                    .split(",")
                                                    .map((c) => c.trim());
                                                  setFieldValue(
                                                    `sections.${sIdx}.table.rows.${rIdx}`,
                                                    parsedCells
                                                  );
                                                }}
                                                placeholder="Cell 1, Cell 2, Cell 3..."
                                                className="!py-1 !text-xs font-medium"
                                                wrapperClassName="flex-1"
                                              />
                                              <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => {
                                                  const nextRows =
                                                    section.table.rows.filter(
                                                      (_, i) => i !== rIdx
                                                    );
                                                  setFieldValue(
                                                    `sections.${sIdx}.table.rows`,
                                                    nextRows
                                                  );
                                                }}
                                                className="text-slate-400 hover:text-rose-500 w-6 h-6 p-0"
                                              >
                                                <Trash2Icon size={12} />
                                              </Button>
                                            </div>
                                          );
                                        }
                                      )}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Tab 4: Author & Publication */}
                {activeTab === "meta" && (
                  <div className="space-y-4 animate-in fade-in duration-150">
                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-3">
                      <Label label="Author Details" />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <FormikInput
                          name="author"
                          label="Author Full Name"
                          placeholder="e.g. Er. Amit Rawat"
                        />
                        <FormikInput
                          name="author_role"
                          label="Author Role / Designation"
                          placeholder="e.g. Senior Solar Project Engineer, MABRIX Digital Connect"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                        <FormikInput
                          name="date"
                          label="Publication Date"
                          placeholder="e.g. July 10, 2025"
                        />
                        <FormikInput
                          name="read_time"
                          label="Estimated Read Time"
                          placeholder="e.g. 5 min read"
                        />
                        <FormikInput
                          name="reads_count"
                          label="Reads / Views Count"
                          placeholder="e.g. 1.2k reads"
                        />
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-3">
                      <Label label="Detail Page Labels (Leave empty for default text)" />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <FormikInput
                          name="labels.breadcrumb_root"
                          label="Breadcrumb Root Label"
                          placeholder="e.g. Blogs"
                        />
                        <FormikInput
                          name="labels.recent_heading"
                          label="Recent Articles Heading"
                          placeholder="e.g. Recent Articles"
                        />
                        <FormikInput
                          name="labels.share"
                          label="Share Button Text"
                          placeholder="e.g. Share"
                        />
                        <FormikInput
                          name="labels.copied"
                          label="Copied Confirmation Text"
                          placeholder="e.g. Copied!"
                        />
                        <FormikInput
                          name="labels.tags_label"
                          label="Tags Label"
                          placeholder="e.g. Tags:"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Tab 4b: Sidebar CTA (per article; empty fields use the page-level sidebar CTA) */}
                {activeTab === "cta" && (
                  <div className="space-y-4 animate-in fade-in duration-150">
                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-3">
                      <Label label="Sidebar Consultation Card (Empty fields use the page default)" />
                      <FormikInput
                        name="sidebar_cta.tag_title"
                        label="Card Badge / Tag"
                        placeholder="e.g. Government Approved Vendor"
                      />
                      <FormikInput
                        name="sidebar_cta.title"
                        label="Card Title"
                        placeholder="e.g. Want to Install Solar on Your Roof?"
                      />
                      <FormikInput
                        as="textarea"
                        rows={2}
                        name="sidebar_cta.desc"
                        label="Card Description"
                        placeholder="e.g. MABRIX Digital Connect handles site assessments, technical sanctioning..."
                      />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <FormikInput
                          name="sidebar_cta.button_text"
                          label="Button Text"
                          placeholder="e.g. Book a free site visit"
                        />
                        <FormikInput
                          name="sidebar_cta.button_link"
                          label="Button Link"
                          placeholder="e.g. /contact-us"
                        />
                        <FormikInput
                          name="sidebar_cta.phone_text"
                          label="Phone Line Text"
                          placeholder="e.g. Call +91-7830777735"
                        />
                        <FormikInput
                          name="sidebar_cta.phone_number"
                          label="Phone Number (for tel: link)"
                          placeholder="e.g. +917830777735"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Tab 5: SEO & FAQs */}
                {activeTab === "seo" && (
                  <div className="space-y-4 animate-in fade-in duration-150">
                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-3">
                      <Label label="SEO Meta Configuration (Search Engine Indexing)" />

                      <FormikInput
                        name="seo.meta_title"
                        label="Meta Page Title"
                        placeholder="e.g. Amazing Benefits of Installing Solar Panels at Home | MABRIX Digital Connect"
                      />

                      <FormikInput
                        as="textarea"
                        rows={2}
                        name="seo.meta_description"
                        label="Meta Description"
                        placeholder="e.g. Learn the top benefits of installing rooftop solar panels for homes in Uttarakhand..."
                      />

                      <FormikInput
                        name="seo.meta_keywords"
                        label="Meta Keywords (Comma-separated)"
                        placeholder="e.g. rooftop solar, net metering, PM Suryaghar"
                      />

                      <div className="w-full">
                        <MediaCardUploader
                          type="image"
                          label="Social Share Image (Open Graph)"
                          sublabel="Used when this article is shared on social media. Leave empty to use the blog card image."
                          aspectRatio="aspect-[16/9] max-h-44"
                          className="w-full shadow-xs"
                          value={values.seo?.og_image || ""}
                          isActive={Boolean(values.seo?.og_image)}
                          onUpload={(url) => setFieldValue("seo.og_image", url)}
                          onRemove={() => setFieldValue("seo.og_image", "")}
                        />
                      </div>

                      <FormikInput
                        name="tags"
                        label="Article Topic Tags (Comma-separated)"
                        placeholder="Residential Solar, Net Metering, PM Suryaghar, Green Living"
                      />
                    </div>

                    {/* FAQs Section */}
                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-3">
                      <div className="flex items-center justify-between">
                        <Label label="Frequently Asked Questions (Article FAQ Section)" />
                        <Button
                          type="button"
                          size="xs"
                          variant="ghost"
                          leftIcon={<PlusIcon size={12} />}
                          onClick={() =>
                            setFieldValue("faq.faq_cards", [
                              ...(values.faq?.faq_cards || []),
                              { questions: "", answer: "" },
                            ])
                          }
                          className="text-amber-500 hover:text-amber-600"
                        >
                          Add FAQ
                        </Button>
                      </div>

                      <FormikInput
                        name="faq.tag_title"
                        label="FAQ Badge / Tag"
                        placeholder="e.g. Common Inquiries"
                      />

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <FormikInput
                          name="faq.title_dark"
                          label="FAQ Title Dark"
                          placeholder="e.g. Frequently Asked"
                        />
                        <FormikInput
                          name="faq.title_light"
                          label="FAQ Title Light"
                          placeholder="e.g. Questions"
                        />
                      </div>

                      <FormikInput
                        as="textarea"
                        rows={2}
                        name="faq.desc"
                        label="FAQ Section Description"
                        placeholder="e.g. Expert answers to common queries about rooftop solar and net metering..."
                      />

                      <div className="space-y-3 pt-2">
                        {(values.faq?.faq_cards || []).map((faqCard, fIdx) => (
                          <div
                            key={fIdx}
                            className="p-3 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-2 relative"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                                FAQ #{fIdx + 1}
                              </span>
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                onClick={() => {
                                  const next = (
                                    values.faq?.faq_cards || []
                                  ).filter((_, i) => i !== fIdx);
                                  setFieldValue("faq.faq_cards", next);
                                }}
                                className="text-slate-400 hover:text-rose-500 w-6 h-6 p-0"
                              >
                                <Trash2Icon size={12} />
                              </Button>
                            </div>
                            <Input
                              label="Question"
                              value={faqCard.questions ?? faqCard.question ?? ""}
                              onChange={(e) => {
                                setFieldValue(
                                  `faq.faq_cards.${fIdx}.questions`,
                                  e.target.value
                                );
                                setFieldValue(
                                  `faq.faq_cards.${fIdx}.question`,
                                  e.target.value
                                );
                              }}
                              placeholder="e.g. How much roof area is required for 3 kW?"
                              className="!py-1.5 !text-xs font-semibold"
                            />
                            <Input
                              as="textarea"
                              rows={2}
                              label="Answer"
                              value={faqCard.answer || ""}
                              onChange={(e) =>
                                setFieldValue(
                                  `faq.faq_cards.${fIdx}.answer`,
                                  e.target.value
                                )
                              }
                              placeholder="e.g. A standard 3 kW system requires roughly 250 to 300 square feet..."
                              className="!py-1.5 !text-xs"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )
                }
              </Form >
            );
          }}
      </Formik >
    </Modal>
  );
}
