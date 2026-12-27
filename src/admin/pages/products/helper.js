export const PRODUCTS_MESSAGES = {
  LOAD_ERROR: "Failed to load products & services data from server.",
  SECTION_STATUS_SUCCESS: (label, state) =>
    `"${label}" section is now ${state ? "Active / Published" : "Inactive / Hidden"} on website.`,
  SECTION_STATUS_ERROR: "Failed to update section status on server.",
  BANNER_SUCCESS_TITLE: "Products Banner Updated",
  BANNER_SUCCESS_DESC: "Products hero banner saved successfully.",
  BANNER_ERROR: "Failed to save products banner.",
  HEADER_SUCCESS_TITLE: "Section Header Updated",
  HEADER_SUCCESS_DESC: "Products section header saved successfully.",
  HEADER_ERROR: "Failed to save section header.",
  TRUST_STRIP_SUCCESS_TITLE: "Trust Strip Updated",
  TRUST_STRIP_SUCCESS_DESC: "Products quality and guarantee badges saved successfully.",
  TRUST_STRIP_ERROR: "Failed to save trust strip.",
  INQUIRY_SUCCESS_TITLE: "Consultation CTA Updated",
  INQUIRY_SUCCESS_DESC: "Consultation section saved successfully.",
  INQUIRY_ERROR: "Failed to save consultation section.",
  CATALOG_SUCCESS_TITLE: "Product Catalogs Updated",
  CATALOG_SUCCESS_DESC: "Product detail catalog buttons saved successfully.",
  CATALOG_ERROR: "Failed to save product catalogs section.",
  PRODUCT_SAVED_TITLE: (isNew) => (isNew ? "Product Created" : "Product Updated"),
  PRODUCT_SAVED_DESC: (title) => `"${title}" saved successfully.`,
  PRODUCT_SAVE_ERROR: "Failed to save product / service.",
  PRODUCT_DELETED_TITLE: "Product Removed",
  PRODUCT_DELETED_DESC: "Product / service was removed from catalog.",
  PRODUCT_DELETE_ERROR: "Failed to delete product / service.",
  DELETE_CONFIRM: "Are you sure you want to permanently delete this product / service?",
};

export const PRODUCTS_BANNER_INITIALS = {
  tag_title: "",
  title_dark: "",
  title_light: "",
  desc: "",
  bg_img: "",
};

export const PRODUCTS_SECTION_INITIALS = {
  tag_title: "",
  title_dark: "",
  title_light: "",
  desc: "",
};

export const PRODUCTS_INQUIRY_INITIALS = {
  badge: "",
  tag_title: "",
  title_dark: "",
  title_light: "",
  desc: "",
  phone: "",
  email: "",
  address: "",
  button_text: "",
};

export const PRODUCTS_CATALOG_INITIALS = {
  badge: "",
  title_dark: "",
  title_light: "",
  desc: "",
  button1_text: "",
  button1_link: "",
  button1_icon: "DownloadIcon",
  button2_text: "",
  button2_link: "",
  button2_icon: "FileTextIcon",
};

// Per-product detail page labels/icons (saved as product.ui). Blank means "use the global page label".
export const PRODUCTS_UI_KEYS = [
  "overview_badge_icon",
  "overview_payback_label",
  "overview_ideal_label",
  "overview_tag_icon",
  "overview_subsidy_label",
  "overview_subsidy_icon",
  "overview_keypoint_icon",
  "overview_cta_text",
  "overview_cta_icon",
  "specs_tag",
  "specs_title_dark",
  "specs_title_light",
  "specs_desc",
  "specs_item_icon",
  "specs_note_icon",
  "specs_note_title",
  "specs_note_desc",
  "specs_note_badge",
  "steps_tag",
  "steps_title_dark",
  "steps_title_light",
  "steps_desc",
  "steps_arrow_icon",
  "components_tag",
  "components_title_dark",
  "components_title_light",
  "components_desc",
  "components_item_icon",
  "benefits_tag",
  "benefits_title_dark",
  "benefits_title_light",
  "benefits_desc",
  "benefits_item_icon",
  "faq_tag",
  "faq_title_dark",
  "faq_title_light",
  "faq_desc",
];

