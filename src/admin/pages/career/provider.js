import { useState, useCallback, useEffect, useMemo } from "react";
import generateContext from "../../utils/generate-context";
import { showToast } from "../../utils/toast";
import { TOAST_TYPE } from "../../utils/constant";
import {
  CAREER_BANNER,
  INITIAL_SECTION_STATUS,
  getInitialBanner,
  getInitialCulture,
  getInitialLifeGallery,
  getInitialOpenings,
  getInitialProcess,
  getInitialApplyCta,
  getInitialFaqs,
} from "./helper";
import { getPage, updatePageSection } from "../../api/pages";

const useProvider = () => {
  const [pageData, setPageData] = useState({});
  const [openAccordion, setOpenAccordion] = useState(CAREER_BANNER);
  const [activeModal, setActiveModal] = useState(null);
  const [sectionStatus, setSectionStatus] = useState(INITIAL_SECTION_STATUS);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const banner = useMemo(() => getInitialBanner(pageData?.banner), [pageData?.banner]);
  const culture = useMemo(() => getInitialCulture(pageData?.culture), [pageData?.culture]);
  const lifeGallery = useMemo(() => getInitialLifeGallery(pageData?.life_gallery), [pageData?.life_gallery]);
  const openings = useMemo(() => getInitialOpenings(pageData?.openings), [pageData?.openings]);
  const hiringProcess = useMemo(() => getInitialProcess(pageData?.hiring_process), [pageData?.hiring_process]);
  const applyCta = useMemo(() => getInitialApplyCta(pageData?.apply_cta), [pageData?.apply_cta]);
  const faqs = useMemo(() => getInitialFaqs(pageData?.faqs), [pageData?.faqs]);

  const fetchCareerPage = useCallback(async () => {
    try {
      setIsLoading(true);
      const res = await getPage("career");
      if (res?.data) {
        setPageData(res.data);
        setSectionStatus(res.data.sectionStatus || INITIAL_SECTION_STATUS);
      } else {
        setPageData({});
        setSectionStatus(INITIAL_SECTION_STATUS);
      }
    } catch (err) {
      setPageData({});
      setSectionStatus(INITIAL_SECTION_STATUS);
      showToast({
        title: "Database Error",
        message: err?.response?.data?.error || err.message || "Failed to load Career page data.",
        type: TOAST_TYPE.ERROR,
      });
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCareerPage();
  }, [fetchCareerPage]);

  const updateSection = useCallback(async (sectionKey, updatedData) => {
    try {
      setIsSaving(true);
      setPageData((prev) => ({ ...prev, [sectionKey]: updatedData }));
      setActiveModal(null);
      const res = await updatePageSection({
        page_key: "career",
        section: sectionKey,
        data: updatedData,
      });
      if (res?.data) setPageData(res.data);
      showToast({
        title: "Changes Saved",
        message: "Career section updated in database successfully.",
        type: TOAST_TYPE.SUCCESS,
      });
    } catch (err) {
      showToast({
        title: "Save Failed",
        message: err?.response?.data?.error || err.message || "Failed to save changes.",
        type: TOAST_TYPE.ERROR,
      });
    } finally {
      setIsSaving(false);
    }
  }, []);

  const toggleAccordion = useCallback((key) => {
    setOpenAccordion((prev) => (prev === key ? null : key));
  }, []);

  const isSectionActive = useCallback(
    (key) => sectionStatus[key] !== false,
    [sectionStatus]
  );

  const toggleSectionStatus = useCallback(
    async (key, label) => {
      const nextStatus = {
        ...sectionStatus,
        [key]: sectionStatus[key] === false,
      };
      setSectionStatus(nextStatus);
      try {
        await updatePageSection({
          page_key: "career",
          section: "sectionStatus",
          data: nextStatus,
        });
        showToast({
          title: nextStatus[key] ? "Section Enabled" : "Section Hidden",
          message: `${label || "Section"} is now ${nextStatus[key] ? "visible" : "hidden"} on the live website.`,
          type: TOAST_TYPE.INFO,
        });
      } catch {
        setSectionStatus(sectionStatus);
        showToast({
          title: "Error",
          message: "Failed to update section visibility.",
          type: TOAST_TYPE.ERROR,
        });
      }
    },
    [sectionStatus]
  );

  return {
    pageData,
    banner,
    culture,
    lifeGallery,
    openings,
    hiringProcess,
    applyCta,
    faqs,
    openAccordion,
    toggleAccordion,
    activeModal,
    setActiveModal,
    isSectionActive,
    toggleSectionStatus,
    updateSection,
    isLoading,
    isSaving,
  };
};

export const [PageProvider, usePageProvider] = generateContext(useProvider);
