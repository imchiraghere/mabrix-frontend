import React, { useState, useEffect, useCallback, useMemo } from "react";
import { useRouter } from "next/router";
import {
  HouseIcon,
  InfoIcon,
  PhoneIcon,
  FileTextIcon,
  SunIcon,
  ShieldCheckIcon,
  BriefcaseIcon,
  CameraIcon,
  StarIcon,
  CircleQuestionMarkIcon,
  PlusIcon,
  SearchIcon,
  EyeIcon,
  SquarePenIcon,
  Trash2Icon,
  ExternalLinkIcon,
  RefreshCwIcon,
} from "@animateicons/react/lucide";
import { FiGrid, FiList, FiFileText, FiGlobe, FiCheckCircle, FiEyeOff, FiRotateCcw } from "react-icons/fi";
import {
  getPage,
  updatePage,
  getCustomPages,
  getTrashedCustomPages,
  saveCustomPage,
  restoreCustomPage,
  deleteCustomPage,
} from "../../api/pages";
import { showToast } from "../../utils/toast";
import { TOAST_TYPE } from "../../utils/constant";
import { useConfirmModal } from "../../components/confirm-modal";
import cx from "../../utils/tailwind-merge";
import ModalEditLegal from "../settings/components/modal-edit-legal";
import { LEGAL_PAGES, getInitialLegalPage, toLegalPayload } from "../settings/helper";
import PagePreviewModal from "./components/page-preview-modal";
import AddPageModal from "./components/add-page-modal";

const CORE_PAGES = [
  {
    id: "core-home",
    pageKey: "home",
    title: "Home Page",
    livePath: "/",
    adminPath: "/admin/home",
    type: "core",
    icon: HouseIcon,
    description: "Hero banner, marquee, about, services, portfolio, testimonials, and blogs.",
  },
  {
    id: "core-about",
    pageKey: "about",
    title: "About Us",
    livePath: "/about-us",
    adminPath: "/admin/about-us",
    type: "core",
    icon: InfoIcon,
    description: "Company overview, vision & mission, leadership, awards, and FAQs.",
  },
  {
    id: "core-contact",
    pageKey: "contact",
    title: "Contact Us",
    livePath: "/contact-us",
    adminPath: "/admin/contact-us",
    type: "core",
    icon: PhoneIcon,
    description: "Contact info, highlights, inquiry form settings, and map location.",
  },
  {
    id: "core-services",
    pageKey: "products",
    title: "Products & Services",
    livePath: "/products",
    adminPath: "/admin/products",
    type: "core",
    icon: SunIcon,
    description: "Service catalog, categories, technical specs, and dynamic slug pages.",
  },
  {
    id: "core-schemes",
    pageKey: "schemes",
    title: "Industries",
    livePath: "/schemes",
    adminPath: "/admin/schemes",
    type: "core",
    icon: ShieldCheckIcon,
    description: "Industry verticals and tailored solution detail pages.",
  },
  {
    id: "core-portfolio",
    pageKey: "portfolios",
    title: "Portfolio / Case Studies",
    livePath: "/portfolio",
    adminPath: "/admin/portfolio",
    type: "core",
    icon: BriefcaseIcon,
    description: "Showcased projects, client results, and case study cards.",
  },
  {
    id: "core-moments",
    pageKey: "capturing_moments",
    title: "Capturing Moments",
    livePath: "/capturing-moments",
    adminPath: "/admin/capturing-moments",
    type: "core",
    icon: CameraIcon,
    description: "Photo gallery, videos, and behind-the-scenes media.",
  },
  {
    id: "core-testimonials",
    pageKey: "testimonials",
    title: "Customer Reviews",
    livePath: "/testimonials",
    adminPath: "/admin/testimonials",
    type: "core",
    icon: StarIcon,
    description: "Client testimonials, star ratings, and feedback.",
  },
  {
    id: "core-blogs",
    pageKey: "blogs",
    title: "Blogs & Articles",
    livePath: "/blogs",
    adminPath: "/admin/blogs",
    type: "core",
    icon: FileTextIcon,
    description: "Editorial blog listing, rich article editor, and SEO slugs.",
  },
  {
    id: "core-faqs",
    pageKey: "faqs",
    title: "FAQs",
    livePath: "/faqs",
    adminPath: "/admin/faqs",
    type: "core",
    icon: CircleQuestionMarkIcon,
    description: "Frequently asked questions banner and Q&A knowledge base.",
  },
  {
    id: "core-career",
    pageKey: "career",
    title: "Careers",
    livePath: "/career",
    adminPath: "/admin/career",
    type: "core",
    icon: BriefcaseIcon,
    description: "Work culture, team gallery, open positions, and hiring process.",
  },
  {
    id: "legal-privacy",
    pageKey: "privacy-policy",
    title: "Privacy Policy",
    livePath: "/privacy-policy",
    type: "legal",
    icon: ShieldCheckIcon,
    description: "Legal privacy policy document and SEO settings.",
  },
  {
    id: "legal-terms",
    pageKey: "terms-services",
    title: "Terms of Services",
    livePath: "/terms-of-services",
    type: "legal",
    icon: FileTextIcon,
    description: "Terms & conditions document and SEO settings.",
  },
];