const normalizeUi = (src) =>
  PRODUCTS_UI_KEYS.reduce((acc, key) => {
    acc[key] = typeof src?.[key] === "string" ? src[key] : "";
    return acc;
  }, {});

export const FN_PRODUCTS = (prod = {}) => {
  const banner = prod?.bg_img ?? prod?.bannerImage ?? prod?.bgImage ?? "";
  const cardImage = prod?.cardImage ?? prod?.image ?? "";

  return {
    id: prod?.id ?? String(Date.now()),
    slug_url: prod?.slug_url ?? "",
    title: prod?.title ?? "",
    title_dark: prod?.title_dark ?? "",
    title_light: prod?.title_light ?? "",
    tag_title: prod?.tag_title ?? "",
    category: prod?.category ?? "",
    badge: prod?.badge ?? "",
    shortDesc: prod?.shortDesc ?? "",
    desc: prod?.desc ?? "",
    card_cta_text: prod?.card_cta_text ?? "",
    card_cta_icon: prod?.card_cta_icon ?? "",
    cardImage,
    image: cardImage,
    bg_img: banner,
    bannerImage: banner,
    bgImage: banner,
    capacityRange: prod?.capacityRange ?? "",
    idealFor: prod?.idealFor ?? "",
    warranty: prod?.warranty ?? "",
    roiPeriod: prod?.roiPeriod ?? "",
    subsidyText: prod?.subsidyText ?? "",
    status: prod?.status ?? "Published",
    is_featured: prod?.is_featured ?? false,
    sort_order: prod?.sort_order ?? 0,
    seo: {
      meta_title: prod?.seo?.meta_title ?? prod?.seo?.title ?? "",
      meta_description: prod?.seo?.meta_description ?? prod?.seo?.description ?? "",
      meta_keywords: prod?.seo?.meta_keywords ?? prod?.seo?.keywords ?? "",
      og_image: prod?.seo?.og_image ?? "",
    },
    glance: Array.isArray(prod?.glance) ? prod.glance : [],
    highlights: Array.isArray(prod?.highlights) ? prod.highlights : [],
    overview: {
      badge: prod?.overview?.badge ?? "",
      title: prod?.overview?.title ?? "",
      desc: prod?.overview?.desc ?? "",
      doc: typeof prod?.overview?.doc === "string" ? prod.overview.doc : "",
      keyPoints: Array.isArray(prod?.overview?.keyPoints) ? prod.overview.keyPoints : [],
    },
    specs_heading: {
      tag_title: prod?.specs_heading?.tag_title ?? prod?.ui?.specs_tag ?? "",
      title_dark: prod?.specs_heading?.title_dark ?? prod?.ui?.specs_title_dark ?? "",
      title_light: prod?.specs_heading?.title_light ?? prod?.ui?.specs_title_light ?? "",
      desc: prod?.specs_heading?.desc ?? prod?.ui?.specs_desc ?? "",
    },
    specs_doc: typeof prod?.specs_doc === "string" ? prod.specs_doc : "",
    specs_note: {
      icon: prod?.specs_note?.icon ?? prod?.ui?.specs_note_icon ?? "ShieldCheckIcon",
      title: prod?.specs_note?.title ?? prod?.ui?.specs_note_title ?? "",
      desc: prod?.specs_note?.desc ?? prod?.ui?.specs_note_desc ?? "",
      badge: prod?.specs_note?.badge ?? prod?.ui?.specs_note_badge ?? "",
    },
    steps_heading: {
      tag_title: prod?.steps_heading?.tag_title ?? prod?.ui?.steps_tag ?? "",
      title_dark: prod?.steps_heading?.title_dark ?? prod?.ui?.steps_title_dark ?? "",
      title_light: prod?.steps_heading?.title_light ?? prod?.ui?.steps_title_light ?? "",
      desc: prod?.steps_heading?.desc ?? prod?.ui?.steps_desc ?? "",
    },
    mechanism_doc: typeof prod?.mechanism_doc === "string" ? prod.mechanism_doc : "",
    components_heading: {
      tag_title: prod?.components_heading?.tag_title ?? prod?.ui?.components_tag ?? "",
      title_dark: prod?.components_heading?.title_dark ?? prod?.ui?.components_title_dark ?? "",
      title_light: prod?.components_heading?.title_light ?? prod?.ui?.components_title_light ?? "",
      desc: prod?.components_heading?.desc ?? prod?.ui?.components_desc ?? "",
    },
    components_doc: typeof prod?.components_doc === "string" ? prod.components_doc : "",
    benefits_heading: {
      tag_title: prod?.benefits_heading?.tag_title ?? prod?.ui?.benefits_tag ?? "",
      title_dark: prod?.benefits_heading?.title_dark ?? prod?.ui?.benefits_title_dark ?? "",
      title_light: prod?.benefits_heading?.title_light ?? prod?.ui?.benefits_title_light ?? "",
      desc: prod?.benefits_heading?.desc ?? prod?.ui?.benefits_desc ?? "",
    },
    benefits_doc: typeof prod?.benefits_doc === "string" ? prod.benefits_doc : "",
    sidebar: {
      badge: prod?.sidebar?.badge ?? "",
      title: prod?.sidebar?.title ?? "",
      desc: prod?.sidebar?.desc ?? "",
      button_text: prod?.sidebar?.button_text ?? "",
      button_link: prod?.sidebar?.button_link ?? "",
      phone: prod?.sidebar?.phone ?? "",
    },
    catalog: {
      badge: prod?.catalog?.badge ?? "",
      title_dark: prod?.catalog?.title_dark ?? "",
      title_light: prod?.catalog?.title_light ?? "",
      desc: prod?.catalog?.desc ?? "",
      button1_text: prod?.catalog?.button1_text ?? "",
      button1_link: prod?.catalog?.button1_link ?? "",
      button1_icon: prod?.catalog?.button1_icon ?? "DownloadIcon",
      button2_text: prod?.catalog?.button2_text ?? "",
      button2_link: prod?.catalog?.button2_link ?? "",
      button2_icon: prod?.catalog?.button2_icon ?? "FileTextIcon",
    },
    // Array items are passed through untouched so any extra keys on them survive.
    specifications: Array.isArray(prod?.specifications) ? prod.specifications : [],
    howItWorks: Array.isArray(prod?.howItWorks) ? prod.howItWorks : [],
    components: Array.isArray(prod?.components) ? prod.components : [],
    benefits: Array.isArray(prod?.benefits) ? prod.benefits : [],
    faq: {
      tag_title: prod?.faq?.tag_title ?? prod?.ui?.faq_tag ?? "",
      title_dark: prod?.faq?.title_dark ?? prod?.ui?.faq_title_dark ?? "",
      title_light: prod?.faq?.title_light ?? prod?.ui?.faq_title_light ?? "",
      desc: prod?.faq?.desc ?? prod?.ui?.faq_desc ?? "",
    },
    faqs: Array.isArray(prod?.faqs) ? prod.faqs : [],
    ui: normalizeUi(prod?.ui),
  };
};

export const getBlankProduct = () => FN_PRODUCTS();

export const PRODUCT_EDITOR_TABS = [
  { id: "hero", title: "1. Banner & Card Info", iconKey: "SunIcon" },
  { id: "overview", title: "2. Highlights & Overview", iconKey: "SparklesIcon" },
  { id: "specs", title: "3. Technical Specs", iconKey: "SlidersHorizontalIcon", countKey: "specifications" },
  { id: "mechanism", title: "4. How It Works", iconKey: "ZapIcon", countKey: "howItWorks" },
  { id: "components", title: "5. Key Components", iconKey: "LayersIcon", countKey: "components" },
  { id: "benefits", title: "6. Benefits", iconKey: "CheckIcon", countKey: "benefits" },
  { id: "faqs", title: "7. FAQs", iconKey: "CircleQuestionMarkIcon", countKey: "faqs" },
  { id: "sidebar", title: "8. Sidebar CTA & Catalog", iconKey: "PhoneCallIcon" },
  { id: "seo", title: "9. SEO Metadata", iconKey: "SearchIcon" },
];

