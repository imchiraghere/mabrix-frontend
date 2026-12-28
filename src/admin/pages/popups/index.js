import React, { useState, useEffect, useCallback, useMemo } from "react";
import {
  FiPlus,
  FiSearch,
  FiEye,
  FiEdit2,
  FiTrash2,
  FiCopy,
  FiLayers,
  FiRefreshCw,
  FiGlobe,
  FiCheckCircle,
  FiEyeOff,
  FiX,
  FiTarget,
  FiClock,
  FiArrowRight,
} from "react-icons/fi";
import PopupDesignRenderer, { POPUP_TEMPLATES } from "@/components/global/popup-designs";
import {
  getPopups,
  createPopup,
  updatePopup,
  deletePopup,
} from "../../api/popups";
import { showToast } from "../../utils/toast";
import { TOAST_TYPE } from "../../utils/constant";
import { useConfirmModal } from "../../components/confirm-modal";
import cx from "../../utils/tailwind-merge";
import {
  DEFAULT_POPUP_DATA,
  FREQUENCY_OPTIONS,
  getScheduleState,
  getTemplateMeta,
} from "./constants";
import PopupEditorModal from "./components/popup-editor-modal";
import TemplateGalleryModal from "./components/template-gallery-modal";

export default function PopupsAdminPage() {
  const { confirm } = useConfirmModal();

  const [popups, setPopups] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all"); // all | active | hidden | draft

  const [editorState, setEditorState] = useState({ open: false, data: null });
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [previewPopup, setPreviewPopup] = useState(null);

  const loadPopups = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await getPopups();
      const rows = Array.isArray(res?.data?.data)
        ? res.data.data
        : Array.isArray(res?.data?.rows)
          ? res.data.rows
          : Array.isArray(res?.data)
            ? res.data
            : [];
      setPopups(rows);
    } catch (err) {
      showToast({
        title: "Load Failed",
        message: err?.response?.data?.error || "Could not load pop-ups.",
        type: TOAST_TYPE.ERROR,
      });
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPopups();
  }, [loadPopups]);

  const stats = useMemo(() => {
    const total = popups.length;
    const active = popups.filter((p) => p.status === "Published" && p.is_active !== false).length;
    const hidden = popups.filter((p) => p.is_active === false || p.status !== "Published").length;
    const targeted = popups.filter((p) => p.target_mode === "specific").length;
    return { total, active, hidden, targeted };
  }, [popups]);

  const filteredPopups = useMemo(() => {
    const q = search.trim().toLowerCase();
    return popups.filter((p) => {
      if (filter === "active" && !(p.status === "Published" && p.is_active !== false)) return false;
      if (filter === "hidden" && p.is_active !== false) return false;
      if (filter === "draft" && p.status !== "Draft") return false;
      if (!q) return true;
      return (
        String(p.title || "").toLowerCase().includes(q) ||
        String(p.headline || "").toLowerCase().includes(q) ||
        String(p.template || "").toLowerCase().includes(q) ||
        String(p.promo_code || "").toLowerCase().includes(q)
      );
    });
  }, [popups, search, filter]);

  const handleSavePopup = async (form) => {
    setIsSaving(true);
    try {
      const payload = {
        ...form,
        start_date: form.start_date ? new Date(form.start_date).toISOString() : null,
        end_date: form.end_date ? new Date(form.end_date).toISOString() : null,
      };
      if (editorState.data?.id) {
        await updatePopup({ id: editorState.data.id, ...payload });
        showToast({
          title: "Pop-up Updated",
          message: `"${form.title}" has been updated.`,
          type: TOAST_TYPE.SUCCESS,
        });
      } else {
        await createPopup(payload);
        showToast({
          title: "Pop-up Created",
          message: `"${form.title}" is ready and saved.`,
          type: TOAST_TYPE.SUCCESS,
        });
      }
      setEditorState({ open: false, data: null });
      await loadPopups();
    } catch (err) {
      showToast({
        title: "Save Failed",
        message: err?.response?.data?.error || "Could not save pop-up.",
        type: TOAST_TYPE.ERROR,
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleToggleActive = async (item) => {
    const nextActive = !(item.is_active !== false);
    try {
      setPopups((prev) =>
        prev.map((p) => (p.id === item.id ? { ...p, is_active: nextActive } : p))
      );
      await updatePopup({ id: item.id, is_active: nextActive });
      showToast({
        title: nextActive ? "Pop-up Shown" : "Pop-up Hidden",
        message: `"${item.title}" is now ${nextActive ? "visible on the website" : "hidden"}.`,
        type: TOAST_TYPE.INFO,
      });
    } catch (err) {
      await loadPopups();
      showToast({
        title: "Update Failed",
        message: err?.response?.data?.error || "Could not toggle visibility.",
        type: TOAST_TYPE.ERROR,
      });
    }
  };

  const handleDuplicate = async (item) => {
    try {
      const { id, created_at, updated_at, ...rest } = item;
      await createPopup({
        ...rest,
        title: `${item.title} (Copy)`,
        is_active: false,
        status: "Draft",
      });
      showToast({
        title: "Pop-up Duplicated",
        message: `Created a draft copy of "${item.title}".`,
        type: TOAST_TYPE.SUCCESS,
      });
      await loadPopups();
    } catch (err) {
      showToast({
        title: "Duplicate Failed",
        message: err?.response?.data?.error || "Could not duplicate pop-up.",
        type: TOAST_TYPE.ERROR,
      });
    }
  };

  const handleDelete = async (item) => {
    const ok = await confirm({
      title: `Delete "${item.title}"?`,
      message: "This pop-up will be removed from the admin panel and website.",
      confirmText: "Delete",
      variant: "danger",
    });
    if (!ok) return;

    try {
      await deletePopup(item.id);
      showToast({
        title: "Pop-up Deleted",
        message: `"${item.title}" has been deleted.`,
        type: TOAST_TYPE.SUCCESS,
      });
      await loadPopups();
    } catch (err) {
      showToast({
        title: "Delete Failed",
        message: err?.response?.data?.error || "Could not delete pop-up.",
        type: TOAST_TYPE.ERROR,
      });
    }
  };

  const handleSelectTemplateFromGallery = (tpl, modePreset = null) => {
    setGalleryOpen(false);
    const presetFields = modePreset
      ? {
          badge_text: modePreset.badge_text,
          headline: modePreset.headline,
          subtitle: modePreset.subtitle,
          description: modePreset.description,
          highlights: modePreset.highlights,
          promo_code: modePreset.promo_code,
          show_promo_code: modePreset.show_promo_code,
          cta_text: modePreset.cta_text,
          cta_url: modePreset.cta_url,
          secondary_text: modePreset.secondary_text,
          secondary_url: modePreset.secondary_url,
        }
      : {};
    setEditorState({
      open: true,
      data: {
        ...DEFAULT_POPUP_DATA,
        ...presetFields,
        title: `${tpl.name} ${modePreset?.id === "welcome" ? "Welcome" : "Campaign"}`,
        template: tpl.id,
        image_position: tpl.defaultImagePosition,
        bg_color: tpl.defaultColors.bg_color,
        text_color: tpl.defaultColors.text_color,
        accent_color: tpl.defaultColors.accent_color,
        overlay_opacity: tpl.defaultColors.overlay_opacity,
        show_image: tpl.defaultImagePosition !== "none",
      },
    });
  };

  const filterTabs = [
    { id: "all", label: "All", count: stats.total },
    { id: "active", label: "Active Live", count: stats.active },
    { id: "hidden", label: "Hidden", count: popups.filter((p) => p.is_active === false).length },
    { id: "draft", label: "Drafts", count: popups.filter((p) => p.status === "Draft").length },
  ];

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-[var(--text-1)] tracking-tight">
            Website Pop-ups
          </h1>
          <p className="text-xs sm:text-sm text-[var(--text-2)] mt-0.5">
            Create &amp; manage center welcome/offer pop-ups, click navigation, 5 UI design templates, and page targeting.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={loadPopups}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border border-[var(--border)] bg-[var(--panel)] text-[var(--text-1)] hover:bg-[var(--panel-2)] cursor-pointer"
          >
            <FiRefreshCw size={14} />
            <span className="hidden sm:inline">Refresh</span>
          </button>

          <button
            type="button"
            onClick={() => setGalleryOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border border-amber-500/40 bg-amber-500/10 text-amber-600 dark:text-amber-400 hover:bg-amber-500/20 cursor-pointer"
          >
            <FiLayers size={14} />
            <span>Preview 5 Designs</span>
          </button>

          <button
            type="button"
            onClick={() => setEditorState({ open: true, data: null })}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-extrabold bg-gradient-to-r from-[#f97316] via-[#f59e0b] to-[#ffbe18] text-white shadow-md shadow-orange-500/20 hover:opacity-95 cursor-pointer"
          >
            <FiPlus size={15} />
            <span>Create Pop-up</span>
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: "Total Pop-ups", value: stats.total, icon: FiLayers, color: "text-blue-500 bg-blue-500/10" },
          { label: "Active Live", value: stats.active, icon: FiCheckCircle, color: "text-emerald-500 bg-emerald-500/10" },
          { label: "Hidden / Drafts", value: stats.hidden, icon: FiEyeOff, color: "text-slate-500 bg-slate-500/10" },
          { label: "Page Targeted", value: stats.targeted, icon: FiTarget, color: "text-amber-500 bg-amber-500/10" },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="rounded-2xl bg-[var(--panel)] border border-[var(--border)] p-4 flex items-center justify-between shadow-xs"
            >
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-2)] block">
                  {stat.label}
                </span>
                <span className="text-2xl font-extrabold text-[var(--text-1)] mt-1 block">
                  {isLoading ? "—" : stat.value}
                </span>
              </div>
              <div className={cx("w-10 h-10 rounded-xl flex items-center justify-center", stat.color)}>
                <Icon size={20} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick 5 UI Design Showcase Bar */}
      <div className="rounded-2xl bg-gradient-to-r from-[#0e133e] via-[#17205c] to-[#0e133e] border border-[#24307d] p-4 sm:p-5 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-widest text-amber-400">
            <FiLayers size={12} /> 5 Ready-to-Use UI Designs
          </div>
          <h2 className="text-sm sm:text-base font-extrabold">
            Choose a Pop-up Template &amp; Customize Every Detail Dynamically
          </h2>
          <p className="text-xs text-slate-300 max-w-2xl">
            {POPUP_TEMPLATES.map((t) => t.name).join(" • ")}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setGalleryOpen(true)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#0e133e] text-xs font-extrabold shrink-0 transition-colors cursor-pointer"
        >
          <span>Open Design Gallery</span>
          <FiArrowRight size={14} />
        </button>
      </div>

      {/* Toolbar & List */}
      <div className="rounded-2xl bg-[var(--panel)] border border-[var(--border)] overflow-hidden shadow-xs">
        <div className="p-3 sm:p-4 border-b border-[var(--border)] flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
            {filterTabs.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={cx(
                    "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer",
                    active
                      ? "bg-[#0e133e] text-white dark:bg-amber-500 dark:text-slate-950"
                      : "text-[var(--text-2)] hover:bg-[var(--panel-2)] hover:text-[var(--text-1)]"
                  )}
                >
                  <span>{tab.label}</span>
                  <span
                    className={cx(
                      "px-1.5 py-0.5 rounded-md text-[10px]",
                      active
                        ? "bg-white/20 text-white dark:bg-black/20 dark:text-slate-950"
                        : "bg-slate-200/70 dark:bg-slate-800 text-[var(--text-2)]"
                    )}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative md:w-72">
            <FiSearch
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search title, headline, code..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-[var(--input-border)] bg-[var(--input-bg)] text-[var(--input-text)] text-xs focus:outline-none focus:border-amber-500"
            />
          </div>
        </div>

        {isLoading ? (
          <div className="p-12 text-center text-sm font-semibold text-[var(--text-2)]">
            Loading pop-ups...
          </div>
        ) : filteredPopups.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
              <FiLayers size={26} />
            </div>
            <div>
              <p className="text-sm font-extrabold text-[var(--text-1)]">
                {popups.length === 0 ? "No pop-ups created yet" : "No pop-ups match your filter"}
              </p>
              <p className="text-xs text-[var(--text-2)] mt-1">
                {popups.length === 0
                  ? "Preview our 5 modern UI templates or create your first welcome/offer pop-up."
                  : "Try clearing your search or switching tabs."}
              </p>
            </div>
            {popups.length === 0 && (
              <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setGalleryOpen(true)}
                  className="px-4 py-2 rounded-xl text-xs font-bold border border-amber-500/40 bg-amber-500/10 text-amber-600 dark:text-amber-400 cursor-pointer"
                >
                  Preview 5 Designs
                </button>
                <button
                  type="button"
                  onClick={() => setEditorState({ open: true, data: null })}
                  className="px-4 py-2 rounded-xl text-xs font-extrabold bg-amber-500 text-white cursor-pointer"
                >
                  + Create First Pop-up
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="p-4 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredPopups.map((item) => {
              const tpl = getTemplateMeta(item.template);
              const schedule = getScheduleState(item);
              const freqLabel =
                FREQUENCY_OPTIONS.find((f) => f.value === item.frequency)?.label ||
                "Once per session";
              const isLive = item.status === "Published" && item.is_active !== false;

              return (
                <div
                  key={item.id}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--panel)] hover:border-amber-400/60 transition-all overflow-hidden flex flex-col shadow-xs"
                >
                  {/* Color Accent Header */}
                  <div
                    className="h-2 w-full"
                    style={{
                      background: `linear-gradient(90deg, ${item.bg_color || "#0e133e"} 0%, ${
                        item.accent_color || "#f97316"
                      } 100%)`,
                    }}
                  />

                  <div className="p-4 flex-1 flex flex-col gap-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5 mb-1">
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-600 dark:text-amber-400">
                            {tpl.name}
                          </span>
                          <span
                            className={cx(
                              "text-[10px] font-bold uppercase px-2 py-0.5 rounded-md",
                              item.status === "Published"
                                ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                                : "bg-slate-500/15 text-slate-500"
                            )}
                          >
                            {item.status || "Published"}
                          </span>
                        </div>
                        <h3 className="text-sm font-extrabold text-[var(--text-1)] truncate">
                          {item.title}
                        </h3>
                        <p className="text-xs text-[var(--text-2)] line-clamp-1 mt-0.5">
                          {item.headline}
                        </p>
                      </div>

                      {/* Instant Show/Hide Switch */}
                      <button
                        type="button"
                        role="switch"
                        aria-checked={item.is_active !== false}
                        onClick={() => handleToggleActive(item)}
                        title={item.is_active !== false ? "Click to hide" : "Click to show"}
                        className={cx(
                          "relative w-10 h-5.5 rounded-full transition-colors shrink-0 cursor-pointer",
                          item.is_active !== false
                            ? "bg-emerald-500"
                            : "bg-slate-300 dark:bg-slate-700"
                        )}
                      >
                        <span
                          className={cx(
                            "absolute top-0.5 left-0.5 w-4.5 h-4.5 rounded-full bg-white shadow transition-transform",
                            item.is_active !== false && "translate-x-4.5"
                          )}
                        />
                      </button>
                    </div>

                    {/* Metadata */}
                    <div className="space-y-1.5 text-[11px] text-[var(--text-2)]">
                      <div className="flex items-center gap-1.5">
                        <FiGlobe size={12} className="text-amber-500 shrink-0" />
                        <span className="truncate">
                          {item.target_mode === "specific"
                            ? `Pages: ${(item.target_pages || []).join(", ") || "None selected"}`
                            : "All website pages"}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <FiClock size={12} className="text-blue-500 shrink-0" />
                        <span className="truncate">
                          {freqLabel} • {item.delay_ms ?? 800}ms delay • Priority #{item.sort_order ?? 0}
                        </span>
                      </div>
                      {item.cta_url && (
                        <div className="flex items-center gap-1.5 font-mono text-[10.5px]">
                          <FiArrowRight size={12} className="text-emerald-500 shrink-0" />
                          <span className="truncate">
                            {item.cta_text || "CTA"} → {item.cta_url}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 mt-auto pt-2 border-t border-[var(--border)]">
                      <span
                        className={cx(
                          "inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full",
                          isLive
                            ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                            : "bg-slate-500/10 text-slate-500"
                        )}
                      >
                        <span
                          className={cx(
                            "w-1.5 h-1.5 rounded-full",
                            isLive ? "bg-emerald-500" : "bg-slate-400"
                          )}
                        />
                        {isLive ? "Visible" : "Hidden"}
                      </span>

                      <span
                        className={cx(
                          "text-[10px] font-bold px-2 py-0.5 rounded-full",
                          schedule.color === "emerald"
                            ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                            : schedule.color === "blue"
                              ? "bg-blue-500/10 text-blue-600 dark:text-blue-400"
                              : "bg-rose-500/10 text-rose-600 dark:text-rose-400"
                        )}
                      >
                        {schedule.label}
                      </span>

                      {item.promo_code && (
                        <span className="ml-auto text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-slate-900/10 dark:bg-white/10 text-[var(--text-1)]">
                          {item.promo_code}
                        </span>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-1.5 pt-1">
                      <button
                        type="button"
                        onClick={() => setPreviewPopup(item)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl text-[11px] font-bold border border-[var(--border)] bg-[var(--panel-2)] text-[var(--text-1)] hover:border-amber-400 cursor-pointer"
                      >
                        <FiEye size={13} /> Preview
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditorState({ open: true, data: item })}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl text-[11px] font-bold bg-[#0e133e] text-white hover:bg-[#1a2266] cursor-pointer"
                      >
                        <FiEdit2 size={13} /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDuplicate(item)}
                        title="Duplicate as draft"
                        className="p-2 rounded-xl border border-[var(--border)] bg-[var(--panel-2)] text-[var(--text-2)] hover:text-amber-500 hover:border-amber-400 cursor-pointer"
                      >
                        <FiCopy size={13} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item)}
                        title="Delete pop-up"
                        className="p-2 rounded-xl border border-[var(--border)] bg-[var(--panel-2)] text-rose-500 hover:bg-rose-500/10 hover:border-rose-400 cursor-pointer"
                      >
                        <FiTrash2 size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Editor Modal */}
      <PopupEditorModal
        isOpen={editorState.open}
        initialData={editorState.data}
        isSaving={isSaving}
        onClose={() => setEditorState({ open: false, data: null })}
        onSave={handleSavePopup}
      />

      {/* 5 Template Designs Gallery */}
      <TemplateGalleryModal
        isOpen={galleryOpen}
        onClose={() => setGalleryOpen(false)}
        onSelectTemplate={handleSelectTemplateFromGallery}
      />

      {/* Quick Live Preview Modal */}
      {previewPopup && (
        <div
          onClick={() => setPreviewPopup(null)}
          className="fixed inset-0 z-[130] flex items-center justify-center p-4 sm:p-6 bg-slate-950/70 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => setPreviewPopup(null)}
            className="fixed top-4 right-4 z-[140] w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <FiX size={20} />
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full flex items-center justify-center"
          >
            <PopupDesignRenderer
              popup={previewPopup}
              isPreview
              onClose={() => setPreviewPopup(null)}
              onNavigate={() => setPreviewPopup(null)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
