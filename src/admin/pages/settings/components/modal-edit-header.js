import { useState, useEffect, useMemo } from "react";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
  arrayMove,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";
import { FiMove } from "react-icons/fi";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import Input from "../../../components/input";
import ToggleSwitch from "../../../components/toggle";
import Select from "../../../components/select";
import MediaCardUploader from "../../../components/media-card-uploader";
import RenderImage from "../../../components/render-image";
import { IconSelector } from "../../../components/icon-selector";
import { useConfirmModal } from "../../../components/confirm-modal";
import {
  getBlankHeaderPage,
  getBlankSubcategory,
  getInitialHeader,
  groupSubcategories,
  LOGO_DISPLAY_MODE_OPTIONS,
  MEGA_MENU_SAMPLE_SUBCATEGORIES,
  SUBMENU_LAYOUT_OPTIONS,
} from "../helper";
import {
  SaveIcon,
  SparklesIcon,
  PlusIcon,
  Trash2Icon,
  LayersIcon,
  ChevronDownIcon,
  ChevronUpIcon,
} from "@animateicons/react/lucide";

function SortableNavRow({ id, children }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 40 : undefined,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={
        isDragging
          ? "bg-white dark:bg-[#131943] border border-amber-500 shadow-2xl rounded-2xl p-3.5 space-y-3 ring-2 ring-amber-500/30"
          : "bg-slate-50 dark:bg-[#0c102c] border border-slate-200 dark:border-slate-800 rounded-2xl p-3.5 space-y-3 transition-colors"
      }
    >
      {children({ attributes, listeners, isDragging })}
    </div>
  );
}