const formatDate = (value) => {
  if (!value) return "—";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export default function AllPages() {
  const router = useRouter();
  const { confirm } = useConfirmModal();

  const [coreMeta, setCoreMeta] = useState({});
  const [customPages, setCustomPages] = useState([]);
  const [trashedPages, setTrashedPages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all"); // all | core | custom | legal | published | hidden
  const [viewMode, setViewMode] = useState("table"); // table | grid

  const [previewPage, setPreviewPage] = useState(null);
  const [editingModal, setEditingModal] = useState(null); // { kind: 'legal'|'custom', config, doc, slug, title }
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const loadAllPages = useCallback(async () => {
    setIsLoading(true);
    try {
      const [customRes, trashRes, ...coreResults] = await Promise.allSettled([
        getCustomPages(),
        getTrashedCustomPages(),
        ...CORE_PAGES.map((p) => getPage(p.pageKey)),
      ]);

      if (customRes.status === "fulfilled") {
        setCustomPages(Array.isArray(customRes.value?.data) ? customRes.value.data : []);
      }

      if (trashRes.status === "fulfilled") {
        setTrashedPages(Array.isArray(trashRes.value?.data) ? trashRes.value.data : []);
      }

      const nextMeta = {};
      CORE_PAGES.forEach((p, idx) => {
        const res = coreResults[idx];
        if (res.status === "fulfilled") {
          nextMeta[p.pageKey] = res.value?.data || null;
        }
      });
      setCoreMeta(nextMeta);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAllPages();
  }, [loadAllPages]);

  const allItems = useMemo(() => {
    const coreItems = CORE_PAGES.map((p) => {
      const meta = coreMeta[p.pageKey];
      const isTrashed = meta?.sectionStatus?.trashed === true;
      return {
        ...p,
        isTrashed,
        isVisible: !isTrashed && meta?.is_visible !== false && meta?.sectionStatus?.page !== false,
        updatedAt: meta?.updated_at || null,
        raw: meta || {},
      };
    });

    const customItems = customPages.map((cp) => ({
      id: `custom-${cp.slug}`,
      pageKey: cp.slug,
      slug: cp.slug,
      title: cp.title || cp.slug,
      livePath: `/${cp.slug}`,
      type: "custom",
      isTrashed: false,
      icon: FileTextIcon,
      description: cp.seo?.metaDescription || `Custom dynamic page at /${cp.slug}`,
      isVisible: cp.is_visible !== false,
      updatedAt: cp.updated_at || null,
      raw: cp,
    }));

    return [...coreItems, ...customItems];
  }, [coreMeta, customPages]);

  const activeItems = useMemo(
    () => allItems.filter((item) => !item.isTrashed),
    [allItems]
  );

  const trashedItems = useMemo(() => {
    const trashedCore = allItems
      .filter((item) => item.isTrashed)
      .map((item) => ({ ...item, id: `trash-${item.id}` }));

    const trashedCustom = trashedPages.map((cp) => ({
      id: `trash-${cp.slug}`,
      pageKey: cp.slug,
      slug: cp.slug,
      title: cp.title || cp.slug,
      livePath: `/${cp.slug}`,
      type: "custom",
      isTrashed: true,
      icon: FileTextIcon,
      description: cp.seo?.metaDescription || `Trashed custom page (/${cp.slug})`,
      isVisible: false,
      updatedAt: cp.deleted_at || cp.updated_at || null,
      raw: cp,
    }));

    return [...trashedCore, ...trashedCustom];
  }, [allItems, trashedPages]);

  const stats = useMemo(() => {
    const total = activeItems.length;
    const core = activeItems.filter((i) => i.type === "core" || i.type === "legal").length;
    const custom = activeItems.filter((i) => i.type === "custom").length;
    const published = activeItems.filter((i) => i.isVisible).length;
    const hidden = total - published;
    const trash = trashedItems.length;
    return { total, core, custom, published, hidden, trash };
  }, [activeItems, trashedItems]);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    const source = filter === "trash" ? trashedItems : activeItems;
    return source.filter((item) => {
      if (filter === "core" && item.type !== "core") return false;
      if (filter === "legal" && item.type !== "legal") return false;
      if (filter === "custom" && item.type !== "custom") return false;
      if (filter === "published" && !item.isVisible) return false;
      if (filter === "hidden" && item.isVisible) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.livePath.toLowerCase().includes(q) ||
        (item.description || "").toLowerCase().includes(q)
      );
    });
  }, [activeItems, trashedItems, search, filter]);

  const handleEditPage = (item) => {
    if (item.type === "core" && item.adminPath) {
      router.push(item.adminPath);
      return;
    }

    if (item.type === "legal") {
      const config = LEGAL_PAGES[item.pageKey] || {
        pageKey: item.pageKey,
        path: item.livePath,
        label: item.title,
        subtitle: item.description,
      };
      setEditingModal({
        kind: "legal",
        pageKey: item.pageKey,
        config,
        doc: getInitialLegalPage(item.raw || {}),
      });
      return;
    }

    if (item.type === "custom") {
      setEditingModal({
        kind: "custom",
        slug: item.slug,
        title: item.title,
        config: {
          pageKey: item.slug,
          path: `/${item.slug}`,
          label: item.title,
          subtitle: `Banner, section heading, rich content, and SEO for /${item.slug}.`,
        },
        doc: getInitialLegalPage(item.raw || {}),
      });
    }
  };

  const handleSaveInlineModal = async (form) => {
    if (!editingModal) return false;
    setIsSaving(true);
    try {
      if (editingModal.kind === "legal") {
        await updatePage({
          page_key: editingModal.pageKey,
          ...toLegalPayload(form),
        });
        showToast({
          title: "Page Updated",
          message: `${editingModal.config.label} saved successfully.`,
          type: TOAST_TYPE.SUCCESS,
        });
      } else {
        await saveCustomPage({
          slug: editingModal.slug,
          title: editingModal.title,
          ...toLegalPayload(form),
        });
        showToast({
          title: "Custom Page Saved",
          message: `Page /${editingModal.slug} updated successfully.`,
          type: TOAST_TYPE.SUCCESS,
        });
      }
      setEditingModal(null);
      await loadAllPages();
      return true;
    } catch (err) {
      showToast({
        title: "Save Failed",
        message: err?.response?.data?.error || "Could not save page changes.",
        type: TOAST_TYPE.ERROR,
      });
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  const handleCreateCustomPage = async ({ title, slug }) => {
    setIsSaving(true);
    try {
      const exists = allItems.some((i) => i.livePath === `/${slug}`);
      if (exists) {
        showToast({
          title: "Slug Already Exists",
          message: `A page at /${slug} already exists. Please choose another slug.`,
          type: TOAST_TYPE.ERROR,
        });
        return false;
      }

      const initialDoc = getInitialLegalPage({ title });
      await saveCustomPage({
        slug,
        title,
        ...toLegalPayload(initialDoc),
      });
      showToast({
        title: "Page Created",
        message: `/${slug} created. You can now edit its full content.`,
        type: TOAST_TYPE.SUCCESS,
      });
      setIsAddModalOpen(false);
      await loadAllPages();
      setEditingModal({
        kind: "custom",
        slug,
        title,
        config: {
          pageKey: slug,
          path: `/${slug}`,
          label: title,
          subtitle: `Banner, section heading, rich content, and SEO for /${slug}.`,
        },
        doc: initialDoc,
      });
      return true;
    } catch (err) {
      showToast({
        title: "Create Failed",
        message: err?.response?.data?.error || "Could not create custom page.",
        type: TOAST_TYPE.ERROR,
      });
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteCustomPage = async (item) => {
    const isCustom = item.type === "custom";
    const ok = await confirm({
      title: `Move "${item.title}" to Trash?`,
      message: isCustom
        ? `/${item.slug} will be moved to Trash. You can restore it anytime from the Trash tab.`
        : `"${item.title}" (${item.livePath}) will be hidden and moved to Trash. You can restore it anytime from the Trash tab.`,
      confirmText: "Move to Trash",
      variant: "danger",
    });
    if (!ok) return;

    try {
      setIsSaving(true);
      if (isCustom) {
        await deleteCustomPage(item.slug, { permanent: false });
      } else {
        await updatePage({
          page_key: item.pageKey,
          sectionStatus: {
            ...(item.raw?.sectionStatus || {}),
            trashed: true,
            page: false,
          },
        });
      }
      showToast({
        title: "Moved to Trash",
        message: `${item.title} moved to Trash. You can restore it anytime.`,
        type: TOAST_TYPE.INFO,
      });
      await loadAllPages();
    } catch (err) {
      showToast({
        title: "Delete Failed",
        message: err?.response?.data?.error || "Could not move page to Trash.",
        type: TOAST_TYPE.ERROR,
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleRestoreCustomPage = async (item) => {
    try {
      setIsSaving(true);
      if (item.type === "custom") {
        await restoreCustomPage(item.slug);
      } else {
        await updatePage({
          page_key: item.pageKey,
          sectionStatus: {
            ...(item.raw?.sectionStatus || {}),
            trashed: false,
            page: true,
          },
        });
      }
      showToast({
        title: "Page Restored",
        message: `${item.title} has been restored from Trash.`,
        type: TOAST_TYPE.SUCCESS,
      });
      await loadAllPages();
    } catch (err) {
      showToast({
        title: "Restore Failed",
        message: err?.response?.data?.error || "Could not restore page.",
        type: TOAST_TYPE.ERROR,
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handlePermanentDeletePage = async (item) => {
    const ok = await confirm({
      title: `Permanently delete "${item.title}"?`,
      message: `This will permanently remove /${item.slug} from the database. This action cannot be undone.`,
      confirmText: "Delete Permanently",
      variant: "danger",
    });
    if (!ok) return;

    try {
      setIsSaving(true);
      await deleteCustomPage(item.slug, { permanent: true });
      showToast({
        title: "Permanently Deleted",
        message: `/${item.slug} was permanently deleted.`,
        type: TOAST_TYPE.SUCCESS,
      });
      await loadAllPages();
    } catch (err) {
      showToast({
        title: "Delete Failed",
        message: err?.response?.data?.error || "Could not permanently delete page.",
        type: TOAST_TYPE.ERROR,
      });
    } finally {
      setIsSaving(false);
    }
  };

  const filterTabs = [
    { id: "all", label: "All", count: stats.total },
    { id: "core", label: "Core Pages", count: activeItems.filter((i) => i.type === "core").length },
    { id: "legal", label: "Legal", count: activeItems.filter((i) => i.type === "legal").length },
    { id: "custom", label: "Custom Pages", count: stats.custom },
    { id: "published", label: "Published", count: stats.published },
    { id: "hidden", label: "Hidden", count: stats.hidden },
    { id: "trash", label: "Trash", count: stats.trash },
  ];

  return (
    <div className="space-y-5">
      {/* WordPress-style Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-[var(--text-1)] tracking-tight">
            Pages
          </h1>
          <p className="text-xs sm:text-sm text-[var(--text-2)] mt-0.5">
            Manage all website pages, preview live layouts across devices, and edit or create new pages.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={loadAllPages}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border border-[var(--border)] bg-[var(--panel)] text-[var(--text-1)] hover:bg-[var(--panel-2)] transition-colors cursor-pointer"
            title="Refresh page list"
          >
            <RefreshCwIcon size={14} />
            <span className="hidden sm:inline">Refresh</span>
          </button>

          <button
            type="button"
            onClick={() => setIsAddModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-[#f97316] via-[#f59e0b] to-[#ffbe18] text-white shadow-md shadow-orange-500/20 hover:opacity-95 transition-opacity cursor-pointer"
          >
            <PlusIcon size={15} />
            <span>Add New Page</span>
          </button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: "Total Pages", value: stats.total, icon: FiFileText, color: "text-blue-500 bg-blue-500/10" },
          { label: "Published Live", value: stats.published, icon: FiCheckCircle, color: "text-emerald-500 bg-emerald-500/10" },
          { label: "Core & Legal", value: stats.core, icon: FiGlobe, color: "text-amber-500 bg-amber-500/10" },
          { label: "Custom Pages", value: stats.custom, icon: FiEyeOff, color: "text-purple-500 bg-purple-500/10" },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="rounded-2xl bg-[var(--panel)] border border-[var(--border)] p-4 flex items-center justify-between shadow-xs"
            >
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-2)] block">
                  {stat.label}
                </span>
                <span className="text-2xl font-extrabold text-[var(--text-1)] mt-1 block">
                  {isLoading ? "—" : stat.value}
                </span>
              </div>
              <div className={cx("w-10 h-10 rounded-xl flex items-center justify-center", stat.color)}>
                <Icon size={20} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Toolbar: Filter tabs + Search + View Switch */}
      <div className="rounded-2xl bg-[var(--panel)] border border-[var(--border)] overflow-hidden shadow-xs">
        <div className="p-3 sm:p-4 border-b border-[var(--border)] flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Status / Type tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
            {filterTabs.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={cx(
                    "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer",
                    active
                      ? "bg-[#0e133e] text-white dark:bg-amber-500 dark:text-slate-950"
                      : "text-[var(--text-2)] hover:bg-[var(--panel-2)] hover:text-[var(--text-1)]"
                  )}
                >
                  <span>{tab.label}</span>
                  <span
                    className={cx(
                      "px-1.5 py-0.5 rounded-md text-[10px]",
                      active
                        ? "bg-white/20 text-white dark:bg-black/20 dark:text-slate-950"
                        : "bg-slate-200/70 dark:bg-slate-800 text-[var(--text-2)]"
                    )}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search & View toggle */}
          <div className="flex items-center gap-2">
            <div className="relative flex-1 sm:w-64">
              <SearchIcon
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search pages or /slug..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-[var(--input-border)] bg-[var(--input-bg)] text-[var(--input-text)] text-xs focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="flex items-center bg-[var(--panel-2)] p-1 rounded-xl border border-[var(--border)]">
              <button
                type="button"
                onClick={() => setViewMode("table")}
                className={cx(
                  "p-1.5 rounded-lg transition-colors cursor-pointer",
                  viewMode === "table"
                    ? "bg-[var(--panel)] text-amber-500 shadow-xs"
                    : "text-[var(--text-2)] hover:text-[var(--text-1)]"
                )}
                title="Table view"
              >
                <FiList size={15} />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={cx(
                  "p-1.5 rounded-lg transition-colors cursor-pointer",
                  viewMode === "grid"
                    ? "bg-[var(--panel)] text-amber-500 shadow-xs"
                    : "text-[var(--text-2)] hover:text-[var(--text-1)]"
                )}
                title="Grid view"
              >
                <FiGrid size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        {isLoading ? (
          <div className="p-10 text-center text-sm font-semibold text-[var(--text-2)]">
            Loading all website pages...
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="p-10 text-center">
            <p className="text-sm font-bold text-[var(--text-1)]">No pages match your filter.</p>
            <p className="text-xs text-[var(--text-2)] mt-1">
              Try clearing your search or click &ldquo;Add New Page&rdquo; to create one.
            </p>
          </div>
        ) : viewMode === "table" ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[var(--panel-2)] border-b border-[var(--border)] text-[11px] font-bold uppercase tracking-wider text-[var(--text-2)]">
                  <th className="py-3 px-4">Page Title</th>
                  <th className="py-3 px-4 hidden md:table-cell">URL Slug</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 hidden lg:table-cell">Last Updated</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-soft)]">
                {filteredItems.map((item) => {
                  const Icon = item.icon || FileTextIcon;
                  return (
                    <tr
                      key={item.id}
                      className="group hover:bg-slate-50/80 dark:hover:bg-slate-800/30 transition-colors"
                    >
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3 min-w-[200px]">
                          <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
                            <Icon size={17} />
                          </div>
                          <div className="min-w-0">
                            <button
                              type="button"
                              onClick={() => handleEditPage(item)}
                              className="text-sm font-bold text-[var(--text-1)] hover:text-amber-500 transition-colors text-left block truncate cursor-pointer"
                            >
                              {item.title}
                            </button>
                            <span className="text-[11px] text-[var(--text-2)] truncate block max-w-[300px]">
                              {item.description}
                            </span>
                          </div>
                        </div>
                      </td>

                      <td className="py-3.5 px-4 hidden md:table-cell">
                        <a
                          href={item.livePath}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                        >
                          <span>{item.livePath}</span>
                          <ExternalLinkIcon size={11} />
                        </a>
                      </td>

                      <td className="py-3.5 px-4">
                        <span
                          className={cx(
                            "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider",
                            item.isVisible
                              ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                              : "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                          )}
                        >
                          <span
                            className={cx(
                              "w-1.5 h-1.5 rounded-full",
                              item.isVisible ? "bg-emerald-500" : "bg-amber-500"
                            )}
                          />
                          {item.isVisible ? "Published" : "Hidden"}
                        </span>
                      </td>

                      <td className="py-3.5 px-4 hidden lg:table-cell text-xs font-medium text-[var(--text-2)]">
                        {formatDate(item.updatedAt)}
                      </td>

                      <td className="py-3.5 px-4 text-right">
                        {item.isTrashed ? (
                          <div className="inline-flex items-center justify-end gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleRestoreCustomPage(item)}
                              disabled={isSaving}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-emerald-500 hover:bg-emerald-600 text-white shadow-xs transition-colors cursor-pointer disabled:opacity-60"
                              title="Restore page from Trash"
                            >
                              <FiRotateCcw size={13} />
                              <span>Restore</span>
                            </button>
                            {item.type === "custom" && (
                              <button
                                type="button"
                                onClick={() => handlePermanentDeletePage(item)}
                                disabled={isSaving}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-rose-500 hover:bg-rose-600 text-white shadow-xs transition-colors cursor-pointer disabled:opacity-60"
                                title="Delete permanently"
                              >
                                <Trash2Icon size={13} />
                                <span className="hidden xl:inline">Delete Forever</span>
                              </button>
                            )}
                          </div>
                        ) : (
                          <div className="inline-flex items-center justify-end gap-1.5">
                            <button
                              type="button"
                              onClick={() => setPreviewPage(item)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold border border-[var(--border)] bg-[var(--panel)] text-[var(--text-1)] hover:border-amber-400 hover:text-amber-500 transition-colors cursor-pointer"
                              title="Preview live page"
                            >
                              <EyeIcon size={13} />
                              <span className="hidden xl:inline">Preview</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => handleEditPage(item)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-gradient-to-r from-[#f97316] via-[#f59e0b] to-[#ffbe18] text-white shadow-xs hover:opacity-95 transition-opacity cursor-pointer"
                              title="Edit page"
                            >
                              <SquarePenIcon size={13} />
                              <span>Edit</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => handleDeleteCustomPage(item)}
                              className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer"
                              title="Move to Trash"
                            >
                              <Trash2Icon size={14} />
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredItems.map((item) => {
              const Icon = item.icon || FileTextIcon;
              return (
                <div
                  key={item.id}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--panel)] p-4 flex flex-col gap-3 hover:border-amber-400/60 transition-colors shadow-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
                        <Icon size={18} />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm font-bold text-[var(--text-1)] truncate">
                          {item.title}
                        </h3>
                        <a
                          href={item.livePath}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[11px] font-mono text-blue-500 hover:underline truncate block"
                        >
                          {item.livePath}
                        </a>
                      </div>
                    </div>

                    <span
                      className={cx(
                        "shrink-0 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider",
                        item.isVisible
                          ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                          : "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                      )}
                    >
                      {item.isVisible ? "Live" : "Hidden"}
                    </span>
                  </div>

                  <p className="text-xs text-[var(--text-2)] line-clamp-2 flex-1">
                    {item.description}
                  </p>

                  <div className="flex items-center justify-between pt-2 border-t border-[var(--border-soft)] gap-2">
                    <span className="text-[10px] font-semibold text-[var(--text-3)]">
                      {item.type === "core" ? "Core CMS" : item.type === "legal" ? "Legal" : "Custom"} •{" "}
                      {formatDate(item.updatedAt)}
                    </span>

                    {item.isTrashed ? (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleRestoreCustomPage(item)}
                          disabled={isSaving}
                          className="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-emerald-500 hover:bg-emerald-600 text-white cursor-pointer flex items-center gap-1"
                        >
                          <FiRotateCcw size={12} />
                          Restore
                        </button>
                        {item.type === "custom" && (
                          <button
                            type="button"
                            onClick={() => handlePermanentDeletePage(item)}
                            disabled={isSaving}
                            className="w-7 h-7 rounded-lg flex items-center justify-center bg-rose-500 hover:bg-rose-600 text-white cursor-pointer"
                            title="Delete permanently"
                          >
                            <Trash2Icon size={13} />
                          </button>
                        )}
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setPreviewPage(item)}
                          className="px-2.5 py-1.5 rounded-lg text-xs font-bold border border-[var(--border)] text-[var(--text-1)] hover:border-amber-400 hover:text-amber-500 cursor-pointer flex items-center gap-1"
                        >
                          <EyeIcon size={13} />
                          Preview
                        </button>
                        <button
                          type="button"
                          onClick={() => handleEditPage(item)}
                          className="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-gradient-to-r from-[#f97316] via-[#f59e0b] to-[#ffbe18] text-white cursor-pointer flex items-center gap-1"
                        >
                          <SquarePenIcon size={13} />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteCustomPage(item)}
                          className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 cursor-pointer"
                          title="Move to Trash"
                        >
                          <Trash2Icon size={13} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Responsive Live Preview Modal */}
      {previewPage && (
        <PagePreviewModal
          page={previewPage}
          onClose={() => setPreviewPage(null)}
          onEdit={handleEditPage}
        />
      )}

      {/* Add New Custom Page Modal */}
      <AddPageModal
        isOpen={isAddModalOpen}
        isSaving={isSaving}
        onClose={() => setIsAddModalOpen(false)}
        onCreate={handleCreateCustomPage}
      />

      {/* Inline Full Editor for Legal & Custom Pages */}
      {editingModal && (
        <ModalEditLegal
          config={editingModal.config}
          doc={editingModal.doc}
          isSaving={isSaving}
          onSave={handleSaveInlineModal}
          onClose={() => setEditingModal(null)}
        />
      )}
    </div>
  );
}
