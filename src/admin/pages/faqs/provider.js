import { useState, useCallback, useEffect, useMemo } from "react";
import generateContext from "../../utils/generate-context";
import { showToast } from "../../utils/toast";
import { TOAST_TYPE } from "../../utils/constant";
import {
  FAQS_BANNER,
  INITIAL_SECTION_STATUS,
  getInitialBanner,
  getInitialFaqs,
} from "./helper";
import { getPage, updatePageSection } from "../../api/pages";

const useProvider = () => {
  const [pageData, setPageData] = useState({});
  const [openAccordion, setOpenAccordion] = useState(FAQS_BANNER);
  const [activeModal, setActiveModal] = useState(null);
  const [sectionStatus, setSectionStatus] = useState(INITIAL_SECTION_STATUS);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const banner = useMemo(() => getInitialBanner(pageData?.banner), [pageData?.banner]);
  const faqs = useMemo(() => getInitialFaqs(pageData?.faqs), [pageData?.faqs]);

  const fetchFaqsPage = useCallback(async () => {
    try {
      setIsLoading(true);
      const res = await getPage("faqs");
      if (res?.data) {
        setPageData(res.data);
        if (res.data.sectionStatus) {
          setSectionStatus(res.data.sectionStatus);
        }
      } else {
        setPageData({});
        setSectionStatus(INITIAL_SECTION_STATUS);
      }
    } catch (err) {
      setPageData({});
      setSectionStatus(INITIAL_SECTION_STATUS);
      showToast({
        title: "Database Error",
        message: err?.response?.data?.error || err.message || "Failed to load FAQs data.",
        type: TOAST_TYPE.ERROR,
      });
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchFaqsPage();
  }, [fetchFaqsPage]);

  const updateSection = useCallback(async (sectionKey, updatedData) => {
    try {
      setIsSaving(true);
      setPageData((prev) => ({ ...prev, [sectionKey]: updatedData }));
      setActiveModal(null);
      const res = await updatePageSection({
        page_key: "faqs",
        section: sectionKey,
        data: updatedData,
      });
      if (res?.data) setPageData(res.data);
      showToast({
        title: "Changes Saved",
        message: "FAQs section updated in database successfully.",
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

  const updateBanner = useCallback(
    (updatedBanner) => updateSection("banner", updatedBanner),
    [updateSection]
  );

  const toggleAccordion = useCallback((key) => {
    setOpenAccordion((prev) => (prev === key ? null : key));
  }, []);

  const isSectionActive = useCallback(
    (key) => sectionStatus[key] !== false,
    [sectionStatus]
  );

  const toggleSectionStatus = useCallback(
    async (key, label) => {
      const nextStatus = !isSectionActive(key);
      const updated = { ...sectionStatus, [key]: nextStatus };
      setSectionStatus(updated);
      try {
        await updatePageSection({
          page_key: "faqs",
          section: "sectionStatus",
          data: updated,
        });
        showToast({
          title: nextStatus ? "Section Enabled" : "Section Hidden",
          message: `${label || key} is now ${nextStatus ? "visible" : "hidden"} on the live website.`,
          type: TOAST_TYPE.SUCCESS,
        });
      } catch (err) {
        setSectionStatus(sectionStatus);
        showToast({
          title: "Update Failed",
          message: err?.response?.data?.error || err.message || "Failed to update section status.",
          type: TOAST_TYPE.ERROR,
        });
      }
    },
    [isSectionActive, sectionStatus]
  );

  return {
    pageData,
    banner,
    faqs,
    openAccordion,
    toggleAccordion,
    activeModal,
    setActiveModal,
    updateBanner,
    updateSection,
    isSectionActive,
    toggleSectionStatus,
    isLoading,
    isSaving,
  };
};

export const [PageProvider, usePageProvider] = generateContext(useProvider);
