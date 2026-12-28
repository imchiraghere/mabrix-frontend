import React, { useState, useEffect } from "react";
import {
  FiX,
  FiSave,
  FiLayout,
  FiType,
  FiNavigation,
  FiTarget,
  FiMonitor,
  FiSmartphone,
  FiPlus,
  FiTrash2,
  FiEye,
} from "react-icons/fi";
import PopupDesignRenderer, { POPUP_TEMPLATES } from "@/components/global/popup-designs";
import MediaUploader from "../../../components/media-uploader";
import Select from "../../../components/select";
import cx from "../../../utils/tailwind-merge";
import {
  FREQUENCY_OPTIONS,
  NAVIGATION_LINK_OPTIONS,
  RADIUS_OPTIONS,
  SIZE_OPTIONS,
  WEBSITE_PAGE_OPTIONS,
  normalizePopupForm,
} from "../constants";

const TABS = [
  { id: "design", label: "Design", icon: FiLayout },
  { id: "content", label: "Content", icon: FiType },
  { id: "navigation", label: "Navigation", icon: FiNavigation },
  { id: "targeting", label: "Targeting", icon: FiTarget },
];

const INPUT_CLS =
  "w-full px-3.5 py-2 rounded-xl border border-[var(--input-border)] bg-[var(--input-bg)] text-[var(--input-text)] text-xs font-medium focus:outline-none focus:border-amber-500";
const LABEL_CLS = "block text-[11px] font-bold text-[var(--text-2)] uppercase tracking-wider mb-1";

