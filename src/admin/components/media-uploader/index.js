import React, { useRef, useState } from "react";
import {
  UploadIcon,
  VideoIcon,
  XIcon,
  LinkIcon,
  SparklesIcon,
} from "@animateicons/react/lucide";
import { FiFolder } from "react-icons/fi";
import Button from "../button";
import MediaGalleryModal from "../media-gallery-modal";

export default function MediaUploader({
  label = "Media Asset",
  value = "",
  onChange,
  isVideo = false,
  placeholder = "Enter URL or upload file...",
  hint = "Supports JPG, PNG, WEBP, or MP4",
}) {
  const fileInputRef = useRef(null);
  const [galleryOpen, setGalleryOpen] = useState(false);

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      onChange(event.target.result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
          {isVideo ? <VideoIcon size={14} className="text-amber-500" /> : <SparklesIcon size={14} className="text-amber-500" />}
          {label}
        </label>
        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            className="text-[11px] font-bold text-rose-500 hover:text-rose-600 flex items-center gap-1"
          >
            <XIcon size={12} /> Clear
          </button>
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <input
            type="text"
            value={value || ""}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-800 dark:text-slate-200 focus:border-amber-500 focus:outline-hidden"
          />
          <LinkIcon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept={isVideo ? "video/mp4,video/webm" : "image/*"}
          onChange={handleFileUpload}
          className="hidden"
        />

        <Button
          type="button"
          variant="outline"
          size="sm"
          leftIcon={<FiFolder size={13} />}
          onClick={() => setGalleryOpen(true)}
        >
          Open Gallery
        </Button>

        <Button
          type="button"
          variant="outline"
          size="sm"
          leftIcon={<UploadIcon size={13} />}
          onClick={() => fileInputRef.current?.click()}
        >
          Upload Local File
        </Button>
      </div>

      <MediaGalleryModal
        isOpen={galleryOpen}
        onClose={() => setGalleryOpen(false)}
        onSelect={(item) => onChange(item.url)}
        allowedTypes={isVideo ? "video" : "image"}
      />

      {hint && <p className="text-[11px] text-slate-400">{hint}</p>}

      {/* Visual Live Preview Box */}
      {value && (
        <div className="mt-2 relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-950 aspect-video max-h-48 flex items-center justify-center">
          {isVideo || value.endsWith(".mp4") || value.includes("video") ? (
            <video
              src={value}
              controls
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.style.display = "none";
              }}
            />
          ) : (
            <img
              src={value}
              alt="Media Preview"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.style.display = "none";
              }}
            />
          )}
          <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-md text-[10px] font-bold bg-black/70 text-white backdrop-blur-xs">
            {isVideo ? "Video Ready" : "Image Ready"}
          </span>
        </div>
      )}
    </div>
  );
}
