import { useState, useCallback, useEffect, useMemo } from "react";
import generateContext from "../../utils/generate-context";
import { showToast } from "../../utils/toast";
import { TOAST_TYPE } from "../../utils/constant";
import {
  INITIAL_HOME_DATA,
  INITIAL_SECTION_STATUS,
  DEFAULT_HOME_SECTION_ORDER,
  HERO_BANNER,
  getBlankHeroBannerSlide,
  getInitialHeroBanner,
  getInitialServicesMarquee,
  getInitialToolsOrbit,
  getInitialAboutSection,
  getInitialEnergyAsAService,
  getInitialEnvironmentImpact,
  getInitialProductOption,
  getInitialProductsSection,
  getInitialWhyChooseUs,
  getInitialTrustBadges,
  getInitialGovSchemes,
  getInitialSolarCalculator,
  getInitialSolarJourney,
  getInitialPortfolioSlider,
  getInitialTestimonialsSlider,
  getInitialLatestBlogs,
  getInitialFaqSection,
} from "./helper";
import { getPage, updatePage, updatePageSection } from "../../api/pages";
import { moveSectionInOrder, resolveSectionOrder } from "@/utils/section-order";

const useProvider = () => {
  const [homeData, setHomeData] = useState(INITIAL_HOME_DATA);
  const [openAccordion, setOpenAccordion] = useState(HERO_BANNER);
  const [activeModal, setActiveModal] = useState(null);
  const [sectionStatus, setSectionStatus] = useState(INITIAL_SECTION_STATUS);
  const [sectionOrder, setSectionOrder] = useState(DEFAULT_HOME_SECTION_ORDER);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const [activePreviewSlide, setActivePreviewSlide] = useState(0);
  const [activeEditSlide, setActiveEditSlide] = useState(0);
  const [activeModalTab, setActiveModalTab] = useState("slides");

  const heroBanner = useMemo(
    () => getInitialHeroBanner(homeData?.heroBanner),
    [homeData?.heroBanner],
  );
  const servicesMarquee = useMemo(
    () => getInitialServicesMarquee(homeData?.servicesMarquee),
    [homeData?.servicesMarquee],
  );
  const toolsOrbit = useMemo(
    () => getInitialToolsOrbit(homeData?.toolsOrbit),
    [homeData?.toolsOrbit],
  );
  const aboutSection = useMemo(
    () => getInitialAboutSection(homeData?.aboutSection),
    [homeData?.aboutSection],
  );
  const rawEnergyAsAService =
    homeData?.energyAsAService || homeData?.["energy-as-a-service"];
  const rawEnvironmentImpact =
    homeData?.environmentImpact || homeData?.["environment-impact"];

  const energyAsAService = useMemo(
    () => getInitialEnergyAsAService(rawEnergyAsAService),
    [rawEnergyAsAService],
  );
  const environmentImpact = useMemo(
    () => getInitialEnvironmentImpact(rawEnvironmentImpact),
    [rawEnvironmentImpact],
  );
  const productOption = useMemo(
    () => getInitialProductOption(homeData?.productOption),
    [homeData?.productOption],
  );
  const productsSection = useMemo(
    () => getInitialProductsSection(homeData?.productsSection),
    [homeData?.productsSection],
  );
  const whyChooseUs = useMemo(
    () => getInitialWhyChooseUs(homeData?.whyChooseUs),
    [homeData?.whyChooseUs],
  );
  const trustBadges = useMemo(
    () => getInitialTrustBadges(homeData?.trustBadges),
    [homeData?.trustBadges],
  );
  const govSchemes = useMemo(
    () => getInitialGovSchemes(homeData?.govSchemes || homeData?.home_schemes),
    [homeData?.govSchemes, homeData?.home_schemes],
  );
  const solarCalculator = useMemo(
    () => getInitialSolarCalculator(homeData?.solarCalculator),
    [homeData?.solarCalculator],
  );
  const solarJourney = useMemo(
    () => getInitialSolarJourney(homeData?.solarJourney),
    [homeData?.solarJourney],
  );
  const portfolioSlider = useMemo(
    () => getInitialPortfolioSlider(homeData?.portfolioSlider),
    [homeData?.portfolioSlider],
  );
  const testimonialsSlider = useMemo(
    () => getInitialTestimonialsSlider(homeData?.testimonialsSlider),
    [homeData?.testimonialsSlider],
  );
  const latestBlogs = useMemo(
    () => getInitialLatestBlogs(homeData?.latestBlogs),
    [homeData?.latestBlogs],
  );
  const faqSection = useMemo(
    () => getInitialFaqSection(homeData?.faqSection),
    [homeData?.faqSection],
  );

  const fetchHomePage = useCallback(async () => {
    try {
      setIsLoading(true);
      const res = await getPage("home");
      if (res?.data) {
        setHomeData(res.data);
        if (res.data.sectionStatus) {
          setSectionStatus(res.data.sectionStatus);
        }
        setSectionOrder(
          resolveSectionOrder(res.data.sectionOrder, DEFAULT_HOME_SECTION_ORDER)
        );
      } else {
        setHomeData(INITIAL_HOME_DATA);
        setSectionStatus(INITIAL_SECTION_STATUS);
        setSectionOrder(DEFAULT_HOME_SECTION_ORDER);
      }
    } catch (err) {
      setHomeData(INITIAL_HOME_DATA);
      setSectionStatus(INITIAL_SECTION_STATUS);
      showToast({
        title: "Database Error",
        message: err?.response?.data?.error || err.message || "Failed to load homepage data.",
        type: TOAST_TYPE.ERROR,
      });
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchHomePage();
  }, [fetchHomePage]);

  const reorderSections = useCallback(
    async (nextOrder) => {
      setSectionOrder(nextOrder);
      setHomeData((prev) => ({ ...prev, sectionOrder: nextOrder }));

      try {
        setIsSaving(true);
        await updatePageSection({
          page_key: "home",
          section: "sectionOrder",
          data: nextOrder,
        });
        showToast({
          title: "Sequence Updated",
          message: "Homepage section order saved to database.",
          type: TOAST_TYPE.SUCCESS,
        });
      } catch (err) {
        showToast({
          title: "Save Failed",
          message: err?.response?.data?.error || "Could not update section order.",
          type: TOAST_TYPE.ERROR,
        });
        fetchHomePage();
      } finally {
        setIsSaving(false);
      }
    },
    [fetchHomePage],
  );

  const moveSection = useCallback(
    async (key, direction) => {
      const nextOrder = moveSectionInOrder(sectionOrder, key, direction);
      if (nextOrder === sectionOrder) return;
      reorderSections(nextOrder);
    },
    [sectionOrder, reorderSections],
  );

  const toggleAccordion = (key) => {
    setOpenAccordion((prev) => (prev === key ? null : key));
  };

  const isSectionActive = useCallback(
    (key) => sectionStatus[key] !== false,
    [sectionStatus],
  );

  const toggleSectionStatus = useCallback(
    async (key, sectionName) => {
      const nextState = sectionStatus[key] === false;
      const nextStatus = { ...sectionStatus, [key]: nextState };
      setSectionStatus(nextStatus);

      try {
        await updatePageSection({ page_key: "home", section: "sectionStatus", data: nextStatus });
        showToast({
          title: "Section Visibility",
          message: `${sectionName || "Section"} status set to ${nextState ? "Active" : "Inactive"}.`,
          type: TOAST_TYPE.SUCCESS,
        });
      } catch (err) {
        setSectionStatus(sectionStatus);
        showToast({
          title: "Save Failed",
          message: err?.response?.data?.error || "Could not update section status.",
          type: TOAST_TYPE.ERROR,
        });
      }
    },
    [sectionStatus],
  );

  const updateSection = useCallback(
    async (sectionKey, updatedData) => {
      try {
        setIsSaving(true);
        setHomeData((prev) => ({
          ...prev,
          [sectionKey]: updatedData,
        }));
        setActiveModal(null);

        const res = await updatePageSection({ page_key: "home", section: sectionKey, data: updatedData });
        if (res?.data) {
          if (res.data[sectionKey] !== undefined) {
            setHomeData(res.data);
          } else {
            setHomeData((prev) => ({
              ...prev,
              [sectionKey]: res.data,
            }));
          }
        }

        showToast({
          title: "Changes Saved",
          message: "Homepage section updated in database successfully.",
          type: TOAST_TYPE.SUCCESS,
        });
      } catch (err) {
        showToast({
          title: "Save Failed",
          message: err?.response?.data?.error || "Could not save section changes.",
          type: TOAST_TYPE.ERROR,
        });
        fetchHomePage();
      } finally {
        setIsSaving(false);
      }
    },
    [fetchHomePage],
  );

  const handleResetSection = useCallback(async () => {
    setHomeData(INITIAL_HOME_DATA);
    setSectionStatus(INITIAL_SECTION_STATUS);
    setActivePreviewSlide(0);
    setActiveEditSlide(0);

    try {
      setIsSaving(true);
      await updatePage({
        page_key: "home",
        ...INITIAL_HOME_DATA,
        sectionStatus: INITIAL_SECTION_STATUS,
      });
      showToast({
        title: "Reset Complete",
        message: "Homepage sections reset to default schema.",
        type: TOAST_TYPE.SUCCESS,
      });
    } catch (err) {
      showToast({
        title: "Reset Failed",
        message: err?.response?.data?.error || "Could not reset homepage sections.",
        type: TOAST_TYPE.ERROR,
      });
    } finally {
      setIsSaving(false);
    }
  }, []);

  const handleAddHeroSlide = useCallback((setFieldValue, currentSlides = []) => {
    const next = [...currentSlides, getBlankHeroBannerSlide()];
    setFieldValue("slides", next);
    setActiveEditSlide(next.length - 1);
  }, []);

  const handleDeleteHeroSlide = useCallback((setFieldValue, currentSlides = [], idx) => {
    const next = currentSlides.filter((_, i) => i !== idx);
    setFieldValue("slides", next);
    setActiveEditSlide((prev) => Math.min(prev, Math.max(0, next.length - 1)));
  }, []);

  const handleHeroMediaUpload = useCallback((setFieldValue, idx, typeOrUrl, possibleUrl) => {
    const url = typeof possibleUrl === "string" ? possibleUrl : typeOrUrl;
    setFieldValue(`slides.${idx}.bg_img`, url || "");
  }, []);

  const handleHeroMediaRemove = useCallback((setFieldValue, idx) => {
    setFieldValue(`slides.${idx}.bg_img`, "");
  }, []);

  const handleHeroCheckAdd = useCallback((setFieldValue, idx, features = []) => {
    setFieldValue(`slides.${idx}.features`, [...features, ""]);
  }, []);

  const handleHeroCheckRemove = useCallback((setFieldValue, idx, features = [], checkIdx) => {
    setFieldValue(`slides.${idx}.features`, features.filter((_, i) => i !== checkIdx));
  }, []);

  const handleHeroCheckChange = useCallback((setFieldValue, idx, features = [], checkIdx, val) => {
    const next = [...features];
    next[checkIdx] = val;
    setFieldValue(`slides.${idx}.features`, next);
  }, []);

  const handleAddHeroStat = useCallback((setFieldValue, stats = []) => {
    setFieldValue("stats", [...stats, { id: Date.now(), icon: "sun", value: "", label: "" }]);
  }, []);

  const handleDeleteHeroStat = useCallback((setFieldValue, stats = [], statIdx) => {
    setFieldValue("stats", stats.filter((_, i) => i !== statIdx));
  }, []);

  const handleHeroBannerSubmit = useCallback((values) => {
    updateSection("heroBanner", values);
  }, [updateSection]);

  const handleAboutValueAdd = useCallback((setFieldValue, currentValues = []) => {
    setFieldValue("values", [...currentValues, ""]);
  }, []);

  const handleAboutValueRemove = useCallback((setFieldValue, currentValues = [], idx) => {
    setFieldValue("values", currentValues.filter((_, i) => i !== idx));
  }, []);

  const handleAboutValueChange = useCallback((setFieldValue, currentValues = [], idx, val) => {
    const next = [...currentValues];
    next[idx] = val;
    setFieldValue("values", next);
  }, []);

  return {
    homeData,
    heroBanner,
    servicesMarquee,
    toolsOrbit,
    aboutSection,
    energyAsAService,
    environmentImpact,
    productOption,
    productsSection,
    whyChooseUs,
    trustBadges,
    govSchemes,
    solarCalculator,
    solarJourney,
    portfolioSlider,
    testimonialsSlider,
    latestBlogs,
    faqSection,
    fetchHomePage,
    openAccordion,
    setOpenAccordion,
    toggleAccordion,
    activeModal,
    setActiveModal,
    updateSection,
    handleResetSection,
    sectionStatus,
    sectionOrder,
    moveSection,
    reorderSections,
    isSectionActive,
    toggleSectionStatus,
    isLoading,
    isSaving,

    activePreviewSlide,
    setActivePreviewSlide,
    activeEditSlide,
    setActiveEditSlide,
    activeModalTab,
    setActiveModalTab,
    handleAddHeroSlide,
    handleDeleteHeroSlide,
    handleHeroMediaUpload,
    handleHeroMediaRemove,
    handleHeroCheckAdd,
    handleHeroCheckRemove,
    handleHeroCheckChange,
    handleAddHeroStat,
    handleDeleteHeroStat,
    handleHeroBannerSubmit,

    handleAboutValueAdd,
    handleAboutValueRemove,
    handleAboutValueChange,
  };
};

export const [PageProvider, usePageProvider] = generateContext(useProvider);