function ToggleRow({ label, hint, checked, onChange }) {
  return (
    <label className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-[var(--panel-2)] border border-[var(--border)] cursor-pointer">
      <div className="min-w-0">
        <span className="text-xs font-bold text-[var(--text-1)] block">{label}</span>
        {hint && <span className="text-[10px] text-[var(--text-2)] block">{hint}</span>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={Boolean(checked)}
        onClick={(e) => {
          e.preventDefault();
          onChange(!checked);
        }}
        className={cx(
          "relative w-10 h-5.5 rounded-full transition-colors shrink-0 cursor-pointer",
          checked ? "bg-amber-500" : "bg-slate-300 dark:bg-slate-700"
        )}
      >
        <span
          className={cx(
            "absolute top-0.5 left-0.5 w-4.5 h-4.5 rounded-full bg-white shadow transition-transform",
            checked && "translate-x-4.5"
          )}
        />
      </button>
    </label>
  );
}

export default function PopupEditorModal({
  isOpen,
  initialData,
  isSaving = false,
  onClose,
  onSave,
}) {
  const [form, setForm] = useState(() => normalizePopupForm(initialData || {}));
  const [activeTab, setActiveTab] = useState("design");
  const [previewDevice, setPreviewDevice] = useState("desktop");
  const [customPathInput, setCustomPathInput] = useState("");
  const [excludeInput, setExcludeInput] = useState("");
  const [newHighlight, setNewHighlight] = useState("");

  useEffect(() => {
    if (isOpen) {
      setForm(normalizePopupForm(initialData || {}));
      setActiveTab("design");
      setCustomPathInput("");
      setExcludeInput("");
      setNewHighlight("");
    }
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  const isEditing = Boolean(initialData?.id);
  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const applyTemplate = (tpl) => {
    setForm((prev) => ({
      ...prev,
      template: tpl.id,
      image_position: tpl.defaultImagePosition,
      bg_color: tpl.defaultColors.bg_color,
      text_color: tpl.defaultColors.text_color,
      accent_color: tpl.defaultColors.accent_color,
      overlay_opacity: tpl.defaultColors.overlay_opacity,
      show_image: tpl.defaultImagePosition !== "none",
    }));
  };

  const toggleTargetPage = (path) => {
    setForm((prev) => {
      const current = Array.isArray(prev.target_pages) ? prev.target_pages : [];
      const exists = current.includes(path);
      return {
        ...prev,
        target_pages: exists ? current.filter((p) => p !== path) : [...current, path],
      };
    });
  };

  const addCustomTarget = () => {
    const clean = customPathInput.trim();
    if (!clean) return;
    const normalized = clean.startsWith("/") ? clean : `/${clean}`;
    if (!form.target_pages.includes(normalized)) {
      update("target_pages", [...form.target_pages, normalized]);
    }
    setCustomPathInput("");
  };

  const addExcludePath = () => {
    const clean = excludeInput.trim();
    if (!clean) return;
    const normalized = clean.startsWith("/") ? clean : `/${clean}`;
    if (!form.exclude_pages.includes(normalized)) {
      update("exclude_pages", [...form.exclude_pages, normalized]);
    }
    setExcludeInput("");
  };

  const addHighlight = () => {
    const clean = newHighlight.trim();
    if (!clean) return;
    update("highlights", [...(form.highlights || []), clean]);
    setNewHighlight("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!String(form.title || "").trim()) {
      setActiveTab("content");
      return;
    }
    onSave?.(form);
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-2 sm:p-4 bg-slate-950/75 backdrop-blur-sm">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-[1380px] h-[94vh] rounded-3xl bg-[var(--panel)] border border-[var(--border)] shadow-2xl flex flex-col overflow-hidden"
      >
        {/* Top bar */}
        <div className="px-4 sm:px-6 py-3.5 border-b border-[var(--border)] flex items-center justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <h2 className="text-base sm:text-lg font-extrabold text-[var(--text-1)] truncate">
              {isEditing ? "Edit Pop-up" : "Create New Pop-up"}
            </h2>
            <p className="text-[11px] text-[var(--text-2)] truncate">
              Customize design, copy, click navigation, page targeting &amp; display schedule with live preview.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => update("is_active", !form.is_active)}
              className={cx(
                "hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer",
                form.is_active
                  ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30"
                  : "bg-slate-500/10 text-slate-500 border-slate-500/30"
              )}
            >
              <span
                className={cx(
                  "w-2 h-2 rounded-full",
                  form.is_active ? "bg-emerald-500" : "bg-slate-400"
                )}
              />
              {form.is_active ? "Visible on Site" : "Hidden"}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 rounded-xl flex items-center justify-center border border-[var(--border)] text-[var(--text-2)] hover:text-[var(--text-1)] hover:bg-[var(--panel-2)] cursor-pointer"
            >
              <FiX size={18} />
            </button>
          </div>
        </div>

        {/* Main Split Area */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 min-h-0 overflow-hidden">
          {/* Left Form Panel */}
          <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[var(--border)] flex flex-col min-h-0 overflow-hidden">
            {/* Tabs */}
            <div className="px-3 py-2 border-b border-[var(--border)] flex items-center gap-1 overflow-x-auto shrink-0 bg-[var(--panel-2)]">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={cx(
                      "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer",
                      active
                        ? "bg-[#0e133e] text-white dark:bg-amber-500 dark:text-slate-950 shadow-xs"
                        : "text-[var(--text-2)] hover:bg-[var(--panel)] hover:text-[var(--text-1)]"
                    )}
                  >
                    <Icon size={13} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Tab Content */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
              {activeTab === "design" && (
                <>
                  <div>
                    <label className={LABEL_CLS}>Choose UI Design Template (5 Presets)</label>
                    <div className="grid grid-cols-1 gap-2">
                      {POPUP_TEMPLATES.map((tpl, idx) => {
                        const selected = form.template === tpl.id;
                        return (
                          <button
                            key={tpl.id}
                            type="button"
                            onClick={() => applyTemplate(tpl)}
                            className={cx(
                              "text-left p-3 rounded-xl border transition-all cursor-pointer",
                              selected
                                ? "bg-amber-500/10 border-amber-500 shadow-xs"
                                : "bg-[var(--panel-2)] border-[var(--border)] hover:border-amber-400/50"
                            )}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-extrabold text-[var(--text-1)]">
                                {idx + 1}. {tpl.name}
                              </span>
                              <span className="text-[9px] font-bold uppercase px-2 py-0.5 rounded-full bg-slate-900/10 dark:bg-white/10 text-[var(--text-2)]">
                                {tpl.tag}
                              </span>
                            </div>
                            <p className="text-[10.5px] text-[var(--text-2)] mt-1 leading-snug">
                              {tpl.desc}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <Select
                      label="Popup Size"
                      size="sm"
                      value={form.size}
                      onChange={(val) => update("size", val)}
                      options={SIZE_OPTIONS}
                      searchable={false}
                    />
                    <Select
                      label="Corner Radius"
                      size="sm"
                      value={form.border_radius}
                      onChange={(val) => update("border_radius", val)}
                      options={RADIUS_OPTIONS}
                      searchable={false}
                    />
                  </div>

                  {form.show_image !== false && (
                    <div className="p-3 rounded-2xl bg-[var(--panel-2)] border border-[var(--border)] space-y-2.5">
                      <MediaUploader
                        label="Pop-up Image / Banner"
                        value={form.image}
                        onChange={(val) => update("image", val)}
                        placeholder="https://... or select from gallery"
                      />
                    </div>
                  )}

                  {form.template === "split_image" && (
                    <div>
                      <label className={LABEL_CLS}>Image Position</label>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { value: "left", label: "Left Side" },
                          { value: "right", label: "Right Side" },
                        ].map((opt) => (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() => update("image_position", opt.value)}
                            className={cx(
                              "py-2 px-3 rounded-xl border text-xs font-bold cursor-pointer",
                              form.image_position === opt.value
                                ? "bg-amber-500 text-white border-amber-500"
                                : "bg-[var(--panel-2)] border-[var(--border)] text-[var(--text-1)]"
                            )}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className={LABEL_CLS}>Background</label>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="color"
                          value={form.bg_color || "#ffffff"}
                          onChange={(e) => update("bg_color", e.target.value)}
                          className="w-9 h-9 rounded-lg border border-[var(--border)] cursor-pointer p-0.5 bg-transparent"
                        />
                        <input
                          type="text"
                          value={form.bg_color || ""}
                          onChange={(e) => update("bg_color", e.target.value)}
                          className={cx(INPUT_CLS, "font-mono text-[10px] px-2")}
                        />
                      </div>
                    </div>
                    <div>
                      <label className={LABEL_CLS}>Text Color</label>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="color"
                          value={form.text_color || "#0e133e"}
                          onChange={(e) => update("text_color", e.target.value)}
                          className="w-9 h-9 rounded-lg border border-[var(--border)] cursor-pointer p-0.5 bg-transparent"
                        />
                        <input
                          type="text"
                          value={form.text_color || ""}
                          onChange={(e) => update("text_color", e.target.value)}
                          className={cx(INPUT_CLS, "font-mono text-[10px] px-2")}
                        />
                      </div>
                    </div>
                    <div>
                      <label className={LABEL_CLS}>Accent / CTA</label>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="color"
                          value={form.accent_color || "#f97316"}
                          onChange={(e) => update("accent_color", e.target.value)}
                          className="w-9 h-9 rounded-lg border border-[var(--border)] cursor-pointer p-0.5 bg-transparent"
                        />
                        <input
                          type="text"
                          value={form.accent_color || ""}
                          onChange={(e) => update("accent_color", e.target.value)}
                          className={cx(INPUT_CLS, "font-mono text-[10px] px-2")}
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className={LABEL_CLS}>Image Overlay Opacity</label>
                      <span className="text-xs font-bold text-amber-500">
                        {form.overlay_opacity}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={90}
                      value={form.overlay_opacity ?? 55}
                      onChange={(e) => update("overlay_opacity", Number(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>

                  <div className="space-y-2 pt-2 border-t border-[var(--border)]">
                    <span className={LABEL_CLS}>Show / Hide Elements</span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <ToggleRow
                        label="Show Image"
                        checked={form.show_image !== false}
                        onChange={(v) => update("show_image", v)}
                      />
                      <ToggleRow
                        label="Show Badge"
                        checked={form.show_badge !== false}
                        onChange={(v) => update("show_badge", v)}
                      />
                      <ToggleRow
                        label="Show Subtitle"
                        checked={form.show_subtitle !== false}
                        onChange={(v) => update("show_subtitle", v)}
                      />
                      <ToggleRow
                        label="Show Description"
                        checked={form.show_description !== false}
                        onChange={(v) => update("show_description", v)}
                      />
                      <ToggleRow
                        label="Show Highlights"
                        checked={form.show_highlights !== false}
                        onChange={(v) => update("show_highlights", v)}
                      />
                      <ToggleRow
                        label="Show Promo Code"
                        checked={form.show_promo_code !== false}
                        onChange={(v) => update("show_promo_code", v)}
                      />
                      <ToggleRow
                        label="Close Button (X)"
                        checked={form.show_close_button !== false}
                        onChange={(v) => update("show_close_button", v)}
                      />
                      <ToggleRow
                        label="Dismiss Text"
                        checked={form.show_dismiss_text !== false}
                        onChange={(v) => update("show_dismiss_text", v)}
                      />
                    </div>
                  </div>
                </>
              )}

              {activeTab === "content" && (
                <>
                  <div>
                    <label className={LABEL_CLS}>Internal Pop-up Name *</label>
                    <input
                      type="text"
                      required
                      value={form.title}
                      onChange={(e) => update("title", e.target.value)}
                      placeholder="e.g. Diwali Growth Offer 2026"
                      className={INPUT_CLS}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className={LABEL_CLS}>Offer Badge Text</label>
                      <input
                        type="text"
                        value={form.badge_text}
                        onChange={(e) => update("badge_text", e.target.value)}
                        placeholder="EXCLUSIVE OFFER"
                        className={INPUT_CLS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLS}>Promo / Coupon Code</label>
                      <input
                        type="text"
                        value={form.promo_code}
                        onChange={(e) => update("promo_code", e.target.value.toUpperCase())}
                        placeholder="MABRIX25"
                        className={cx(INPUT_CLS, "font-mono uppercase")}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={LABEL_CLS}>Headline</label>
                    <input
                      type="text"
                      value={form.headline}
                      onChange={(e) => update("headline", e.target.value)}
                      placeholder="Unlock 25% Off Your First Campaign"
                      className={INPUT_CLS}
                    />
                  </div>

                  <div>
                    <label className={LABEL_CLS}>Subtitle / Highlight Line</label>
                    <input
                      type="text"
                      value={form.subtitle}
                      onChange={(e) => update("subtitle", e.target.value)}
                      placeholder="Limited-time offer for new clients"
                      className={INPUT_CLS}
                    />
                  </div>

                  <div>
                    <label className={LABEL_CLS}>Description Message</label>
                    <textarea
                      rows={3}
                      value={form.description}
                      onChange={(e) => update("description", e.target.value)}
                      placeholder="Describe your offer, announcement, or update..."
                      className={INPUT_CLS}
                    />
                  </div>

                  <div>
                    <label className={LABEL_CLS}>Highlights / Bullet Points</label>
                    <div className="space-y-1.5 mb-2">
                      {(form.highlights || []).map((item, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <input
                            type="text"
                            value={item}
                            onChange={(e) => {
                              const next = [...form.highlights];
                              next[idx] = e.target.value;
                              update("highlights", next);
                            }}
                            className={INPUT_CLS}
                          />
                          <button
                            type="button"
                            onClick={() =>
                              update(
                                "highlights",
                                form.highlights.filter((_, i) => i !== idx)
                              )
                            }
                            className="p-2 rounded-lg text-rose-500 hover:bg-rose-500/10 cursor-pointer shrink-0"
                          >
                            <FiTrash2 size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={newHighlight}
                        onChange={(e) => setNewHighlight(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            addHighlight();
                          }
                        }}
                        placeholder="Add bullet point..."
                        className={INPUT_CLS}
                      />
                      <button
                        type="button"
                        onClick={addHighlight}
                        className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-amber-500 text-white text-xs font-bold shrink-0 cursor-pointer"
                      >
                        <FiPlus size={14} /> Add
                      </button>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[var(--border)]">
                    <MediaUploader
                      label="Pop-up Image / Banner"
                      value={form.image}
                      onChange={(val) => update("image", val)}
                      placeholder="https://... or select from gallery"
                    />
                  </div>
                </>
              )}

              {activeTab === "navigation" && (
                <>
                  <div className="p-3.5 rounded-2xl bg-[var(--panel-2)] border border-[var(--border)] space-y-3">
                    <span className="text-xs font-extrabold text-[var(--text-1)] block">
                      Primary Action Button (CTA)
                    </span>
                    <div>
                      <label className={LABEL_CLS}>Button Text</label>
                      <input
                        type="text"
                        value={form.cta_text}
                        onChange={(e) => update("cta_text", e.target.value)}
                        placeholder="Claim This Offer"
                        className={INPUT_CLS}
                      />
                    </div>
                    <Select
                      label="Quick Select Website Page"
                      size="sm"
                      searchable
                      placeholder="Choose internal page or enter custom URL below"
                      value={
                        NAVIGATION_LINK_OPTIONS.some((o) => o.value === form.cta_url)
                          ? form.cta_url
                          : ""
                      }
                      onChange={(val) => {
                        if (val) update("cta_url", val);
                      }}
                      options={NAVIGATION_LINK_OPTIONS.map((o) => ({
                        label: o.label,
                        value: o.value,
                        description: o.value,
                      }))}
                    />
                    <div>
                      <label className={LABEL_CLS}>Navigate To URL / Path</label>
                      <input
                        type="text"
                        value={form.cta_url}
                        onChange={(e) => update("cta_url", e.target.value)}
                        placeholder="/products or https://..."
                        className={cx(INPUT_CLS, "font-mono")}
                      />
                    </div>
                    <ToggleRow
                      label="Open in new tab"
                      checked={Boolean(form.cta_open_new_tab)}
                      onChange={(v) => update("cta_open_new_tab", v)}
                    />
                  </div>

                  <div className="p-3.5 rounded-2xl bg-[var(--panel-2)] border border-[var(--border)] space-y-3">
                    <ToggleRow
                      label="Show Secondary Button"
                      checked={form.show_secondary_button !== false}
                      onChange={(v) => update("show_secondary_button", v)}
                    />
                    {form.show_secondary_button !== false && (
                      <>
                        <div>
                          <label className={LABEL_CLS}>Secondary Button Text</label>
                          <input
                            type="text"
                            value={form.secondary_text}
                            onChange={(e) => update("secondary_text", e.target.value)}
                            placeholder="Explore Services"
                            className={INPUT_CLS}
                          />
                        </div>
                        <div>
                          <label className={LABEL_CLS}>Secondary Link URL / Path</label>
                          <input
                            type="text"
                            value={form.secondary_url}
                            onChange={(e) => update("secondary_url", e.target.value)}
                            placeholder="/products"
                            className={cx(INPUT_CLS, "font-mono")}
                          />
                        </div>
                        <ToggleRow
                          label="Open secondary link in new tab"
                          checked={Boolean(form.secondary_open_new_tab)}
                          onChange={(v) => update("secondary_open_new_tab", v)}
                        />
                      </>
                    )}
                  </div>

                  <div className="p-3.5 rounded-2xl bg-[var(--panel-2)] border border-[var(--border)] space-y-3">
                    <ToggleRow
                      label="Make Entire Pop-up Clickable"
                      hint="Clicking anywhere on the card navigates to the URL below."
                      checked={Boolean(form.card_clickable)}
                      onChange={(v) => update("card_clickable", v)}
                    />
                    {form.card_clickable && (
                      <>
                        <input
                          type="text"
                          value={form.card_click_url}
                          onChange={(e) => update("card_click_url", e.target.value)}
                          placeholder="/contact-us or https://..."
                          className={cx(INPUT_CLS, "font-mono")}
                        />
                        <ToggleRow
                          label="Open card link in new tab"
                          checked={Boolean(form.card_click_new_tab)}
                          onChange={(v) => update("card_click_new_tab", v)}
                        />
                      </>
                    )}
                  </div>

                  <div>
                    <label className={LABEL_CLS}>Dismiss Link Text</label>
                    <input
                      type="text"
                      value={form.dismiss_text}
                      onChange={(e) => update("dismiss_text", e.target.value)}
                      placeholder="No thanks, maybe later"
                      className={INPUT_CLS}
                    />
                  </div>
                </>
              )}

              {activeTab === "targeting" && (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <Select
                      label="Publish Status"
                      size="sm"
                      searchable={false}
                      value={form.status}
                      onChange={(val) => update("status", val)}
                      options={[
                        { label: "Published", value: "Published", description: "Live when active toggle is on" },
                        { label: "Draft", value: "Draft", description: "Saved privately, not shown on website" },
                      ]}
                    />
                    <div>
                      <label className={LABEL_CLS}>Priority Order</label>
                      <input
                        type="number"
                        value={form.sort_order}
                        onChange={(e) => update("sort_order", Number(e.target.value))}
                        className={INPUT_CLS}
                        title="Lower number shows first when multiple pop-ups match"
                      />
                    </div>
                  </div>

                  <ToggleRow
                    label="Show / Hide Pop-up (Active)"
                    hint="Turn off to instantly hide from website without deleting."
                    checked={Boolean(form.is_active)}
                    onChange={(v) => update("is_active", v)}
                  />

                  <div className="space-y-2 pt-2 border-t border-[var(--border)]">
                    <label className={LABEL_CLS}>Which Pages Show This Pop-up?</label>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { value: "all", label: "All Website Pages" },
                        { value: "specific", label: "Specific Pages Only" },
                      ].map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => update("target_mode", opt.value)}
                          className={cx(
                            "py-2 px-3 rounded-xl border text-xs font-bold cursor-pointer",
                            form.target_mode === opt.value
                              ? "bg-amber-500 text-white border-amber-500"
                              : "bg-[var(--panel-2)] border-[var(--border)] text-[var(--text-1)]"
                          )}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>

                    {form.target_mode === "specific" && (
                      <div className="p-3 rounded-2xl bg-[var(--panel-2)] border border-[var(--border)] space-y-2.5">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-48 overflow-y-auto">
                          {WEBSITE_PAGE_OPTIONS.map((page) => {
                            const checked = (form.target_pages || []).includes(page.path);
                            return (
                              <label
                                key={page.path}
                                className="flex items-center gap-2 text-xs font-medium text-[var(--text-1)] p-1.5 rounded-lg hover:bg-[var(--panel)] cursor-pointer"
                              >
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() => toggleTargetPage(page.path)}
                                  className="accent-amber-500 rounded"
                                />
                                <span className="truncate">{page.label}</span>
                              </label>
                            );
                          })}
                        </div>
                        <div className="flex items-center gap-2 pt-2 border-t border-[var(--border)]">
                          <input
                            type="text"
                            value={customPathInput}
                            onChange={(e) => setCustomPathInput(e.target.value)}
                            placeholder="Custom path e.g. /promo/*"
                            className={cx(INPUT_CLS, "font-mono")}
                          />
                          <button
                            type="button"
                            onClick={addCustomTarget}
                            className="px-3 py-2 rounded-xl bg-amber-500 text-white text-xs font-bold shrink-0 cursor-pointer"
                          >
                            Add
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className={LABEL_CLS}>Exclude Specific Paths (Optional)</label>
                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {(form.exclude_pages || []).map((p) => (
                        <span
                          key={p}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-500/10 text-rose-500 text-[11px] font-mono font-bold"
                        >
                          {p}
                          <button
                            type="button"
                            onClick={() =>
                              update(
                                "exclude_pages",
                                form.exclude_pages.filter((x) => x !== p)
                              )
                            }
                            className="cursor-pointer"
                          >
                            <FiX size={12} />
                          </button>
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={excludeInput}
                        onChange={(e) => setExcludeInput(e.target.value)}
                        placeholder="/privacy-policy"
                        className={cx(INPUT_CLS, "font-mono")}
                      />
                      <button
                        type="button"
                        onClick={addExcludePath}
                        className="px-3 py-2 rounded-xl border border-[var(--border)] bg-[var(--panel-2)] text-xs font-bold text-[var(--text-1)] shrink-0 cursor-pointer"
                      >
                        Exclude
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[var(--border)]">
                    <Select
                      label="Display Frequency"
                      size="sm"
                      searchable={false}
                      value={form.frequency}
                      onChange={(val) => update("frequency", val)}
                      options={FREQUENCY_OPTIONS.map((o) => ({
                        label: o.label,
                        value: o.value,
                        description: o.desc,
                      }))}
                    />
                    <div>
                      <label className={LABEL_CLS}>Open Delay (ms)</label>
                      <input
                        type="number"
                        min={0}
                        max={30000}
                        step={100}
                        value={form.delay_ms}
                        onChange={(e) => update("delay_ms", Number(e.target.value))}
                        className={INPUT_CLS}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className={LABEL_CLS}>Schedule Start (Optional)</label>
                      <input
                        type="datetime-local"
                        value={form.start_date || ""}
                        onChange={(e) => update("start_date", e.target.value)}
                        className={INPUT_CLS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLS}>Schedule End (Optional)</label>
                      <input
                        type="datetime-local"
                        value={form.end_date || ""}
                        onChange={(e) => update("end_date", e.target.value)}
                        className={INPUT_CLS}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <ToggleRow
                      label="Show on Desktop"
                      checked={form.show_on_desktop !== false}
                      onChange={(v) => update("show_on_desktop", v)}
                    />
                    <ToggleRow
                      label="Show on Mobile"
                      checked={form.show_on_mobile !== false}
                      onChange={(v) => update("show_on_mobile", v)}
                    />
                    <ToggleRow
                      label="Close on Backdrop Click"
                      checked={form.dismiss_on_backdrop !== false}
                      onChange={(v) => update("dismiss_on_backdrop", v)}
                    />
                    <ToggleRow
                      label="Close on Esc Key"
                      checked={form.dismiss_on_esc !== false}
                      onChange={(v) => update("dismiss_on_esc", v)}
                    />
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Right Live Preview Panel */}
          <div className="lg:col-span-7 bg-slate-900 relative flex flex-col min-h-[320px] overflow-hidden">
            <div className="px-4 py-2.5 border-b border-white/10 flex items-center justify-between gap-3 shrink-0 bg-slate-950/60">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-300">
                <FiEye size={14} className="text-amber-400" />
                <span>Live Website Preview</span>
              </div>
              <div className="flex items-center gap-1 bg-white/10 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setPreviewDevice("desktop")}
                  className={cx(
                    "inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer",
                    previewDevice === "desktop"
                      ? "bg-amber-500 text-white"
                      : "text-slate-300 hover:text-white"
                  )}
                >
                  <FiMonitor size={12} /> Desktop
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewDevice("mobile")}
                  className={cx(
                    "inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer",
                    previewDevice === "mobile"
                      ? "bg-amber-500 text-white"
                      : "text-slate-300 hover:text-white"
                  )}
                >
                  <FiSmartphone size={12} /> Mobile
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-5 sm:p-8 flex items-center justify-center relative">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.14),transparent_60%)] pointer-events-none" />
              <div
                className={cx(
                  "relative z-10 w-full flex items-center justify-center transition-all duration-200",
                  previewDevice === "mobile" ? "max-w-[360px]" : "max-w-[820px]"
                )}
              >
                <PopupDesignRenderer
                  popup={form}
                  isPreview
                  onClose={() => {}}
                  onNavigate={() => {}}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-4 sm:px-6 py-3 border-t border-[var(--border)] bg-[var(--panel-2)] flex items-center justify-between gap-3 shrink-0">
          <div className="text-[11px] text-[var(--text-2)] hidden sm:block">
            Target:{" "}
            <strong className="text-[var(--text-1)]">
              {form.target_mode === "specific"
                ? `${(form.target_pages || []).length} specific page(s)`
                : "All public pages"}
            </strong>{" "}
            • Delay: <strong className="text-[var(--text-1)]">{form.delay_ms}ms</strong>
          </div>
          <div className="flex items-center gap-2 ml-auto">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-bold border border-[var(--border)] bg-[var(--panel)] text-[var(--text-1)] hover:bg-[var(--panel-2)] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-extrabold bg-gradient-to-r from-[#f97316] via-[#f59e0b] to-[#ffbe18] text-white shadow-md shadow-orange-500/25 hover:opacity-95 disabled:opacity-60 cursor-pointer"
            >
              <FiSave size={14} />
              <span>{isSaving ? "Saving..." : isEditing ? "Update Pop-up" : "Create Pop-up"}</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
