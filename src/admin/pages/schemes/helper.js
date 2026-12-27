export const SCHEMES_MESSAGES = {
  LOAD_ERROR: "Failed to load government schemes data from server.",
  SECTION_STATUS_SUCCESS: (label, state) =>
    `"${label}" section is now ${state ? "Active / Published" : "Inactive / Hidden"} on website.`,
  SECTION_STATUS_ERROR: "Failed to update section status on server.",
  BANNER_SUCCESS_TITLE: "Schemes Banner Updated",
  BANNER_SUCCESS_DESC: "Schemes hero banner saved successfully.",
  BANNER_ERROR: "Failed to save schemes banner.",
  HEADER_SUCCESS_TITLE: "Section Header Updated",
  HEADER_SUCCESS_DESC: "Schemes section header saved successfully.",
  HEADER_ERROR: "Failed to save section header.",
  TRUST_STRIP_SUCCESS_TITLE: "Trust Strip Updated",
  TRUST_STRIP_SUCCESS_DESC: "Schemes trust and guarantee badges saved successfully.",
  TRUST_STRIP_ERROR: "Failed to save trust strip.",
  INQUIRY_SUCCESS_TITLE: "Consultation CTA Updated",
  INQUIRY_SUCCESS_DESC: "Schemes liaison consultation section saved successfully.",
  INQUIRY_ERROR: "Failed to save consultation section.",
  SCHEME_SAVED_TITLE: (isNew) => (isNew ? "Scheme Created" : "Scheme Updated"),
  SCHEME_SAVED_DESC: (title) => `"${title}" saved successfully.`,
  SCHEME_SAVE_ERROR: "Failed to save government scheme.",
  SCHEME_DELETED_TITLE: "Scheme Removed",
  SCHEME_DELETED_DESC: "Industry / solution was removed from catalog.",
  SCHEME_DELETE_ERROR: "Failed to delete scheme.",
  DELETE_CONFIRM: "Are you sure you want to permanently delete this government scheme?",
};

export const SCHEMES_BANNER_INITIALS = {
  tag_title: "",
  title_dark: "",
  title_light: "",
  desc: "",
  bg_img: "",
};

export const SCHEMES_SECTION_INITIALS = {
  tag_title: "",
  title_dark: "",
  title_light: "",
  desc: "",
};

export const SCHEMES_INQUIRY_INITIALS = {
  tag_title: "",
  title_dark: "",
  title_light: "",
  desc: "",
  items: [],
  form: {
    tag_title: "",
    title_dark: "",
    title_light: "",
    desc: "",
    fields: {
      salutation: { label: "Title", placeholder: "Mr.", required: true },
      first_name: { label: "First Name", placeholder: "e.g. Ramesh", required: true },
      last_name: { label: "Last Name", placeholder: "Enter last name", required: false },
      email: { label: "Email Address", placeholder: "e.g. you@example.com", required: true },
      phone: { label: "Phone Number", placeholder: "10-digit mobile number", required: true },
      country: { label: "Country", placeholder: "Select Country", required: true },
      state: { label: "State", placeholder: "Select State", required: true },
      city: { label: "City / District", placeholder: "e.g. Dehradun / Haridwar", required: true },
      scheme: { label: "Selected Scheme", placeholder: "Select a scheme", required: true },
      consumer: {
        label: "Electricity Consumer ID (Optional)",
        placeholder: "e.g. UPCL / Discom Connection Number",
        required: false,
      },
      message: { label: "Message (Optional)", placeholder: "Tell us anything we should know...", required: false },
    },
    submit_text: "Submit Application Request",
    submitting_text: "Submitting...",
    success_title: "Inquiry Received Successfully!",
    success_desc:
      "Thank you! Our team will call you shortly to discuss your project goals and tailored strategy.",
    error_text: "Unable to submit right now. Please try again or contact support.",
  },
};

