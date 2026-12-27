import { useState, useCallback, useEffect, useMemo } from "react";
import generateContext from "../../utils/generate-context";
import { showToast } from "../../utils/toast";
import { TOAST_TYPE } from "../../utils/constant";
import {
  INITIAL_SECTION_STATUS,
  PAGE_BANNER,
  getInitialPageBanner,
  getInitialContactHighlights,
  getInitialContactInfo,
  getInitialContactForm,
  getInitialContactMap,
  getInitialFaqSection,
} from "./helper";
import { getPage, updatePageSection } from "../../api/pages";

const useProvider = () => {
  const [contactData, setContactData] = useState({});
  const [openAccordion, setOpenAccordion] = useState(PAGE_BANNER);
  const [activeModal, setActiveModal] = useState(null);
  const [sectionStatus, setSectionStatus] = useState(INITIAL_SECTION_STATUS);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const pageBanner = useMemo(
    () => getInitialPageBanner(contactData?.pageBanner),
    [contactData?.pageBanner]
  );
  const contactHighlights = useMemo(
    () => getInitialContactHighlights(contactData?.contactHighlights),
    [contactData?.contactHighlights]
  );
  const contactInfo = useMemo(
    () => getInitialContactInfo(contactData?.contactInfo),
    [contactData?.contactInfo]
  );
  const contactForm = useMemo(
    () => getInitialContactForm(contactData?.contactForm),
    [contactData?.contactForm]
  );
  const contactMap = useMemo(
    () => getInitialContactMap(contactData?.contactMap),
    [contactData?.contactMap]
  );
  const faqSection = useMemo(
    () => getInitialFaqSection(contactData?.faqSection),
    [contactData?.faqSection]
  );

  const fetchContactPage = useCallback(async () => {
    try {
      setIsLoading(true);
      const res = await getPage("contact");
      if (res?.data) {
        setContactData(res.data);
        if (res.data.sectionStatus) {
          setSectionStatus(res.data.sectionStatus);
        }
      } else {
        setContactData({});
        setSectionStatus(INITIAL_SECTION_STATUS);
      }
    } catch (err) {
      setContactData({});
      setSectionStatus(INITIAL_SECTION_STATUS);
      showToast({
        title: "Database Error",
        message: err?.response?.data?.error || err.message || "Failed to load Contact page data.",
        type: TOAST_TYPE.ERROR,
      });
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchContactPage();
  }, [fetchContactPage]);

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
        await updatePageSection({ page_key: "contact", section: "sectionStatus", data: nextStatus });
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
    [sectionStatus]
  );

  const updateSection = useCallback(
    async (sectionKey, updatedData) => {
      try {
        setIsSaving(true);
        setContactData((prev) => ({
          ...prev,
          [sectionKey]: updatedData,
        }));
        setActiveModal(null);

        const res = await updatePageSection({ page_key: "contact", section: sectionKey, data: updatedData });
        if (res?.data) {
          if (res.data[sectionKey] !== undefined) {
            setContactData(res.data);
          } else {
            setContactData((prev) => ({
              ...prev,
              [sectionKey]: res.data,
            }));
          }
        }

        showToast({
          title: "Changes Saved",
          message: "Contact section updated in database successfully.",
          type: TOAST_TYPE.SUCCESS,
        });
      } catch (err) {
        showToast({
          title: "Save Failed",
          message: err?.response?.data?.error || "Could not save section changes.",
          type: TOAST_TYPE.ERROR,
        });
        fetchContactPage();
      } finally {
        setIsSaving(false);
      }
    },
    [fetchContactPage]
  );

  return {
    contactData,
    pageBanner,
    contactHighlights,
    contactInfo,
    contactForm,
    contactMap,
    faqSection,
    isLoading,
    isSaving,
    openAccordion,
    setOpenAccordion,
    toggleAccordion,
    activeModal,
    setActiveModal,
    sectionStatus,
    isSectionActive,
    toggleSectionStatus,
    updateSection,
    fetchContactPage,
  };
};

export const [PageProvider, usePageProvider] = generateContext(useProvider);
