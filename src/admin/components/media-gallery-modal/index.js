import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  XIcon,
  UploadIcon,
  SearchIcon,
  CheckIcon,
  RefreshCwIcon,
} from "@animateicons/react/lucide";
import { FiImage, FiVideo, FiFileText, FiFile, FiFolder } from "react-icons/fi";
import { getMediaFiles, uploadMediaFiles, formatFileSize } from "../../api/media";
import UploadPreviewModal from "../../pages/media/components/upload-preview-modal";
import { showToast } from "../../utils/toast";
import { TOAST_TYPE } from "../../utils/constant";
import cx from "../../utils/tailwind-merge";

const ALL_TABS = [
  { id: "all", label: "All Files" },
  { id: "image", label: "Images" },
  { id: "video", label: "Videos" },
  { id: "pdf", label: "PDFs" },
  { id: "document", label: "Docs" },
  { id: "other", label: "Other" },
];

const normalizeAllowed = (allowedTypes) => {
  if (!allowedTypes || allowedTypes === "all") return null;
  if (Array.isArray(allowedTypes)) return allowedTypes.map((t) => String(t).toLowerCase());
  return [String(allowedTypes).toLowerCase()];
};

const getAcceptAttr = (allowed) => {
  if (!allowed) return undefined;
  const map = {
    image: "image/*",
    video: "video/*",
    pdf: "application/pdf,.pdf",
    document: ".doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv,.json,.zip",
  };
  const parts = allowed.map((t) => map[t]).filter(Boolean);
  return parts.length ? parts.join(",") : undefined;
};

const renderFileThumb = (item) => {
  if (item.category === "image") {
    return (
      <img
        src={item.thumbnail_url || item.url}
        alt={item.alt_text || item.name}
        loading="lazy"
        className="w-full h-full object-cover"
      />
    );
  }
  if (item.category === "video") {
    return (
      <div className="relative w-full h-full bg-slate-900 flex items-center justify-center">
        <video src={`${item.url}#t=0.1`} muted preload="metadata" className="w-full h-full object-cover opacity-80" />
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="w-9 h-9 rounded-full bg-black/65 text-white flex items-center justify-center">
            <FiVideo size={16} />
          </span>
        </span>
      </div>
    );
  }
  if (item.category === "pdf") {
    return (
      <div className="w-full h-full bg-rose-500/10 text-rose-500 flex flex-col items-center justify-center gap-1">
        <FiFileText size={28} />
        <span className="text-[10px] font-extrabold uppercase">PDF</span>
      </div>
    );
  }
  if (item.category === "document") {
    return (
      <div className="w-full h-full bg-blue-500/10 text-blue-500 flex flex-col items-center justify-center gap-1">
        <FiFileText size={28} />
        <span className="text-[10px] font-extrabold uppercase">{(item.ext || "DOC").replace(".", "")}</span>
      </div>
    );
  }
  return (
    <div className="w-full h-full bg-slate-200/70 dark:bg-slate-800 text-slate-500 flex flex-col items-center justify-center gap-1">
      <FiFile size={26} />
      <span className="text-[10px] font-bold uppercase">{(item.ext || "FILE").replace(".", "")}</span>
    </div>
  );
};

