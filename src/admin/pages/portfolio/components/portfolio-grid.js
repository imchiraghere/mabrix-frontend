import React, { useRef, useState } from "react";
import { Formik, Form, FieldArray } from "formik";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import ReorderModal from "../../../components/reorder-modal";
import Button from "../../../components/button";
import Label from "../../../components/label";
import SectionHeading from "../../../components/section-heading";
import { FormikInput } from "../../../components/input";
import MediaCardUploader from "../../../components/media-card-uploader";
import MediaUploadDialog from "../../../components/media-upload-dialog";
import { useMediaUpload } from "../../../hooks/use-media-upload";
import RenderImage from "../../../components/render-image";
import { MediaCardSkeleton, MediaGridSkeleton } from "../../../components/skeleton";
import { usePageProvider } from "../provider";
import { getInitialPortfolios, PORTFOLIO_GRID } from "../helper";
import { showToast } from "../../../utils/toast";
import { TOAST_TYPE } from "../../../utils/constant";
import { useConfirmModal } from "../../../components/confirm-modal";
import {
  BriefcaseIcon,
  PlusIcon,
  Trash2Icon,
  MapPinIcon,
  ZapIcon,
  CheckIcon,
  UploadIcon,
  HashIcon,
} from "@animateicons/react/lucide";

