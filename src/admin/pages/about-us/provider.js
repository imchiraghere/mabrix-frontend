import { useState, useCallback, useEffect } from "react";
import generateContext from "../../utils/generate-context";
import { showToast } from "../../utils/toast";
import {
  INITIAL_SECTION_STATUS,
  getBlankLeader,
  getBlankPillar,
  getBlankValue,
  getBlankAward,
  getBlankAdvantage,
  getBlankFaq,
} from "./helper";
import { getPage, updatePageSection } from "../../api/pages";
import { moveSectionInOrder, resolveSectionOrder } from "@/utils/section-order";

const DEFAULT_ABOUT_SECTION_ORDER = [
  "about-banner",
  "about-overview",
  "about-stats",
  "about-story",
  "about-vision-mission",
  "about-leadership",
  "about-team-member",
  "about-awards",
  "about-advantages",
  "about-faq",
];

const useProvider = () => {
  const [aboutData, setAboutData] = useState({});
  const [openAccordion, setOpenAccordion] = useState("about-banner");
  const [activeModal, setActiveModal] = useState(null);
  const [sectionStatus, setSectionStatus] = useState(INITIAL_SECTION_STATUS);
  const [sectionOrder, setSectionOrder] = useState(DEFAULT_ABOUT_SECTION_ORDER);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const fetchAboutPage = useCallback(async () => {
    try {
      setIsLoading(true);
      const res = await getPage("about");
      if (res?.data) {
        setAboutData(res.data);
        if (res.data.sectionStatus) {
          setSectionStatus(res.data.sectionStatus);
        }
        setSectionOrder(
          resolveSectionOrder(res.data.sectionOrder, DEFAULT_ABOUT_SECTION_ORDER)
        );
      } else {
        setAboutData({});
        setSectionStatus(INITIAL_SECTION_STATUS);
        setSectionOrder(DEFAULT_ABOUT_SECTION_ORDER);
      }
    } catch (err) {
      setAboutData({});
      setSectionStatus(INITIAL_SECTION_STATUS);
      showToast({
        title: "Database Error",
        message: err?.response?.data?.error || err.message || "Failed to load about us data.",
        type: "error",
      });
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAboutPage();
  }, [fetchAboutPage]);

  const reorderSections = useCallback(
    async (nextOrder) => {
      setSectionOrder(nextOrder);
      setAboutData((prev) => ({ ...prev, sectionOrder: nextOrder }));

      try {
        setIsSaving(true);
        await updatePageSection({
          page_key: "about",
          section: "sectionOrder",
          data: nextOrder,
        });
        showToast({
          title: "Sequence Updated",
          message: "About Us section order saved to database.",
          type: "success",
        });
      } catch (err) {
        showToast({
          title: "Save Failed",
          message: err?.response?.data?.error || "Could not update section order.",
          type: "error",
        });
        fetchAboutPage();
      } finally {
        setIsSaving(false);
      }
    },
    [fetchAboutPage]
  );

  const moveSection = useCallback(
    async (key, direction) => {
      const nextOrder = moveSectionInOrder(sectionOrder, key, direction);
      if (nextOrder === sectionOrder) return;
      reorderSections(nextOrder);
    },
    [sectionOrder, reorderSections]
  );

  const toggleAccordion = (key) => {
    setOpenAccordion((prev) => (prev === key ? null : key));
  };

  const isSectionActive = useCallback(
    (key) => sectionStatus[key] !== false,
    [sectionStatus]
  );

  const toggleSectionStatus = useCallback(
    async (key, sectionName) => {
      const nextState = sectionStatus[key] === false;
      const nextStatus = { ...sectionStatus, [key]: nextState };
      setSectionStatus(nextStatus);

      try {
        await updatePageSection({ page_key: "about", section: "sectionStatus", data: nextStatus });
        showToast({
          title: "Section Visibility",
          message: `${sectionName || "Section"} status set to ${nextState ? "Active" : "Inactive"}.`,
          type: "success",
        });
      } catch (err) {
        setSectionStatus(sectionStatus);
        showToast({
          title: "Save Failed",
          message: err?.response?.data?.error || "Could not update section status.",
          type: "error",
        });
      }
    },
    [sectionStatus]
  );

  const updateSection = useCallback(
    async (sectionKey, updatedData, options = {}) => {
      try {
        setIsSaving(true);
        setAboutData((prev) => ({
          ...prev,
          [sectionKey]: updatedData,
        }));
        setActiveModal(null);

        const res = await updatePageSection({ page_key: "about", section: sectionKey, data: updatedData });
        if (res?.data) {
          setAboutData((prev) => ({
            ...prev,
            [sectionKey]: res.data[sectionKey],
          }));
        }

        showToast({
          title: options?.toastTitle || "Changes Saved",
          message: options?.toastMessage || "Section updated in database successfully.",
          type: "success",
        });
        return true;
      } catch (err) {
        showToast({
          title: "Save Failed",
          message: err?.response?.data?.error || "Could not save section changes.",
          type: "error",
        });
        fetchAboutPage();
        return false;
      } finally {
        setIsSaving(false);
      }
    },
    [fetchAboutPage],
  );

  const handleAddLeader = useCallback((setFieldValue, members = []) => {
    setFieldValue("members", [...members, getBlankLeader()]);
  }, []);

  const handleDeleteLeader = useCallback((setFieldValue, members = [], idx) => {
    setFieldValue("members", members.filter((_, i) => i !== idx));
  }, []);

  const handleAddPillar = useCallback((setFieldValue, pillars = []) => {
    setFieldValue("pillars", [...pillars, getBlankPillar()]);
  }, []);

  const handleDeletePillar = useCallback((setFieldValue, pillars = [], idx) => {
    setFieldValue("pillars", pillars.filter((_, i) => i !== idx));
  }, []);

  const handleAddValue = useCallback((setFieldValue, values = []) => {
    setFieldValue("values", [...values, getBlankValue()]);
  }, []);

  const handleDeleteValue = useCallback((setFieldValue, values = [], idx) => {
    setFieldValue("values", values.filter((_, i) => i !== idx));
  }, []);

  const handleAddAward = useCallback((setFieldValue, list = []) => {
    setFieldValue("list", [...list, getBlankAward()]);
  }, []);

  const handleDeleteAward = useCallback((setFieldValue, list = [], idx) => {
    setFieldValue("list", list.filter((_, i) => i !== idx));
  }, []);

  const handleAddAdvantage = useCallback((setFieldValue, items = []) => {
    setFieldValue("items", [...items, getBlankAdvantage()]);
  }, []);

  const handleDeleteAdvantage = useCallback((setFieldValue, items = [], idx) => {
    setFieldValue("items", items.filter((_, i) => i !== idx));
  }, []);

  const handleAddFaq = useCallback((setFieldValue, items = []) => {
    setFieldValue("items", [...items, getBlankFaq()]);
  }, []);

  const handleDeleteFaq = useCallback((setFieldValue, items = [], idx) => {
    setFieldValue("items", items.filter((_, i) => i !== idx));
  }, []);

  return {
    aboutData,
    setAboutData,
    isLoading,
    isSaving,
    openAccordion,
    setOpenAccordion,
    toggleAccordion,
    activeModal,
    setActiveModal,
    sectionStatus,
    sectionOrder,
    moveSection,
    reorderSections,
    isSectionActive,
    toggleSectionStatus,
    updateSection,
    handleAddLeader,
    handleDeleteLeader,
    handleAddPillar,
    handleDeletePillar,
    handleAddValue,
    handleDeleteValue,
    handleAddAward,
    handleDeleteAward,
    handleAddAdvantage,
    handleDeleteAdvantage,
    handleAddFaq,
    handleDeleteFaq,
  };
};

export const [PageProvider, usePageProvider] = generateContext(useProvider);
