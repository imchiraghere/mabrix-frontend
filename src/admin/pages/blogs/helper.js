export const BLOG_MESSAGES = {
  LOAD_ERROR: "Failed to load blog data from server.",
  SECTION_STATUS_SUCCESS: (label, state) =>
    `"${label}" section is now ${state ? "Active / Published" : "Inactive / Hidden"} on website.`,
  SECTION_STATUS_ERROR: "Failed to update section status on server.",
  BANNER_SUCCESS_TITLE: "Blog Banner Updated",
  BANNER_SUCCESS_DESC: "Blog hero banner saved successfully.",
  BANNER_ERROR: "Failed to save blog banner.",
  HEADER_SUCCESS_TITLE: "Section Header Updated",
  HEADER_SUCCESS_DESC: "Blog listing section header saved successfully.",
  HEADER_ERROR: "Failed to save section header.",
  CTA_SUCCESS_TITLE: "CTA Banner Updated",
  CTA_SUCCESS_DESC: "Free site visit consultation banner saved successfully.",
  CTA_ERROR: "Failed to save CTA banner.",
  SIDEBAR_CTA_SUCCESS_TITLE: "Sidebar CTA Updated",
  SIDEBAR_CTA_SUCCESS_DESC: "Detail page sidebar consultation card saved successfully.",
  SIDEBAR_CTA_ERROR: "Failed to save sidebar CTA.",
  ARTICLE_SAVED_TITLE: (isNew) => (isNew ? "Article Created" : "Article Updated"),
  ARTICLE_SAVED_DESC: (title) => `"${title}" saved successfully.`,
  ARTICLE_SAVE_ERROR: "Failed to save article.",
  ARTICLE_DELETED_TITLE: "Article Removed",
  ARTICLE_DELETED_DESC: "Blog article was deleted from knowledge base.",
  ARTICLE_DELETE_ERROR: "Failed to delete article.",
  DELETE_CONFIRM: "Are you sure you want to permanently delete this blog article?",
};

export const BLOG_BANNER_INITIALS = {
  tag_title: "",
  title_dark: "",
  title_light: "",
  desc: "",
  bg_img: "",
};

export const BLOG_SECTION_INITIALS = {
  tag_title: "",
  title_dark: "",
  title_light: "",
  desc: "",
};

export const BLOG_CTA_INITIALS = {
  tag_title: "",
  title: "",
  desc: "",
  primary_button_text: "",
  primary_button_link: "",
  secondary_button_text: "",
  secondary_button_link: "",
};

export const BLOG_SIDEBAR_CTA_INITIALS = {
  tag_title: "",
  title: "",
  desc: "",
  button_text: "",
  button_link: "",
  phone_text: "",
  phone_number: "",
};

// Per-article UI text on the blog detail page. Empty value = the website's built-in text.
export const BLOG_ARTICLE_LABELS_INITIALS = {
  breadcrumb_root: "",
  share: "",
  copied: "",
  takeaways_heading: "",
  tags_label: "",
  recent_heading: "",
};

// Per-article sidebar CTA. Empty fields fall back to the page-level sidebar CTA on the website.
export const BLOG_ARTICLE_CTA_INITIALS = {
  tag_title: "",
  title: "",
  desc: "",
  button_text: "",
  button_link: "",
  phone_text: "",
  phone_number: "",
};

export const BLOG_CATEGORIES = [
  "Rooftop Solar",
  "Government Schemes",
  "Industrial Solar",
  "Commercial Solar",
  "Technical Guides",
  "Policy & Regulations",
];

const toText = (value) => (value == null ? "" : String(value));

// Keeps only the keys of `initials`, always as strings. `trim` is used on save, not while typing.
export const pickStringFields = (initials, source, trim = false) =>
  Object.keys(initials).reduce((acc, key) => {
    const value = toText(source?.[key]);
    acc[key] = trim ? value.trim() : value;
    return acc;
  }, {});

const normaliseTableRow = (row) => {
  if (Array.isArray(row)) return row.map(toText);
  if (typeof row === "string") return row.split(",").map((c) => c.trim());
  return [];
};

export const FN_BLOGS = (article = {}) => {
  // The website reads bg_img (banner_image is only a legacy fallback). Both keys are always
  // written together, so a removed image cannot leave a stale alias behind.
  const bgImg = article?.bg_img ?? article?.banner_image ?? "";

  return {
    id: article?.id ?? String(Date.now()),
    slug_url: article?.slug_url ?? "",
    tag_title: article?.tag_title ?? "",
    title_dark:
      article?.title_dark ??
      (article?.title ? article.title.split(" ").slice(0, 3).join(" ") : ""),
    title_light:
      article?.title_light ??
      (article?.title ? article.title.split(" ").slice(3).join(" ") : ""),
    date:
      article?.date ??
      new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
    author: article?.author ?? "",
    author_role: article?.author_role ?? "",
    read_time: article?.read_time ?? "",
    reads_count: article?.reads_count ?? "",
    category: article?.category ?? "Rooftop Solar",
    status: article?.status ?? "Published",
    bg_img: bgImg,
    banner_image: bgImg,
    desc: article?.desc ?? article?.subtitle ?? "",
    overview: article?.overview ?? "",
    content: article?.content ?? "",
    key_takeaways: Array.isArray(article?.key_takeaways)
      ? article.key_takeaways.map(toText)
      : [],
    sections: Array.isArray(article?.sections)
      ? article.sections.map((s) => ({
        heading: toText(s?.heading),
        content: toText(s?.content),
        table: {
          headers: Array.isArray(s?.table?.headers)
            ? s.table.headers.map(toText)
            : [],
          rows: Array.isArray(s?.table?.rows)
            ? s.table.rows.map(normaliseTableRow)
            : [],
        },
      }))
      : [],
    faq: {
      tag_title: article?.faq?.tag_title ?? "Frequently Asked Questions",
      title_dark: article?.faq?.title_dark ?? "Frequently Asked",
      title_light: article?.faq?.title_light ?? "Questions",
      desc: article?.faq?.desc ?? "Expert answers to common queries.",
      faq_cards: Array.isArray(article?.faq?.faq_cards)
        ? article.faq.faq_cards.map((f) => ({
          questions: f?.questions ?? f?.question ?? "",
          answer: toText(f?.answer),
        }))
        : Array.isArray(article?.faqs)
          ? article.faqs.map((f) => ({
            questions: f?.question ?? f?.questions ?? "",
            answer: toText(f?.answer),
          }))
          : [],
    },
    labels: pickStringFields(BLOG_ARTICLE_LABELS_INITIALS, article?.labels),
    sidebar_cta: pickStringFields(BLOG_ARTICLE_CTA_INITIALS, article?.sidebar_cta),
    tags: Array.isArray(article?.tags)
      ? article.tags.join(", ")
      : (article?.tags ?? ""),
    seo: {
      meta_title: toText(article?.seo?.meta_title),
      meta_description: toText(article?.seo?.meta_description),
      meta_keywords: toText(article?.seo?.meta_keywords),
      og_image: toText(article?.seo?.og_image),
    },
  };
};
