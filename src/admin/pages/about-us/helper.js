import { formatArrayToString, parseStringToArray } from "../../utils/array-helpers";

export { formatArrayToString, parseStringToArray };

export const INITIAL_SECTION_STATUS = {
  "about-banner": true,
  "about-overview": true,
  "about-stats": true,
  "about-story": true,
  "about-vision-mission": true,
  "about-leadership": true,
  "about-team-member": true,
  "about-awards": true,
  "about-advantages": true,
  "about-faq": true,
};

export const getBlankLeader = () => ({
  id: Date.now(),
  name: "",
  role: "",
  tag: "",
  company: "",
  location: "",
  credentials: "",
  credentials_icon: "",
  tag_icon: "",
  bio: "",
  quote: "",
  focus_areas: [],
  focus_areas_label: "",
  achievements: [],
  achievements_label: "",
  achievements_icon: "",
  image: "",
  linkedin: "",
  linkedin_label: "",
  linkedin_icon: "",
});

export const getBlankTeamMember = () => ({
  id: `member-${Date.now()}`,
  name: "",
  role: "",
  tag: "",
  image: "",
  linkedin: "",
  about: "",
});

export const getBlankPillar = () => ({
  title: "",
  desc: "",
  icon: "",
});

export const getBlankValue = () => ({
  title: "",
  desc: "",
  icon: "",
});

export const getBlankAward = () => ({
  id: `award-${Date.now()}`,
  title: "",
  subtitle: "",
  desc: "",
  badge: "",
  icon: "",
  badge_icon: "",
});

export const getBlankAdvantage = () => ({
  id: Date.now(),
  title: "",
  desc: "",
  icon: "",
});

export const getBlankFaq = () => ({
  id: `faq-${Date.now()}`,
  question: "",
  answer: "",
});

export const getBlankStat = () => ({
  id: Date.now(),
  target: 0,
  suffix: "+",
  label: "",
  highlight: "",
  icon: "",
});

export const getInitialBanner = (data = {}) => ({
  tag_title: data?.tag_title || "",
  tag_icon: data?.tag_icon || "",
  title_dark: data?.title_dark || "",
  title_light: data?.title_light || "",
  desc: data?.desc || "",
  bg_img: data?.bg_img || data?.bgImage || "",
});

const isMediaKey = (val) =>
  typeof val === "string" &&
  val.trim() !== "" &&
  (/[/.]/.test(val) || /^(https?:|blob:|data:)/i.test(val));

export const getInitialOverview = (data = {}) => {
  const details = data?.company_details || data?.companyDetails || {};
  const images = data?.images || {};
  return {
    tag_title: data?.tag_title || "",
    title_dark: data?.title_dark || "",
    title_light: data?.title_light || "",
    desc: data?.desc || "",
    commitment: data?.commitment || "",
    company_details: {
      icon: isMediaKey(details.icon) ? details.icon : "",
      exp_years: details.exp_years || "",
      exp_title: details.exp_title || "",
    },
    images: {
      main: images.main || "",
      main_label: images.main_label || "",
      secondary: images.secondary || "",
      secondary_label: images.secondary_label || "",
    },
    services: Array.isArray(data?.services) ? data.services : [],
    services_title: data?.services_title || "",
    services_icon: data?.services_icon || "",
    tag_badge1: data?.tag_badge1 || "",
    tag_badge1_icon: data?.tag_badge1_icon || "",
    tag_badge2: data?.tag_badge2 || "",
    tag_badge2_icon: data?.tag_badge2_icon || "",
    tag_badge3: data?.tag_badge3 || "",
    tag_badge3_icon: data?.tag_badge3_icon || "",
    download_btn_text: data?.download_btn_text || "",
    download_btn_icon: data?.download_btn_icon || "",
    download_pdf_file: data?.download_pdf_file || "",
    explore_btn_text: data?.explore_btn_text || "",
    explore_btn_icon: data?.explore_btn_icon || "",
    explore_btn_link: data?.explore_btn_link || "",
  };
};

