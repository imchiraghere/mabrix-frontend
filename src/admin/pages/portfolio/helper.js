export const PORTFOLIO_BANNER = "portfolio-banner";
export const PORTFOLIO_GRID = "portfolio-grid";
export const PORTFOLIO_FAQ = "portfolio-faq";

export const BANNER = PORTFOLIO_BANNER;
export const GRID = PORTFOLIO_GRID;
export const FAQ = PORTFOLIO_FAQ;

export const INITIAL_SECTION_STATUS = {
  [PORTFOLIO_BANNER]: true,
  [PORTFOLIO_GRID]: true,
  [PORTFOLIO_FAQ]: true,
};

export const getInitialBanner = (data = {}) => ({
  tag_title: data?.tag_title || "",
  title_dark: data?.title_dark || "",
  title_light: data?.title_light || "",
  desc: data?.desc || "",
  bg_img: data?.bg_img || "",
});

export const getBlankProject = (img = "") => ({
  id: Date.now() + Math.floor(Math.random() * 10000),
  name: "",
  portfolio: "",
  capacity: "",
  location: "",
  img: img || "",
});

  export const getInitialPortfolios = (data = {}) => ({
    tag_title: data?.tag_title || "",
    title_dark: data?.title_dark || "",
    title_light: data?.title_light || "",
    desc: data?.desc || "",
    cards: (data?.cards || []).map((card, idx) => ({
      id: card?.id || idx + 1,
      name: card?.name || "",
      portfolio: card?.portfolio || "",
      capacity: card?.capacity || "",
      location: card?.location || "",
      img: card?.img || "",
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
