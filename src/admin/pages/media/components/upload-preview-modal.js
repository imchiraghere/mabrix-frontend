import React, { useEffect, useMemo, useRef, useState } from "react";
import { XIcon, UploadIcon, Trash2Icon, PlusIcon } from "@animateicons/react/lucide";
import { FiFileText, FiFile, FiFolder } from "react-icons/fi";
import { formatFileSize } from "../../../api/media";
import cx from "../../../utils/tailwind-merge";

const getLocalKind = (file) => {
  const mime = (file?.type || "").toLowerCase();
  const name = (file?.name || "").toLowerCase();
  if (mime.startsWith("image/") || /\.(jpg|jpeg|png|webp|avif|gif|svg|ico|bmp)$/.test(name)) return "image";
  if (mime.startsWith("video/") || /\.(mp4|webm|mov|m4v|ogg|avi|mkv)$/.test(name)) return "video";
  if (mime === "application/pdf" || name.endsWith(".pdf")) return "pdf";
  if (/\.(doc|docx|xls|xlsx|ppt|pptx|txt|csv|json|zip|rar)$/.test(name)) return "document";
  return "other";
};

export default function UploadPreviewModal({
  files = [],
  isUploading = false,
  uploadProgress = 0,
  storageLabel = "storage",
  accept,
  onAddFiles,
  onRemoveFile,
  onCancel,
  onConfirmUpload,
}) {
  const addInputRef = useRef(null);
  const [folder, setFolder] = useState("/mabrix-media");

  // Create object URLs for instant local preview and revoke on cleanup
  const previews = useMemo(() => {
    return files.map((file, idx) => {
      const kind = getLocalKind(file);
      const url = kind === "image" || kind === "video" ? URL.createObjectURL(file) : null;
      return { id: `${file.name}-${file.size}-${idx}`, file, kind, url };
    });
  }, [files]);

  useEffect(() => {
    return () => {
      previews.forEach((p) => {
        if (p.url) URL.revokeObjectURL(p.url);
      });
    };
  }, [previews]);

  if (!files || files.length === 0) return null;

  const totalSize = files.reduce((acc, f) => acc + Number(f.size || 0), 0);

  return (
    <div
      onClick={(e) => {
        if (!isUploading && e.target === e.currentTarget) onCancel?.();
      }}
      className="fixed inset-0 z-[130] bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Preview selected files before upload"
    >
      <div className="w-full max-w-3xl max-h-[88vh] rounded-3xl bg-[var(--modal-bg)] border border-[var(--border)] shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-[#0e133e] text-white px-5 py-4 flex items-center justify-between gap-3 shrink-0">
          <div>
            <h2 className="text-base font-extrabold">
              Preview Selected File{files.length > 1 ? "s" : ""} ({files.length})
            </h2>
            <p className="text-[11px] text-slate-300 mt-0.5">
              Total size: {formatFileSize(totalSize)} • Destination: {storageLabel}
            </p>
          </div>

          <button
            type="button"
            disabled={isUploading}
            onClick={onCancel}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 disabled:opacity-40 cursor-pointer"
          >
            <XIcon size={18} />
          </button>
        </div>

        {/* Folder Input & Add More */}
        <div className="px-5 py-3 border-b border-[var(--border)] bg-[var(--panel)] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 shrink-0">
          <div className="flex items-center gap-2 flex-1">
            <FiFolder size={15} className="text-amber-500 shrink-0" />
            <span className="text-xs font-bold text-[var(--text-2)] shrink-0">Folder:</span>
            <input
              type="text"
              value={folder}
              disabled={isUploading}
              onChange={(e) => setFolder(e.target.value)}
              placeholder="/mabrix-media"
              className="flex-1 max-w-xs px-3 py-1.5 rounded-lg border border-[var(--input-border)] bg-[var(--input-bg)] text-[var(--input-text)] text-xs font-mono focus:outline-none focus:border-amber-500 disabled:opacity-60"
            />
          </div>

          {onAddFiles && (
            <>
              <input
                ref={addInputRef}
                type="file"
                multiple
                accept={accept}
                onChange={(e) => {
                  const picked = Array.from(e.target.files || []);
                  if (picked.length) onAddFiles(picked);
                  e.target.value = "";
                }}
                className="hidden"
              />
              <button
                type="button"
                disabled={isUploading}
                onClick={() => addInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-[var(--border)] text-[var(--text-1)] hover:border-amber-400 hover:text-amber-500 cursor-pointer disabled:opacity-50"
              >
                <PlusIcon size={13} />
                <span>Add More Files</span>
              </button>
            </>
          )}
        </div>

        {/* Preview Grid */}
        <div className="flex-1 overflow-y-auto p-5 bg-[var(--color-background)]">
          <div
            className={cx(
              "grid gap-4",
              files.length === 1
                ? "grid-cols-1 max-w-md mx-auto"
                : "grid-cols-1 sm:grid-cols-2 md:grid-cols-3"
            )}
          >
            {previews.map((item, idx) => {
              const ext = (item.file.name.split(".").pop() || "").toUpperCase();
              return (
                <div
                  key={item.id}
                  className="group relative rounded-2xl border border-[var(--border)] bg-[var(--panel)] overflow-hidden shadow-xs flex flex-col"
                >
                  <div
                    className={cx(
                      "relative bg-slate-950 flex items-center justify-center overflow-hidden",
                      files.length === 1 ? "aspect-video max-h-72" : "aspect-square"
                    )}
                  >
                    {item.kind === "image" && item.url ? (
                      <img
                        src={item.url}
                        alt={item.file.name}
                        className="w-full h-full object-contain bg-slate-100 dark:bg-slate-900"
                      />
                    ) : item.kind === "video" && item.url ? (
                      <video
                        src={item.url}
                        controls
                        muted
                        className="w-full h-full object-contain bg-slate-950"
                      />
                    ) : item.kind === "pdf" ? (
                      <div className="w-full h-full bg-rose-500/10 text-rose-500 flex flex-col items-center justify-center gap-1.5">
                        <FiFileText size={36} />
                        <span className="text-xs font-extrabold uppercase">PDF</span>
                      </div>
                    ) : item.kind === "document" ? (
                      <div className="w-full h-full bg-blue-500/10 text-blue-500 flex flex-col items-center justify-center gap-1.5">
                        <FiFileText size={36} />
                        <span className="text-xs font-extrabold uppercase">{ext || "DOC"}</span>
                      </div>
                    ) : (
                      <div className="w-full h-full bg-slate-200 dark:bg-slate-800 text-slate-500 flex flex-col items-center justify-center gap-1.5">
                        <FiFile size={34} />
                        <span className="text-xs font-bold uppercase">{ext || "FILE"}</span>
                      </div>
                    )}

                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md text-[9px] font-bold uppercase bg-black/70 text-white">
                      {item.kind}
                    </span>

                    {!isUploading && (
                      <button
                        type="button"
                        onClick={() => onRemoveFile?.(idx)}
                        className="absolute top-2 right-2 w-7 h-7 rounded-full bg-rose-500 hover:bg-rose-600 text-white flex items-center justify-center shadow-md cursor-pointer transition"
                        title="Remove file"
                      >
                        <Trash2Icon size={13} />
                      </button>
                    )}
                  </div>

                  <div className="p-3">
                    <p className="text-xs font-bold text-[var(--text-1)] truncate" title={item.file.name}>
                      {item.file.name}
                    </p>
                    <p className="text-[11px] text-[var(--text-2)] mt-0.5">
                      {formatFileSize(item.file.size)} • {ext || "FILE"}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Upload Progress Bar */}
        {isUploading && (
          <div className="px-5 py-2.5 border-t border-[var(--border)] bg-amber-500/10 shrink-0">
            <div className="flex items-center justify-between text-xs font-bold text-amber-700 dark:text-amber-300 mb-1.5">
              <span>Uploading to {storageLabel}...</span>
              <span>{uploadProgress}%</span>
            </div>
            <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#f97316] via-[#f59e0b] to-[#ffbe18] transition-all duration-200"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="px-5 py-3.5 border-t border-[var(--border)] bg-[var(--panel)] flex items-center justify-between gap-3 shrink-0">
          <button
            type="button"
            disabled={isUploading}
            onClick={onCancel}
            className="px-4 py-2 rounded-xl text-xs font-bold border border-[var(--border)] text-[var(--text-2)] hover:bg-[var(--panel-2)] disabled:opacity-50 cursor-pointer"
          >
            Cancel
          </button>

          <button
            type="button"
            disabled={isUploading || files.length === 0}
            onClick={() => onConfirmUpload?.(folder.trim() || "/mabrix-media")}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-[#f97316] via-[#f59e0b] to-[#ffbe18] text-white shadow-md shadow-orange-500/20 hover:opacity-95 disabled:opacity-60 cursor-pointer"
          >
            <UploadIcon size={14} />
            <span>
              {isUploading
                ? `Uploading ${uploadProgress}%...`
                : `Upload ${files.length} File${files.length > 1 ? "s" : ""}`}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