export default function MediaGalleryModal({
  isOpen,
  onClose,
  onSelect,
  allowedTypes = "all", // "all" | "image" | "video" | "pdf" | "document" | ["image","video"]
  title,
}) {
  const allowed = normalizeAllowed(allowedTypes);
  const availableTabs = allowed
    ? ALL_TABS.filter((t) => allowed.includes(t.id))
    : ALL_TABS;

  const initialCategory = allowed
    ? allowed.length === 1
      ? allowed[0]
      : allowed.join(",")
    : "all";

  const [activeTab, setActiveTab] = useState(initialCategory);
  const [search, setSearch] = useState("");
  const [items, setItems] = useState([]);
  const [selected, setSelected] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [pendingFiles, setPendingFiles] = useState([]);
  const [provider, setProvider] = useState("s3");
  const [isVisible, setIsVisible] = useState(false);

  const fileInputRef = useRef(null);
  const closeTimerRef = useRef(null);

  const handleClose = useCallback(() => {
    setIsVisible(false);
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      onClose?.();
    }, 220);
  }, [onClose]);

  const fetchItems = useCallback(async () => {
    setIsLoading(true);
    try {
      const categoryQuery = activeTab || initialCategory;
      const res = await getMediaFiles({
        category: categoryQuery,
        search: search.trim() || undefined,
      });
      setItems(Array.isArray(res?.data?.data) ? res.data.data : []);
      if (res?.data?.storage_provider) setProvider(res.data.storage_provider);
    } catch {
      setItems([]);
    } finally {
      setIsLoading(false);
    }
  }, [activeTab, initialCategory, search]);

  useEffect(() => {
    if (!isOpen) return;
    setActiveTab(initialCategory);
    setSelected(null);
    const raf = requestAnimationFrame(() => setIsVisible(true));
    const onKeyDown = (e) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(raf);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, initialCategory, handleClose]);

  useEffect(() => {
    if (!isOpen) return;
    const t = setTimeout(fetchItems, 150);
    return () => clearTimeout(t);
  }, [isOpen, fetchItems]);

  if (!isOpen) return null;

  const handleStageFiles = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    e.target.value = "";
    setPendingFiles((prev) => [...prev, ...files]);
  };

  const handleConfirmUpload = async (folder = "/mabrix-media") => {
    if (!pendingFiles.length) return;
    setIsUploading(true);
    setUploadProgress(0);
    try {
      const res = await uploadMediaFiles(pendingFiles, {
        folder,
        onUploadProgress: (e) => {
          if (e.total) setUploadProgress(Math.round((e.loaded * 100) / e.total));
        },
      });
      const uploadedItems = res?.data?.items || (res?.data?.data ? [res.data.data] : []);
      showToast({
        title: "Upload Successful",
        message: `${uploadedItems.length} file${uploadedItems.length > 1 ? "s" : ""} added to gallery.`,
        type: TOAST_TYPE.SUCCESS,
      });
      setPendingFiles([]);
      await fetchItems();
      if (uploadedItems[0]) setSelected(uploadedItems[0]);
    } catch (err) {
      showToast({
        title: "Upload Failed",
        message: err?.response?.data?.error || "Could not upload file.",
        type: TOAST_TYPE.ERROR,
      });
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  const handleConfirmSelect = () => {
    if (!selected) return;
    onSelect?.(selected);
    handleClose();
  };

  const computedTitle =
    title ||
    (allowed?.length === 1
      ? `Select ${allowed[0].charAt(0).toUpperCase() + allowed[0].slice(1)} from Gallery`
      : "Select File from Media Gallery");

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
      className={cx(
        "fixed inset-0 z-[120] bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 transition-opacity duration-250 ease-out",
        isVisible ? "opacity-100" : "opacity-0 pointer-events-none"
      )}
      role="dialog"
      aria-modal="true"
    >
      <div
        className={cx(
          "w-full max-w-5xl h-[85vh] max-h-[760px] rounded-3xl bg-[var(--modal-bg)] border border-[var(--border)] shadow-2xl flex flex-col overflow-hidden transition-all duration-250 ease-[cubic-bezier(0.16,1,0.3,1)]",
          isVisible ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 translate-y-3"
        )}
      >
        {/* Header */}
        <div className="bg-[#0e133e] text-white px-5 py-4 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
              <FiFolder size={18} />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-extrabold truncate">{computedTitle}</h2>
              <p className="text-[11px] text-slate-300 flex items-center gap-2">
                <span>Storage: {provider === "imagekit" ? "ImageKit CDN" : "Local S3 Storage"}</span>
                {allowed && (
                  <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[9px] font-bold uppercase">
                    Filtered: {allowed.join(", ")}
                  </span>
                )}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept={getAcceptAttr(allowed)}
              onChange={handleStageFiles}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-[#f97316] via-[#f59e0b] to-[#ffbe18] text-white shadow-md cursor-pointer disabled:opacity-60"
            >
              <UploadIcon size={14} />
              <span>{isUploading ? "Uploading..." : "Upload New"}</span>
            </button>

            <button
              type="button"
              onClick={handleClose}
              className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer"
            >
              <XIcon size={18} />
            </button>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="px-5 py-3 border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 shrink-0 bg-[var(--panel)]">
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {availableTabs.map((tab) => {
              const active = activeTab === tab.id || (allowed?.length === 1 && tab.id === allowed[0]);
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={cx(
                    "px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition",
                    active
                      ? "bg-[#0e133e] text-white dark:bg-amber-500 dark:text-slate-950"
                      : "text-[var(--text-2)] hover:bg-[var(--panel-2)]"
                  )}
                >
                  {tab.label}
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
                placeholder="Search files..."
                className="w-full pl-8 pr-3 py-1.5 rounded-xl border border-[var(--input-border)] bg-[var(--input-bg)] text-[var(--input-text)] text-xs focus:outline-none focus:border-amber-500"
              />
            </div>
            <button
              type="button"
              onClick={fetchItems}
              className="w-8 h-8 rounded-xl border border-[var(--border)] flex items-center justify-center text-[var(--text-2)] hover:text-amber-500 cursor-pointer"
              title="Refresh"
            >
              <RefreshCwIcon size={14} />
            </button>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="flex-1 overflow-y-auto p-5 bg-[var(--color-background)]">
          {isLoading ? (
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3">
              {Array.from({ length: 10 }).map((_, i) => (
                <div key={i} className="aspect-square rounded-2xl bg-[var(--panel)] animate-pulse border border-[var(--border)]" />
              ))}
            </div>
          ) : items.length === 0 ? (
            <div className="h-full min-h-[260px] flex flex-col items-center justify-center text-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
                {allowed?.includes("video") && !allowed?.includes("image") ? <FiVideo size={26} /> : <FiImage size={26} />}
              </div>
              <div>
                <p className="text-sm font-bold text-[var(--text-1)]">No matching files yet</p>
                <p className="text-xs text-[var(--text-2)] mt-1">
                  Click &ldquo;Upload New&rdquo; above to add files to your gallery.
                </p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3">
              {items.map((item) => {
                const isSelected = selected?.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelected(item)}
                    onDoubleClick={() => {
                      onSelect?.(item);
                      handleClose();
                    }}
                    className={cx(
                      "group relative rounded-2xl overflow-hidden border-2 bg-[var(--panel)] text-left transition-all cursor-pointer flex flex-col",
                      isSelected
                        ? "border-amber-500 ring-2 ring-amber-500/30 shadow-md"
                        : "border-[var(--border)] hover:border-amber-400/70"
                    )}
                  >
                    <div className="aspect-square w-full overflow-hidden relative bg-slate-100 dark:bg-slate-900">
                      {renderFileThumb(item)}
                      {isSelected && (
                        <span className="absolute top-2 right-2 w-6 h-6 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shadow-md">
                          <CheckIcon size={14} />
                        </span>
                      )}
                    </div>
                    <div className="p-2">
                      <div className="text-[11px] font-bold text-[var(--text-1)] truncate">
                        {item.name}
                      </div>
                      <div className="text-[10px] text-[var(--text-2)] flex items-center justify-between mt-0.5">
                        <span className="uppercase">{item.category}</span>
                        <span>{formatFileSize(item.size)}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 border-t border-[var(--border)] bg-[var(--panel)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
          <div className="text-xs text-[var(--text-2)] truncate">
            {selected ? (
              <span>
                Selected: <strong className="text-[var(--text-1)]">{selected.original_name}</strong> ({formatFileSize(selected.size)})
              </span>
            ) : (
              "Click a file to select (double-click to insert immediately)"
            )}
          </div>

          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-2 rounded-xl text-xs font-bold border border-[var(--border)] text-[var(--text-2)] hover:bg-[var(--panel-2)] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={!selected}
              onClick={handleConfirmSelect}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-[#f97316] via-[#f59e0b] to-[#ffbe18] text-white shadow-md disabled:opacity-40 cursor-pointer"
            >
              Use Selected File
            </button>
          </div>
        </div>
      </div>

      <UploadPreviewModal
        files={pendingFiles}
        isUploading={isUploading}
        uploadProgress={uploadProgress}
        storageLabel={provider === "imagekit" ? "ImageKit CDN" : "Local S3 Storage"}
        accept={getAcceptAttr(allowed)}
        onAddFiles={(extra) => setPendingFiles((prev) => [...prev, ...extra])}
        onRemoveFile={(idx) => setPendingFiles((prev) => prev.filter((_, i) => i !== idx))}
        onCancel={() => setPendingFiles([])}
        onConfirmUpload={handleConfirmUpload}
      />
    </div>
  );
}
