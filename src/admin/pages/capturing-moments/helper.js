export const BANNER = "banner";
export const PHOTO = "photo";
export const VIDEO = "video";
export const HEADER = "header";

export const INITIAL_SECTION_STATUS = {
  [BANNER]: true,
  [PHOTO]: true,
  [VIDEO]: true,
};

export const getInitialBanner = (data = {}) => ({
  tag_title: data?.tag_title || "",
  title_dark: data?.title_dark || "",
  title_light: data?.title_light || "",
  desc: data?.desc || "",
  bg_img: data?.bg_img || "",
});

export const getInitialMoments = (data = {}) => ({
  tag_title: data?.tag_title || "",
  title_dark: data?.title_dark || "",
  title_light: data?.title_light || "",
  desc: data?.desc || "",
  photos: (data?.photos || []).map((p, idx) => ({
    ...p,
    id: p?.id || `photo-${idx + 1}-${Date.now()}`,
  })),
  videos: (data?.videos || []).map((v, idx) => ({
    ...v,
    id: v?.id || `video-${idx + 1}-${Date.now()}`,
  })),
});

export const getInitialMomentsHeader = (data = {}) => ({
  tag_title: data?.tag_title || "",
  title_dark: data?.title_dark || "",
  title_light: data?.title_light || "",
  desc: data?.desc || "",
});

export const getBlankPhoto = (img = "") => ({
  title: "",
  tag: "",
  img: img || "",
  alt: "",
});

export const getBlankVideo = (video = "") => ({
  title: "",
  tag: "",
  video: video || "",
});
