import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  UploadIcon,
  SearchIcon,
  RefreshCwIcon,
  Trash2Icon,
  ExternalLinkIcon,
  XIcon,
  CheckIcon,
} from "@animateicons/react/lucide";
import {
  FiGrid,
  FiList,
  FiImage,
  FiVideo,
  FiFileText,
  FiFile,
  FiCopy,
  FiHardDrive,
  FiCloud,
  FiDownload,
  FiFolder,
} from "react-icons/fi";
import {
  getMediaFiles,
  uploadMediaFiles,
  updateMediaFile,
  deleteMediaFile,
  formatFileSize,
} from "../../api/media";
import { showToast } from "../../utils/toast";
import { TOAST_TYPE } from "../../utils/constant";
import { useConfirmModal } from "../../components/confirm-modal";
import Select from "../../components/select";
import ImageKitSettingsModal from "./components/imagekit-settings-modal";
import UploadPreviewModal from "./components/upload-preview-modal";
import cx from "../../utils/tailwind-merge";

const SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "oldest", label: "Oldest" },
  { value: "name", label: "Name A–Z" },
  { value: "size", label: "Largest" },
];

const CATEGORY_TABS = [
  { id: "all", label: "All Files" },
  { id: "image", label: "Images" },
  { id: "video", label: "Videos" },
  { id: "pdf", label: "PDFs" },
  { id: "document", label: "Documents" },
  { id: "other", label: "Other" },
];

const renderPreview = (item, large = false) => {
  if (item.category === "image") {
    return (
      <img
        src={large ? item.url : item.thumbnail_url || item.url}
        alt={item.alt_text || item.name}
        loading={large ? "eager" : "lazy"}
        className={cx("w-full h-full", large ? "object-contain bg-slate-950" : "object-cover")}
      />
    );
  }
  if (item.category === "video") {
    return (
      <div className="relative w-full h-full bg-slate-950 flex items-center justify-center">
        <video
          src={large ? item.url : `${item.url}#t=0.1`}
          controls={large}
          muted={!large}
          preload="metadata"
          className="w-full h-full object-contain"
        />
        {!large && (
          <span className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="w-11 h-11 rounded-full bg-black/65 text-white flex items-center justify-center shadow-lg">
              <FiVideo size={18} />
            </span>
          </span>
        )}
      </div>
    );
  }
  if (item.category === "pdf") {
    return (
      <div className="w-full h-full bg-rose-500/10 text-rose-500 flex flex-col items-center justify-center gap-2">
        <FiFileText size={large ? 48 : 32} />
        <span className="text-xs font-extrabold uppercase tracking-wider">PDF Document</span>
      </div>
    );
  }
  if (item.category === "document") {
    return (
      <div className="w-full h-full bg-blue-500/10 text-blue-500 flex flex-col items-center justify-center gap-2">
        <FiFileText size={large ? 48 : 32} />
        <span className="text-xs font-extrabold uppercase tracking-wider">
          {(item.ext || "DOC").replace(".", "")}
        </span>
      </div>
    );
  }
  return (
    <div className="w-full h-full bg-slate-200/70 dark:bg-slate-800 text-slate-500 flex flex-col items-center justify-center gap-2">
      <FiFile size={large ? 48 : 30} />
      <span className="text-xs font-bold uppercase">{(item.ext || "FILE").replace(".", "")}</span>
      <ImageKitSettingsModal
        isOpen={ikModalOpen}
        config={storageConfig}
        onClose={() => setIkModalOpen(false)}
        onSaved={() => fetchList()}
      />

      <UploadPreviewModal
        files={pendingFiles}
        isUploading={isUploading}
        uploadProgress={uploadProgress}
        storageLabel={imagekitConfigured ? "ImageKit CDN" : "Local S3 Storage"}
        onAddFiles={(extra) => setPendingFiles((prev) => [...prev, ...extra])}
        onRemoveFile={(idx) => setPendingFiles((prev) => prev.filter((_, i) => i !== idx))}
        onCancel={() => setPendingFiles([])}
        onConfirmUpload={handleConfirmUpload}
      />
    </div>
  );
};

