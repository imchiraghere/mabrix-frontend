export const FAQS_BANNER = "faqs-banner";
export const FAQS_SECTION = "faqs-section";

export const INITIAL_SECTION_STATUS = {
  [FAQS_BANNER]: true,
  [FAQS_SECTION]: true,
};

export const getInitialBanner = (data = {}) => {
  const media = data?.bg_img || data?.bgImage || "";
  return {
    tag_title: data?.tag_title || "",
    title_dark: data?.title_dark || "",
    title_light: data?.title_light || "",
    desc: data?.desc || "",
    bg_img: media,
  };
};

export const getBlankFaq = () => ({
  ques: "",
  ans: "",
});

export const getInitialFaqs = (data = {}) => ({
  tag_title: data?.tag_title || "",
  title_dark: data?.title_dark || "",
  title_light: data?.title_light || "",
  desc: data?.desc || "",
  card: (data?.card || data?.faq || []).map((item) => ({
    ques: item?.ques || item?.question || "",
    ans: item?.ans || item?.answer || "",
  })),
});