const buildLegacyItems = (src = {}) => {
  const legacy = [];
  if (src.phone) {
    legacy.push({
      icon: "PhoneIcon",
      color: "#ffbe18",
      title: src.contact_labels?.phone || "Helpline / WhatsApp",
      desc: src.phone,
    });
  }
  if (src.email) {
    legacy.push({
      icon: "MailIcon",
      color: "#60a5fa",
      title: src.contact_labels?.email || "Email Support",
      desc: src.email,
    });
  }
  if (src.officeAddress) {
    legacy.push({
      icon: "MapPinIcon",
      color: "#34d399",
      title: src.contact_labels?.address || "Head Office",
      desc: src.officeAddress,
    });
  }
  return legacy;
};

export const mergeInquiry = (data) => {
  const src = data && typeof data === "object" && !Array.isArray(data) ? data : {};
  const srcForm = src.form || {};
  const srcFields = srcForm.fields || {};
  const defFields = SCHEMES_INQUIRY_INITIALS.form.fields;

  const mergeField = (key, fallbackKey) => {
    const f = srcFields[key] || (fallbackKey ? srcFields[fallbackKey] : undefined) || {};
    return {
      label: f.label || defFields[key].label,
      placeholder: f.placeholder || defFields[key].placeholder,
      required: typeof f.required === "boolean" ? f.required : Boolean(defFields[key].required),
    };
  };

  const rawItems = Array.isArray(src.items) ? src.items : buildLegacyItems(src);

  return {
    tag_title: src.tag_title ?? "",
    title_dark: src.title_dark ?? "",
    title_light: src.title_light ?? "",
    desc: src.desc ?? "",
    items: rawItems.map((item) => ({
      icon: item?.icon || "",
      color: item?.color || "#ffbe18",
      title: item?.title || "",
      desc: item?.desc || "",
    })),
    form: {
      tag_title: srcForm.tag_title ?? "",
      title_dark: srcForm.title_dark ?? "",
      title_light: srcForm.title_light ?? "",
      desc: srcForm.desc ?? "",
      fields: {
        salutation: mergeField("salutation"),
        first_name: mergeField("first_name", "name"),
        last_name: mergeField("last_name"),
        email: mergeField("email"),
        phone: mergeField("phone"),
        country: mergeField("country"),
        state: mergeField("state"),
        city: mergeField("city"),
        scheme: mergeField("scheme"),
        consumer: mergeField("consumer"),
        message: mergeField("message"),
      },
      submit_text: srcForm.submit_text || SCHEMES_INQUIRY_INITIALS.form.submit_text,
      submitting_text: srcForm.submitting_text || SCHEMES_INQUIRY_INITIALS.form.submitting_text,
      success_title: srcForm.success_title || SCHEMES_INQUIRY_INITIALS.form.success_title,
      success_desc: srcForm.success_desc || SCHEMES_INQUIRY_INITIALS.form.success_desc,
      error_text: srcForm.error_text || SCHEMES_INQUIRY_INITIALS.form.error_text,
    },
  };
};

export const SCHEME_CATEGORIES = [
  "Residential Rooftop Solar",
  "State Solar Employment Scheme",
  "Agricultural Solar Scheme",
  "Commercial & Industrial Solar",
];

