import { useState, useEffect, useCallback } from "react";
import generateContext from "../../utils/generate-context";
import { toaster } from "../../components/alert";
import { confirmDialog } from "../../components/confirm-modal";
import { getPage, updatePageSection } from "../../api/pages";
import { getBlogs, createBlog, updateBlog, deleteBlog } from "../../api/blogs";
import {
  BLOG_BANNER_INITIALS,
  BLOG_SECTION_INITIALS,
  BLOG_CTA_INITIALS,
  BLOG_SIDEBAR_CTA_INITIALS,
  BLOG_MESSAGES,
  FN_BLOGS,
} from "./helper";
import { slugify } from "../../hooks/use-slugify";

const useProvider = () => {
  const [rawBlogsPage, setRawBlogsPage] = useState(null);
  const [blogBanner, setBlogBanner] = useState(BLOG_BANNER_INITIALS);
  const [blogSection, setBlogSection] = useState(BLOG_SECTION_INITIALS);
  const [blogCta, setBlogCta] = useState(BLOG_CTA_INITIALS);
  const [blogSidebarCta, setBlogSidebarCta] = useState(BLOG_SIDEBAR_CTA_INITIALS);
  const [articles, setArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [openAccordion, setOpenAccordion] = useState("blog-banner");
  const [activeModal, setActiveModal] = useState(null);
  const [currentArticle, setCurrentArticle] = useState(FN_BLOGS());
  const [isNewArticle, setIsNewArticle] = useState(false);
  const [editingCardId, setEditingCardId] = useState(null);
  const [editorActiveTab, setEditorActiveTab] = useState("content");
  const [autoSyncSlug, setAutoSyncSlug] = useState(true);
  const [activeSections, setActiveSections] = useState({
    "blog-banner": true,
    "blog-cards": true,
    "blog-cta": true,
    "blog-sidebar-cta": true,
    seo: true,
  });

  const loadData = useCallback(async () => {
    try {
      setIsLoading(true);
      const [pageRes, listRes] = await Promise.all([getPage("blogs"), getBlogs()]);
      const page = pageRes?.data || null;
      const rawList = Array.isArray(listRes?.data?.data) ? listRes.data.data : [];
      // Same order the website uses: sort_order asc, then id.
      const sortedArticles = [...rawList].sort(
        (a, b) => (Number(a.sort_order) || 0) - (Number(b.sort_order) || 0) || (Number(a.id) || 0) - (Number(b.id) || 0),
      );
      setArticles(sortedArticles);

      if (page) {
        setRawBlogsPage(page);

        if (page.banner) {
          setBlogBanner({
            ...BLOG_BANNER_INITIALS,
            ...page.banner,
          });
        }

        if (page.blogs) {
          setBlogSection({
            tag_title: page.blogs.tag_title || "",
            title_dark: page.blogs.title_dark || "",
            title_light: page.blogs.title_light || "",
            desc: page.blogs.desc || "",
          });
        }

        if (page.cta) {
          setBlogCta({
            ...BLOG_CTA_INITIALS,
            ...page.cta,
          });
        }

        if (page.sidebar_cta) {
          setBlogSidebarCta({
            ...BLOG_SIDEBAR_CTA_INITIALS,
            ...page.sidebar_cta,
          });
        }

        if (page.sectionStatus) {
          setActiveSections((prev) => ({
            ...prev,
            "blog-banner": page.sectionStatus.banner !== false,
            "blog-cards": page.sectionStatus.blogs !== false,
            "blog-cta": page.sectionStatus.cta !== false,
            "blog-sidebar-cta": page.sectionStatus.sidebar_cta !== false,
          }));
        }
      }
    } catch {
      toaster.error(BLOG_MESSAGES.LOAD_ERROR);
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
      "blog-banner": "banner",
      "blog-cards": "blogs",
      "blog-cta": "cta",
      "blog-sidebar-cta": "sidebar_cta",
    };
    const serverKey = serverKeyMap[key] || key;
    try {
      await updatePageSection({ page_key: "blogs", section: "sectionStatus", data: { [serverKey]: nextState } });
      toaster.success(
        "Section Status Updated",
        BLOG_MESSAGES.SECTION_STATUS_SUCCESS(label, nextState)
      );
    } catch {
      toaster.error(BLOG_MESSAGES.SECTION_STATUS_ERROR);
    }
  };

  const updateBanner = async (values) => {
    try {
      setIsSaving(true);
      await updatePageSection({ page_key: "blogs", section: "banner", data: values });
      setBlogBanner(values);
      setActiveModal(null);
      toaster.success(
        BLOG_MESSAGES.BANNER_SUCCESS_TITLE,
        BLOG_MESSAGES.BANNER_SUCCESS_DESC
      );
      await loadData();
    } catch {
      toaster.error(BLOG_MESSAGES.BANNER_ERROR);
    } finally {
      setIsSaving(false);
    }
  };

  const updateSectionHeader = async (values) => {
    try {
      setIsSaving(true);
      const payload = {
        ...(rawBlogsPage?.blogs || {}),
        ...values,
      };
      await updatePageSection({ page_key: "blogs", section: "blogs", data: payload });
      setBlogSection(values);
      setActiveModal(null);
      toaster.success(
        BLOG_MESSAGES.HEADER_SUCCESS_TITLE,
        BLOG_MESSAGES.HEADER_SUCCESS_DESC
      );
      await loadData();
    } catch {
      toaster.error(BLOG_MESSAGES.HEADER_ERROR);
    } finally {
      setIsSaving(false);
    }
  };

  const updateCta = async (values) => {
    try {
      setIsSaving(true);
      await updatePageSection({ page_key: "blogs", section: "cta", data: values });
      setBlogCta(values);
      setActiveModal(null);
      toaster.success(
        BLOG_MESSAGES.CTA_SUCCESS_TITLE,
        BLOG_MESSAGES.CTA_SUCCESS_DESC
      );
      await loadData();
    } catch {
      toaster.error(BLOG_MESSAGES.CTA_ERROR);
    } finally {
      setIsSaving(false);
    }
  };

  const updateSidebarCta = async (values) => {
    try {
      setIsSaving(true);
      await updatePageSection({ page_key: "blogs", section: "sidebar_cta", data: values });
      setBlogSidebarCta(values);
      setActiveModal(null);
      toaster.success(
        BLOG_MESSAGES.SIDEBAR_CTA_SUCCESS_TITLE,
        BLOG_MESSAGES.SIDEBAR_CTA_SUCCESS_DESC
      );
      await loadData();
    } catch {
      toaster.error(BLOG_MESSAGES.SIDEBAR_CTA_ERROR);
    } finally {
      setIsSaving(false);
    }
  };

  const updateSeo = async (values) => {
    try {
      setIsSaving(true);
      await updatePageSection({ page_key: "blogs", section: "seo", data: values });
      setRawBlogsPage((prev) => ({
        ...(prev || {}),
        seo: values,
      }));
      toaster.success("Blog page SEO metadata updated successfully.");
      setActiveModal(null);
    } catch {
      toaster.error("Failed to update blog SEO metadata.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleCreateArticle = () => {
    setIsNewArticle(true);
    setEditingCardId(null);
    setCurrentArticle(FN_BLOGS());
    setEditorActiveTab("content");
    setAutoSyncSlug(true);
    setActiveModal("blog-editor");
  };

  const handleEditArticle = (article) => {
    setIsNewArticle(false);
    setEditingCardId(article?.id || article?.slug_url);
    setCurrentArticle(FN_BLOGS(article));
    setEditorActiveTab("content");
    setAutoSyncSlug(false);
    setActiveModal("blog-editor");
  };

  const handleCloseEditor = () => {
    setActiveModal(null);
    setEditingCardId(null);
  };

  const handleSaveArticle = async (articleData) => {
    try {
      setIsSaving(true);
      const rawTitle =
        `${articleData.title_dark || ""} ${articleData.title_light || ""
          }`.trim() ||
        articleData.title ||
        "Blog Article";
      const targetSlug = slugify(articleData.slug || rawTitle);
      // The editor keeps tags as a comma separated string; the API stores them as an array
      const { id: _draftId, ...card } = {
        ...articleData,
        slug_url: targetSlug,
        tags:
          typeof articleData.tags === "string"
            ? articleData.tags
                .split(",")
                .map((t) => t.trim())
                .filter(Boolean)
            : articleData.tags,
      };

      if (isNewArticle) {
        await createBlog(card);
      } else {
        await updateBlog({ id: editingCardId || articleData.id, ...card });
      }
      setActiveModal(null);
      setEditingCardId(null);
      toaster.success(
        BLOG_MESSAGES.ARTICLE_SAVED_TITLE(isNewArticle),
        BLOG_MESSAGES.ARTICLE_SAVED_DESC(rawTitle)
      );
      await loadData();
    } catch {
      toaster.error(BLOG_MESSAGES.ARTICLE_SAVE_ERROR);
    } finally {
      setIsSaving(false);
    }
  };

  const handleToggleArticleStatus = async (id) => {
    try {
      setIsSaving(true);
      const targetArticle = articles.find(
        (c) => String(c.id) === String(id) || c.slug_url === id
      );
      const nextStatus = targetArticle?.status === "Published" ? "Draft" : "Published";

      await updateBlog({ id: targetArticle?.id || id, status: nextStatus });
      toaster.success(
        `Article ${nextStatus}`,
        `"${targetArticle?.title_dark || targetArticle?.title || "Article"}" is now ${nextStatus === "Published" ? "Live on website" : "in Draft mode (Hidden)"
        }.`
      );
      await loadData();
    } catch {
      toaster.error("Failed to update article publish status.");
    } finally {
      setIsSaving(false);
    }
  };

  // Saves sort_order = position for every article whose stored value differs.
  const handleUpdateBlogSequences = async (orderedItems) => {
    if (!Array.isArray(orderedItems) || orderedItems.length === 0) return false;
    const stateById = new Map(articles.map((a) => [String(a.id || a._id), a]));
    const changes = orderedItems
      .map((item, idx) => ({ id: item.id, idx, article: stateById.get(String(item.id)) }))
      .filter(({ article, idx }) => article && Number(article.sort_order) !== idx);
    try {
      setIsSaving(true);
      await Promise.all(changes.map(({ id, idx }) => updateBlog({ id, sort_order: idx })));
      if (changes.length === 0) {
        toaster.success("Sequence Updated", "Card order is already up to date.");
        return true;
      }
      toaster.success("Sequence Updated", "All blog card sequences have been updated successfully.");
      await loadData();
      return true;
    } catch {
      toaster.error("Failed to update blog sequence.");
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteArticle = async (id) => {
    const ok = await confirmDialog({
      title: "Delete Blog Article",
      message:
        BLOG_MESSAGES.DELETE_CONFIRM ||
        "Are you sure you want to delete this blog article?",
      confirmText: "Delete Article",
      confirmVariant: "delete",
    });
    if (!ok) return;

    try {
      setIsSaving(true);
      await deleteBlog(id);
        toaster.success(
          BLOG_MESSAGES.ARTICLE_DELETED_TITLE,
          BLOG_MESSAGES.ARTICLE_DELETED_DESC
        );
      await loadData();
    } catch {
      toaster.error(BLOG_MESSAGES.ARTICLE_DELETE_ERROR);
    } finally {
      setIsSaving(false);
    }
  };

  return {
    rawBlogsPage,
    blogBanner,
    blogSection,
    blogCta,
    blogSidebarCta,
    articles,
    isLoading,
    isSaving,
    openAccordion,
    activeModal,
    currentArticle,
    isNewArticle,
    editorActiveTab,
    setEditorActiveTab,
    autoSyncSlug,
    setAutoSyncSlug,
    toggleAccordion,
    setActiveModal,
    isSectionActive,
    toggleSectionStatus,
    updateBanner,
    updateSectionHeader,
    updateCta,
    updateSidebarCta,
    updateSeo,
    handleCreateArticle,
    handleEditArticle,
    handleCloseEditor,
    handleSaveArticle,
    handleToggleArticleStatus,
    handleUpdateBlogSequences,
    handleDeleteArticle,
    loadData,
  };
};

export const [PageProvider, usePageProvider] = generateContext(useProvider);
