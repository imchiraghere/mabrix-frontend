import {
  BYTES_PER_KB,
  BYTES_PER_MB,
  MEDIA_KIND_BY_EXT,
  MEDIA_OPTIONS,
} from "./constant";

export const formatBytes = (bytes) => {
  if (bytes < BYTES_PER_KB) return `${bytes} B`;
  if (bytes < BYTES_PER_MB) return `${Math.round(bytes / BYTES_PER_KB)} KB`;
  return `${Number((bytes / BYTES_PER_MB).toFixed(1))} MB`;
};

export const formatSavedPercent = (savedPercent) => `−${Math.round(savedPercent)}%`;

export const formatSavedSuffix = (savedPercent) =>
  savedPercent ? ` (${formatSavedPercent(savedPercent)})` : "";

export const getFileExt = (name = "") => {
  const dotIndex = name.lastIndexOf(".");
  return dotIndex === -1 ? "" : name.slice(dotIndex).toLowerCase();
};

export const getFormatLabel = (file) =>
  (getFileExt(file.name).slice(1) || file.type?.split("/")[1] || "").toUpperCase();

export const getMediaKind = (file) => {
  const mimeType = file?.type?.split("/")[0];
  if (mimeType === "image" || mimeType === "video") return mimeType;
  return MEDIA_KIND_BY_EXT[getFileExt(file?.name)] || null;
};

export const isPassthroughFile = (file, config) =>
  config.passthroughExt.includes(getFileExt(file.name));

export const getMediaOptions = (kind) => {
  if (kind === "image") return [MEDIA_OPTIONS.ACTUAL, MEDIA_OPTIONS.WEBP, MEDIA_OPTIONS.COMPRESS];
  if (kind === "video") return [MEDIA_OPTIONS.ACTUAL, MEDIA_OPTIONS.COMPRESS];
  return [MEDIA_OPTIONS.ACTUAL];
};

export const getFileOptions = (file, config) => {
  if (isPassthroughFile(file, config)) return [MEDIA_OPTIONS.ACTUAL];
  const options = getMediaOptions(getMediaKind(file));
  return getFileExt(file.name) === ".webp" ? options.filter((option) => option !== MEDIA_OPTIONS.WEBP) : options;
};

export const getMaxBytes = (kind, config) =>
  (kind === "video" ? config.maxVideoSizeMb : config.maxImageSizeMb) * BYTES_PER_MB;

export const isOverSizeLimit = (file, config) => {
  const kind = getMediaKind(file);
  return Boolean(kind) && file.size > getMaxBytes(kind, config);
};
