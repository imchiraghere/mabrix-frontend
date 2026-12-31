import {
  DEFAULT_DELIVERY_SERVICES,
  DEFAULT_GLOBE_CONFIG,
} from "@/components/home/hero-globe-visual";
import { normalizeToolsOrbitData } from "@/components/home/tools-orbit-section";

export const HERO_BANNER = "hero-banner";
export const SERVICES_MARQUEE = "services-marquee";
export const TOOLS_ORBIT = "tools-orbit";
export const ABOUT_SECTION = "about-section";
export const ENERGY_AS_A_SERVICE = "energy-as-a-service";
export const ENVIRONMENT_IMPACT = "environment-impact";
export const PRODUCT_OPTION = "product-option";
export const PRODUCTS_SECTION = "products-section";
export const WHY_CHOOSE_US = "why-choose-us";
export const TRUST_BADGES = "trust-badges";
export const GOV_SCHEMES = "gov-schemes";
export const SOLAR_CALCULATOR = "solar-calculator";
export const SOLAR_JOURNEY = "solar-journey";
export const PORTFOLIO_SLIDER = "portfolio-slider";
export const TESTIMONIALS_SLIDER = "testimonials-slider";
export const LATEST_BLOGS = "latest-blogs";
export const FAQ_SECTION = "faq-section";
export const SEO = "seo";

export const INITIAL_SECTION_STATUS = {
  [HERO_BANNER]: true,
  [SERVICES_MARQUEE]: true,
  [TOOLS_ORBIT]: true,
  [ABOUT_SECTION]: true,
  [ENERGY_AS_A_SERVICE]: true,
  [ENVIRONMENT_IMPACT]: true,
  [PRODUCT_OPTION]: true,
  [PRODUCTS_SECTION]: true,
  [WHY_CHOOSE_US]: true,
  [TRUST_BADGES]: true,
  [GOV_SCHEMES]: true,
  [SOLAR_CALCULATOR]: true,
  [SOLAR_JOURNEY]: true,
  [PORTFOLIO_SLIDER]: true,
  [TESTIMONIALS_SLIDER]: true,
  [LATEST_BLOGS]: true,
  [FAQ_SECTION]: true,
  [SEO]: true,
};

export const DEFAULT_HOME_SECTION_ORDER = [
  HERO_BANNER,
  SERVICES_MARQUEE,
  TOOLS_ORBIT,
  ABOUT_SECTION,
  ENERGY_AS_A_SERVICE,
  ENVIRONMENT_IMPACT,
  PRODUCT_OPTION,
  PRODUCTS_SECTION,
  WHY_CHOOSE_US,
  TRUST_BADGES,
  GOV_SCHEMES,
  SOLAR_CALCULATOR,
  SOLAR_JOURNEY,
  PORTFOLIO_SLIDER,
  TESTIMONIALS_SLIDER,
  LATEST_BLOGS,
];

export const getBlankHeroBannerSlide = () => ({
  id: Date.now(),
  badge: "",
  headlinePrefix: "",
  headlineHighlight: "",
  description: "",
  bg_img: "",
  ctaPrimary: "",
  ctaPrimaryLink: "",
  ctaSecondary: "",
  ctaSecondaryLink: "",
  features: [""],
});

export const getBlankDeliveryService = () => ({
  id: `srv-${Date.now()}`,
  title: "",
  subtitle: "",
  icon: "search",
  isActive: true,
});

export const getInitialHeroBanner = (data = {}) => {
  const rawGlobe = data?.globeConfig || {};
  return {
    is_active: data?.is_active !== false,
    visualMode: data?.visualMode === "globe" ? "globe" : "media",
    globeConfig: {
      ...DEFAULT_GLOBE_CONFIG,
      ...rawGlobe,
      deliveryServices: Array.isArray(rawGlobe.deliveryServices)
        ? rawGlobe.deliveryServices
        : DEFAULT_DELIVERY_SERVICES,
    },
    slides: data?.slides || [],
    stats: data?.stats || [],
  };
};

