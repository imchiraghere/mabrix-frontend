import { useState, useEffect, useCallback } from "react";
import generateContext from "../../utils/generate-context";
import { toaster } from "../../components/alert";
import { confirmDialog } from "../../components/confirm-modal";
import { getPage, updatePageSection } from "../../api/pages";
import { getSchemes, createScheme, updateScheme, deleteScheme } from "../../api/schemes";
import {
  SCHEMES_BANNER_INITIALS,
  SCHEMES_SECTION_INITIALS,
  SCHEMES_INQUIRY_INITIALS,
  mergeInquiry,
  SCHEMES_MESSAGES,
  FN_SCHEMES,
  SCHEME_EDITOR_TABS,
} from "./helper";
import { slugify } from "../../hooks/use-slugify";

const useProvider = () => {
  const [rawSchemesPage, setRawSchemesPage] = useState(null);
  const [banner, setBanner] = useState(SCHEMES_BANNER_INITIALS);
  const [trustStrip, setTrustStrip] = useState([]);
  const [schemesSection, setSchemesSection] = useState(SCHEMES_SECTION_INITIALS);
  const [inquiry, setInquiry] = useState(SCHEMES_INQUIRY_INITIALS);
  const [schemes, setSchemes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [openAccordion, setOpenAccordion] = useState("schemes-banner");
  const [activeModal, setActiveModal] = useState(null);
  const [activeSchemeTab, setActiveSchemeTab] = useState(SCHEME_EDITOR_TABS[0].id);
  const [currentScheme, setCurrentScheme] = useState(FN_SCHEMES());
  const [isEditing, setIsEditing] = useState(false);
  const [editingSchemeId, setEditingSchemeId] = useState(null);
  const [activeSections, setActiveSections] = useState({
    "schemes-banner": true,
    "schemes-trust-strip": true,
    "schemes-grid": true,
    "schemes-inquiry": true,
    seo: true,
  });

  const loadData = useCallback(async () => {
    try {
      setIsLoading(true);
      const [pageRes, listRes] = await Promise.all([getPage("schemes"), getSchemes()]);
      const page = pageRes?.data || null;
      const rawList = Array.isArray(listRes?.data?.data) ? listRes.data.data : [];
      const sortedSchemes = [...rawList].sort((a, b) => {
        const seqA =
          a.sort_order !== undefined && a.sort_order !== null && a.sort_order !== ""
            ? Number(a.sort_order)
            : a.sequence !== undefined && a.sequence !== null && a.sequence !== ""
              ? Number(a.sequence)
              : 9999;
        const seqB =
          b.sort_order !== undefined && b.sort_order !== null && b.sort_order !== ""
            ? Number(b.sort_order)
            : b.sequence !== undefined && b.sequence !== null && b.sequence !== ""
              ? Number(b.sequence)
              : 9999;
        return seqA - seqB;
      });
      setSchemes(sortedSchemes);

      if (page) {
        setRawSchemesPage(page);

        if (page.banner) {
          setBanner({
            ...SCHEMES_BANNER_INITIALS,
            ...page.banner,
            bgImage: page.banner.bg_img || page.banner.bgImage || "",
            bg_img: page.banner.bg_img || page.banner.bgImage || "",
          });
        }

        if (page.trust_strip) {
          setTrustStrip(
            Array.isArray(page.trust_strip.items) ? page.trust_strip.items : [],
          );
        }

        if (page.schemes) {
          setSchemesSection({
            tag_title: page.schemes.tag_title || "",
            title_dark: page.schemes.title_dark || "",
            title_light: page.schemes.title_light || "",
            desc: page.schemes.desc || "",
          });
        }

        if (page.inquiry) {
          setInquiry(mergeInquiry(page.inquiry));
        }

        if (page.sectionStatus) {
          setActiveSections((prev) => ({
            ...prev,
            "schemes-banner": page.sectionStatus.banner !== false,
            "schemes-trust-strip": page.sectionStatus.trust_strip !== false,
            "schemes-grid": page.sectionStatus.schemes !== false,
            "schemes-inquiry": page.sectionStatus.inquiry !== false,
          }));
        }
      }
    } catch {
      toaster.error(SCHEMES_MESSAGES.LOAD_ERROR);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const isSectionActive = (key) => activeSections[key] !== false;

  const toggleAccordion = (key) => {
    setOpenAccordion((prev) => (prev === key ? null : key));
  };

  const toggleSectionStatus = async (key, label) => {
    const nextState = !activeSections[key];
    setActiveSections((prev) => ({ ...prev, [key]: nextState }));

    const serverKeyMap = {
      "schemes-banner": "banner",
      "schemes-trust-strip": "trust_strip",
      "schemes-grid": "schemes",
      "schemes-inquiry": "inquiry",
    };
    const serverKey = serverKeyMap[key] || key;

    try {
      await updatePageSection({ page_key: "schemes", section: "sectionStatus", data: { [serverKey]: nextState } });
      toaster.success(
        "Section Status Updated",
        SCHEMES_MESSAGES.SECTION_STATUS_SUCCESS(label, nextState),
      );
    } catch {
      toaster.error(SCHEMES_MESSAGES.SECTION_STATUS_ERROR);
    }
  };

  const updateBanner = async (values) => {
    try {
      setIsSaving(true);
      const payload = {
        ...values,
        bg_img: values.bg_img || values.bgImage || "",
        bgImage: values.bg_img || values.bgImage || "",
      };
      await updatePageSection({ page_key: "schemes", section: "banner", data: payload });
      setBanner(payload);
      setActiveModal(null);
      toaster.success(
        SCHEMES_MESSAGES.BANNER_SUCCESS_TITLE,
        SCHEMES_MESSAGES.BANNER_SUCCESS_DESC,
      );
      await loadData();
    } catch {
      toaster.error(SCHEMES_MESSAGES.BANNER_ERROR);
    } finally {
      setIsSaving(false);
    }
  };

  const updateTrustStrip = async (items) => {
    try {
      setIsSaving(true);
      const payload = {
        ...(rawSchemesPage?.trust_strip || {}),
        items,
      };
      await updatePageSection({ page_key: "schemes", section: "trust_strip", data: payload });
      setTrustStrip(items);
      setActiveModal(null);
      toaster.success(
        SCHEMES_MESSAGES.TRUST_STRIP_SUCCESS_TITLE,
        SCHEMES_MESSAGES.TRUST_STRIP_SUCCESS_DESC,
      );
      await loadData();
    } catch {
      toaster.error(SCHEMES_MESSAGES.TRUST_STRIP_ERROR);
    } finally {
      setIsSaving(false);
    }
  };

  const updateSectionHeader = async (values) => {
    try {
      setIsSaving(true);
      const payload = {
        ...(rawSchemesPage?.schemes || {}),
        ...values,
      };
      await updatePageSection({ page_key: "schemes", section: "schemes", data: payload });
      setSchemesSection(values);
      setActiveModal(null);
      toaster.success(
        SCHEMES_MESSAGES.HEADER_SUCCESS_TITLE,
        SCHEMES_MESSAGES.HEADER_SUCCESS_DESC,
      );
      await loadData();
    } catch {
      toaster.error(SCHEMES_MESSAGES.HEADER_ERROR);
    } finally {
      setIsSaving(false);
    }
  };

  const updateInquiry = async (values) => {
    try {
      setIsSaving(true);
      const payload = mergeInquiry(values);
      await updatePageSection({ page_key: "schemes", section: "inquiry", data: payload });
      setInquiry(payload);
      setActiveModal(null);
      toaster.success(
        SCHEMES_MESSAGES.INQUIRY_SUCCESS_TITLE,
        SCHEMES_MESSAGES.INQUIRY_SUCCESS_DESC,
      );
      await loadData();
    } catch {
      toaster.error(SCHEMES_MESSAGES.INQUIRY_ERROR);
    } finally {
      setIsSaving(false);
    }
  };

  const updateSeo = async (values) => {
    try {
      setIsSaving(true);
      await updatePageSection({ page_key: "schemes", section: "seo", data: values });
      setRawSchemesPage((prev) => ({
        ...(prev || {}),
        seo: values,
      }));
      toaster.success("Industries SEO metadata updated successfully.");
      setActiveModal(null);
    } catch {
      toaster.error("Failed to update schemes SEO metadata.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleOpenAddScheme = () => {
    setIsEditing(false);
    setEditingSchemeId(null);
    setCurrentScheme(FN_SCHEMES());
    setActiveSchemeTab(SCHEME_EDITOR_TABS[0].id);
    setActiveModal("scheme-editor");
  };

  const handleOpenEditScheme = (scheme) => {
    setIsEditing(true);
    setEditingSchemeId(scheme?.id || scheme?.slug_url);
    setCurrentScheme(FN_SCHEMES(scheme));
    setActiveSchemeTab(SCHEME_EDITOR_TABS[0].id);
    setActiveModal("scheme-editor");
  };

  const handleCloseEditor = () => {
    setActiveModal(null);
    setEditingSchemeId(null);
    setActiveSchemeTab(SCHEME_EDITOR_TABS[0].id);
  };

  // Persists sequence/sort_order only for entries whose value actually changed.
  // No toasts and no reload; callers decide that.
  const applySequenceUpdates = async (list) => {
    const stateById = new Map((schemes || []).map((s) => [String(s.id), s]));
    const changes = (Array.isArray(list) ? list : []).filter((entry) => {
      if (!entry || !entry.id || entry.id === "__new__") return false;
      const current = stateById.get(String(entry.id));
      if (!current) return true;
      const stored = Number(current.sort_order ?? current.sequence);
      return Number(entry.sequence) !== stored;
    });
    await Promise.all(
      changes.map(({ id, sequence }) => {
        const seqNum = Number(sequence);
        return updateScheme({ id, sequence: seqNum, sort_order: seqNum });
      }),
    );
    return changes.length;
  };

  const handleSaveScheme = async (rawSchemeData) => {
    const schemeData = { ...rawSchemeData };
    try {
      setIsSaving(true);
      const targetSlug = slugify(schemeData.slug_url || schemeData.slug || schemeData.title);
      // New schemes are created at 0; existing schemes keep their stored position.
      const seqVal = !isEditing
        ? 0
        : schemeData.sequence !== undefined && schemeData.sequence !== "" && schemeData.sequence !== null
          ? Number(schemeData.sequence)
          : schemeData.sort_order !== undefined && schemeData.sort_order !== "" && schemeData.sort_order !== null
            ? Number(schemeData.sort_order)
            : 0;

      const card = FN_SCHEMES({
        ...schemeData,
        slug_url: targetSlug,
        sequence: seqVal,
        sort_order: seqVal,
      });
      card.faqs = (card.faqs || []).filter(
        (f) => String(f?.question || f?.q || "").trim() || String(f?.answer || f?.a || "").trim(),
      );
      delete card.id;

      if (isEditing) {
        await updateScheme({
          id: editingSchemeId || schemeData.id,
          ...card,
          sequence: seqVal,
          sort_order: seqVal,
        });
      } else {
        await createScheme({
          ...card,
          sequence: seqVal,
          sort_order: seqVal,
        });
      }
      setActiveModal(null);
      setEditingSchemeId(null);
      toaster.success(
        SCHEMES_MESSAGES.SCHEME_SAVED_TITLE(!isEditing),
        SCHEMES_MESSAGES.SCHEME_SAVED_DESC(schemeData.title),
      );
      await loadData();
    } catch {
      toaster.error(SCHEMES_MESSAGES.SCHEME_SAVE_ERROR);
    } finally {
      setIsSaving(false);
    }
  };

  const handleQuickUpdateSequence = async (scheme, newSeq) => {
    const seqNum = Number(newSeq);
    if (isNaN(seqNum) || seqNum < 0) {
      toaster.error("Please enter a valid sequence number (0 or higher).");
      return false;
    }
    const id = scheme?.id || scheme;
    const title = scheme?.title || `Scheme #${id}`;
    try {
      setIsSaving(true);
      await updateScheme({
        id,
        sequence: seqNum,
        sort_order: seqNum,
      });
      toaster.success(
        "Sequence Updated",
        `Card sequence for "${title}" updated to #${seqNum}.`,
      );
      await loadData();
      return true;
    } catch {
      toaster.error("Failed to update scheme sequence.");
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  const handleBulkUpdateSequences = async (updatedList) => {
    if (!Array.isArray(updatedList) || updatedList.length === 0) return false;
    try {
      setIsSaving(true);
      const changedCount = await applySequenceUpdates(updatedList);
      if (changedCount === 0) {
        toaster.success("Sequences Updated", "Card order is already up to date.");
        return true;
      }
      toaster.success(
        "Sequences Updated",
        "All scheme card sequences have been updated successfully.",
      );
      await loadData();
      return true;
    } catch {
      toaster.error("Failed to update card sequences.");
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteScheme = async (id) => {
    const ok = await confirmDialog({
      title: "Delete Industry / Solution",
      message:
        SCHEMES_MESSAGES.DELETE_CONFIRM ||
        "Are you sure you want to delete this government scheme?",
      confirmText: "Delete Scheme",
      confirmVariant: "delete",
    });
    if (!ok) return;

    try {
      setIsSaving(true);
      await deleteScheme(id);
      toaster.success(
        SCHEMES_MESSAGES.SCHEME_DELETED_TITLE,
        SCHEMES_MESSAGES.SCHEME_DELETED_DESC,
      );
      await loadData();
    } catch {
      toaster.error(SCHEMES_MESSAGES.SCHEME_DELETE_ERROR);
    } finally {
      setIsSaving(false);
    }
  };

  return {
    rawSchemesPage,
    banner,
    trustStrip,
    schemesSection,
    inquiry,
    schemes,
    isLoading,
    isSaving,
    openAccordion,
    activeModal,
    activeSchemeTab,
    currentScheme,
    isEditing,
    editingSchemeId,
    activeSections,
    setOpenAccordion,
    toggleAccordion,
    setActiveModal,
    setActiveSchemeTab,
    isSectionActive,
    toggleSectionStatus,
    updateBanner,
    updateTrustStrip,
    updateSectionHeader,
    updateInquiry,
    updateSeo,
    handleOpenAddScheme,
    handleOpenEditScheme,
    handleCloseEditor,
    handleSaveScheme,
    handleQuickUpdateSequence,
    handleBulkUpdateSequences,
    handleDeleteScheme,
    loadData,
  };
};

export const [PageProvider, usePageProvider] = generateContext(useProvider);
