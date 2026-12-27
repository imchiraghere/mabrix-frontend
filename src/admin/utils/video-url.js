const DIRECT_VIDEO_EXT_REGEX = /\.(mp4|webm|ogg|mov|m4v)(\?.*)?$/i;

export const extractYouTubeId = (url) => {
  if (!url || typeof url !== "string") return "";
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/i
  );
  return match?.[1] || "";
};

export const extractVimeoId = (url) => {
  if (!url || typeof url !== "string") return "";
  const match = url.match(/(?:vimeo\.com\/(?:video\/)?|player\.vimeo\.com\/video\/)(\d+)/i);
  return match?.[1] || "";
};

export const parseVideoUrl = (rawUrl) => {
  const clean = String(rawUrl || "").trim();
  if (!clean) return { kind: "empty", originalUrl: "" };

  const ytId = extractYouTubeId(clean);
  if (ytId) {
    return {
      kind: "youtube",
      id: ytId,
      embedUrl: `https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0`,
      thumbnailUrl: `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`,
      originalUrl: clean,
    };
  }

  const vimeoId = extractVimeoId(clean);
  if (vimeoId) {
    return {
      kind: "vimeo",
      id: vimeoId,
      embedUrl: `https://player.vimeo.com/video/${vimeoId}?autoplay=1`,
      thumbnailUrl: "",
      originalUrl: clean,
    };
  }

  if (DIRECT_VIDEO_EXT_REGEX.test(clean) || !/^https?:\/\//i.test(clean)) {
    return { kind: "file", originalUrl: clean };
  }

  return { kind: "external", originalUrl: clean };
};