export const getBlankOrbitIcon = () => ({
  id: `orb-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
  label: "",
  iconKey: "google_analytics",
  image: "",
  isActive: true,
});

export const getInitialToolsOrbit = (data = {}) => normalizeToolsOrbitData(data);

export const getInitialServicesMarquee = (data = {}) => ({
  items: data?.items || [],
});

export const getInitialAboutSection = (data = {}) => ({
  tag_title: data?.tag_title || "",
  title_dark: data?.title_dark || "",
  title_light: data?.title_light || "",
  desc: data?.desc || "",
  brand_title: data?.brand_title || "",
  brand_tagline: data?.brand_tagline || "",
  image1: data?.image1 || "",
  image2: data?.image2 || "",
  values: data?.values || [],
  ctaProfile: data?.ctaProfile || "",
  ctaProfileLink: data?.ctaProfileLink || "",
  ctaPortfolio: data?.ctaPortfolio || "",
  ctaPortfolioLink: data?.ctaPortfolioLink || "",
});

export const getBlankPlant = () => ({
  id: `plant-${Date.now()}`,
  tabLabel: "",
  iconName: "HouseIcon",
  title: "",
  desc: "",
  image: "",
  bestFor: "",
  ctaLabel: "",
  ctaLink: "",
  howItWorks: [""],
});

export const getInitialProductOption = (data = {}) => ({
  tag_title: data?.tag_title || "",
  title_dark: data?.title_dark || "",
  title_light: data?.title_light || "",
  desc: data?.desc || "",
  ctaLabel: data?.ctaLabel || "Get a quote for this",
  ctaLink: data?.ctaLink || "/contact-us",
  plants: data?.plants || [],
});

export const getBlankWhyChooseItem = () => ({
  id: `item-${Date.now()}`,
  icon: "MedalIcon",
  title: "",
  desc: "",
});

export const getInitialWhyChooseUs = (data = {}) => ({
  tag_title: data?.tag_title || "",
  title_dark: data?.title_dark || "",
  title_light: data?.title_light || "",
  desc: data?.desc || "",
  items: data?.items || [],
});

export const getBlankTrustBadge = () => ({
  id: `badge-${Date.now()}`,
  title: "",
  icon: "ShieldCheckIcon",
});

export const getInitialTrustBadges = (data = {}) => ({
  tag_title: data?.tag_title || "",
  items: data?.items || [],
});

export const getBlankGovScheme = () => ({
  id: `scheme-${Date.now()}`,
  tag: "",
  title: "",
  desc: "",
  slug_url: "",
  points: [""],
});

export const getInitialGovSchemes = (data = {}) => ({
  tag_title: data?.tag_title || "",
  title_dark: data?.title_dark || "",
  title_light: data?.title_light || "",
  desc: data?.desc || "",
  count: data?.count ? Number(data.count) : 3,
  schemes: data?.schemes || [],
});

export const getInitialSolarCalculator = (data = {}) => ({
  tag_title: data?.tag_title || "",
  title_dark: data?.title_dark || "",
  title_light: data?.title_light || "",
  desc: data?.desc || "",
  defaultBill: Number(data?.defaultBill) || 6000,
  minBill: Number(data?.minBill) || 1500,
  maxBill: Number(data?.maxBill) || 50000,
  unitPrice: Number(data?.unitPrice) || 7.0,
});

export const getBlankJourneyStep = (stepNum = 1) => ({
  step: stepNum,
  title: "",
  desc: "",
  image: "",
});

export const getInitialSolarJourney = (data = {}) => ({
  tag_title: data?.tag_title || "",
  title_dark: data?.title_dark || "",
  title_light: data?.title_light || "",
  desc: data?.desc || "",
  steps: data?.steps || [],
});

export const getBlankPortfolioItem = () => ({
  name: "",
  portfolio: "",
  capacity: "",
  location: "",
  img: "",
});

export const getInitialProductsSection = (data = {}) => ({
  tag_title: data?.tag_title || "",
  title_dark: data?.title_dark || "",
  title_light: data?.title_light || "",
  desc: data?.desc || "",
  count: data?.count ? Number(data.count) : 6,
  products: data?.products || data?.cards || [],
});

export const getInitialPortfolioSlider = (data = {}) => ({
  tag_title: data?.tag_title || "",
  title_dark: data?.title_dark || "",
  title_light: data?.title_light || "",
  desc: data?.desc || "",
  count: data?.count ? Number(data.count) : 8,
  items: data?.items || data?.cards || [],
  cards: data?.cards || data?.items || [],
});

export const getBlankTestimonialItem = () => ({
  title: "",
  role: "",
  rating: 5,
  review: "",
  image: "",
});

export const getInitialTestimonialsSlider = (data = {}) => ({
  tag_title: data?.tag_title || "",
  title_dark: data?.title_dark || "",
  title_light: data?.title_light || "",
  desc: data?.desc || "",
  count: data?.count ? Number(data.count) : 8,
  items: data?.items || [],
});

export const getBlankFaqItem = () => ({
  question: "",
  answer: "",
});

export const getInitialFaqSection = (data = {}) => ({
  tag_title: data?.tag_title || "",
  title_dark: data?.title_dark || "",
  title_light: data?.title_light || "",
  desc: data?.desc || "",
  items: (data?.items || []).map((item) => ({
    id: item?.id || "",
    question: item?.question || "",
    answer: item?.answer || item?.ans || "",
  })),
});

export const getInitialLatestBlogs = (data = {}) => ({
  tag_title: data?.tag_title || "",
  title_dark: data?.title_dark || "",
  title_light: data?.title_light || "",
  desc: data?.desc || "",
  count: data?.count || 3,
  blogs: data?.blogs || [],
});

export const getBlankEaasSolution = () => ({
  number: "",
  title: "",
  tagline: "",
  desc: "",
  ideal_for: "",
  image: "",
  icon: "",
  ideal_icon: "",
});

export const getBlankEaasStep = () => ({
  title: "",
  desc: "",
  icon: "",
});

export const getInitialEnergyAsAService = (data = {}) => {
  const src = data && typeof data === "object" && !Array.isArray(data) ? data : {};
  const str = (v) => (v === undefined || v === null ? "" : String(v));
  const list = (v) => (Array.isArray(v) ? v : []);
  const badge = src.customer_badge || {};

  return {
    tag_title: str(src.tag_title),
    title_dark: str(src.title_dark),
    title_light: str(src.title_light),
    subtitle: str(src.subtitle),
    desc: str(src.desc),
    image: str(src.image),
    image_caption_dark: str(src.image_caption_dark),
    image_caption_light: str(src.image_caption_light),
    solutions_heading: str(src.solutions_heading),
    solutions: list(src.solutions).map((item) => ({
      number: str(item?.number),
      title: str(item?.title),
      tagline: str(item?.tagline),
      desc: str(item?.desc),
      ideal_for: str(item?.ideal_for),
      image: str(item?.image),
      icon: str(item?.icon),
      ideal_icon: str(item?.ideal_icon),
    })),
    model_heading: str(src.model_heading),
    mabrix_steps: list(src.mabrix_steps).map((step) => ({
      title: str(step?.title),
      desc: str(step?.desc),
      icon: str(step?.icon),
    })),
    customer_badge: {
      icon: str(badge.icon),
      title: str(badge.title),
      subtitle: str(badge.subtitle),
    },
    customer_steps: list(src.customer_steps).map((step) => ({
      title: str(step?.title),
      desc: str(step?.desc),
      icon: str(step?.icon),
    })),
  };
};

export const getBlankOrbitPillar = () => ({
  label: "",
  icon: "",
});

export const getBlankImpactPoint = () => ({
  number: "",
  title: "",
  desc: "",
  icon: "",
});

export const getBlankImpactMetric = () => ({
  value: "",
  label: "",
  icon: "",
});

export const getInitialEnvironmentImpact = (data = {}) => {
  const src = data && typeof data === "object" && !Array.isArray(data) ? data : {};
  const str = (v) => (v === undefined || v === null ? "" : String(v));
  const list = (v) => (Array.isArray(v) ? v : []);

  return {
    tag_title: str(src.tag_title),
    title_dark: str(src.title_dark),
    title_light: str(src.title_light),
    subtitle_dark: str(src.subtitle_dark),
    subtitle_light: str(src.subtitle_light),
    desc: str(src.desc),
    pledge_image: str(src.pledge_image),
    pledge_line1: str(src.pledge_line1),
    pledge_line2: str(src.pledge_line2),
    pledge_line3: str(src.pledge_line3),
    center_image: str(src.center_image),
    orbit_pillars: list(src.orbit_pillars).map((item) => ({
      label: str(item?.label),
      icon: str(item?.icon),
    })),
    quote_line1: str(src.quote_line1),
    quote_highlight1: str(src.quote_highlight1),
    quote_line2: str(src.quote_line2),
    quote_highlight2: str(src.quote_highlight2),
    quote_icon: str(src.quote_icon),
    impact_points: list(src.impact_points).map((item) => ({
      number: str(item?.number),
      title: str(item?.title),
      desc: str(item?.desc),
      icon: str(item?.icon),
    })),
    metrics: list(src.metrics).map((item) => ({
      value: str(item?.value),
      label: str(item?.label),
      icon: str(item?.icon),
    })),
  };
};

export const INITIAL_HOME_DATA = {
  heroBanner: getInitialHeroBanner(),
  servicesMarquee: getInitialServicesMarquee(),
  aboutSection: getInitialAboutSection(),
  energyAsAService: getInitialEnergyAsAService(),
  environmentImpact: getInitialEnvironmentImpact(),
  productOption: getInitialProductOption(),
  productsSection: getInitialProductsSection(),
  whyChooseUs: getInitialWhyChooseUs(),
  trustBadges: getInitialTrustBadges(),
  govSchemes: getInitialGovSchemes(),
  solarCalculator: getInitialSolarCalculator(),
  solarJourney: getInitialSolarJourney(),
  portfolioSlider: getInitialPortfolioSlider(),
  testimonialsSlider: getInitialTestimonialsSlider(),
  latestBlogs: getInitialLatestBlogs(),
  faqSection: getInitialFaqSection(),
};
