import { useState, useEffect, useRef, useCallback } from "react";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import Input from "../../../components/input";
import Label from "../../../components/label";
import ToggleSwitch from "../../../components/toggle";
import MediaCardUploader from "../../../components/media-card-uploader";
import { IconSelector } from "../../../components/icon-selector";
import QuillEditor from "../../../components/quill-editor";
import { useConfirmModal } from "../../../components/confirm-modal";
import {
  FileTextIcon,
  ImageIcon,
  SaveIcon,
  SearchIcon,
  SquarePenIcon,
} from "@animateicons/react/lucide";
import { isLegalFormDirty } from "../helper";
import PageLivePreviewPane, { REUSABLE_SECTIONS } from "./page-live-preview-pane";
import ReusableSectionEditor from "./reusable-section-editor";

const TABS = [
  { key: "banner", label: "Banner", icon: ImageIcon },
  { key: "document", label: "Heading & Document", icon: FileTextIcon },
  { key: "seo", label: "SEO", icon: SearchIcon },
];

const EMPTY_LEGAL_FORM = {
  banner: {
    bg_img: "",
    tag_title: "",
    tag_icon: "",
    title_dark: "",
    title_light: "",
    desc: "",
    breadcrumb_label: "",
  },
  data: {
    tag_title: "",
    title_dark: "",
    title_light: "",
    desc: "",
  },
  doc: "",
  seo: {
    meta_title: "",
    meta_description: "",
    meta_keywords: "",
    og_image: "",
  },
  sectionStatus: { page: true, banner: true, data: true, doc: true, seo: true },
  reusableData: {},
};

const normalizeLegalDoc = (doc) => ({
  ...doc,
  banner: { ...EMPTY_LEGAL_FORM.banner, ...(doc?.banner || {}) },
  data: { ...EMPTY_LEGAL_FORM.data, ...(doc?.data || {}) },
  doc: typeof doc?.doc === "string" ? doc.doc : "",
  seo: { ...EMPTY_LEGAL_FORM.seo, ...(doc?.seo || {}) },
  sectionStatus: { ...EMPTY_LEGAL_FORM.sectionStatus, ...(doc?.sectionStatus || {}) },
  reusableData: doc?.reusableData && typeof doc.reusableData === "object" ? doc.reusableData : {},
});

