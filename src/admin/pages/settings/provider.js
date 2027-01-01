import { useState, useCallback, useEffect } from "react";
import generateContext from "../../utils/generate-context";
import { showToast } from "../../utils/toast";
import { TOAST_TYPE } from "../../utils/constant";
import {
  INITIAL_SECTION_STATUS,
  LEGAL_PAGES,
  getInitialLegalPage,
  toLegalPayload,
} from "./helper";
import { getSettings, updateSettings, updateSettingsSection } from "../../api/settings";
import { getPage, updatePage, getCustomPages, saveCustomPage, deleteCustomPage } from "../../api/pages";

const INITIAL_LEGAL_PAGE = {
  status: "loading",
  doc: getInitialLegalPage({}),
  error: "",
  isSaving: false,
};

// Everything on this page is read strictly from / written to PostgreSQL (`settings` & `pages` tables).
const useProvider = () => {
  const [brandSettings, setBrandSettings] = useState({});
  const [openAccordion, setOpenAccordion] = useState("header");
  const [activeModal, setActiveModal] = useState(null); // 'header' | 'footer' | 'privacy-policy' | 'terms-services'
  const [sectionStatus, setSectionStatus] = useState(INITIAL_SECTION_STATUS);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [legalPages, setLegalPages] = useState({
    "privacy-policy": INITIAL_LEGAL_PAGE,
    "terms-services": INITIAL_LEGAL_PAGE,
  });
  const [customPages, setCustomPages] = useState([]);
  const [customPagesLoading, setCustomPagesLoading] = useState(false);

  const fetchCustomPages = useCallback(async () => {
    try {
      setCustomPagesLoading(true);
      const res = await getCustomPages();
      setCustomPages(Array.isArray(res?.data) ? res.data : []);
    } catch {
      setCustomPages([]);
    } finally {
      setCustomPagesLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCustomPages();
  }, [fetchCustomPages]);

  const fetchSettingsData = useCallback(async () => {
    try {
      setIsLoading(true);
      const res = await getSettings();
      const data = res?.data;
      setBrandSettings(
        data
          ? {
            header: data.header || {},
            footer: data.footer || {},
            logos: data.brand_assets || {},
            seo: data.seo || {},
            company: data.company || {},
            socials: data.socials || {},
          }
          : {},
      );
    } catch (err) {
      setBrandSettings({});
      showToast({
        title: "Database Error",
        message: err?.response?.data?.error || err.message || "Failed to load settings.",
        type: TOAST_TYPE.ERROR,
      });
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSettingsData();
  }, [fetchSettingsData]);

  const setLegalPage = useCallback((pageKey, patch) => {
    setLegalPages((prev) => ({ ...prev, [pageKey]: { ...prev[pageKey], ...patch } }));
  }, []);

  const fetchLegalPages = useCallback(async () => {
    const keys = Object.keys(LEGAL_PAGES);
    keys.forEach((key) => setLegalPage(key, { status: "loading", error: "" }));

    const results = await Promise.allSettled(keys.map((key) => getPage(key)));
    results.forEach((result, idx) => {
      const key = keys[idx];
      if (result.status === "fulfilled") {
        setLegalPage(key, {
          status: "ready",
          doc: getInitialLegalPage(result.value?.data || {}),
          error: "",
        });
      } else {
        const err = result.reason;
        const message =
          err?.response?.data?.error ||
          err?.message ||
          `Could not load "${key}" from database.`;
        setLegalPage(key, { status: "error", doc: getInitialLegalPage({}), error: message });
      }
    });
  }, [setLegalPage]);

  useEffect(() => {
    fetchLegalPages();
  }, [fetchLegalPages]);

  const saveLegalPage = useCallback(
    async (pageKey, form, successMessage) => {
      const { label } = LEGAL_PAGES[pageKey];
      setLegalPage(pageKey, { isSaving: true });
      try {
        const res = await updatePage({
          page_key: pageKey,
          ...toLegalPayload(form),
        });
        const saved = res?.data;
        if (!saved) throw new Error("The saved page was not returned.");
        setLegalPage(pageKey, {
          status: "ready",
          doc: getInitialLegalPage(saved),
          error: "",
        });
        setActiveModal(null);
        showToast({
          title: "Changes Saved",
          message: successMessage || `${label} successfully updated in database.`,
          type: TOAST_TYPE.SUCCESS,
        });
        return true;
      } catch (err) {
        showToast({
          title: "Save Failed",
          message: err?.response?.data?.error || `Could not save ${label}.`,
          type: TOAST_TYPE.ERROR,
        });
        return false;
      } finally {
        setLegalPage(pageKey, { isSaving: false });
      }
    },
    [setLegalPage],
  );

  const toggleLegalPage = useCallback(
    async (pageKey) => {
      const doc = legalPages[pageKey]?.doc;
      if (!doc) return;
      const nextVisible = doc.sectionStatus.page === false;
      await saveLegalPage(
        pageKey,
        { ...doc, sectionStatus: { page: nextVisible } },
        `${LEGAL_PAGES[pageKey].label} is now ${nextVisible ? "visible" : "hidden"} on the website.`,
      );
    },
    [legalPages, saveLegalPage],
  );

  const toggleAccordion = (key) => {
    setOpenAccordion((prev) => (prev === key ? null : key));
  };

  const isSectionActive = useCallback((key) => sectionStatus[key] !== false, [sectionStatus]);

  const updateSection = useCallback(
    async (sectionKey, updatedData) => {
      try {
        setIsSaving(true);
        const res = await updateSettingsSection({ section: sectionKey, data: updatedData });
        const saved = res?.data;
        const columnKey = sectionKey === "logos" ? "brand_assets" : sectionKey;
        setBrandSettings((prev) => ({
          ...prev,
          [sectionKey]: saved?.[columnKey] || updatedData,
        }));
        if (sectionKey === "header") {
          fetchCustomPages();
        }
        setActiveModal(null);
        showToast({
          title: "Settings Saved",
          message: `${sectionKey.charAt(0).toUpperCase() + sectionKey.slice(1)} successfully updated in database.`,
          type: TOAST_TYPE.SUCCESS,
        });
      } catch (err) {
        showToast({
          title: "Save Failed",
          message: err?.response?.data?.error || "Could not save settings.",
          type: TOAST_TYPE.ERROR,
        });
        fetchSettingsData();
      } finally {
        setIsSaving(false);
      }
    },
    [fetchSettingsData],
  );

  const saveHeaderWithLogo = useCallback(
    async (updatedHeader, updatedLogo) => {
      try {
        setIsSaving(true);
        const nextLogos =
          updatedLogo !== undefined
            ? { ...(brandSettings.logos || {}), headerLogo: updatedLogo }
            : brandSettings.logos || {};
        const res = await updateSettings({
          header: updatedHeader,
          ...(updatedLogo !== undefined ? { brand_assets: nextLogos } : {}),
        });
        const saved = res?.data;
        setBrandSettings((prev) => ({
          ...prev,
          header: saved?.header || updatedHeader,
          logos: saved?.brand_assets || nextLogos,
        }));
        fetchCustomPages();
        setActiveModal(null);
        showToast({
          title: "Header Updated",
          message: "Header, logo & navigation successfully updated in database.",
          type: TOAST_TYPE.SUCCESS,
        });
      } catch (err) {
        showToast({
          title: "Save Failed",
          message: err?.response?.data?.error || "Could not save header settings.",
          type: TOAST_TYPE.ERROR,
        });
        fetchSettingsData();
      } finally {
        setIsSaving(false);
      }
    },
    [brandSettings.logos, fetchCustomPages, fetchSettingsData],
  );

  const toggleSectionStatus = useCallback(
    async (key, sectionName) => {
      const current = brandSettings?.[key];
      if (!current || (key !== "header" && key !== "footer")) {
        setSectionStatus((prev) => ({ ...prev, [key]: prev[key] === false }));
        return;
      }
      const nextActive = current.is_active === false;
      await updateSection(key, { ...current, is_active: nextActive });
      showToast({
        title: "Visibility Updated",
        message: `${sectionName || "Section"} status set to ${nextActive ? "Active" : "Inactive"}.`,
        type: TOAST_TYPE.SUCCESS,
      });
    },
    [brandSettings, updateSection],
  );

  const saveGlobalSeo = useCallback(
    async ({ seo, company }) => {
      try {
        setIsSaving(true);
        const res = await updateSettings({ seo, company });
        const saved = res?.data;
        setBrandSettings((prev) => ({
          ...prev,
          seo: saved?.seo || seo,
          company: saved?.company || company,
        }));
        setActiveModal(null);
        showToast({
          title: "SEO Settings Saved",
          message: "Global SEO, analytics, crawling, UTM, and business schema settings updated.",
          type: TOAST_TYPE.SUCCESS,
        });
      } catch (err) {
        showToast({
          title: "Save Failed",
          message: err?.response?.data?.error || "Could not save SEO settings.",
          type: TOAST_TYPE.ERROR,
        });
      } finally {
        setIsSaving(false);
      }
    },
    [],
  );

  const saveCustomPageItem = useCallback(
    async (slug, form, title) => {
      try {
        setIsSaving(true);
        await saveCustomPage({
          slug,
          ...(title ? { title } : {}),
          ...toLegalPayload(form),
        });
        await fetchCustomPages();
        setActiveModal(null);
        showToast({
          title: "Custom Page Saved",
          message: `Page /${slug} updated successfully.`,
          type: TOAST_TYPE.SUCCESS,
        });
        return true;
      } catch (err) {
        showToast({
          title: "Save Failed",
          message: err?.response?.data?.error || `Could not save /${slug}.`,
          type: TOAST_TYPE.ERROR,
        });
        return false;
      } finally {
        setIsSaving(false);
      }
    },
    [fetchCustomPages],
  );

  const deleteCustomPageItem = useCallback(
    async (slug) => {
      try {
        setIsSaving(true);
        await deleteCustomPage(slug);
        await fetchCustomPages();
        showToast({
          title: "Custom Page Deleted",
          message: `Page /${slug} removed.`,
          type: TOAST_TYPE.SUCCESS,
        });
      } catch (err) {
        showToast({
          title: "Delete Failed",
          message: err?.response?.data?.error || `Could not delete /${slug}.`,
          type: TOAST_TYPE.ERROR,
        });
      } finally {
        setIsSaving(false);
      }
    },
    [fetchCustomPages],
  );

  return {
    brandSettings,
    setBrandSettings,
    openAccordion,
    setOpenAccordion,
    toggleAccordion,
    activeModal,
    setActiveModal,
    sectionStatus,
    isSectionActive,
    toggleSectionStatus,
    updateSection,
    saveHeaderWithLogo,
    saveGlobalSeo,
    isLoading,
    isSaving,
    fetchSettingsData,
    legalPages,
    fetchLegalPages,
    saveLegalPage,
    toggleLegalPage,
    customPages,
    customPagesLoading,
    fetchCustomPages,
    saveCustomPageItem,
    deleteCustomPageItem,
  };
};

export const [PageProvider, usePageProvider] = generateContext(useProvider);
