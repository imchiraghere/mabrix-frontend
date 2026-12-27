import { useState, useCallback, useEffect, useMemo } from "react";
import generateContext from "../../utils/generate-context";
import { showToast } from "../../utils/toast";
import { TOAST_TYPE } from "../../utils/constant";
import {
  INITIAL_SECTION_STATUS,
  TESTIMONIALS_BANNER,
  getInitialBanner,
  getInitialTestimonials,
  getInitialFaq,
} from "./helper";
import { getPage, updatePageSection } from "../../api/pages";
import { getTestimonials, bulkSaveTestimonials } from "../../api/testimonials";

// Page sections live in the `pages` table, the review cards in the `testimonials` table.
const composePage = (page, items) => ({
  ...(page || {}),
  testimonials: { ...(page?.testimonials || {}), items },
});

const useProvider = () => {
  const [testimonialsData, setTestimonialsData] = useState({});
  const [openAccordion, setOpenAccordion] = useState(TESTIMONIALS_BANNER);
  const [activeModal, setActiveModal] = useState(null);
  const [sectionStatus, setSectionStatus] = useState(INITIAL_SECTION_STATUS);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [bulkUploading, setBulkUploading] = useState(false);

  const banner = useMemo(() => getInitialBanner(testimonialsData?.banner), [testimonialsData?.banner]);
  const testimonials = useMemo(() => getInitialTestimonials(testimonialsData?.testimonials), [testimonialsData?.testimonials]);
  const faq = useMemo(() => getInitialFaq(testimonialsData?.faq), [testimonialsData?.faq]);
  const reviews = useMemo(() => testimonials?.items || [], [testimonials]);

  const fetchTestimonialsPage = useCallback(async () => {
    try {
      setIsLoading(true);
      const [pageRes, listRes] = await Promise.all([getPage("testimonials"), getTestimonials()]);
      if (pageRes?.data) {
        setTestimonialsData(composePage(pageRes.data, listRes?.data?.data || []));
        if (pageRes.data.sectionStatus) {
          setSectionStatus(pageRes.data.sectionStatus);
        }
      } else {
        setTestimonialsData({});
        setSectionStatus(INITIAL_SECTION_STATUS);
      }
    } catch (err) {
      setTestimonialsData({});
      setSectionStatus(INITIAL_SECTION_STATUS);
      showToast({
        title: "Database Error",
        message: err?.response?.data?.error || err.message || "Failed to load testimonials data.",
        type: TOAST_TYPE.ERROR,
      });
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTestimonialsPage();
  }, [fetchTestimonialsPage]);

  const updateSection = useCallback(
      async (sectionKey, updatedData, options = {}) => {
        try {
          setIsSaving(true);
          setTestimonialsData((prev) => ({
            ...prev,
            [sectionKey]: updatedData,
          }));
          setActiveModal(null);

          // The "testimonials" section carries the review cards: header fields go to the page,
          // the cards are saved as one ordered list.
          const isItemsSection = sectionKey === "testimonials";
          const { items: reviewItems, ...sectionData } = isItemsSection ? updatedData : { ...updatedData };
          const pageRes = await updatePageSection({
            page_key: "testimonials",
            section: sectionKey,
            data: isItemsSection ? sectionData : updatedData,
          });
          const listRes =
            isItemsSection && Array.isArray(reviewItems) ? await bulkSaveTestimonials(reviewItems) : null;
          if (pageRes?.data) {
            setTestimonialsData((prev) =>
              composePage(pageRes.data, listRes?.data?.data || prev?.testimonials?.items || [])
            );
          }

          if (!options?.silent) {
            showToast({
              title: options?.toastTitle || "Changes Saved",
              message:
                options?.toastMessage ||
                "Testimonials section updated in database successfully.",
              type: TOAST_TYPE.SUCCESS,
            });
          }
        } catch (err) {
          showToast({
            title: "Save Failed",
            message: err?.response?.data?.error || "Could not save section changes.",
            type: TOAST_TYPE.ERROR,
          });
          fetchTestimonialsPage();
        } finally {
          setIsSaving(false);
        }
      },
        [fetchTestimonialsPage]
  );

  const toggleSectionStatus = useCallback(
    async (key, sectionName) => {
      const nextState = sectionStatus[key] === false;
      const nextStatus = { ...sectionStatus, [key]: nextState };
      setSectionStatus(nextStatus);

      try {
        await updatePageSection({ page_key: "testimonials", section: "sectionStatus", data: nextStatus });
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

  const isSectionActive = useCallback(
    (key) => sectionStatus[key] !== false,
    [sectionStatus]
  );

  const toggleAccordion = (key) => {
    setOpenAccordion((prev) => (prev === key ? null : key));
  };

  const updateBanner = useCallback(
    (values) => {
      updateSection("banner", values);
    },
    [updateSection]
  );

  const handleAddTestimonial = useCallback((setFieldValue, currentItems = []) => {
    setFieldValue("items", [
      ...currentItems,
      {
        id: Date.now(),
        image: "",
      },
    ]);
  }, []);

  const handleBulkUpload = useCallback(
    async (results, currentItems, setFieldValue) => {
      try {
        setBulkUploading(true);
        const newReviews = results.map(({ key }, i) => ({
          id: Date.now() + i,
          image: key,
        }));

        if (setFieldValue && currentItems) {
          setFieldValue("items", [...currentItems, ...newReviews]);
        } else {
          const items = testimonials?.items || [];
          await updateSection("testimonials", {
            ...testimonials,
            items: [...items, ...newReviews],
          });
        }

        showToast({
          title: "Bulk Upload Complete",
          message: `Successfully uploaded and added ${newReviews.length} new testimonial cards.`,
          type: TOAST_TYPE.SUCCESS,
        });
      } catch (err) {
        showToast({
          title: "Bulk Upload Failed",
          message: err?.response?.data?.error || err.message || "Failed to upload bulk photos.",
          type: TOAST_TYPE.ERROR,
        });
      } finally {
        setBulkUploading(false);
      }
    },
    [testimonials, updateSection]
  );

  const handleDeleteTestimonial = useCallback(
    async (id) => {
      const currentItems = testimonials?.items || [];
      const updatedItems = currentItems.filter(
        (item) => String(item.id) !== String(id)
      );
      await updateSection(
        "testimonials",
        {
          ...testimonials,
          items: updatedItems,
        },
        {
          toastTitle: "Testimonial Deleted",
          toastMessage: "The testimonial card was deleted successfully.",
        }
      );
    },
    [testimonials, updateSection]
  );

  const handleBulkDeleteTestimonials = useCallback(
    async (idsToDelete) => {
      if (!idsToDelete || !idsToDelete.length) return;
      const idsSet = new Set(idsToDelete.map(String));
      const currentItems = testimonials?.items || [];
      const updatedItems = currentItems.filter(
        (item) => !idsSet.has(String(item.id))
      );
      await updateSection(
        "testimonials",
        {
          ...testimonials,
          items: updatedItems,
        },
        {
          toastTitle: "Testimonials Deleted",
          toastMessage: `Successfully deleted ${idsToDelete.length} testimonial card(s).`,
        }
      );
    },
    [testimonials, updateSection]
  );

  return {
    testimonialsData,
    openAccordion,
    activeModal,
    sectionStatus,
    isLoading,
    isSaving,
    bulkUploading,

    banner,
    testimonials,
    faq,
    reviews,

    fetchTestimonialsPage,
    updateSection,
    toggleSectionStatus,
    updateBanner,

    isSectionActive,
    toggleAccordion,
    setOpenAccordion,
    setActiveModal,
    handleAddTestimonial,
    handleBulkUpload,
    handleDeleteTestimonial,
    handleBulkDeleteTestimonials,
  };
};

export const [PageProvider, usePageProvider] = generateContext(useProvider);