export default function MediaGalleryPage() {
  const { confirm } = useConfirmModal();
  const fileInputRef = useRef(null);

  const [items, setItems] = useState([]);
  const [summary, setSummary] = useState({ total: 0, image: 0, video: 0, pdf: 0, document: 0, other: 0, total_size: 0 });
  const [provider, setProvider] = useState("s3");
  const [imagekitConfigured, setImagekitConfigured] = useState(false);
  const [storageConfig, setStorageConfig] = useState(null);
  const [ikModalOpen, setIkModalOpen] = useState(false);

  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [viewMode, setViewMode] = useState("grid");

  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [pendingFiles, setPendingFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);

  const [activeItem, setActiveItem] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", alt_text: "", description: "", folder: "" });
  const [isSaving, setIsSaving] = useState(false);
  const [copiedId, setCopiedId] = useState(null);

  const fetchList = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await getMediaFiles({
        category,
        search: search.trim() || undefined,
        sort,
      });
      setItems(Array.isArray(res?.data?.data) ? res.data.data : []);
      if (res?.data?.summary) setSummary(res.data.summary);
      if (res?.data?.storage_provider) setProvider(res.data.storage_provider);
      setImagekitConfigured(Boolean(res?.data?.imagekit_configured));
      if (res?.data?.storage_config) setStorageConfig(res.data.storage_config);
    } catch (err) {
      showToast({
        title: "Failed to Load Media",
        message: err?.response?.data?.error || "Could not load gallery files.",
        type: TOAST_TYPE.ERROR,
      });
    } finally {
      setIsLoading(false);
    }
  }, [category, search, sort]);

  useEffect(() => {
    const t = setTimeout(fetchList, 180);
    return () => clearTimeout(t);
  }, [fetchList]);

  const stageFilesForPreview = (fileList) => {
    const files = Array.from(fileList || []);
    if (!files.length) return;
    setPendingFiles((prev) => [...prev, ...files]);
  };

  const handleConfirmUpload = async (folder = "/mabrix-media") => {
    if (!pendingFiles.length) return;
    setIsUploading(true);
    setUploadProgress(0);
    try {
      await uploadMediaFiles(pendingFiles, {
        folder,
        onUploadProgress: (e) => {
          if (e.total) setUploadProgress(Math.round((e.loaded * 100) / e.total));
        },
      });
      showToast({
        title: "Upload Successful",
        message: `${pendingFiles.length} file${pendingFiles.length > 1 ? "s" : ""} uploaded to ${imagekitConfigured ? "ImageKit" : "storage"}.`,
        type: TOAST_TYPE.SUCCESS,
      });
      setPendingFiles([]);
      await fetchList();
    } catch (err) {
      showToast({
        title: "Upload Failed",
        message: err?.response?.data?.error || "Could not upload selected file(s).",
        type: TOAST_TYPE.ERROR,
      });
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  const openDetailModal = (item) => {
    setActiveItem(item);
    setEditForm({
      name: item.name || "",
      alt_text: item.alt_text || "",
      description: item.description || "",
      folder: item.folder || "/mabrix-media",
    });
  };

  const handleSaveMeta = async (e) => {
    e.preventDefault();
    if (!activeItem) return;
    setIsSaving(true);
    try {
      const res = await updateMediaFile({ id: activeItem.id, ...editForm });
      showToast({
        title: "Saved",
        message: "Media details updated successfully.",
        type: TOAST_TYPE.SUCCESS,
      });
      setActiveItem(res?.data?.data || { ...activeItem, ...editForm });
      await fetchList();
    } catch (err) {
      showToast({
        title: "Save Failed",
        message: err?.response?.data?.error || "Could not update media details.",
        type: TOAST_TYPE.ERROR,
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (item) => {
    const ok = await confirm({
      title: `Delete "${item.name}"?`,
      message: "This will delete the file from storage and remove it from the Media Gallery.",
      confirmText: "Delete File",
      variant: "danger",
    });
    if (!ok) return;

    try {
      await deleteMediaFile(item.id);
      showToast({
        title: "Deleted",
        message: "File removed from gallery.",
        type: TOAST_TYPE.SUCCESS,
      });
      if (activeItem?.id === item.id) setActiveItem(null);
      await fetchList();
    } catch (err) {
      showToast({
        title: "Delete Failed",
        message: err?.response?.data?.error || "Could not delete file.",
        type: TOAST_TYPE.ERROR,
      });
    }
  };

  const handleCopyUrl = async (item) => {
    try {
      await navigator.clipboard.writeText(item.url);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId(null), 1800);
      showToast({ title: "Copied", message: "File URL copied to clipboard.", type: TOAST_TYPE.INFO });
    } catch {
      // ignore
    }
  };

  const statCards = [
    { label: "Total Files", value: summary.total, icon: FiFolder, color: "text-blue-500 bg-blue-500/10" },
    { label: "Images", value: summary.image, icon: FiImage, color: "text-emerald-500 bg-emerald-500/10" },
    { label: "Videos", value: summary.video, icon: FiVideo, color: "text-purple-500 bg-purple-500/10" },
    { label: "PDFs & Docs", value: (summary.pdf || 0) + (summary.document || 0), icon: FiFileText, color: "text-rose-500 bg-rose-500/10" },
    { label: "Storage Used", value: formatFileSize(summary.total_size), icon: FiHardDrive, color: "text-amber-500 bg-amber-500/10" },
  ];

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-extrabold text-[var(--text-1)] tracking-tight">
              Media & File Gallery
            </h1>
            <span
              className={cx(
                "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider",
                imagekitConfigured
                  ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                  : "bg-amber-500/15 text-amber-600 dark:text-amber-400"
              )}
            >
              <FiCloud size={12} />
              {imagekitConfigured ? "ImageKit Connected" : "S3 Fallback Active"}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[var(--text-2)] mt-0.5">
            Central gallery for Images, Videos, PDFs, and Documents—usable across every CMS section via &ldquo;Open Gallery&rdquo;.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIkModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border border-[var(--border)] bg-[var(--panel)] text-[var(--text-1)] hover:border-amber-400 hover:text-amber-500 cursor-pointer"
          >
            <FiCloud size={14} />
            <span className="hidden sm:inline">ImageKit Setup</span>
          </button>

          <button
            type="button"
            onClick={fetchList}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border border-[var(--border)] bg-[var(--panel)] text-[var(--text-1)] hover:bg-[var(--panel-2)] cursor-pointer"
          >
            <RefreshCwIcon size={14} />
            <span className="hidden sm:inline">Refresh</span>
          </button>

          <input
            ref={fileInputRef}
            type="file"
            multiple
            onChange={(e) => {
              stageFilesForPreview(e.target.files);
              e.target.value = "";
            }}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-[#f97316] via-[#f59e0b] to-[#ffbe18] text-white shadow-md shadow-orange-500/20 cursor-pointer disabled:opacity-60"
          >
            <UploadIcon size={14} />
            <span>{isUploading ? `Uploading ${uploadProgress}%` : "Upload Files"}</span>
          </button>
        </div>
      </div>

      {/* Info Banner if ImageKit keys are not yet added to backend/.env */}
      {!imagekitConfigured && (
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-800 dark:text-amber-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <strong>ImageKit ready:</strong> Connect your ImageKit credentials directly here (encrypted safely with AES-256-GCM in PostgreSQL). Until connected, uploads use your local S3/MinIO storage.
          </div>
          <button
            type="button"
            onClick={() => setIkModalOpen(true)}
            className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-gradient-to-r from-[#f97316] via-[#f59e0b] to-[#ffbe18] text-white shadow-sm cursor-pointer"
          >
            <FiCloud size={13} />
            <span>Configure ImageKit</span>
          </button>
        </div>
      )}

      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
        {statCards.map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.label}
              className="rounded-2xl bg-[var(--panel)] border border-[var(--border)] p-4 flex items-center justify-between shadow-xs"
            >
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-2)] block">
                  {s.label}
                </span>
                <span className="text-xl font-extrabold text-[var(--text-1)] mt-1 block">
                  {s.value}
                </span>
              </div>
              <div className={cx("w-9 h-9 rounded-xl flex items-center justify-center", s.color)}>
                <Icon size={18} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Drag & Drop Upload Zone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          stageFilesForPreview(e.dataTransfer.files);
        }}
        onClick={() => !isUploading && fileInputRef.current?.click()}
        className={cx(
          "rounded-2xl border-2 border-dashed p-5 text-center transition-all cursor-pointer",
          isDragging
            ? "border-amber-500 bg-amber-500/10"
            : "border-[var(--border)] bg-[var(--panel)] hover:border-amber-400"
        )}
      >
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-amber-500/15 text-amber-500 flex items-center justify-center">
            <UploadIcon size={20} />
          </div>
          <div className="text-center sm:text-left">
            <p className="text-sm font-bold text-[var(--text-1)]">
              {isUploading
                ? `Uploading files... ${uploadProgress}%`
                : "Drag & drop files here, or click to browse"}
            </p>
            <p className="text-[11px] text-[var(--text-2)] mt-0.5">
              Supports Images (JPG, PNG, WEBP, SVG, GIF), Videos (MP4, WebM), PDFs, Word, Excel, ZIP & more
            </p>
          </div>
        </div>
        {isUploading && (
          <div className="max-w-md mx-auto mt-3 h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#f97316] via-[#f59e0b] to-[#ffbe18] transition-all duration-200"
              style={{ width: `${uploadProgress}%` }}
            />
          </div>
        )}
      </div>

      {/* Filter & Gallery Container */}
      <div className="rounded-2xl bg-[var(--panel)] border border-[var(--border)] overflow-hidden shadow-xs">
        <div className="p-3 sm:p-4 border-b border-[var(--border)] flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
            {CATEGORY_TABS.map((tab) => {
              const active = category === tab.id;
              const count = tab.id === "all" ? summary.total : summary[tab.id] || 0;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategory(tab.id)}
                  className={cx(
                    "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition",
                    active
                      ? "bg-[#0e133e] text-white dark:bg-amber-500 dark:text-slate-950"
                      : "text-[var(--text-2)] hover:bg-[var(--panel-2)]"
                  )}
                >
                  <span>{tab.label}</span>
                  <span
                    className={cx(
                      "px-1.5 py-0.5 rounded-md text-[10px]",
                      active ? "bg-white/20 text-white dark:bg-black/20 dark:text-slate-950" : "bg-slate-200/70 dark:bg-slate-800"
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <div className="relative flex-1 sm:w-56">
              <SearchIcon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search name or alt..."
                className="w-full pl-8 pr-3 py-2 rounded-xl border border-[var(--input-border)] bg-[var(--input-bg)] text-[var(--input-text)] text-xs focus:outline-none focus:border-amber-500"
              />
            </div>

            <Select
              value={sort}
              onChange={(val) => setSort(val)}
              options={SORT_OPTIONS}
              searchable={false}
              size="sm"
              wrapperClassName="w-32 shrink-0"
            />

            <div className="flex items-center bg-[var(--panel-2)] p-1 rounded-xl border border-[var(--border)]">
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={cx(
                  "p-1.5 rounded-lg cursor-pointer",
                  viewMode === "grid" ? "bg-[var(--panel)] text-amber-500 shadow-xs" : "text-[var(--text-2)]"
                )}
              >
                <FiGrid size={15} />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                className={cx(
                  "p-1.5 rounded-lg cursor-pointer",
                  viewMode === "list" ? "bg-[var(--panel)] text-amber-500 shadow-xs" : "text-[var(--text-2)]"
                )}
              >
                <FiList size={15} />
              </button>
            </div>
          </div>
        </div>

        {isLoading ? (
          <div className="p-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="aspect-square rounded-2xl bg-[var(--panel-2)] animate-pulse" />
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="p-14 text-center space-y-2">
            <p className="text-sm font-bold text-[var(--text-1)]">No files found in gallery</p>
            <p className="text-xs text-[var(--text-2)]">
              Upload your first image, video, PDF, or document above to get started.
            </p>
          </div>
        ) : viewMode === "grid" ? (
          <div className="p-4 sm:p-5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="group rounded-2xl border border-[var(--border)] bg-[var(--panel)] overflow-hidden shadow-xs hover:border-amber-400/80 transition-all flex flex-col"
              >
                <div
                  onClick={() => openDetailModal(item)}
                  className="relative aspect-square overflow-hidden bg-slate-100 dark:bg-slate-900 cursor-pointer"
                >
                  {renderPreview(item)}
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md text-[9px] font-bold uppercase bg-black/65 text-white backdrop-blur-xs">
                    {item.category}
                  </span>
                </div>

                <div className="p-3 space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <button
                      type="button"
                      onClick={() => openDetailModal(item)}
                      className="text-xs font-bold text-[var(--text-1)] hover:text-amber-500 truncate block w-full text-left cursor-pointer"
                    >
                      {item.name}
                    </button>
                    <p className="text-[10px] text-[var(--text-2)] mt-0.5 flex items-center justify-between">
                      <span>{formatFileSize(item.size)}</span>
                      <span className="uppercase">{item.storage_provider}</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-1 pt-2 border-t border-[var(--border-soft)]">
                    <button
                      type="button"
                      onClick={() => handleCopyUrl(item)}
                      className="flex-1 py-1 rounded-lg text-[10px] font-bold border border-[var(--border)] hover:border-amber-400 hover:text-amber-500 flex items-center justify-center gap-1 cursor-pointer"
                    >
                      {copiedId === item.id ? <CheckIcon size={11} /> : <FiCopy size={11} />}
                      {copiedId === item.id ? "Copied" : "Copy"}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item)}
                      className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 cursor-pointer"
                      title="Delete file"
                    >
                      <Trash2Icon size={13} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[var(--panel-2)] border-b border-[var(--border)] text-[11px] font-bold uppercase tracking-wider text-[var(--text-2)]">
                  <th className="py-3 px-4">File</th>
                  <th className="py-3 px-4">Type</th>
                  <th className="py-3 px-4">Size</th>
                  <th className="py-3 px-4 hidden md:table-cell">Storage</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-soft)]">
                {items.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30">
                    <td className="py-2.5 px-4">
                      <button
                        type="button"
                        onClick={() => openDetailModal(item)}
                        className="flex items-center gap-3 text-left cursor-pointer"
                      >
                        <div className="w-11 h-11 rounded-xl overflow-hidden shrink-0 border border-[var(--border)]">
                          {renderPreview(item)}
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-[var(--text-1)] truncate max-w-[240px]">
                            {item.name}
                          </div>
                          <div className="text-[10px] text-[var(--text-2)] truncate max-w-[240px]">
                            {item.original_name}
                          </div>
                        </div>
                      </button>
                    </td>
                    <td className="py-2.5 px-4 text-xs uppercase font-bold text-[var(--text-2)]">
                      {item.category}
                    </td>
                    <td className="py-2.5 px-4 text-xs text-[var(--text-2)]">
                      {formatFileSize(item.size)}
                    </td>
                    <td className="py-2.5 px-4 hidden md:table-cell text-[10px] uppercase font-bold text-emerald-600 dark:text-emerald-400">
                      {item.storage_provider}
                    </td>
                    <td className="py-2.5 px-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleCopyUrl(item)}
                          className="px-2.5 py-1.5 rounded-lg text-[11px] font-bold border border-[var(--border)] hover:border-amber-400 cursor-pointer"
                        >
                          Copy URL
                        </button>
                        <button
                          type="button"
                          onClick={() => openDetailModal(item)}
                          className="px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-gradient-to-r from-[#f97316] via-[#f59e0b] to-[#ffbe18] text-white cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(item)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-rose-500 cursor-pointer"
                        >
                          <Trash2Icon size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* File Detail & Edit Modal */}
      {activeItem && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveItem(null);
          }}
          className="fixed inset-0 z-[110] bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="w-full max-w-4xl max-h-[90vh] rounded-3xl bg-[var(--modal-bg)] border border-[var(--border)] shadow-2xl overflow-hidden flex flex-col md:flex-row">
            <div className="md:w-1/2 min-h-[260px] max-h-[540px] bg-slate-950 flex items-center justify-center overflow-hidden">
              {renderPreview(activeItem, true)}
            </div>

            <div className="md:w-1/2 flex flex-col max-h-[90vh] overflow-y-auto">
              <div className="px-5 py-4 border-b border-[var(--border)] flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-extrabold text-[var(--text-1)]">File Details & Edit</h3>
                  <p className="text-[11px] text-[var(--text-2)]">
                    {activeItem.category.toUpperCase()} • {formatFileSize(activeItem.size)} • {provider.toUpperCase()}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveItem(null)}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--text-2)] hover:bg-[var(--panel-2)] cursor-pointer"
                >
                  <XIcon size={17} />
                </button>
              </div>

              <form onSubmit={handleSaveMeta} className="p-5 space-y-3.5 flex-1">
                <div>
                  <label className="block text-xs font-bold text-[var(--text-1)] mb-1">Display Name</label>
                  <input
                    type="text"
                    value={editForm.name}
                    onChange={(e) => setEditForm((f) => ({ ...f, name: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl border border-[var(--input-border)] bg-[var(--input-bg)] text-[var(--input-text)] text-xs focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[var(--text-1)] mb-1">Alt Text (SEO)</label>
                  <input
                    type="text"
                    value={editForm.alt_text}
                    onChange={(e) => setEditForm((f) => ({ ...f, alt_text: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl border border-[var(--input-border)] bg-[var(--input-bg)] text-[var(--input-text)] text-xs focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[var(--text-1)] mb-1">Description</label>
                  <textarea
                    rows={3}
                    value={editForm.description}
                    onChange={(e) => setEditForm((f) => ({ ...f, description: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl border border-[var(--input-border)] bg-[var(--input-bg)] text-[var(--input-text)] text-xs focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[var(--text-1)] mb-1">Direct URL</label>
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      readOnly
                      value={activeItem.url}
                      className="flex-1 px-3 py-2 rounded-xl border border-[var(--input-border)] bg-[var(--panel-2)] text-[var(--text-2)] text-[11px] font-mono"
                    />
                    <button
                      type="button"
                      onClick={() => handleCopyUrl(activeItem)}
                      className="px-3 rounded-xl border border-[var(--border)] text-xs font-bold hover:border-amber-400 cursor-pointer"
                    >
                      Copy
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--border-soft)]">
                  <div className="flex items-center gap-2">
                    <a
                      href={activeItem.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold border border-[var(--border)] text-[var(--text-1)] hover:border-amber-400"
                    >
                      <ExternalLinkIcon size={13} /> Open
                    </a>
                    <a
                      href={activeItem.url}
                      download={activeItem.original_name}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold border border-[var(--border)] text-[var(--text-1)] hover:border-amber-400"
                    >
                      <FiDownload size={13} /> Save
                    </a>
                    <button
                      type="button"
                      onClick={() => handleDelete(activeItem)}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 cursor-pointer"
                    >
                      <Trash2Icon size={13} /> Delete
                    </button>
                  </div>

                  <button
                    type="submit"
                    disabled={isSaving}
                    className="px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-[#f97316] via-[#f59e0b] to-[#ffbe18] text-white shadow-md cursor-pointer disabled:opacity-60"
                  >
                    {isSaving ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
      <ImageKitSettingsModal
        isOpen={ikModalOpen}
        config={storageConfig}
        onClose={() => setIkModalOpen(false)}
        onSaved={() => fetchList()}
      />

      <UploadPreviewModal
        files={pendingFiles}
        isUploading={isUploading}
        uploadProgress={uploadProgress}
        storageLabel={imagekitConfigured ? "ImageKit CDN" : "Local S3 Storage"}
        onAddFiles={(extra) => setPendingFiles((prev) => [...prev, ...extra])}
        onRemoveFile={(idx) => setPendingFiles((prev) => prev.filter((_, i) => i !== idx))}
        onCancel={() => setPendingFiles([])}
        onConfirmUpload={handleConfirmUpload}
      />
    </div>
  );
}
