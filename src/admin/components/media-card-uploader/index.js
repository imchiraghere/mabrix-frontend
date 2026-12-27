import { useRef, useState } from "react";
import cx from "../../utils/tailwind-merge";
import {
  UploadIcon,
  VideoIcon,
  ImageIcon,
  PlusIcon,
  Trash2Icon,
  CheckIcon,
} from "@animateicons/react/lucide";
import { FiFolder } from "react-icons/fi";
import RenderImage, { isVideoUrl } from "../render-image";
import MediaUploadDialog from "../media-upload-dialog";
import MediaGalleryModal from "../media-gallery-modal";
import { useMediaUpload } from "../../hooks/use-media-upload";
import { showToast } from "../../utils/toast";
import { formatSavedSuffix } from "../../utils/media";

export default function MediaCardUploader({
  type = "image",
  value = "",
  fileKey,
  label,
  title,
  sublabel,
  isActive = false,
  onUpload,
  onChange,
  onRemove,
  onSelectActive,
  aspectRatio = "aspect-video",
  className = "",
  maxWidth = "max-w-xs",
  disabled = false,
  showOptions = true,
}) {
  const fileInputRef = useRef(null);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const { config, selectFiles, isUploading, dialogProps } = useMediaUpload({ showOptions });

  const activeValue = value || fileKey || "";
  const uploadCallback = onUpload || onChange;
  const activeLabel = label || title;

  const isUnified = type === "media" || type === "both";
  const isVideo = isUnified ? isVideoUrl(activeValue) : type === "video";
  const hasMedia = Boolean(activeValue);

  const defaultLabel = isUnified
    ? "Slide Background Media (Upload either Image or Video)"
    : isVideo
      ? "Slide Background Video"
      : "Slide Background Image";

  const defaultSublabel = isUnified
    ? "Image (PNG, JPG, WebP) or Video (MP4, WebM)"
    : isVideo
      ? `MP4 or WebM (Max ${config.maxVideoSizeMb}MB)`
      : "PNG, JPG, WEBP, or GIF";

  const handleFileChange = (e) => {
    if (onSelectActive) {
      onSelectActive();
    }

    selectFiles(e, ([{ file, key, savedPercent }]) => {
      if (uploadCallback) {
        uploadCallback(key);
      }
      showToast({
        title: "Upload Successful",
        message: `${file.name} uploaded to storage${formatSavedSuffix(savedPercent)}.`,
        type: "success",
      });
    });
  };

  const handleCardClick = () => {
    if (disabled || isUploading) return;
    if (onSelectActive) {
      onSelectActive();
    }
    fileInputRef.current?.click();
  };

  return (
    <div
      className={cx(
        "relative w-full rounded-xl border-2 transition-all duration-200 overflow-hidden flex flex-col justify-between",
        maxWidth,
        isActive
          ? "border-amber-500 bg-amber-500/[0.03] shadow-xs"
          : "border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/40 opacity-80 hover:opacity-100",
        className
      )}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept={
          isUnified
            ? "image/*,video/mp4,video/webm,video/*"
            : isVideo
              ? "video/mp4,video/webm"
              : "image/*"
        }
        onChange={handleFileChange}
        disabled={disabled || isUploading}
        className="hidden"
      />
      <MediaUploadDialog {...dialogProps} />
      <MediaGalleryModal
        isOpen={galleryOpen}
        onClose={() => setGalleryOpen(false)}
        onSelect={(item) => {
          if (onSelectActive) onSelectActive();
          if (uploadCallback) uploadCallback(item.url);
          showToast({
            title: "Selected from Gallery",
            message: `${item.name} applied.`,
            type: "success",
          });
        }}
        allowedTypes={isUnified ? ["image", "video"] : isVideo ? "video" : "image"}
      />

      <div className="px-3.5 py-2.5 border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between bg-white/80 dark:bg-slate-800/60">
        <div className="flex items-center gap-2">
          {isVideo ? (
            <VideoIcon
              size={15}
              className={isActive ? "text-amber-500" : "text-slate-400"}
            />
          ) : (
            <ImageIcon
              size={15}
              className={isActive ? "text-amber-500" : "text-slate-400"}
            />
          )}
          <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
            {activeLabel || defaultLabel}
          </span>
        </div>

        {isActive && hasMedia && !isUploading && (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30">
            <CheckIcon size={10} />
            <span>
              {isUnified
                ? isVideo
                  ? "Active Video"
                  : "Active Image"
                : "Active Media"}
            </span>
          </span>
        )}

        {isUploading && (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-600 animate-pulse border border-amber-500/30">
            Uploading...
          </span>
        )}
      </div>

      <div className="p-3">
        {isUploading ? (
          <div className={`rounded-lg border-2 border-slate-300 dark:border-slate-700 bg-slate-100/50 dark:bg-slate-800/50 ${aspectRatio} flex flex-col items-center justify-center gap-2 animate-pulse`}>
            <div className="w-8 h-8 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Uploading to Cloud Storage...
            </p>
          </div>
        ) : hasMedia ? (
          <div
            className={`relative rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-900 ${aspectRatio} flex items-center justify-center group`}
          >
            <RenderImage
              fileKey={activeValue}
              alt={activeLabel || "Media Preview"}
              loading="lazy"
              className="w-full h-full object-cover"
              controls
              muted
              playsInline
            />

            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-wrap items-center justify-center gap-1.5 p-2 z-10">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (onSelectActive) onSelectActive();
                  setGalleryOpen(true);
                }}
                disabled={disabled}
                className="px-2.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold shadow-md flex items-center gap-1 cursor-pointer transition disabled:opacity-50"
              >
                <FiFolder size={12} />
                <span>Gallery</span>
              </button>

              <button
                type="button"
                onClick={handleCardClick}
                disabled={disabled}
                className="px-2.5 py-1.5 rounded-lg bg-white/95 hover:bg-white text-slate-950 text-xs font-semibold shadow-md flex items-center gap-1 cursor-pointer transition disabled:opacity-50"
              >
                <UploadIcon size={12} />
                <span>Replace</span>
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (onRemove) {
                    onRemove();
                  } else if (onChange) {
                    onChange("");
                  }
                }}
                disabled={disabled}
                className="px-2.5 py-1.5 rounded-lg bg-rose-500 hover:bg-rose-600 text-white text-xs font-semibold shadow-md flex items-center gap-1 cursor-pointer transition disabled:opacity-50"
              >
                <Trash2Icon size={12} />
                <span>Remove</span>
              </button>
            </div>
          </div>
        ) : (
          <div
            onClick={handleCardClick}
            className={`rounded-lg border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-amber-500 dark:hover:border-amber-400 bg-white/60 dark:bg-slate-800/40 hover:bg-amber-500/[0.04] ${aspectRatio} flex flex-col items-center justify-center gap-2 cursor-pointer transition p-4 group select-none ${disabled ? "opacity-50 cursor-not-allowed" : ""
              }`}
          >
            <div className="relative">
              <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-400 group-hover:text-amber-500 group-hover:bg-amber-500/10 flex items-center justify-center transition border border-slate-200 dark:border-slate-700 shadow-xs">
                {isUnified ? (
                  <div className="flex items-center gap-1">
                    <ImageIcon size={15} />
                    <VideoIcon size={15} />
                  </div>
                ) : isVideo ? (
                  <VideoIcon size={22} />
                ) : (
                  <ImageIcon size={22} />
                )}
              </div>
              <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shadow-xs font-bold">
                <PlusIcon size={12} strokeWidth={2.5} />
              </span>
            </div>

            <div className="text-center">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 group-hover:text-amber-500 transition">
                {isUnified
                  ? "Upload Image or Video"
                  : isVideo
                    ? "Upload Video File"
                    : "Upload Image File"}
              </p>
              <p className="text-[11px] text-slate-400 mt-0.5">
                {sublabel || defaultSublabel}
              </p>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (disabled || isUploading) return;
                  if (onSelectActive) onSelectActive();
                  setGalleryOpen(true);
                }}
                disabled={disabled || isUploading}
                className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-[11px] font-bold bg-amber-500/15 hover:bg-amber-500/25 text-amber-600 dark:text-amber-400 border border-amber-500/30 transition cursor-pointer"
              >
                <FiFolder size={11} />
                <span>Open Gallery</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
