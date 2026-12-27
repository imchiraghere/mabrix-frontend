export const CAREER_BANNER = "career-banner";
export const CAREER_CULTURE = "career-culture";
export const CAREER_LIFE_GALLERY = "career-life-gallery";
export const CAREER_OPENINGS = "career-openings";
export const CAREER_PROCESS = "career-process";
export const CAREER_APPLY_CTA = "career-apply-cta";
export const CAREER_FAQS = "career-faqs";

export const INITIAL_SECTION_STATUS = {
  page: true,
  seo: true,
  [CAREER_BANNER]: true,
  [CAREER_CULTURE]: true,
  [CAREER_LIFE_GALLERY]: true,
  [CAREER_OPENINGS]: true,
  [CAREER_PROCESS]: true,
  [CAREER_APPLY_CTA]: true,
  [CAREER_FAQS]: true,
};

export const getInitialBanner = (data = {}) => ({
  tag_title: data?.tag_title || "",
  title_dark: data?.title_dark || "",
  title_light: data?.title_light || "",
  desc: data?.desc || "",
  bg_img: data?.bg_img || data?.bgImage || "",
});

export const getBlankCultureCard = () => ({
  icon: "",
  metric: "",
  title: "",
  desc: "",
});

export const getInitialCulture = (data = {}) => ({
  tag_title: data?.tag_title || "",
  title_dark: data?.title_dark || "",
  title_light: data?.title_light || "",
  desc: data?.desc || "",
  cards: (data?.cards || []).map((item) => ({
    icon: item?.icon || "",
    metric: item?.metric || "",
    title: item?.title || "",
    desc: item?.desc || "",
  })),
});

export const getBlankLifeMedia = () => ({
  id: `life-${Date.now()}`,
  tag: "",
  title: "",
  caption: "",
  img: "",
});

export const getInitialLifeGallery = (data = {}) => ({
  tag_title: data?.tag_title || "",
  title_dark: data?.title_dark || "",
  title_light: data?.title_light || "",
  desc: data?.desc || "",
  cta_visible: data?.cta_visible !== false,
  cta_text: data?.cta_text || "",
  cta_link_text: data?.cta_link_text || "",
  cta_link: data?.cta_link || "",
  media: (data?.media || []).map((item, idx) => ({
    id: item?.id || `life-${idx + 1}`,
    tag: item?.tag || "",
    title: item?.title || "",
    caption: item?.caption || "",
    img: item?.img || item?.video || "",
  })),
});

export const getBlankJob = () => ({
  id: `role-${Date.now()}`,
  title: "",
  department: "",
  location: "",
  type: "",
  experience: "",
  salary: "",
  summary: "",
  responsibilities: [],
  requirements: [],
});

export const getInitialOpenings = (data = {}) => ({
  tag_title: data?.tag_title || "",
  title_dark: data?.title_dark || "",
  title_light: data?.title_light || "",
  desc: data?.desc || "",
  jobs: (data?.jobs || []).map((job, idx) => ({
    id: job?.id || `role-${idx + 1}`,
    title: job?.title || "",
    department: job?.department || "",
    location: job?.location || "",
    type: job?.type || "",
    experience: job?.experience || "",
    salary: job?.salary || "",
    summary: job?.summary || "",
    responsibilities: Array.isArray(job?.responsibilities) ? job.responsibilities : [],
    requirements: Array.isArray(job?.requirements) ? job.requirements : [],
  })),
});

export const getBlankProcessStep = () => ({
  step: "",
  duration: "",
  title: "",
  desc: "",
});

export const getInitialProcess = (data = {}) => ({
  tag_title: data?.tag_title || "",
  title_dark: data?.title_dark || "",
  title_light: data?.title_light || "",
  desc: data?.desc || "",
  steps: (data?.steps || []).map((item) => ({
    step: item?.step || "",
    duration: item?.duration || "",
    title: item?.title || "",
    desc: item?.desc || "",
  })),
});

export const getInitialApplyCta = (data = {}) => ({
  tag_title: data?.tag_title || "",
  title_dark: data?.title_dark || "",
  title_light: data?.title_light || "",
  desc: data?.desc || "",
  email: data?.email || "",
  timing: data?.timing || "",
  address: data?.address || "",
  subject: data?.subject || "",
  button_text: data?.button_text || "",
});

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