export const FN_SCHEMES = (scheme = {}) => ({
  id: scheme?.id ?? String(Date.now()),
  slug_url: scheme?.slug_url ?? "",
  tag_title: scheme?.tag_title ?? "",
  title: scheme?.title ?? "",
  title_dark: scheme?.title_dark ?? "",
  title_light: scheme?.title_light ?? "",
  desc: scheme?.desc ?? "",
  category: scheme?.category ?? "Residential Rooftop Solar",
  badge: scheme?.badge ?? "",
  subsidyHighlight: scheme?.subsidyHighlight ?? "",
  targetAudience: scheme?.targetAudience ?? "",
  cardImage: scheme?.cardImage ?? "",
  bannerImage: scheme?.bannerImage ?? "",
  bg_img: scheme?.bg_img ?? scheme?.bgImage ?? "",
  tag_icon: scheme?.tag_icon ?? "",
  breadcrumb_root: scheme?.breadcrumb_root ?? "",
  shortDesc: scheme?.shortDesc ?? "",
  card_cta_text: scheme?.card_cta_text ?? "",
  card_cta_icon: scheme?.card_cta_icon ?? "",
  status: scheme?.status ?? "Published",
  is_featured: scheme?.is_featured ?? false,
  sort_order:
    scheme?.sort_order ??
    (scheme?.sequence !== undefined && scheme?.sequence !== ""
      ? Number(scheme.sequence)
      : 0),
  sequence:
    scheme?.sequence ??
    (scheme?.sort_order !== undefined && scheme?.sort_order !== null && scheme?.sort_order !== 0
      ? scheme.sort_order
      : ""),
  seo: {
    title: scheme?.seo?.title ?? "",
    description: scheme?.seo?.description ?? "",
    keywords: scheme?.seo?.keywords ?? "",
    meta_title: scheme?.seo?.meta_title ?? scheme?.seo?.title ?? "",
    meta_description:
      scheme?.seo?.meta_description ?? scheme?.seo?.description ?? "",
    meta_keywords: scheme?.seo?.meta_keywords ?? scheme?.seo?.keywords ?? "",
    og_image: scheme?.seo?.og_image ?? "",
  },
  overview: {
    badge: scheme?.overview?.tag_title ?? scheme?.overview?.badge ?? "",
    tag_title: scheme?.overview?.tag_title ?? scheme?.overview?.badge ?? "",
    title: scheme?.overview?.title ?? "",
    title_dark: scheme?.overview?.title_dark ?? "",
    title_light: scheme?.overview?.title_light ?? "",
    description: scheme?.overview?.description ?? "",
    image: scheme?.overview?.image ?? "",
    image_label: scheme?.overview?.image_label ?? "",
    apply_text: scheme?.overview?.apply_text ?? "",
    portalLink: {
      text: scheme?.overview?.portalLink?.text ?? "",
      url: scheme?.overview?.portalLink?.url ?? "",
    },
    stats: Array.isArray(scheme?.overview?.stats)
      ? scheme.overview.stats.map((stat) => ({
        value: stat?.value ?? "",
        label: stat?.label ?? "",
        icon: stat?.icon ?? "",
      }))
      : [],
  },
  eligibility: {
    badge: scheme?.eligibility?.tag_title ?? scheme?.eligibility?.badge ?? "",
    tag_title: scheme?.eligibility?.tag_title ?? scheme?.eligibility?.badge ?? "",
    title: scheme?.eligibility?.title ?? "",
    title_dark: scheme?.eligibility?.title_dark ?? "",
    title_light: scheme?.eligibility?.title_light ?? "",
    image: scheme?.eligibility?.image ?? "",
    card_title: scheme?.eligibility?.card_title ?? "",
    card_desc: scheme?.eligibility?.card_desc ?? "",
    card_icon: scheme?.eligibility?.card_icon ?? "",
    paragraphs: Array.isArray(scheme?.eligibility?.paragraphs)
      ? scheme.eligibility.paragraphs.map((p) => String(p ?? ""))
      : [],
    checklist: Array.isArray(scheme?.eligibility?.checklist)
      ? scheme.eligibility.checklist.map((item) =>
        typeof item === "object" && item !== null
          ? { text: item.text ?? "", icon: item.icon ?? "" }
          : { text: String(item ?? ""), icon: "" },
      )
      : [],
  },
  documents: {
    badge: scheme?.documents?.tag_title ?? scheme?.documents?.badge ?? "",
    tag_title: scheme?.documents?.tag_title ?? scheme?.documents?.badge ?? "",
    title: scheme?.documents?.title ?? "",
    title_dark: scheme?.documents?.title_dark ?? "",
    title_light: scheme?.documents?.title_light ?? "",
    desc: scheme?.documents?.desc ?? "",
    items: Array.isArray(scheme?.documents?.items)
      ? scheme.documents.items.map((item) => ({
        title: item?.title ?? "",
        desc: item?.desc ?? item?.text ?? "",
        icon: item?.icon ?? "",
      }))
      : [],
    cta: {
      title: scheme?.documents?.cta?.title ?? "",
      desc: scheme?.documents?.cta?.desc ?? "",
      btn_text: scheme?.documents?.cta?.btn_text ?? "",
      btn_link: scheme?.documents?.cta?.btn_link ?? "",
    },
  },
  process: {
    badge: scheme?.process?.tag_title ?? scheme?.process?.badge ?? "",
    tag_title: scheme?.process?.tag_title ?? scheme?.process?.badge ?? "",
    title: scheme?.process?.title ?? "",
    title_dark: scheme?.process?.title_dark ?? "",
    title_light: scheme?.process?.title_light ?? "",
    desc: scheme?.process?.desc ?? "",
    steps: Array.isArray(scheme?.process?.steps)
      ? scheme.process.steps
      : [],
    cta: {
      title: scheme?.process?.cta?.title ?? "",
      badge: scheme?.process?.cta?.badge ?? "",
      desc: scheme?.process?.cta?.desc ?? "",
      btn_text: scheme?.process?.cta?.btn_text ?? "",
      btn_link: scheme?.process?.cta?.btn_link ?? "",
    },
  },
  benefits: {
    badge: scheme?.benefits?.tag_title ?? scheme?.benefits?.badge ?? "",
    tag_title: scheme?.benefits?.tag_title ?? scheme?.benefits?.badge ?? "",
    title: scheme?.benefits?.title ?? "",
    title_dark: scheme?.benefits?.title_dark ?? "",
    title_light: scheme?.benefits?.title_light ?? "",
    desc: scheme?.benefits?.desc ?? "",
    advantage_label: scheme?.benefits?.advantage_label ?? "",
    next_label: scheme?.benefits?.next_label ?? "",
    upcoming_label: scheme?.benefits?.upcoming_label ?? "",
    view_hint: scheme?.benefits?.view_hint ?? "",
    items: Array.isArray(scheme?.benefits?.items)
      ? scheme.benefits.items
      : [],
  },
  components: {
    badge: scheme?.components?.tag_title ?? scheme?.components?.badge ?? "",
    tag_title: scheme?.components?.tag_title ?? scheme?.components?.badge ?? "",
    title: scheme?.components?.title ?? "",
    title_dark: scheme?.components?.title_dark ?? "",
    title_light: scheme?.components?.title_light ?? "",
    desc: scheme?.components?.desc ?? "",
    items: Array.isArray(scheme?.components?.items)
      ? scheme.components.items
      : [],
  },
  faq: {
    tag_title: scheme?.faq?.tag_title ?? scheme?.faq_heading?.tag_title ?? "",
    title_dark: scheme?.faq?.title_dark ?? scheme?.faq_heading?.title_dark ?? "",
    title_light: scheme?.faq?.title_light ?? scheme?.faq_heading?.title_light ?? "",
    desc: scheme?.faq?.desc ?? scheme?.faq_heading?.desc ?? "",
  },
  faqs: Array.isArray(scheme?.faqs)
    ? scheme.faqs
    : Array.isArray(scheme?.faq?.items)
      ? scheme.faq.items
      : [],
});

export const getBlankScheme = FN_SCHEMES;

export const SCHEME_EDITOR_TABS = [
  { id: "hero", title: "1. Banner & Card Info", iconKey: "ShieldCheckIcon" },
  { id: "overview", title: "2. Overview & Stats", iconKey: "SparklesIcon", countKey: "overview.stats" },
  { id: "eligibility", title: "3. Eligibility", iconKey: "CheckIcon", countKey: "eligibility.checklist" },
  { id: "documents", title: "4. Documents", iconKey: "FileTextIcon", countKey: "documents.items" },
  { id: "roadmap", title: "5. Application Steps", iconKey: "ListOrderedIcon", countKey: "process.steps" },
  { id: "benefits", title: "6. Scheme Benefits", iconKey: "SparklesIcon", countKey: "benefits.items" },
  { id: "highlights", title: "7. Framework Highlights", iconKey: "LayersIcon", countKey: "components.items" },
  { id: "faqs", title: "8. FAQs", iconKey: "CircleQuestionMarkIcon", countKey: "faqs" },
  { id: "seo", title: "9. SEO Metadata", iconKey: "SearchIcon" },
];
