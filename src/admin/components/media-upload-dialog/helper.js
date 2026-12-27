import {
  FileIcon,
  FileImageIcon,
  RefreshCwIcon,
  ShrinkIcon,
  VideoIcon,
} from "@animateicons/react/lucide";
import { ENTRY_STATUS, MEDIA_OPTIONS } from "../../utils/constant";
import { formatBytes, getFileExt, getFormatLabel } from "../../utils/media";

export const RESULT_FORMAT = { image: "WebP", video: "MP4" };

export const PREVIEW_VIEW = { ORIGINAL: "original", RESULT: "result" };

export const PREVIEW_VIEWS = [
  [PREVIEW_VIEW.ORIGINAL, "Original"],
  [PREVIEW_VIEW.RESULT, "Result"],
];

export const CHECKERBOARD_STYLE = {
  backgroundImage:
    "conic-gradient(rgba(148, 163, 184, 0.22) 25%, transparent 0 50%, rgba(148, 163, 184, 0.22) 0 75%, transparent 0)",
  backgroundSize: "16px 16px",
};

export const OPTION_GRID_COLUMNS = { 1: "", 2: "sm:grid-cols-2", 3: "sm:grid-cols-3" };

export const OPTION_STEP_BY_KEY = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };

const OPTION_THEMES = {
  amber: {
    tile: "bg-amber-500/10 border-amber-500/30 text-amber-600 dark:text-amber-400",
    idle: "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 hover:border-amber-400/60 hover:bg-amber-500/[0.04] dark:hover:bg-amber-400/[0.05]",
    selected: "border-amber-500 dark:border-amber-400 bg-amber-500/[0.06] dark:bg-amber-400/[0.08]",
    check: "text-amber-600 dark:text-amber-400",
  },
  violet: {
    tile: "bg-violet-500/10 border-violet-500/30 text-violet-600 dark:text-violet-400",
    idle: "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 hover:border-violet-400/60 hover:bg-violet-500/[0.04] dark:hover:bg-violet-400/[0.05]",
    selected: "border-violet-500 dark:border-violet-400 bg-violet-500/[0.06] dark:bg-violet-400/[0.08]",
    check: "text-violet-600 dark:text-violet-400",
  },
  emerald: {
    tile: "bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400",
    idle: "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 hover:border-emerald-400/60 hover:bg-emerald-500/[0.04] dark:hover:bg-emerald-400/[0.05]",
    selected: "border-emerald-500 dark:border-emerald-400 bg-emerald-500/[0.06] dark:bg-emerald-400/[0.08]",
    check: "text-emerald-600 dark:text-emerald-400",
  },
};

const OPTION_CONFIGS = {
  [MEDIA_OPTIONS.ACTUAL]: {
    label: "Actual",
    description: "Upload the original file exactly as it is.",
    isDefault: true,
    theme: OPTION_THEMES.amber,
  },
  [MEDIA_OPTIONS.WEBP]: {
    label: "Convert to WebP",
    description: "Same dimensions, converted to the lighter WebP format.",
    hint: "WebP · original size",
    icon: RefreshCwIcon,
    theme: OPTION_THEMES.violet,
  },
  compressImage: {
    label: "Compress + WebP",
    description: "Resizes large images and converts to WebP for the smallest file.",
    hint: "WebP · optimized size",
    icon: ShrinkIcon,
    theme: OPTION_THEMES.emerald,
  },
  compressVideo: {
    label: "Compress video",
    description: "Re-encodes to MP4 (H.264) at up to 1080p for faster loading.",
    hint: "MP4 · optimized",
    icon: VideoIcon,
    theme: OPTION_THEMES.emerald,
  },
};

export const PROGRESS_TONES = {
  amber: "bg-amber-500",
  brand: "bg-[#1b1969] dark:bg-indigo-400",
};

export const STATUS_CARD_BASE = "rounded-xl border p-3.5";

export const STATUS_CARD_TONES = {
  amber: "border-amber-500/30 bg-amber-500/[0.06] text-amber-700 dark:text-amber-400",
  brand: "border-[#1b1969]/25 bg-[#1b1969]/[0.04] text-[#1b1969] dark:border-indigo-400/30 dark:bg-indigo-400/[0.06] dark:text-indigo-300",
  emerald: "border-emerald-500/30 bg-emerald-500/[0.06] text-emerald-700 dark:text-emerald-400",
  rose: "border-rose-500/30 bg-rose-500/[0.06] text-rose-600 dark:text-rose-400",
};

