export const APP_NAME = "MABRIX Digital Connect";
export const APP_TAGLINE = "International Digital Marketing & Growth Agency";
export const WEBSITE_URL = process.env.NEXT_PUBLIC_WEBSITE_URL || "http://localhost:3000";
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5001";
export const API_PREFIX = process.env.NEXT_PUBLIC_API_PREFIX || "/api/v1";
export const S3_BASE_URL = process.env.NEXT_PUBLIC_S3_BASE_URL || "";

export const STORAGE_KEYS = {
  TOKEN: "raysteeds_admin_token",
  USER: "raysteeds_admin_user",
  TEAM_MEMBERS: "raysteeds_team_members",
  THEME: "raysteeds_theme",
};

export const TOAST_TYPE = {
  SUCCESS: "success",
  ERROR: "error",
  WARNING: "warning",
  INFO: "info",
  COMING_SOON: "coming-soon",
};

export const PAGE = {
  HOME: "/admin/home",
  ABOUT: "/admin/about-us",
  CONTACT: "/admin/contact-us",
  PRODUCTS: "/admin/products",
  SCHEMES: "/admin/schemes",
  PORTFOLIO: "/admin/portfolio",
  CAPTURING_MOMENTS: "/admin/capturing-moments",
  TESTIMONIALS: "/admin/testimonials",
  FAQS: "/admin/faqs",
  CAREER: "/admin/career",
  BLOGS: "/admin/blogs",
  SETTINGS: "/admin/settings",
  LOGIN: "/admin/login",
};

export const SOLAR_PRODUCT_TYPES = [
  "Rooftop Grid-Connected (Residential)",
  "Commercial & Industrial Solar",
  "Ground Mount Solar Power Plant",
  "Open Access Solar Power Plant",
  "Rooftop Hybrid Solar Power Plant",
];

export const GOV_SCHEMES = [
  "PM Suryaghar Muft Bijli Yojana",
  "Mukhyamantri Saur Swarojgar Yojana (MSSY)",
  "PM Kusum Yojana",
];

export const MEDIA_UPLOAD = {
  SHOW_OPTIONS: true,
  MAX_IMAGE_SIZE_MB: 50,
  MAX_VIDEO_SIZE_MB: 200,
  PASSTHROUGH_EXT: [".svg", ".gif", ".ico", ".pdf"],
  POLL_INTERVAL_MS: 1500,
};

export const BYTES_PER_KB = 1024;
export const BYTES_PER_MB = BYTES_PER_KB * BYTES_PER_KB;

export const MEDIA_OPTIONS = {
  ACTUAL: "actual",
  WEBP: "webp",
  COMPRESS: "compress",
};

export const MEDIA_KIND_BY_EXT = {
  ".jpg": "image",
  ".jpeg": "image",
  ".png": "image",
  ".webp": "image",
  ".avif": "image",
  ".gif": "image",
  ".svg": "image",
  ".ico": "image",
  ".mp4": "video",
  ".webm": "video",
  ".mov": "video",
  ".m4v": "video",
  ".ogg": "video",
};

export const ENTRY_STATUS = {
  IDLE: "idle",
  PROCESSING: "processing",
  READY: "ready",
  SKIPPED: "skipped",
  FAILED: "failed",
  UPLOADING: "uploading",
};

export const ACTIVE_JOB_STATUSES = ["queued", "processing"];

export const INITIAL_ENTRY = {
  status: ENTRY_STATUS.IDLE,
  progress: 0,
  uploadProgress: 0,
  job: null,
  previewUrl: null,
  message: "",
  key: null,
  savedPercent: null,
};