export default function ModalEditLegal({ config, doc, isSaving, onSave, onClose }) {
  const { confirm } = useConfirmModal();
  const [form, setForm] = useState(() => normalizeLegalDoc(doc));
  const [activeTab, setActiveTab] = useState("banner"); // "banner" | "document" | "seo" | "reusable:<key>"
  const lastDocSignatureRef = useRef(`${config?.pageKey || ""}:${JSON.stringify(doc || {})}`);

  // Resizable split pane state (same grip UX as Admin Sidebar)
  const splitContainerRef = useRef(null);
  const isResizingRef = useRef(false);
  const [isResizing, setIsResizing] = useState(false);
  const [editorPct, setEditorPct] = useState(() => {
    if (typeof window === "undefined") return 50;
    try {
      const saved = parseFloat(localStorage.getItem("mabrix_builder_split_pct"));
      return Number.isFinite(saved) && saved >= 30 && saved <= 72 ? saved : 50;
    } catch {
      return 50;
    }
  });

  const startResizing = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    isResizingRef.current = true;
    setIsResizing(true);
    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";
  }, []);

  const stopResizing = useCallback(() => {
    if (!isResizingRef.current) return;
    isResizingRef.current = false;
    setIsResizing(false);
    document.body.style.cursor = "";
    document.body.style.userSelect = "";
  }, []);

  const handleResize = useCallback((e) => {
    if (!isResizingRef.current || !splitContainerRef.current) return;
    const rect = splitContainerRef.current.getBoundingClientRect();
    const rawPct = ((e.clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(30, Math.min(72, rawPct));
    setEditorPct(clamped);
    try {
      localStorage.setItem("mabrix_builder_split_pct", clamped.toFixed(1));
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    window.addEventListener("mousemove", handleResize);
    window.addEventListener("mouseup", stopResizing);
    return () => {
      window.removeEventListener("mousemove", handleResize);
      window.removeEventListener("mouseup", stopResizing);
    };
  }, [handleResize, stopResizing]);

  useEffect(() => {
    const nextSignature = `${config?.pageKey || ""}:${JSON.stringify(doc || {})}`;
    if (nextSignature !== lastDocSignatureRef.current) {
      lastDocSignatureRef.current = nextSignature;
      setForm(normalizeLegalDoc(doc));
    }
  }, [config?.pageKey, doc]);

  const isDirty = isLegalFormDirty(form, normalizeLegalDoc(doc));

  const setGroupField = (group) => (field, value) =>
    setForm((prev) => ({ ...prev, [group]: { ...prev[group], [field]: value } }));

  const handleUpdateReusable = (sectionKey, sectionData) => {
    setForm((prev) => ({
      ...prev,
      reusableData: {
        ...(prev.reusableData || {}),
        [sectionKey]: sectionData,
      },
    }));
  };

  const handleToggleSection = (sectionKey, e) => {
    e?.stopPropagation?.();
    const statusKey = `reusable_${sectionKey}`;
    const nextVal = !(form.sectionStatus?.[statusKey] === true);
    setForm((prev) => ({
      ...prev,
      sectionStatus: {
        ...(prev.sectionStatus || {}),
        [statusKey]: nextVal,
      },
    }));
    if (nextVal) {
      setActiveTab(`reusable:${sectionKey}`);
    } else if (activeTab === `reusable:${sectionKey}`) {
      setActiveTab("banner");
    }
  };

  const requestClose = async () => {
    if (isSaving) return;
    if (isDirty) {
      const discard = await confirm({
        title: "Discard Unsaved Changes?",
        message: "You have edits that have not been saved. Close the editor and discard them?",
        confirmText: "Discard Changes",
        confirmVariant: "delete",
      });
      if (!discard) return;
    }
    onClose();
  };

  const editingReusableKey = activeTab.startsWith("reusable:")
    ? activeTab.replace(/^reusable:/, "")
    : null;

  return (
    <Modal
      isOpen
      onClose={requestClose}
      title={`Edit ${config.label} Page`}
      subtitle="Full-screen page builder with 11 reusable sections, resizable preview & instant sync."
      icon={FileTextIcon}
      placement="drawer"
      maxWidth="max-w-none"
      className="sm:rounded-none"
      bodyClassName="!p-0 !space-y-0 overflow-hidden"
      footer={
        <>
          <div className="mr-auto flex items-center gap-2">
            <ToggleSwitch
              enabled={form.sectionStatus?.page !== false}
              label="Page Active"
              onChange={(active) =>
                setForm((prev) => ({
                  ...prev,
                  sectionStatus: { ...(prev.sectionStatus || {}), page: active },
                }))
              }
            />
            <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
              {form.sectionStatus?.page !== false ? "Active on Website" : "Inactive (404)"}
            </span>
          </div>
          <Button variant="outline" size="md" onClick={requestClose} disabled={isSaving}>
            Cancel
          </Button>
          <Button
            variant="primary"
            size="md"
            leftIcon={<SaveIcon size={16} />}
            loading={isSaving}
            disabled={isSaving}
            onClick={() => onSave(form)}
          >
            Save {config.label}
          </Button>
        </>
      }
    >
      <div
        ref={splitContainerRef}
        className="flex-1 flex flex-col lg:flex-row h-full min-h-0 overflow-hidden relative"
      >
        {/* Left Editor Pane */}
        <div
          style={{ width: typeof window !== "undefined" && window.innerWidth >= 1024 ? `${editorPct}%` : undefined }}
          className="w-full lg:shrink-0 h-full overflow-y-auto modal-scrollbar p-4 sm:p-5 space-y-4"
        >
          {/* Horizontal Scrollable Reusable Sections Bar (All 11 Compact + Image Sections) */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <span>All Reusable Sections ({REUSABLE_SECTIONS.length}) — Toggle On/Off or Click to Edit</span>
              <span className="text-emerald-600 dark:text-emerald-400">
                {REUSABLE_SECTIONS.filter((s) => form.sectionStatus?.[`reusable_${s.key}`] === true).length} Active
              </span>
            </div>
            <div className="flex items-center gap-2 overflow-x-auto pb-1.5 sidebar-scroll">
              {REUSABLE_SECTIONS.map((section) => {
                const statusKey = `reusable_${section.key}`;
                const enabled = form.sectionStatus?.[statusKey] === true;
                const isEditingThis = editingReusableKey === section.key;
                return (
                  <div
                    key={section.key}
                    onClick={() => {
                      if (!enabled) {
                        handleToggleSection(section.key);
                      } else {
                        setActiveTab(`reusable:${section.key}`);
                      }
                    }}
                    className={
                      isEditingThis
                        ? "shrink-0 inline-flex items-center gap-1.5 pl-2.5 pr-1.5 py-1 rounded-full text-xs font-bold whitespace-nowrap bg-amber-500 text-slate-950 border border-amber-500 shadow-sm cursor-pointer transition"
                        : enabled
                          ? "shrink-0 inline-flex items-center gap-1.5 pl-2.5 pr-1.5 py-1 rounded-full text-xs font-bold whitespace-nowrap bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/25 cursor-pointer transition"
                          : "shrink-0 inline-flex items-center gap-1.5 pl-2.5 pr-1.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap bg-white dark:bg-[#10163a] text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:border-amber-400 cursor-pointer transition"
                    }
                    title={enabled ? `Edit ${section.label}` : `Enable & Edit ${section.label}`}
                  >
                    <span
                      className={
                        isEditingThis
                          ? "w-2 h-2 rounded-full bg-slate-950"
                          : enabled
                            ? "w-2 h-2 rounded-full bg-emerald-500"
                            : "w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-600"
                      }
                    />
                    <span>{section.label}</span>
                    {enabled && <SquarePenIcon size={11} className="opacity-75" />}
                    <button
                      type="button"
                      onClick={(e) => handleToggleSection(section.key, e)}
                      className={
                        enabled
                          ? isEditingThis
                            ? "text-[9px] uppercase font-extrabold px-1.5 py-0.5 rounded-full bg-slate-950/20 text-slate-950 cursor-pointer"
                            : "text-[9px] uppercase font-extrabold px-1.5 py-0.5 rounded-full bg-emerald-500 text-white hover:bg-emerald-600 cursor-pointer"
                          : "text-[9px] uppercase font-bold px-1.5 py-0.5 rounded-full bg-slate-200/80 dark:bg-slate-800 text-slate-500 hover:bg-amber-500 hover:text-white cursor-pointer"
                      }
                      title={enabled ? `Hide ${section.label}` : `Show ${section.label}`}
                    >
                      {enabled ? "On" : "Off"}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Core Page Tabs */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-x-auto no-scrollbar">
            {TABS.map((tab) => {
              const active = activeTab === tab.key;
              return (
                <Button
                  key={tab.key}
                  type="button"
                  size="xs"
                  variant={active ? "primary" : "ghost"}
                  leftIcon={<tab.icon size={12} />}
                  className="whitespace-nowrap"
                  aria-pressed={active}
                  onClick={() => setActiveTab(tab.key)}
                >
                  {tab.label}
                </Button>
              );
            })}
            {editingReusableKey && (
              <span className="ml-auto px-2.5 py-1 rounded-lg text-[11px] font-bold bg-amber-500/15 text-amber-600 dark:text-amber-400 whitespace-nowrap">
                Editing: {REUSABLE_SECTIONS.find((s) => s.key === editingReusableKey)?.label}
              </span>
            )}
          </div>

          {activeTab === "banner" && (
            <BannerTab banner={form.banner} onChange={setGroupField("banner")} />
          )}

          {activeTab === "document" && (
            <DocumentTab
              data={form.data}
              docHtml={form.doc}
              onDataChange={setGroupField("data")}
              onDocChange={(html) => setForm((prev) => ({ ...prev, doc: html }))}
            />
          )}

          {activeTab === "seo" && (
            <SeoTab seo={form.seo} pageLabel={config.label} onChange={setGroupField("seo")} />
          )}

          {editingReusableKey && (
            <ReusableSectionEditor
              sectionKey={editingReusableKey}
              form={form}
              onUpdate={handleUpdateReusable}
            />
          )}
        </div>

        {/* Resizable Vertical Drag Handle (Same Style as Admin Sidebar) */}
        <div
          onMouseDown={startResizing}
          className="hidden lg:flex relative w-0 z-30 cursor-col-resize group items-center justify-center select-none"
          title="Drag to resize editor & preview"
        >
          <div
            className={
              isResizing
                ? "absolute inset-y-0 -left-[1px] w-[3px] bg-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.8)] pointer-events-none"
                : "absolute inset-y-0 -left-[1px] w-[2px] bg-transparent group-hover:bg-amber-400/60 transition-colors pointer-events-none"
            }
          />
          <div
            className={
              isResizing
                ? "w-4 py-2 rounded-md bg-[#10173e] border border-amber-400 flex flex-col items-center justify-center gap-[3px] shadow-lg scale-110"
                : "w-4 py-2 rounded-md bg-[#10173e] border border-[#273377] flex flex-col items-center justify-center gap-[3px] shadow-lg group-hover:border-amber-400/70 transition-all"
            }
          >
            <span className="w-2.5 h-[2px] bg-slate-400 group-hover:bg-amber-300 rounded-full" />
            <span className="w-2.5 h-[2px] bg-slate-400 group-hover:bg-amber-300 rounded-full" />
            <span className="w-2.5 h-[2px] bg-slate-400 group-hover:bg-amber-300 rounded-full" />
            <span className="w-2.5 h-[2px] bg-slate-400 group-hover:bg-amber-300 rounded-full" />
          </div>
        </div>

        {/* Right Instant Live Preview Pane */}
        <div className="hidden lg:block flex-1 h-full min-h-0 overflow-hidden min-w-0">
          <PageLivePreviewPane
            config={config}
            form={form}
            activeTab={activeTab}
            isResizing={isResizing}
            onEditSection={(key) => setActiveTab(`reusable:${key}`)}
          />
        </div>
      </div>
    </Modal>
  );
}

function BannerTab({ banner = {}, onChange }) {
  return (
    <div className="space-y-4">
      <Modal.Section title="Top badge" description="Small pill above the heading.">
        <div className="grid grid-cols-1 md:grid-cols-[110px_1fr] gap-3 items-end">
          <IconSelector
            label="Icon"
            value={banner.tag_icon || ""}
            onChange={(icon) => onChange("tag_icon", icon)}
          />
          <Input
            label="Tag badge text (tag_title)"
            placeholder="e.g. Privacy & Data Protection"
            value={banner.tag_title || ""}
            onChange={(e) => onChange("tag_title", e.target.value)}
          />
        </div>
      </Modal.Section>

      <Modal.Section title="Heading & description" description="Primary text followed by highlighted text.">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            label="Heading (title_dark)"
            placeholder="e.g. Privacy"
            value={banner.title_dark || ""}
            onChange={(e) => onChange("title_dark", e.target.value)}
          />
          <Input
            label="Heading (title_light)"
            placeholder="e.g. Policy"
            value={banner.title_light || ""}
            onChange={(e) => onChange("title_light", e.target.value)}
          />
        </div>
        <div className="space-y-1">
          <Label text="Banner description (desc)" />
          <textarea
            rows={3}
            value={banner.desc || ""}
            onChange={(e) => onChange("desc", e.target.value)}
            placeholder="Short summary shown under the heading."
            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#080b20] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/15"
          />
        </div>
      </Modal.Section>

      <Modal.Section title="Breadcrumb & background" description="Optional breadcrumb label and background image.">
        <Input
          label="Breadcrumb label"
          placeholder="Defaults to the page title"
          value={banner.breadcrumb_label || ""}
          onChange={(e) => onChange("breadcrumb_label", e.target.value)}
        />
        <MediaCardUploader
          label="Background image (bg_img)"
          sublabel="PNG, JPG, WebP (recommended 1920x600)"
          value={banner.bg_img || ""}
          onUpload={(key) => onChange("bg_img", key)}
          onRemove={() => onChange("bg_img", "")}
          isActive
          maxWidth="max-w-md"
        />
      </Modal.Section>
    </div>
  );
}

function DocumentTab({ data = {}, docHtml = "", onDataChange, onDocChange }) {
  return (
    <div className="space-y-4">
      <Modal.Section title="Section heading" description="Heading displayed above the document body.">
        <Input
          label="Tag label (tag_title)"
          placeholder="e.g. Legal Document"
          value={data.tag_title || ""}
          onChange={(e) => onDataChange("tag_title", e.target.value)}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            label="Heading (title_dark)"
            placeholder="e.g. Our"
            value={data.title_dark || ""}
            onChange={(e) => onDataChange("title_dark", e.target.value)}
          />
          <Input
            label="Heading (title_light)"
            placeholder="e.g. Commitments"
            value={data.title_light || ""}
            onChange={(e) => onDataChange("title_light", e.target.value)}
          />
        </div>
        <div className="space-y-1">
          <Label text="Intro description (desc)" />
          <textarea
            rows={2}
            value={data.desc || ""}
            onChange={(e) => onDataChange("desc", e.target.value)}
            placeholder="Optional intro paragraph."
            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#080b20] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/15"
          />
        </div>
      </Modal.Section>

      <Modal.Section title="Full document (ReactQuill)" description="Rich HTML body rendered on the page.">
        <QuillEditor value={docHtml} onChange={onDocChange} minHeight={280} />
      </Modal.Section>
    </div>
  );
}

function SeoTab({ seo = {}, pageLabel, onChange }) {
  const titleLen = (seo.meta_title || "").length;
  const descLen = (seo.meta_description || "").length;

  return (
    <div className="space-y-4">
      <Modal.Section title="Search result" description="What Google shows for this page.">
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <Label text="Meta title" />
            <span className="text-[11px] font-semibold text-amber-500">
              {titleLen}/60 chars (recommended 50-60)
            </span>
          </div>
          <Input
            value={seo.meta_title || ""}
            onChange={(e) => onChange("meta_title", e.target.value)}
            placeholder={`${pageLabel} | MABRIX Digital Connect`}
          />
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <Label text="Meta description" />
            <span className="text-[11px] font-semibold text-amber-500">
              {descLen}/160 chars (recommended 140-160)
            </span>
          </div>
          <textarea
            rows={3}
            value={seo.meta_description || ""}
            onChange={(e) => onChange("meta_description", e.target.value)}
            placeholder="Short summary for search engines."
            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#080b20] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/15"
          />
        </div>

        <Input
          label="Target keywords"
          value={seo.meta_keywords || ""}
          onChange={(e) => onChange("meta_keywords", e.target.value)}
          placeholder="keyword1, keyword2, keyword3"
          hint="Comma-separated."
        />
      </Modal.Section>

      <Modal.Section title="Social share image" description="Used when the page link is shared (WhatsApp, Facebook, LinkedIn).">
        <MediaCardUploader
          label="OG share image"
          sublabel="Recommended: 1200x630"
          value={seo.og_image || ""}
          onUpload={(key) => onChange("og_image", key)}
          onRemove={() => onChange("og_image", "")}
          isActive
          maxWidth="max-w-md"
        />
      </Modal.Section>
    </div>
  );
}
