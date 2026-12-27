export const TESTIMONIALS_BANNER = "testimonials-banner";
export const TESTIMONIALS_GRID = "testimonials-grid";
export const TESTIMONIALS_FAQ = "testimonials-faq";

export const INITIAL_SECTION_STATUS = {
  [TESTIMONIALS_BANNER]: true,
  [TESTIMONIALS_GRID]: true,
  [TESTIMONIALS_FAQ]: true,
};

const isLegacyAsset = (val) => typeof val === "string" && val.startsWith("/assets/");

export const getInitialBanner = (data = {}) => {
  const media =
    data?.bgImage && (!data?.bg_img || (isLegacyAsset(data.bg_img) && !isLegacyAsset(data.bgImage)))
      ? data.bgImage
      : data?.bg_img || data?.bgImage || "";

  return {
    tag_title: data?.tag_title || "",
    title_dark: data?.title_dark || "",
    title_light: data?.title_light || "",
    desc: data?.desc || "",
    bg_img: media,
    bgImage: media,
  };
};

export const getInitialTestimonials = (data = {}) => ({
  tag_title: data?.tag_title || "",
  title_dark: data?.title_dark || "",
  title_light: data?.title_light || "",
  desc: data?.desc || "",
  items: (data?.items || []).map((item, idx) => ({
    id: item?.id || idx + 1,
    image: typeof item === "string" ? item : item?.image || "",
  })),
});

export const getBlankFaq = () => ({
  question: "",
  ans: "",
});

export const getInitialFaq = (data = {}) => ({
  tag_title: data?.tag_title || "",
  title_dark: data?.title_dark || "",
  title_light: data?.title_light || "",
  desc: data?.desc || "",
  faq: (data?.faq || []).map((item) => ({
    question: item?.question || "",
    ans: item?.ans || item?.answer || "",
  })),
});
