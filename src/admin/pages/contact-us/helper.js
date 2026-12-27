export const PAGE_BANNER = "pageBanner";
export const CONTACT_HIGHLIGHTS = "contactHighlights";
export const CONTACT_INFO = "contactInfo";
export const CONTACT_FORM = "contactForm";
export const CONTACT_MAP = "contactMap";
export const FAQ_SECTION = "faqSection";
export const SEO = "seo";

export const INITIAL_SECTION_STATUS = {
  [PAGE_BANNER]: true,
  [CONTACT_HIGHLIGHTS]: true,
  [CONTACT_INFO]: true,
  [CONTACT_FORM]: true,
  [CONTACT_MAP]: true,
  [FAQ_SECTION]: true,
  [SEO]: true,
};

// Every value below comes from the database (pages.sections). Nothing is defaulted here, so what the admin shows
// is exactly what the website renders. Run `npm run seed:pages` in the API to fill any missing keys.
const str = (value) => (value === undefined || value === null ? "" : value);
const list = (value) => (Array.isArray(value) ? value : []);

export const getInitialPageBanner = (data) => ({
  tag_title: str(data?.tag_title),
  tag_icon: str(data?.tag_icon),
  title_dark: str(data?.title_dark),
  title_light: str(data?.title_light),
  desc: str(data?.desc),
  bg_img: str(data?.bg_img || data?.bgImage),
});

export const getInitialContactHighlights = (data) => ({
  items: list(data?.items).map((item) => ({
    text: str(item?.text || item?.title),
    icon: str(item?.icon),
  })),
});

export const getBlankContactCard = (type = "office") => {
  if (type === "phone") {
    return {
      type: "phone",
      badge: "",
      icon: "PhoneIcon",
      title: "",
      numbers: [""],
      toll_free: "",
      toll_free_label: "",
      number_prefix: "",
    };
  }
  if (type === "email") {
    return {
      type: "email",
      badge: "",
      icon: "MailIcon",
      title: "",
      emails: [""],
      hours_text: "",
      hours_icon: "ClockIcon",
    };
  }
  return {
    type: "office",
    badge: "",
    icon: "Building2Icon",
    title: "",
    company_name: "",
    address: "",
    addresses: [""],
    map_link: "",
    map_link_text: "",
    map_link_icon: "ExternalLinkIcon",
  };
};

const normalizeContactCard = (card = {}) => {
  const type = card.type || "office";
  if (type === "phone") {
    return {
      type: "phone",
      badge: str(card.badge),
      icon: str(card.icon),
      title: str(card.title),
      numbers: list(card.numbers),
      toll_free: str(card.toll_free),
      toll_free_label: str(card.toll_free_label),
      number_prefix: str(card.number_prefix),
    };
  }
  if (type === "email") {
    return {
      type: "email",
      badge: str(card.badge),
      icon: str(card.icon),
      title: str(card.title),
      emails: list(card.emails),
      hours_text: str(card.hours_text),
      hours_icon: str(card.hours_icon),
    };
  }

  const addresses = list(card.addresses)
    .map((item) => str(item).trim())
    .filter(Boolean);
  const fallbackAddress = str(card.address).trim();

  return {
    type: "office",
    badge: str(card.badge),
    icon: str(card.icon),
    title: str(card.title),
    company_name: str(card.company_name),
    address: fallbackAddress || addresses[0] || "",
    addresses: addresses.length > 0 ? addresses : fallbackAddress ? [fallbackAddress] : [],
    map_link: str(card.map_link),
    map_link_text: str(card.map_link_text),
    map_link_icon: str(card.map_link_icon),
  };
};

export const getInitialContactInfo = (data) => {
  let cards;
  if (Array.isArray(data?.cards)) {
    cards = data.cards.map((card) => normalizeContactCard(card));
  } else {
    cards = [];
    if (data?.office) cards.push(normalizeContactCard({ type: "office", ...data.office }));
    if (data?.phone) cards.push(normalizeContactCard({ type: "phone", ...data.phone }));
    if (data?.email) cards.push(normalizeContactCard({ type: "email", ...data.email }));
  }

  return {
    tag_title: str(data?.tag_title),
    title_dark: str(data?.title_dark),
    title_light: str(data?.title_light),
    desc: str(data?.desc),
    cards,
  };
};

export const getInitialContactForm = (data) => {
  const src = data && typeof data === "object" && !Array.isArray(data) ? data : {};
  const srcFields = src.fields || {};

  const mergeField = (key) => ({
    label: str(srcFields[key]?.label),
    placeholder: str(srcFields[key]?.placeholder),
    required: Boolean(srcFields[key]?.required),
  });

  const hasSplitTitle = src.title_dark !== undefined || src.title_light !== undefined;

  return {
    tag_title: str(src.tag_title),
    title_dark: hasSplitTitle ? str(src.title_dark) : str(src.title),
    title_light: hasSplitTitle ? str(src.title_light) : "",
    desc: str(src.desc),
    fields: {
      first_name: mergeField("first_name"),
      last_name: mergeField("last_name"),
      email: mergeField("email"),
      contact_number: mergeField("contact_number"),
      country: mergeField("country"),
      state: mergeField("state"),
      city: mergeField("city"),
      message: mergeField("message"),
    },
    button_text: str(src.button_text || src.submit_text),
    submitting_text: str(src.submitting_text),
    success_title: str(src.success_title),
    success_desc: str(src.success_desc),
    reset_button_text: str(src.reset_button_text),
    error_text: str(src.error_text),
  };
};

export const getInitialContactMap = (data) => ({
  tag_title: str(data?.tag_title),
  title_dark: str(data?.title_dark),
  title_light: str(data?.title_light),
  desc: str(data?.desc),
  icon: str(data?.icon),
  company_name: str(data?.company_name),
  address: str(data?.address),
  map_link: str(data?.map_link),
  button_text: str(data?.button_text),
  button_icon: str(data?.button_icon),
  embed_url: str(data?.embed_url),
});

export const getInitialFaqSection = (data) => ({
  tag_title: str(data?.tag_title),
  title_dark: str(data?.title_dark),
  title_light: str(data?.title_light),
  desc: str(data?.desc),
  items: list(data?.items).map((item) => ({
    ...(item?.id ? { id: item.id } : {}),
    question: str(item?.question),
    answer: str(item?.answer),
  })),
});