export default function ModalEditHeader({ isOpen, data, logo = "", onSave, onClose }) {
  const { confirm } = useConfirmModal();

  const [header, setHeader] = useState(() => getInitialHeader(data));
  const [headerLogo, setHeaderLogo] = useState(logo || "");

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const pageIds = useMemo(
    () => (header.pages || []).map((p, i) => String(p.id || `nav-item-${i}`)),
    [header.pages]
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    setHeader((prev) => {
      const ids = (prev.pages || []).map((p, i) => String(p.id || `nav-item-${i}`));
      const oldIndex = ids.indexOf(String(active.id));
      const newIndex = ids.indexOf(String(over.id));
      if (oldIndex === -1 || newIndex === -1) return prev;
      return { ...prev, pages: arrayMove(prev.pages, oldIndex, newIndex) };
    });
  };

  useEffect(() => {
    if (isOpen && data) {
      setHeader(getInitialHeader(data));
      setHeaderLogo(logo || "");
    }
  }, [isOpen, data, logo]);

  const [expandedPageId, setExpandedPageId] = useState(null);

  const handleHeaderField = (field, value) => {
    setHeader((prev) => ({ ...prev, [field]: value }));
  };

  const handlePageField = (pageIdx, field, value) => {
    setHeader((prev) => {
      const updatedPages = [...prev.pages];
      updatedPages[pageIdx] = {
        ...updatedPages[pageIdx],
        [field]: value,
      };
      return { ...prev, pages: updatedPages };
    });
  };

  const handleToggleSubcategory = (pageIdx) => {
    setHeader((prev) => {
      const updatedPages = [...prev.pages];
      const current = updatedPages[pageIdx];
      const nextState = !current.has_subcategory;
      updatedPages[pageIdx] = {
        ...current,
        has_subcategory: nextState,
        isDropdown: nextState,
        subcategories:
          nextState && (!current.subcategories || current.subcategories.length === 0)
            ? [getBlankSubcategory()]
            : current.subcategories || [],
      };
      return { ...prev, pages: updatedPages };
    });
    setExpandedPageId(header.pages[pageIdx]?.id || pageIdx);
  };

  const handleAddPage = () => {
    const newPage = getBlankHeaderPage();
    setHeader((prev) => ({
      ...prev,
      pages: [...prev.pages, newPage],
    }));
    setExpandedPageId(newPage.id);
  };

  const handleDeletePage = async (pageIdx, pageTitle) => {
    const ok = await confirm({
      title: "Remove Navigation Page",
      message: `Are you sure you want to remove page "${pageTitle || `#${pageIdx + 1}`}" from website header?`,
      confirmText: "Remove Page",
      confirmVariant: "delete",
    });
    if (ok) {
      setHeader((prev) => ({
        ...prev,
        pages: prev.pages.filter((_, idx) => idx !== pageIdx),
      }));
    }
  };

  const handleAddSubcategory = (pageIdx, groupName = "") => {
    const newSub = getBlankSubcategory(groupName);
    setHeader((prev) => {
      const updatedPages = [...prev.pages];
      const curPage = updatedPages[pageIdx];
      const nextSubs = [...(curPage.subcategories || []), newSub];
      updatedPages[pageIdx] = {
        ...curPage,
        subcategories: nextSubs,
        items: nextSubs,
      };
      return { ...prev, pages: updatedPages };
    });
  };

  const handleAddGroup = (pageIdx) => {
    const newGroupName = `New Group ${
      groupSubcategories(header.pages[pageIdx]?.subcategories || []).length + 1
    }`;
    handleAddSubcategory(pageIdx, newGroupName);
  };

  const handleRenameGroup = (pageIdx, oldName, newName) => {
    setHeader((prev) => {
      const updatedPages = [...prev.pages];
      const curPage = updatedPages[pageIdx];
      const updatedSubs = (curPage.subcategories || []).map((sub) => {
        const currentGroup = String(sub?.group || "").trim() || "Services";
        return currentGroup === oldName ? { ...sub, group: newName } : sub;
      });
      updatedPages[pageIdx] = {
        ...curPage,
        subcategories: updatedSubs,
        items: updatedSubs,
      };
      return { ...prev, pages: updatedPages };
    });
  };

  const handleDeleteGroup = async (pageIdx, groupName) => {
    const ok = await confirm({
      title: "Remove Submenu Group",
      message: `Remove group "${groupName}" and all links inside it?`,
      confirmText: "Remove Group",
      confirmVariant: "delete",
    });
    if (!ok) return;
    setHeader((prev) => {
      const updatedPages = [...prev.pages];
      const curPage = updatedPages[pageIdx];
      const updatedSubs = (curPage.subcategories || []).filter(
        (sub) => (String(sub?.group || "").trim() || "Services") !== groupName
      );
      updatedPages[pageIdx] = {
        ...curPage,
        subcategories: updatedSubs,
        items: updatedSubs,
      };
      return { ...prev, pages: updatedPages };
    });
  };

  const handleLoadSampleGroups = (pageIdx) => {
    setHeader((prev) => {
      const updatedPages = [...prev.pages];
      const curPage = updatedPages[pageIdx];
      const seeded = MEGA_MENU_SAMPLE_SUBCATEGORIES.map((s) => ({ ...s }));
      updatedPages[pageIdx] = {
        ...curPage,
        submenu_layout: "mega",
        submenu_footer_text:
          curPage.submenu_footer_text ||
          "13 disciplines tailored for growing organizations",
        submenu_footer_cta_text:
          curPage.submenu_footer_cta_text || "View all services",
        submenu_footer_cta_url:
          curPage.submenu_footer_cta_url || curPage.url || "/products",
        subcategories: seeded,
        items: seeded,
      };
      return { ...prev, pages: updatedPages };
    });
  };

  const handleSubcategoryField = (pageIdx, subIdx, field, value) => {
    setHeader((prev) => {
      const updatedPages = [...prev.pages];
      const curPage = updatedPages[pageIdx];
      const updatedSubs = [...(curPage.subcategories || [])];
      updatedSubs[subIdx] = {
        ...updatedSubs[subIdx],
        [field]: value,
      };
      updatedPages[pageIdx] = {
        ...curPage,
        subcategories: updatedSubs,
        items: updatedSubs,
      };
      return { ...prev, pages: updatedPages };
    });
  };

  const handleDeleteSubcategory = async (pageIdx, subIdx, subTitle) => {
    const ok = await confirm({
      title: "Remove Subcategory",
      message: `Are you sure you want to remove subcategory "${subTitle || `#${subIdx + 1}`}"?`,
      confirmText: "Remove Subcategory",
      confirmVariant: "delete",
    });
    if (ok) {
      setHeader((prev) => {
        const updatedPages = [...prev.pages];
        const curPage = updatedPages[pageIdx];
        const updatedSubs = curPage.subcategories.filter((_, idx) => idx !== subIdx);
        updatedPages[pageIdx] = {
          ...curPage,
          subcategories: updatedSubs,
          items: updatedSubs,
        };
        return { ...prev, pages: updatedPages };
      });
    }
  };

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    onSave(header, headerLogo);
  };

  const logoMode = header.logo_display_mode || "both";
  const logoHeight = Math.min(120, Math.max(24, Number(header.logo_height) || 64));
  const showLogoImage = logoMode !== "text" && Boolean(headerLogo);
  const showLogoText =
    logoMode !== "image" && Boolean(header.logo_title || header.logo_desc);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Edit Website Header & Dynamic Navigation Menu"
      subtitle="Configure brand logo, title, helpline contacts, CTA quote button, and dynamic page navigation with nested subcategories."
      icon={SparklesIcon}
      placement="drawer"
      maxWidth="max-w-4xl"
      footer={
        <>
          <Button variant="outline" size="md" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="primary"
            size="md"
            leftIcon={<SaveIcon size={16} />}
            onClick={handleSubmit}
          >
            Save Header & Navigation
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Brand identity & Logo customization section */}
        <Modal.Section
          title="Brand Identity & Header Logo"
          description="Customize header logo image, display mode (Image + Text, Image Only, or Text Only), logo height, and brand text shown in the navbar."
        >
          <div className="space-y-4">
            {/* Display Mode & Logo Height */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
              <Select
                label="Logo Display Mode"
                value={logoMode}
                onChange={(val) => handleHeaderField("logo_display_mode", val)}
                options={LOGO_DISPLAY_MODE_OPTIONS}
                searchable={false}
              />

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Logo Height
                  </label>
                  <span className="text-[11px] font-mono font-bold text-amber-600 dark:text-amber-400">
                    {logoHeight}px
                  </span>
                </div>
                <div className="flex items-center gap-3 h-[42px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60">
                  <input
                    type="range"
                    min={24}
                    max={120}
                    step={2}
                    value={logoHeight}
                    disabled={logoMode === "text"}
                    onChange={(e) =>
                      handleHeaderField("logo_height", Number(e.target.value))
                    }
                    className="flex-1 accent-amber-500 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  />
                  <input
                    type="number"
                    min={24}
                    max={120}
                    value={logoHeight}
                    disabled={logoMode === "text"}
                    onChange={(e) =>
                      handleHeaderField(
                        "logo_height",
                        Math.min(120, Math.max(24, Number(e.target.value) || 24))
                      )
                    }
                    className="w-16 text-xs font-mono font-bold text-center px-1.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:border-amber-500 focus:outline-none disabled:opacity-40"
                  />
                </div>
              </div>
            </div>

            {/* Live Header Logo Preview */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white px-4 py-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                {showLogoImage && (
                  <div className="flex items-center justify-center shrink-0">
                    <RenderImage
                      fileKey={headerLogo}
                      alt={header.logo_title || "Header Logo Preview"}
                      style={{ height: `${Math.min(logoHeight, 72)}px`, width: "auto" }}
                      className="max-w-[200px] object-contain"
                    />
                  </div>
                )}
                {showLogoText && (
                  <div className="flex flex-col min-w-0">
                    {header.logo_title && (
                      <span className="text-base font-bold tracking-tight text-[#1b1969] leading-tight truncate">
                        {header.logo_title}
                      </span>
                    )}
                    {header.logo_desc && (
                      <span className="text-[10px] font-semibold text-slate-600 tracking-tight truncate">
                        {header.logo_desc}
                      </span>
                    )}
                  </div>
                )}
                {!showLogoImage && !showLogoText && (
                  <span className="text-xs font-medium text-slate-400">
                    No logo image or text configured yet.
                  </span>
                )}
              </div>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-500 shrink-0">
                Live Preview
              </span>
            </div>

            {/* Logo Image Uploader (hidden in Text Only mode) */}
            {logoMode !== "text" && (
              <div className="flex flex-col sm:flex-row gap-4 items-start">
                <MediaCardUploader
                  type="image"
                  label="Header Logo Image"
                  sublabel="PNG, SVG, JPG, or WebP (transparent recommended)"
                  value={headerLogo}
                  isActive={Boolean(headerLogo)}
                  aspectRatio="aspect-[16/7]"
                  maxWidth="max-w-xs"
                  onUpload={(url) => setHeaderLogo(url)}
                  onRemove={() => setHeaderLogo("")}
                />
                <div className="flex-1 w-full space-y-2">
                  <Input
                    label="Logo Image Path / URL"
                    value={headerLogo || ""}
                    onChange={(e) => setHeaderLogo(e.target.value)}
                    placeholder="/assets/images/mabrix/mabrix-logo.png"
                  />
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                    Upload a new logo image, pick from Media Gallery, or paste a path/URL.
                    This updates <code>brand_assets.headerLogo</code> across your site header.
                  </p>
                </div>
              </div>
            )}

            {/* Text fields (title/tagline hidden in Image Only mode) */}
            <div
              className={`grid grid-cols-1 gap-4 ${
                logoMode === "image" ? "md:grid-cols-1" : "md:grid-cols-3"
              }`}
            >
              {logoMode !== "image" && (
                <>
                  <Input
                    label="Brand Title (Logo Title)"
                    value={header.logo_title || ""}
                    onChange={(e) => handleHeaderField("logo_title", e.target.value)}
                  />
                  <Input
                    label="Brand Tagline / Description"
                    value={header.logo_desc || ""}
                    onChange={(e) => handleHeaderField("logo_desc", e.target.value)}
                  />
                </>
              )}
              <Input
                label="Page Loader Text"
                value={header.loadingText || ""}
                onChange={(e) => handleHeaderField("loadingText", e.target.value)}
              />
            </div>
          </div>
        </Modal.Section>

        {/* CTA Button */}
        <Modal.Section
          title="Header CTA Button"
          description="Primary action button displayed on the right side of the main navbar. (Phone, email & helpline contacts are managed in Top Small Subheader.)"
        >
          <div className="grid grid-cols-1 sm:grid-cols-[110px_1fr_1fr] gap-3 items-end">
            <IconSelector
              label="CTA Icon"
              value={header.ctaIcon}
              onChange={(v) => handleHeaderField("ctaIcon", v)}
            />
            <Input
              label="CTA Button Text"
              value={header.ctaText || ""}
              onChange={(e) => handleHeaderField("ctaText", e.target.value)}
            />
            <Input
              label="CTA Button Link"
              value={header.ctaLink || ""}
              onChange={(e) => handleHeaderField("ctaLink", e.target.value)}
            />
          </div>
        </Modal.Section>

        {/* Dynamic Navigation Pages and Subcategories */}
        <Modal.Section
          title="Dynamic Website Pages & Dropdown Subcategories"
          description="Drag the handle to reorder navigation sequence. Manage slugs and nested dropdown subcategories."
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-2">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <LayersIcon size={14} className="text-amber-500" />
                Navigation Pages ({header.pages.length} Total)
              </span>
              <Button
                type="button"
                variant="primary"
                size="xs"
                leftIcon={<PlusIcon size={13} />}
                onClick={handleAddPage}
              >
                Add Navigation Page
              </Button>
            </div>

            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              modifiers={[restrictToVerticalAxis]}
              onDragEnd={handleDragEnd}
            >
              <SortableContext items={pageIds} strategy={verticalListSortingStrategy}>
                <div className="space-y-2.5">
                  {header.pages.map((page, pageIdx) => {
                    const itemId = String(page.id || `nav-item-${pageIdx}`);
                    const isExpanded =
                      expandedPageId === page.id || expandedPageId === pageIdx;
                    const hasSubs = Boolean(page.has_subcategory);

                    return (
                      <SortableNavRow key={itemId} id={itemId}>
                        {({ attributes, listeners }) => (
                          <>
                            {/* Page header row */}
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                              <div className="flex items-center gap-2 flex-1 min-w-0">
                                <button
                                  type="button"
                                  {...attributes}
                                  {...listeners}
                                  className="p-1.5 rounded-lg text-slate-400 hover:text-amber-500 hover:bg-amber-500/10 cursor-grab active:cursor-grabbing shrink-0 touch-none"
                                  title="Drag to reorder"
                                  aria-label="Drag to reorder"
                                >
                                  <FiMove size={14} />
                                </button>
                                <span className="w-6 h-6 rounded-lg bg-amber-500/15 text-amber-500 font-mono text-xs font-bold flex items-center justify-center shrink-0">
                                  {pageIdx + 1}
                                </span>
                                <span className="text-xs font-extrabold text-slate-900 dark:text-white truncate">
                                  {page.title || "Untitled Link"}
                                </span>
                                <span className="text-[11px] font-mono text-slate-400 truncate">
                                  ({page.url || "/"})
                                </span>
                              </div>

                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                          Dropdown Subcategories:
                        </span>
                        <ToggleSwitch
                          enabled={hasSubs}
                          onChange={() => handleToggleSubcategory(pageIdx)}
                        />
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          setExpandedPageId(isExpanded ? null : page.id || pageIdx)
                        }
                        className="p-1 rounded-md text-slate-400 hover:text-slate-200 cursor-pointer"
                        title="Expand / collapse page editor"
                      >
                        {isExpanded ? (
                          <ChevronUpIcon size={16} />
                        ) : (
                          <ChevronDownIcon size={16} />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDeletePage(pageIdx, page.title)}
                        className="p-1 rounded-md text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
                        title="Delete page"
                      >
                        <Trash2Icon size={14} />
                      </button>
                    </div>
                  </div>

                  {/* Expanded page fields */}
                  {isExpanded && (
                    <div className="pt-2 border-t border-slate-200/80 dark:border-slate-800/80 space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <Input
                          label="Page Title"
                          value={page.title || ""}
                          onChange={(e) =>
                            handlePageField(pageIdx, "title", e.target.value)
                          }
                          placeholder="e.g. Products, Schemes, About"
                        />
                        <Input
                          label="Page URL / Slug"
                          value={page.url || ""}
                          onChange={(e) =>
                            handlePageField(pageIdx, "url", e.target.value)
                          }
                          placeholder="e.g. /products, /schemes"
                        />
                        <Input
                          label="Badge Pill Text (Optional)"
                          value={page.badge || ""}
                          onChange={(e) =>
                            handlePageField(pageIdx, "badge", e.target.value)
                          }
                          placeholder="e.g. Subsidies, New"
                        />
                      </div>

                      {/* Nested subcategory manager if has_subcategory is true */}
                      {hasSubs && (() => {
                        const layoutMode =
                          page.submenu_layout ||
                          ((page.subcategories || []).some((s) => String(s?.group || "").trim())
                            ? "mega"
                            : "list");
                        const groups = groupSubcategories(page.subcategories || []);

                        return (
                          <div className="mt-3 p-3.5 bg-white dark:bg-[#101438] border border-amber-500/25 rounded-xl space-y-3.5">
                            {/* Layout Mode + Footer Bar Settings */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-3 border-b border-slate-200/80 dark:border-slate-800">
                              <Select
                                label="Submenu Display Style"
                                size="sm"
                                searchable={false}
                                value={layoutMode}
                                onChange={(val) =>
                                  handlePageField(pageIdx, "submenu_layout", val)
                                }
                                options={SUBMENU_LAYOUT_OPTIONS}
                              />

                              <div className="flex items-end justify-start sm:justify-end gap-2">
                                {layoutMode === "mega" && (
                                  <Button
                                    type="button"
                                    variant="outline"
                                    size="xs"
                                    leftIcon={<SparklesIcon size={12} />}
                                    onClick={() => handleLoadSampleGroups(pageIdx)}
                                  >
                                    Load 5 Sample Groups
                                  </Button>
                                )}
                                <Button
                                  type="button"
                                  variant="primary"
                                  size="xs"
                                  leftIcon={<PlusIcon size={12} />}
                                  onClick={() =>
                                    layoutMode === "mega"
                                      ? handleAddGroup(pageIdx)
                                      : handleAddSubcategory(pageIdx)
                                  }
                                >
                                  {layoutMode === "mega" ? "Add Group" : "Add Item"}
                                </Button>
                              </div>
                            </div>

                            {/* Mega menu footer bar configuration */}
                            {layoutMode === "mega" && (
                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 p-2.5 rounded-lg bg-slate-50 dark:bg-[#0c102c] border border-slate-200/80 dark:border-slate-800">
                                <Input
                                  label="Footer Summary Text"
                                  value={page.submenu_footer_text || ""}
                                  onChange={(e) =>
                                    handlePageField(
                                      pageIdx,
                                      "submenu_footer_text",
                                      e.target.value
                                    )
                                  }
                                  placeholder="13 disciplines tailored for..."
                                />
                                <Input
                                  label="Footer Link Text"
                                  value={page.submenu_footer_cta_text || ""}
                                  onChange={(e) =>
                                    handlePageField(
                                      pageIdx,
                                      "submenu_footer_cta_text",
                                      e.target.value
                                    )
                                  }
                                  placeholder="View all services"
                                />
                                <Input
                                  label="Footer Link URL"
                                  value={page.submenu_footer_cta_url || ""}
                                  onChange={(e) =>
                                    handlePageField(
                                      pageIdx,
                                      "submenu_footer_cta_url",
                                      e.target.value
                                    )
                                  }
                                  placeholder="/products"
                                />
                              </div>
                            )}

                            {/* Group-wise Editor */}
                            {layoutMode === "mega" ? (
                              <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                  <span className="text-xs font-bold text-amber-600 dark:text-amber-400">
                                    Submenu Groups ({groups.length} Groups •{" "}
                                    {page.subcategories?.length || 0} Links)
                                  </span>
                                </div>

                                {groups.map((grp, grpIdx) => (
                                  <div
                                    key={`${grp.name}-${grpIdx}`}
                                    className="p-3 rounded-xl bg-slate-50 dark:bg-[#0c102c] border border-slate-200 dark:border-slate-700/80 space-y-2.5"
                                  >
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-200/70 dark:border-slate-800">
                                      <div className="flex items-center gap-2 flex-1 min-w-0">
                                        <span className="px-2 py-0.5 rounded-md bg-[#1b1969]/10 dark:bg-amber-500/15 text-[#1b1969] dark:text-amber-400 text-[10px] font-bold uppercase tracking-wider shrink-0">
                                          Group {grpIdx + 1}
                                        </span>
                                        <input
                                          type="text"
                                          value={grp.name}
                                          onChange={(e) =>
                                            handleRenameGroup(
                                              pageIdx,
                                              grp.name,
                                              e.target.value
                                            )
                                          }
                                          placeholder="Group Title (e.g. Search & Organic)"
                                          className="flex-1 min-w-0 text-xs font-extrabold px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white focus:border-amber-500 focus:outline-none"
                                        />
                                      </div>

                                      <div className="flex items-center gap-1.5 shrink-0">
                                        <Button
                                          type="button"
                                          variant="outline"
                                          size="xs"
                                          leftIcon={<PlusIcon size={11} />}
                                          onClick={() =>
                                            handleAddSubcategory(pageIdx, grp.name)
                                          }
                                        >
                                          Add Link
                                        </Button>
                                        <button
                                          type="button"
                                          onClick={() =>
                                            handleDeleteGroup(pageIdx, grp.name)
                                          }
                                          className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-100 dark:hover:bg-rose-950/60 cursor-pointer"
                                          title="Delete group"
                                        >
                                          <Trash2Icon size={13} />
                                        </button>
                                      </div>
                                    </div>

                                    <div className="space-y-1.5">
                                      {grp.items.map((sub) => {
                                        const subIdx = sub._index;
                                        return (
                                          <div
                                            key={sub.id || subIdx}
                                            className="p-2 rounded-lg bg-white dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-12 gap-2 items-center"
                                          >
                                            <div className="sm:col-span-4">
                                              <input
                                                type="text"
                                                value={sub.title || ""}
                                                onChange={(e) =>
                                                  handleSubcategoryField(
                                                    pageIdx,
                                                    subIdx,
                                                    "title",
                                                    e.target.value
                                                  )
                                                }
                                                placeholder="Link Title"
                                                className="w-full text-xs font-bold px-2 py-1.5 rounded-md bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                                              />
                                            </div>
                                            <div className="sm:col-span-4">
                                              <input
                                                type="text"
                                                value={sub.url || ""}
                                                onChange={(e) =>
                                                  handleSubcategoryField(
                                                    pageIdx,
                                                    subIdx,
                                                    "url",
                                                    e.target.value
                                                  )
                                                }
                                                placeholder="/products/seo"
                                                className="w-full text-[11px] font-mono px-2 py-1.5 rounded-md bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                                              />
                                            </div>
                                            <div className="sm:col-span-3">
                                              <input
                                                type="text"
                                                value={sub.desc || ""}
                                                onChange={(e) =>
                                                  handleSubcategoryField(
                                                    pageIdx,
                                                    subIdx,
                                                    "desc",
                                                    e.target.value
                                                  )
                                                }
                                                placeholder="Optional note"
                                                className="w-full text-[11px] px-2 py-1.5 rounded-md bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                                              />
                                            </div>
                                            <div className="sm:col-span-1 flex justify-end">
                                              <button
                                                type="button"
                                                onClick={() =>
                                                  handleDeleteSubcategory(
                                                    pageIdx,
                                                    subIdx,
                                                    sub.title
                                                  )
                                                }
                                                className="p-1 rounded text-rose-500 hover:bg-rose-100 dark:hover:bg-rose-950/60 cursor-pointer"
                                                title="Delete link"
                                              >
                                                <Trash2Icon size={13} />
                                              </button>
                                            </div>
                                          </div>
                                        );
                                      })}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <div className="space-y-2">
                                <span className="text-xs font-bold text-amber-600 dark:text-amber-400 block">
                                  Subcategories / Dropdown Items ({page.subcategories?.length || 0})
                                </span>
                                {(page.subcategories || []).map((sub, subIdx) => (
                                  <div
                                    key={sub.id || subIdx}
                                    className="p-2.5 rounded-lg bg-slate-50 dark:bg-[#0c102c] border border-slate-200 dark:border-slate-700/80 grid grid-cols-1 sm:grid-cols-12 gap-2 items-center"
                                  >
                                    <div className="sm:col-span-4">
                                      <input
                                        type="text"
                                        value={sub.title || ""}
                                        onChange={(e) =>
                                          handleSubcategoryField(
                                            pageIdx,
                                            subIdx,
                                            "title",
                                            e.target.value
                                          )
                                        }
                                        placeholder="Subcategory Title"
                                        className="w-full text-xs font-bold px-2 py-1.5 rounded-md bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                                      />
                                    </div>
                                    <div className="sm:col-span-4">
                                      <input
                                        type="text"
                                        value={sub.desc || ""}
                                        onChange={(e) =>
                                          handleSubcategoryField(
                                            pageIdx,
                                            subIdx,
                                            "desc",
                                            e.target.value
                                          )
                                        }
                                        placeholder="Brief Description"
                                        className="w-full text-[11px] px-2 py-1.5 rounded-md bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                                      />
                                    </div>
                                    <div className="sm:col-span-3">
                                      <input
                                        type="text"
                                        value={sub.url || ""}
                                        onChange={(e) =>
                                          handleSubcategoryField(
                                            pageIdx,
                                            subIdx,
                                            "url",
                                            e.target.value
                                          )
                                        }
                                        placeholder="URL Slug (/products/...)"
                                        className="w-full text-[11px] font-mono px-2 py-1.5 rounded-md bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                                      />
                                    </div>
                                    <div className="sm:col-span-1 flex justify-end">
                                      <button
                                        type="button"
                                        onClick={() =>
                                          handleDeleteSubcategory(
                                            pageIdx,
                                            subIdx,
                                            sub.title
                                          )
                                        }
                                        className="p-1 rounded text-rose-500 hover:bg-rose-100 dark:hover:bg-rose-950/60 cursor-pointer"
                                        title="Delete subcategory"
                                      >
                                        <Trash2Icon size={13} />
                                      </button>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      })()}
                    </div>
                  )}
                          </>
                        )}
                      </SortableNavRow>
                    );
                  })}
                </div>
              </SortableContext>
            </DndContext>
          </div>
        </Modal.Section>
      </form>
    </Modal>
  );
}