export const getInitialStory = (data = {}) => ({
  tag_title: data?.tag_title || "",
  title_dark: data?.title_dark || "",
  title_light: data?.title_light || "",
  desc: data?.desc || "",
  content: data?.content || "",
  emblem_title: data?.emblem_title || "",
  emblem_subtitle: data?.emblem_subtitle || "",
  emblem_badge: data?.emblem_badge || "",
  emblem_badge_icon: data?.emblem_badge_icon || "",
  mythology_tag: data?.mythology_tag || "",
  mythology_icon: data?.mythology_icon || "",
  anatomy_ray_title: data?.anatomy_ray_title || "",
  anatomy_ray_icon: data?.anatomy_ray_icon || "",
  anatomy_ray_desc: data?.anatomy_ray_desc || "",
  anatomy_steeds_title: data?.anatomy_steeds_title || "",
  anatomy_steeds_icon: data?.anatomy_steeds_icon || "",
  anatomy_steeds_desc: data?.anatomy_steeds_desc || "",
  pillars: data?.pillars || [],
});

export const getInitialVisionMission = (data = {}) => ({
  tag_title: data?.tag_title || "",
  title_dark: data?.title_dark || "",
  title_light: data?.title_light || "",
  desc: data?.desc || "",
  vision: {
    badge_tag: data?.vision?.badge_tag || "",
    badge_icon: data?.vision?.badge_icon || "",
    title: data?.vision?.title || "",
    desc: data?.vision?.desc || "",
    tag1: data?.vision?.tag1 || "",
    tag2: data?.vision?.tag2 || "",
  },
  commitment: {
    badge_tag: data?.commitment?.badge_tag || "",
    badge_icon: data?.commitment?.badge_icon || "",
    title: data?.commitment?.title || "",
    desc: data?.commitment?.desc || "",
    tag1: data?.commitment?.tag1 || "",
    tag2: data?.commitment?.tag2 || "",
  },
  values: data?.values || [],
});

export const getInitialLeadership = (data = {}) => ({
  tag_title: data?.tag_title || "",
  title_dark: data?.title_dark || "",
  title_light: data?.title_light || "",
  desc: data?.desc || "",
  members: (data?.members || []).map((m) => ({
    ...m,
    company: m.company || "",
    location: m.location || "",
    credentials: m.credentials || "",
    credentials_icon: m.credentials_icon || "",
    tag_icon: m.tag_icon || "",
    linkedin: m.linkedin || "",
    linkedin_label: m.linkedin_label || "",
    linkedin_icon: m.linkedin_icon || "",
    achievements_icon: m.achievements_icon || "",
    focus_areas_label: m.focus_areas_label || "",
    focus_areas: formatArrayToString(m.focus_areas),
    achievements_label: m.achievements_label || "",
    achievements: formatArrayToString(m.achievements),
  })),
});

export const getInitialTeamMember = (data = {}) => ({
  tag_title: data?.tag_title || "",
  title_dark: data?.title_dark || "",
  title_light: data?.title_light || "",
  desc: data?.desc || "",
  members: (data?.members || []).map((m, idx) => ({
    id: m.id || `member-${idx + 1}`,
    name: m.name || "",
    role: m.role || "",
    tag: m.tag || "",
    image: m.image || "",
    linkedin: m.linkedin || "",
    about: m.about || "",
  })),
});

export const getInitialAwards = (data = {}) => ({
  tag_title: data?.tag_title || "",
  title_dark: data?.title_dark || "",
  title_light: data?.title_light || "",
  desc: data?.desc || "",
  list: data?.list || [],
});

export const getInitialStats = (data = []) => ({
  stats: Array.isArray(data) ? data : [],
});

export const getInitialAdvantages = (data = {}) => ({
  tag_title: data?.tag_title || "",
  title_dark: data?.title_dark || "",
  title_light: data?.title_light || "",
  desc: data?.desc || "",
  items: data?.items || [],
  cta_title: data?.cta_title || "",
  cta_desc: data?.cta_desc || "",
  cta_btn_text: data?.cta_btn_text || "",
  cta_btn_url: data?.cta_btn_url || "",
  cta_btn_icon: data?.cta_btn_icon || "",
});