const PortfolioGrid = () => {
  const {
    portfolios,
    isLoading,
    openAccordion,
    toggleAccordion,
    activeModal,
    setActiveModal,
    updateSection,
    isSectionActive,
    toggleSectionStatus,
    isSaving,
    bulkUploading,
    handleBulkUpload,
    handleAddProject,
    handleDeleteProject,
    handleBulkDeleteProjects,
  } = usePageProvider();

  const { confirm } = useConfirmModal();
  const mediaUpload = useMediaUpload();
  const isBulkBusy = bulkUploading || mediaUpload.isUploading;

  const bulkFileInputRef = useRef(null);
  const accordionBulkFileInputRef = useRef(null);
  const [selectedAccordionIds, setSelectedAccordionIds] = useState([]);
  const [selectedModalIds, setSelectedModalIds] = useState([]);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [isSequenceModalOpen, setIsSequenceModalOpen] = useState(false);

  const cards = portfolios?.cards || [];
  const displayedCards = showAllProjects ? cards : cards.slice(0, 4);
  const remainingCount = cards.length - 4;

  const isAllAccordionSelected =
    cards.length > 0 &&
    cards.every((c) => selectedAccordionIds.includes(c.id));

  const toggleAccordionSelect = (id) => {
    setSelectedAccordionIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAccordionSelectAll = () => {
    if (isAllAccordionSelected) {
      setSelectedAccordionIds([]);
    } else {
      setSelectedAccordionIds(cards.map((c) => c.id));
    }
  };

  const onConfirmAccordionBulkDelete = async () => {
    if (!selectedAccordionIds.length) return;
    const ok = await confirm({
      title: "Bulk Delete Projects",
      message: `Are you sure you want to permanently delete ${selectedAccordionIds.length} selected project cards? This action cannot be undone.`,
      confirmText: `Delete ${selectedAccordionIds.length} Projects`,
      confirmVariant: "delete",
    });
    if (ok) {
      handleBulkDeleteProjects(selectedAccordionIds);
      setSelectedAccordionIds([]);
    }
  };

  const onSingleDeleteAccordion = async (proj, idx) => {
    const ok = await confirm({
      title: "Delete Project",
      message: `Are you sure you want to delete project "${proj.name || `#${idx + 1}`}"? This action cannot be undone.`,
      confirmText: "Delete Project",
      confirmVariant: "delete",
    });
    if (ok) {
      handleDeleteProject(proj.id);
    }
  };

  return (
    <>
      <MediaUploadDialog {...mediaUpload.dialogProps} />
      <Accordion
        index={3}
        title={`Portfolio Projects Gallery Preview (${cards.length} Total Projects)`}
        subtitle="Manage client credentials, system capacity, site locations, project scope, and installation photos."
        icon={BriefcaseIcon}
        isOpen={openAccordion === PORTFOLIO_GRID}
        onToggle={() => toggleAccordion(PORTFOLIO_GRID)}
        onEdit={() => setActiveModal(PORTFOLIO_GRID)}
        isActive={isSectionActive(PORTFOLIO_GRID)}
        onStatusToggle={() =>
          toggleSectionStatus(PORTFOLIO_GRID, "Portfolio Projects")
        }
        extraActions={
          <div className="flex items-center gap-2">
            <input
              type="file"
              ref={accordionBulkFileInputRef}
              multiple
              accept="image/*"
              className="hidden"
              onChange={(e) => mediaUpload.selectFiles(e, handleBulkUpload)}
            />
            <Button
              variant="outline"
              size="xs"
              leftIcon={<UploadIcon size={12} />}
              isLoading={isBulkBusy}
              onClick={(e) => {
                e.stopPropagation();
                accordionBulkFileInputRef.current?.click();
              }}
            >
              {isBulkBusy ? "Uploading..." : "Bulk Upload"}
            </Button>
            <Button
              variant="outline"
              size="xs"
              leftIcon={<HashIcon size={13} />}
              onClick={(e) => {
                e.stopPropagation();
                setIsSequenceModalOpen(true);
              }}
            >
              Update Sequence
            </Button>
            <Button
              variant="primary"
              size="xs"
              leftIcon={<BriefcaseIcon size={12} />}
              onClick={(e) => {
                e.stopPropagation();
                setActiveModal(PORTFOLIO_GRID);
              }}
            >
              Full Editor ({cards.length})
            </Button>
          </div>
        }
      >
        <div className="bg-slate-50 dark:bg-[#0c102c] p-4 sm:p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4">
          <div className="pb-3 border-b border-slate-200/80 dark:border-slate-800">
            <SectionHeading
              tag_title={portfolios?.tag_title}
              title_dark={portfolios?.title_dark}
              title_light={portfolios?.title_light}
              desc={portfolios?.desc}
              align="left"
              descClassName="text-slate-600 dark:text-slate-300 line-clamp-2"
            />
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white dark:bg-[#101438] p-3 rounded-xl border border-slate-200/80 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                {showAllProjects
                  ? `Showing all ${cards.length} projects`
                  : `Previewing ${displayedCards.length} of ${cards.length} projects`}
              </span>
              {cards.length > 4 && (
                <button
                  type="button"
                  onClick={() => setShowAllProjects((prev) => !prev)}
                  className="text-xs font-bold text-amber-500 hover:text-amber-600 underline cursor-pointer"
                >
                  {showAllProjects ? "Show 4 Previews" : `View All Projects (${cards.length})`}
                </button>
              )}
            </div>

            <div className="flex items-center gap-2.5 flex-wrap justify-between sm:justify-end">
              <label className="inline-flex items-center gap-2 cursor-pointer select-none text-xs font-bold text-slate-700 dark:text-slate-300">
                <input
                  type="checkbox"
                  checked={isAllAccordionSelected}
                  onChange={handleAccordionSelectAll}
                  className="w-4 h-4 rounded text-amber-500 focus:ring-amber-500 cursor-pointer accent-amber-500"
                />
                <span>{isAllAccordionSelected ? "Deselect All" : "Select All"}</span>
              </label>

              {selectedAccordionIds.length > 0 && (
                <Button
                  variant="delete"
                  size="xs"
                  leftIcon={<Trash2Icon size={12} />}
                  onClick={onConfirmAccordionBulkDelete}
                >
                  Bulk Delete ({selectedAccordionIds.length})
                </Button>
              )}

              <button
                type="button"
                onClick={() => setActiveModal(PORTFOLIO_GRID)}
                className="text-amber-500 hover:text-amber-600 text-xs font-bold underline cursor-pointer"
              >
                Open Full Editor ({cards.length})
              </button>
            </div>
          </div>

          {isLoading && cards.length === 0 ? (
            <MediaGridSkeleton
              count={8}
              cols="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5"
              cardHeight="h-44 sm:h-48"
            />
          ) : cards.length === 0 ? (
            <div className="p-8 text-center bg-white dark:bg-[#101438] rounded-xl border border-dashed border-slate-300 dark:border-slate-700">
              <p className="text-xs font-bold text-slate-500">
                No projects added yet.
              </p>
              <Button
                variant="primary"
                size="xs"
                className="mt-3"
                leftIcon={<PlusIcon size={12} />}
                onClick={() => setActiveModal(PORTFOLIO_GRID)}
              >
                Add Projects Now
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {isBulkBusy && (
                <>
                  <MediaCardSkeleton key="bulk-skel-1" height="h-44 sm:h-48" />
                  <MediaCardSkeleton key="bulk-skel-2" height="h-44 sm:h-48" />
                  <MediaCardSkeleton key="bulk-skel-3" height="h-44 sm:h-48" />
                  <MediaCardSkeleton key="bulk-skel-4" height="h-44 sm:h-48" />
                </>
              )}
              {displayedCards.map((proj, idx) => (
                <div
                  key={proj.id || idx}
                  onClick={() => toggleAccordionSelect(proj.id)}
                  className={`group bg-white dark:bg-[#101438] border rounded-2xl overflow-hidden shadow-2xs hover:shadow-md transition-all duration-200 flex flex-col justify-between cursor-pointer ${selectedAccordionIds.includes(proj.id)
                    ? "border-amber-500 ring-2 ring-amber-500/60 bg-amber-500/5 dark:bg-amber-500/10"
                    : "border-slate-200/90 dark:border-slate-800/90 hover:border-amber-400/50"
                    }`}
                >
                  <div>
                    <div className="h-44 sm:h-48 overflow-hidden bg-slate-100 dark:bg-slate-800/60 relative flex items-center justify-center">
                      {proj.img ? (
                        <RenderImage
                          fileKey={proj.img}
                          alt={proj.name || "Project"}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 text-xs gap-1 bg-slate-100 dark:bg-slate-800/60">
                          <span className="text-[11px] font-semibold text-slate-400">
                            No Image Uploaded
                          </span>
                        </div>
                      )}

                      <label
                        onClick={(e) => e.stopPropagation()}
                        className="absolute top-2 left-2 z-10 p-1 rounded-md bg-black/60 hover:bg-black/80 backdrop-blur-xs cursor-pointer flex items-center justify-center transition-all"
                        title="Select project"
                      >
                        <input
                          type="checkbox"
                          checked={selectedAccordionIds.includes(proj.id)}
                          onChange={() => toggleAccordionSelect(proj.id)}
                          className="w-3.5 h-3.5 rounded text-amber-500 focus:ring-amber-500 cursor-pointer accent-amber-500"
                        />
                      </label>

                      {proj.capacity && (
                        <div className="absolute top-2 right-2 bg-[#0c1033]/85 backdrop-blur-xs px-2 py-0.5 rounded-full border border-white/20 text-white text-[10px] font-black flex items-center gap-1 shadow-xs">
                          <ZapIcon size={10} className="text-amber-400" />
                          <span>{proj.capacity}</span>
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSingleDeleteAccordion(proj, idx);
                        }}
                        className="absolute bottom-2 right-2 p-1.5 rounded-lg bg-black/60 hover:bg-red-600 text-white opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                        title="Delete project"
                      >
                        <Trash2Icon size={12} />
                      </button>
                    </div>

                    <div className="p-3 space-y-1">
                      {proj.name && (
                        <h4 className="text-xs font-bold text-slate-900 dark:text-white line-clamp-1">
                          {proj.name}
                        </h4>
                      )}
                      {proj.portfolio && (
                        <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 line-clamp-2 leading-tight">
                          {proj.portfolio}
                        </p>
                      )}
                      {proj.location && (
                        <div className="flex items-center gap-1 text-[10px] font-semibold text-slate-400 pt-0.5">
                          <MapPinIcon size={10} className="text-amber-500 shrink-0" />
                          <span className="truncate">{proj.location}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {!showAllProjects && remainingCount > 0 && (
                <div
                  onClick={() => setShowAllProjects(true)}
                  className="group cursor-pointer bg-amber-500/5 dark:bg-amber-500/10 border border-dashed border-amber-500/30 rounded-2xl p-4 flex flex-col items-center justify-center text-center gap-2 hover:bg-amber-500/10 hover:border-amber-500/50 transition-all min-h-[176px]"
                >
                  <div className="w-10 h-10 rounded-full bg-amber-500/20 text-amber-500 flex items-center justify-center font-bold text-sm">
                    +{remainingCount}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                      +{remainingCount} More Projects
                    </p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">
                      Click to expand all {cards.length} projects
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </Accordion>

      <Modal
        isOpen={activeModal === PORTFOLIO_GRID}
        onClose={() => setActiveModal(null)}
        title="Edit Portfolio Showcase Section"
        subtitle="Modify section headers, add projects one-by-one or bulk upload multiple project images."
        icon={BriefcaseIcon}
        maxWidth="max-w-4xl"
        footer={
          <>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setActiveModal(null)}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              size="sm"
              type="submit"
              form="portfolio-grid-form"
              isLoading={isSaving}
              leftIcon={<CheckIcon size={14} />}
            >
              Save Section Changes
            </Button>
          </>
        }
      >
        <Formik
          initialValues={getInitialPortfolios(portfolios)}
          enableReinitialize
          onSubmit={async (values) => {
            await updateSection("portfolios", getInitialPortfolios(values));
            setActiveModal(null);
          }}
        >
          {({ values, setFieldValue }) => {
            const isAllModalSelected =
              values.cards?.length > 0 &&
              values.cards.every((c) => selectedModalIds.includes(c.id));

            const toggleModalSelect = (id) => {
              setSelectedModalIds((prev) =>
                prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
              );
            };

            const handleModalSelectAll = () => {
              if (isAllModalSelected) {
                setSelectedModalIds([]);
              } else {
                setSelectedModalIds(values.cards.map((c) => c.id));
              }
            };

            const onConfirmModalBulkDelete = async () => {
              if (!selectedModalIds.length) return;
              const ok = await confirm({
                title: "Remove Projects",
                message: `Are you sure you want to remove ${selectedModalIds.length} selected project card(s) from the list? Click 'Save Section Changes' to persist.`,
                confirmText: `Remove ${selectedModalIds.length} Projects`,
                confirmVariant: "delete",
              });
              if (ok) {
                const idSet = new Set(selectedModalIds.map(String));
                const remaining = (values.cards || []).filter(
                  (c) => !idSet.has(String(c.id))
                );
                setFieldValue("cards", remaining);
                setSelectedModalIds([]);
                showToast({
                  title: "Projects Removed",
                  message: `Removed ${selectedModalIds.length} projects. Click 'Save Section Changes' to persist.`,
                  type: TOAST_TYPE.SUCCESS,
                });
              }
            };

            const onSingleRemoveModal = async (card, idx, removeFn) => {
              const ok = await confirm({
                title: "Remove Project Card",
                message: `Are you sure you want to remove project "${card.name || `#${idx + 1}`}"? Click 'Save Section Changes' to persist.`,
                confirmText: "Remove Project",
                confirmVariant: "delete",
              });
              if (ok) {
                removeFn(idx);
                setSelectedModalIds((prev) =>
                  prev.filter((id) => id !== card.id)
                );
              }
            };

            return (
              <Form id="portfolio-grid-form" className="space-y-4">
                <FormikInput
                  name="tag_title"
                  label="Section Tag Title"
                  placeholder="e.g. Project Showcase & Gallery"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <FormikInput
                    name="title_dark"
                    label="Heading Part 1 (Dark Text)"
                    placeholder="e.g. Explore Our Landmark"
                  />
                  <FormikInput
                    name="title_light"
                    label="Heading Part 2 (Amber Highlight)"
                    placeholder="e.g. Solar Installations"
                  />
                </div>

                <FormikInput
                  as="textarea"
                  rows={2}
                  name="desc"
                  label="Section Description"
                  placeholder="Enter section narrative..."
                />

                <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <Label
                        text={`Project Cards (${values.cards?.length || 0})`}
                      />
                      {values.cards?.length > 0 && (
                        <label className="inline-flex items-center gap-1.5 cursor-pointer text-xs font-bold text-slate-600 dark:text-slate-300">
                          <input
                            type="checkbox"
                            checked={isAllModalSelected}
                            onChange={handleModalSelectAll}
                            className="w-3.5 h-3.5 rounded text-amber-500 focus:ring-amber-500 cursor-pointer accent-amber-500"
                          />
                          <span>{isAllModalSelected ? "Deselect All" : "Select All"}</span>
                        </label>
                      )}
                    </div>

                    <div className="flex items-center gap-2 flex-wrap">
                      <input
                        type="file"
                        ref={bulkFileInputRef}
                        multiple
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          mediaUpload.selectFiles(e, (results) =>
                            handleBulkUpload(results, values.cards || [], setFieldValue),
                          )
                        }
                      />

                      {selectedModalIds.length > 0 && (
                        <Button
                          type="button"
                          variant="delete"
                          size="xs"
                          leftIcon={<Trash2Icon size={12} />}
                          onClick={onConfirmModalBulkDelete}
                        >
                          Bulk Delete ({selectedModalIds.length})
                        </Button>
                      )}

                      <Button
                        type="button"
                        variant="outline"
                        size="xs"
                        disabled={isBulkBusy}
                        leftIcon={<UploadIcon size={12} />}
                        onClick={() => bulkFileInputRef.current?.click()}
                      >
                        {isBulkBusy ? "Uploading..." : "Bulk Select Images"}
                      </Button>

                      <Button
                        type="button"
                        variant="primary"
                        size="xs"
                        leftIcon={<PlusIcon size={12} />}
                        onClick={() =>
                          handleAddProject(setFieldValue, values.cards || [])
                        }
                      >
                        Add Project
                      </Button>
                    </div>
                  </div>

                  <FieldArray name="cards">
                    {({ remove }) => (
                      <div className="space-y-3.5 pr-1">
                        {values.cards && values.cards.length > 0 ? (
                          values.cards.map((card, idx) => (
                            <div
                              key={card.id || idx}
                              className={`p-3.5 rounded-xl border space-y-3 transition-all ${selectedModalIds.includes(card.id)
                                ? "border-amber-500 ring-2 ring-amber-500/60 bg-amber-500/5 dark:bg-amber-500/10"
                                : "bg-slate-50 dark:bg-[#101438] border-slate-200 dark:border-slate-800"
                                }`}
                            >
                              <div className="flex items-center justify-between">
                                <label
                                  onClick={(e) => e.stopPropagation()}
                                  className="flex items-center gap-2 cursor-pointer"
                                >
                                  <input
                                    type="checkbox"
                                    checked={selectedModalIds.includes(card.id)}
                                    onChange={() => toggleModalSelect(card.id)}
                                    className="w-3.5 h-3.5 rounded text-amber-500 focus:ring-amber-500 cursor-pointer accent-amber-500"
                                  />
                                  <span className="text-xs font-bold text-amber-500 font-mono">
                                    #{idx + 1} {card.name ? `- ${card.name}` : ""}
                                  </span>
                                </label>
                                <Button
                                  type="button"
                                  variant="delete"
                                  size="xs"
                                  leftIcon={<Trash2Icon size={11} />}
                                  onClick={() => onSingleRemoveModal(card, idx, remove)}
                                >
                                  Remove
                                </Button>
                              </div>

                              <div className="flex flex-col sm:flex-row items-start gap-3.5">
                                <div className="w-full sm:w-44 shrink-0 space-y-1">
                                  <Label text="Photo" />
                                  <MediaCardUploader
                                    type="image"
                                    value={card.img}
                                    onUpload={(key) =>
                                      setFieldValue(`cards.${idx}.img`, key)
                                    }
                                    onRemove={() =>
                                      setFieldValue(`cards.${idx}.img`, "")
                                    }
                                    label="Photo"
                                    sublabel="PNG, JPG"
                                    aspectRatio="aspect-video"
                                    className="w-full"
                                  />
                                </div>

                                <div className="flex-1 w-full space-y-2">
                                  <FormikInput
                                    name={`cards.${idx}.name`}
                                    label="Client / Institution Name"
                                    placeholder="e.g. M/S Energy Sage Pvt.Ltd."
                                  />

                                  <FormikInput
                                    name={`cards.${idx}.portfolio`}
                                    label="Project Scope / System"
                                    placeholder="e.g. Captive Open Access Solar Power Plant (2500KW)"
                                  />

                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                    <FormikInput
                                      name={`cards.${idx}.capacity`}
                                      label="Capacity"
                                      placeholder="e.g. 2500 KW"
                                    />
                                    <FormikInput
                                      name={`cards.${idx}.location`}
                                      label="Location"
                                      placeholder="e.g. Uttarakhand"
                                    />
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))
                        ) : (
                          <div className="p-6 text-center text-xs text-slate-400 border border-dashed border-slate-300 dark:border-slate-800 rounded-xl">
                            No project cards. Click &ldquo;Add Project&rdquo; or
                            &ldquo;Bulk Select Images&rdquo; above.
                          </div>
                        )}
                      </div>
                    )}
                  </FieldArray>
                </div>
              </Form>
            );
          }}
        </Formik>
      </Modal>

      {isSequenceModalOpen && (
        <ReorderModal
          isOpen={isSequenceModalOpen}
          onClose={() => setIsSequenceModalOpen(false)}
          title="Update Portfolio Cards Sequence"
          maxWidth="max-w-[96vw] xl:max-w-[90vw]"
          columns="grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5"
          items={cards.map((c) => ({
            id: c.id,
            title: c.name || c.portfolio || "Untitled project",
            subtitle: [c.location, c.capacity].filter(Boolean).join(" • "),
            image: c.img,
          }))}
          isSaving={isSaving}
          onSave={async (ordered) => {
            const byId = new Map(cards.map((c) => [String(c.id), c]));
            const next = ordered.map((o) => byId.get(String(o.id))).filter(Boolean);
            await updateSection(
              "portfolios",
              { ...portfolios, cards: next },
              {
                toastTitle: "Sequence Updated",
                toastMessage: "Portfolio card order saved. The website now follows this order.",
              },
            );
            return true;
          }}
        />
      )}
    </>
  );
};

export default PortfolioGrid;