export const PILL_TONES = {
  neutral: "bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700",
  amber: "bg-amber-500/10 text-amber-600 border-amber-500/30 dark:text-amber-400",
  brand: "bg-[#1b1969]/10 text-[#1b1969] border-[#1b1969]/25 dark:bg-indigo-400/10 dark:text-indigo-300 dark:border-indigo-400/30",
  emerald: "bg-emerald-500/10 text-emerald-600 border-emerald-500/30 dark:text-emerald-400",
  rose: "bg-rose-500/10 text-rose-600 border-rose-500/30 dark:text-rose-400",
};

export const NOTE_TONES = {
  neutral: "text-slate-500 dark:text-slate-400",
  amber: "text-amber-700 dark:text-amber-400",
  rose: "text-rose-600 dark:text-rose-400",
};

export const getOptionDetails = (option, kind, file) => {
  if (option === MEDIA_OPTIONS.ACTUAL) {
    return {
      ...OPTION_CONFIGS[MEDIA_OPTIONS.ACTUAL],
      icon: kind === "image" ? FileImageIcon : FileIcon,
      hint: `${getFormatLabel(file)} · ${formatBytes(file.size)}`,
    };
  }
  if (option === MEDIA_OPTIONS.WEBP) return OPTION_CONFIGS[MEDIA_OPTIONS.WEBP];
  return kind === "video" ? OPTION_CONFIGS.compressVideo : OPTION_CONFIGS.compressImage;
};

export const getFooterHint = ({ isUploading, isBusy, canUpload }) => {
  if (isUploading) return "Uploading — please wait";
  if (isBusy) return "Processing — please wait";
  return canUpload ? "Ready to upload" : "Choose an option, process, then upload";
};

export const getReadyLabel = (mode, kind) => {
  if (mode === MEDIA_OPTIONS.WEBP) return "Converted to WebP";
  return kind === "video" ? "Compressed" : "Compressed & converted to WebP";
};

export const getCardStatus = (entry, processable) => {
  if (entry.status === ENTRY_STATUS.PROCESSING) {
    return { label: `Processing ${entry.progress}%`, tone: "amber", percent: entry.progress };
  }
  if (entry.status === ENTRY_STATUS.UPLOADING) {
    return { label: `Uploading ${entry.uploadProgress}%`, tone: "brand", percent: entry.uploadProgress };
  }
  if (entry.status === ENTRY_STATUS.READY) return { label: "Ready", tone: "emerald" };
  if (entry.status === ENTRY_STATUS.FAILED) return { label: "Failed", tone: "rose" };
  if (entry.status === ENTRY_STATUS.SKIPPED || !processable) return { label: "Original", tone: "neutral" };
  return { label: "Waiting", tone: "neutral" };
};

export const getCardNote = (file, entry, option, processable) => {
  if (entry.status === ENTRY_STATUS.FAILED) {
    return { text: `${entry.message} — original will be uploaded.`, tone: "rose" };
  }
  if (entry.status === ENTRY_STATUS.SKIPPED) {
    return { text: "Already optimized — original will be uploaded.", tone: "amber" };
  }
  if (entry.status !== ENTRY_STATUS.IDLE || option === MEDIA_OPTIONS.ACTUAL || processable) return null;
  if (option === MEDIA_OPTIONS.WEBP && getFileExt(file.name) === ".webp") {
    return { text: "Already WebP — no conversion needed. The original will be uploaded.", tone: "neutral" };
  }
  return { text: "Uploaded as original", tone: "neutral" };
};

export const getBulkSummary = (files, entries) => {
  let totalOriginal = 0;
  let totalResult = 0;
  let readyCount = 0;

  for (let i = 0; i < files.length; i += 1) {
    const fileSize = files[i].size;
    const entry = entries[i];
    totalOriginal += fileSize;
    if (entry.status === ENTRY_STATUS.READY) {
      readyCount += 1;
      totalResult += entry.job?.final_size ?? fileSize;
    } else {
      totalResult += fileSize;
    }
  }

  const savedPercent = totalOriginal ? ((totalOriginal - totalResult) * 100) / totalOriginal : 0;
  return { totalOriginal, totalResult, readyCount, savedPercent };
};
