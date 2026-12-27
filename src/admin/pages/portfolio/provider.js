import { useState, useCallback, useEffect, useMemo } from "react";
import generateContext from "../../utils/generate-context";
import { showToast } from "../../utils/toast";
import { TOAST_TYPE } from "../../utils/constant";
import {
  INITIAL_SECTION_STATUS,
  PORTFOLIO_BANNER,
  getBlankProject,
  getInitialBanner,
  getInitialPortfolios,
  getInitialFaq,
} from "./helper";
import { getPage, updatePageSection } from "../../api/pages";
import { getPortfolios, bulkSavePortfolios } from "../../api/portfolios";

// Page sections live in the `pages` table, the project cards in the `portfolios` table.
const composePage = (page, cards) => ({
  ...(page || {}),
  portfolios: { ...(page?.portfolios || {}), cards },
});

const useProvider = () => {
  const [portfolioData, setPortfolioData] = useState({});
  const [openAccordion, setOpenAccordion] = useState(PORTFOLIO_BANNER);
  const [activeModal, setActiveModal] = useState(null);
  const [sectionStatus, setSectionStatus] = useState(INITIAL_SECTION_STATUS);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [bulkUploading, setBulkUploading] = useState(false);

  const banner = useMemo(
    () => getInitialBanner(portfolioData?.banner),
    [portfolioData?.banner]
  );
  const portfolios = useMemo(
    () => getInitialPortfolios(portfolioData?.portfolios),
    [portfolioData?.portfolios]
  );
  const faq = useMemo(
    () => getInitialFaq(portfolioData?.faq),
    [portfolioData?.faq]
  );
  const cards = useMemo(() => portfolios?.cards || [], [portfolios]);

  const fetchPortfolioPage = useCallback(async () => {
    try {
      setIsLoading(true);
      const [pageRes, listRes] = await Promise.all([getPage("portfolios"), getPortfolios()]);
      if (pageRes?.data) {
        setPortfolioData(composePage(pageRes.data, listRes?.data?.data || []));
        if (pageRes.data.sectionStatus) {
          setSectionStatus(pageRes.data.sectionStatus);
        }
      } else {
        setPortfolioData({});
        setSectionStatus(INITIAL_SECTION_STATUS);
      }
    } catch (err) {
      setPortfolioData({});
      setSectionStatus(INITIAL_SECTION_STATUS);
      showToast({
        title: "Database Error",
        message: err?.response?.data?.error || err.message || "Failed to load portfolio data.",
        type: TOAST_TYPE.ERROR,
      });
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPortfolioPage();
  }, [fetchPortfolioPage]);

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
        await updatePageSection({ page_key: "portfolios", section: "sectionStatus", data: nextStatus });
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
      async (sectionKey, updatedData, options = {}) => {
        try {
          setIsSaving(true);
          setPortfolioData((prev) => ({
            ...prev,
            [sectionKey]: updatedData,
          }));
          setActiveModal(null);

          // The "portfolios" section carries the project cards: header fields go to the page,
          // the cards are saved as one ordered list.
          const { cards: cardItems, ...sectionData } = sectionKey === "portfolios" ? updatedData : { ...updatedData };
          const pageRes = await updatePageSection({
            page_key: "portfolios",
            section: sectionKey,
            data: sectionKey === "portfolios" ? sectionData : updatedData,
          });
          const listRes =
            sectionKey === "portfolios" && Array.isArray(cardItems) ? await bulkSavePortfolios(cardItems) : null;
          if (pageRes?.data) {
            setPortfolioData((prev) =>
              composePage(pageRes.data, listRes?.data?.data || prev?.portfolios?.cards || [])
            );
          }

          if (!options?.silent) {
            showToast({
              title: options?.toastTitle || "Changes Saved",
              message:
                options?.toastMessage ||
                "Portfolio section updated in database successfully.",
              type: TOAST_TYPE.SUCCESS,
            });
          }
        } catch (err) {
          showToast({
            title: "Save Failed",
            message: err?.response?.data?.error || "Could not save section changes.",
            type: TOAST_TYPE.ERROR,
          });
          fetchPortfolioPage();
        } finally {
          setIsSaving(false);
        }
      },
        [fetchPortfolioPage]
  );

  const handleBulkUpload = useCallback(
    async (results, currentCards, setFieldValue) => {
      try {
        setBulkUploading(true);
        const newCards = results.map(({ key }) => getBlankProject(key));

        if (setFieldValue && currentCards) {
          setFieldValue("cards", [...currentCards, ...newCards]);
        } else {
          const existing = portfolios?.cards || [];
          await updateSection("portfolios", {
            ...portfolios,
            cards: [...existing, ...newCards],
          });
        }

        showToast({
          title: "Bulk Upload Complete",
          message: `Successfully added ${newCards.length} new project cards with images.`,
          type: TOAST_TYPE.SUCCESS,
        });
      } catch (err) {
        showToast({
          title: "Bulk Upload Failed",
          message: err?.response?.data?.error || err.message || "Failed to upload bulk images.",
          type: TOAST_TYPE.ERROR,
        });
      } finally {
        setBulkUploading(false);
      }
    },
    [portfolios, updateSection]
  );

  const handleAddProject = useCallback((setFieldValue, currentCards = []) => {
    setFieldValue("cards", [...currentCards, getBlankProject()]);
  }, []);

  const handleDeleteProject = useCallback(
    async (id) => {
      const existing = portfolios?.cards || [];
      const updatedCards = existing.filter((c) => String(c.id) !== String(id));
      await updateSection(
        "portfolios",
        {
          ...portfolios,
          cards: updatedCards,
        },
        {
          toastTitle: "Project Deleted",
          toastMessage: "The project card was deleted successfully.",
        }
      );
    },
    [portfolios, updateSection]
  );

  const handleBulkDeleteProjects = useCallback(
    async (idsToDelete) => {
      if (!idsToDelete || !idsToDelete.length) return;
      const idsSet = new Set(idsToDelete.map(String));
      const existing = portfolios?.cards || [];
      const updatedCards = existing.filter((c) => !idsSet.has(String(c.id)));
      await updateSection(
        "portfolios",
        {
          ...portfolios,
          cards: updatedCards,
        },
        {
          toastTitle: "Projects Deleted",
          toastMessage: `Successfully deleted ${idsToDelete.length} project card(s).`,
        }
      );
    },
    [portfolios, updateSection]
  );

  return {
    portfolioData,
    banner,
    portfolios,
    faq,
    cards,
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
    fetchPortfolioPage,
    bulkUploading,
    handleBulkUpload,
    handleAddProject,
    handleDeleteProject,
    handleBulkDeleteProjects,
  };
};

export const [PageProvider, usePageProvider] = generateContext(useProvider);
