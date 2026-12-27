import React, { useRef, useState } from "react";
import { Formik, Form, FieldArray } from "formik";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import ReorderModal from "../../../components/reorder-modal";
import Button from "../../../components/button";
import Label from "../../../components/label";
import SectionHeading from "../../../components/section-heading";
import { FormikInput } from "../../../components/input";
import RenderImage from "../../../components/render-image";
import { MediaCardSkeleton, MediaGridSkeleton } from "../../../components/skeleton";
import { usePageProvider } from "../provider";
import { getInitialTestimonials, TESTIMONIALS_GRID } from "../helper";
import MediaUploadDialog from "../../../components/media-upload-dialog";
import { useMediaUpload } from "../../../hooks/use-media-upload";
import { showToast } from "../../../utils/toast";
import { formatSavedSuffix } from "../../../utils/media";
import { TOAST_TYPE } from "../../../utils/constant";
import { useConfirmModal } from "../../../components/confirm-modal";
import {
  SparklesIcon,
  PlusIcon,
  Trash2Icon,
  CheckIcon,
  UploadIcon,
  ImageIcon,
  HashIcon,
} from "@animateicons/react/lucide";

const TestimonialImageCard = ({
  item,
  idx,
  onRemove,
  onUpload,
  isSelected,
  onToggleSelect,
}) => {
  const fileInputRef = useRef(null);
  const { selectFiles, isUploading, dialogProps } = useMediaUpload();

  const handleFileChange = (e) => {
    selectFiles(e, ([{ key, savedPercent }]) => {
      onUpload(key);
      showToast({
        title: "Image Uploaded",
        message: `Testimonial image #${idx + 1} updated successfully${formatSavedSuffix(savedPercent)}.`,
        type: TOAST_TYPE.SUCCESS,
      });
    });
  };

  // Fragment keeps the dialog outside the card, so its clicks don't toggle selection.
  return (
    <>
      <div
        onClick={onToggleSelect}
        className={`relative rounded-2xl border bg-white dark:bg-[#101438] overflow-hidden shadow-2xs transition-all flex flex-col justify-between group cursor-pointer ${isSelected
            ? "border-amber-500 ring-2 ring-amber-500/60 bg-amber-500/5 dark:bg-amber-500/10"
            : "border-slate-200 dark:border-slate-800 hover:border-amber-400/60"
          }`}
      >
        <div
          className="flex items-center justify-between p-2.5 pb-2 border-b border-slate-100 dark:border-slate-800/80 bg-slate-50/60 dark:bg-slate-900/40"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center gap-2 min-w-0">
            <label
              onClick={(e) => e.stopPropagation()}
              className="cursor-pointer flex items-center"
              title="Select card"
            >
              <input
                type="checkbox"
                checked={!!isSelected}
                onChange={onToggleSelect}
                className="w-3.5 h-3.5 rounded text-amber-500 focus:ring-amber-500 cursor-pointer accent-amber-500"
              />
            </label>
            <span className="p-1 rounded-md bg-amber-500/10 text-amber-500 dark:text-amber-400 shrink-0">
              <ImageIcon size={13} />
            </span>
            <span className="text-xs font-bold text-slate-800 dark:text-slate-200 font-mono truncate">
              Image #{idx + 1}
            </span>
          </div>
          <button
            type="button"
            onClick={onRemove}
            className="p-1 rounded-md text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors cursor-pointer shrink-0"
            title="Delete Image"
          >
            <Trash2Icon size={14} />
          </button>
        </div>
  
        <div
          onClick={(e) => {
            e.stopPropagation();
            if (!isUploading) fileInputRef.current?.click();
          }}
          className="h-36 sm:h-40 overflow-hidden bg-slate-100 dark:bg-slate-800/60 relative flex items-center justify-center cursor-pointer select-none"
        >
          <input
            type="file"
            ref={fileInputRef}
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />
  
          {isUploading ? (
            <div className="w-full h-full flex flex-col items-center justify-center text-amber-500 text-xs gap-2 bg-slate-100/90 dark:bg-slate-900/90">
              <div className="w-5 h-5 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
              <span className="text-[11px] font-semibold">Uploading...</span>
            </div>
          ) : item.image ? (
            <>
              <RenderImage
                fileKey={item.image}
                alt={`Testimonial #${idx + 1}`}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-1 text-white">
                <UploadIcon size={18} className="text-amber-400" />
                <span className="text-[11px] font-bold">Change Image</span>
              </div>
            </>
          ) : (
            <div className="w-full h-full m-2 flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 text-xs gap-1.5 border border-dashed border-slate-300 dark:border-slate-700/80 rounded-xl hover:border-amber-400/60 hover:text-amber-500 transition-colors bg-white/60 dark:bg-slate-800/40">
              <UploadIcon size={18} />
              <span className="text-[11px] font-semibold">Upload Image</span>
            </div>
          )}
        </div>
      </div>
      <MediaUploadDialog {...dialogProps} />
    </>
  );
};

const TestimonialsGrid = () => {
  const {
    testimonials,
    reviews,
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
    handleAddTestimonial,
    handleDeleteTestimonial,
    handleBulkDeleteTestimonials,
  } = usePageProvider();

  const { confirm } = useConfirmModal();
  const mediaUpload = useMediaUpload();
  const isBulkBusy = bulkUploading || mediaUpload.isUploading;

  const bulkFileInputRef = useRef(null);
  const accordionBulkFileInputRef = useRef(null);
  const [selectedAccordionIds, setSelectedAccordionIds] = useState([]);
  const [selectedModalIds, setSelectedModalIds] = useState([]);
  const [showAllCards, setShowAllCards] = useState(false);
  const [isSequenceModalOpen, setIsSequenceModalOpen] = useState(false);

  const items = testimonials?.items || reviews || [];
  const displayedItems = showAllCards ? items : items.slice(0, 4);
  const remainingCount = items.length - 4;

  const isAllAccordionSelected =
    items.length > 0 &&
    items.every((it) => selectedAccordionIds.includes(it.id));

  const toggleAccordionSelect = (id) => {
    setSelectedAccordionIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAccordionSelectAll = () => {
    if (isAllAccordionSelected) {
      setSelectedAccordionIds([]);
    } else {
      setSelectedAccordionIds(items.map((it) => it.id));
    }
  };

  const onConfirmAccordionBulkDelete = async () => {
    if (!selectedAccordionIds.length) return;
    const ok = await confirm({
      title: "Bulk Delete Testimonials",
      message: `Are you sure you want to permanently delete ${selectedAccordionIds.length} selected testimonial cards? This action cannot be undone.`,
      confirmText: `Delete ${selectedAccordionIds.length} Cards`,
      confirmVariant: "delete",
    });
    if (ok) {
      handleBulkDeleteTestimonials(selectedAccordionIds);
      setSelectedAccordionIds([]);
    }
  };

  const onSingleDeleteAccordion = async (rev, idx) => {
    const ok = await confirm({
      title: "Delete Testimonial",
      message: `Are you sure you want to delete testimonial card #${idx + 1}? This action cannot be undone.`,
      confirmText: "Delete Card",
      confirmVariant: "delete",
    });
    if (ok) {
      handleDeleteTestimonial(rev.id);
    }
  };

  return (
    <>
      <MediaUploadDialog {...mediaUpload.dialogProps} />
      <Accordion
        index={3}
        title={`Verified Client Reviews & Testimonials (${items.length} Total)`}
        subtitle="Manage verified customer testimonial cards and uploaded project photographs."
        icon={SparklesIcon}
        isOpen={openAccordion === TESTIMONIALS_GRID}
        onToggle={() => toggleAccordion(TESTIMONIALS_GRID)}
        onEdit={() => setActiveModal(TESTIMONIALS_GRID)}
        isActive={isSectionActive(TESTIMONIALS_GRID)}
        onStatusToggle={() =>
          toggleSectionStatus(TESTIMONIALS_GRID, "Customer Reviews")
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
              leftIcon={<SparklesIcon size={12} />}
              onClick={(e) => {
                e.stopPropagation();
                setActiveModal(TESTIMONIALS_GRID);
              }}
            >
              Full Editor ({items.length})
            </Button>
          </div>
        }
      >
        <div className="bg-slate-50 dark:bg-[#0c102c] p-4 sm:p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4">
          <div className="pb-3 border-b border-slate-200/80 dark:border-slate-800">
            <SectionHeading
              tag_title={testimonials?.tag_title}
              title_dark={testimonials?.title_dark}
              title_light={testimonials?.title_light}
              desc={testimonials?.desc}
              align="left"
              descClassName="text-slate-600 dark:text-slate-300 line-clamp-1"
            />
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white dark:bg-[#101438] p-3 rounded-xl border border-slate-200/80 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                {showAllCards
                  ? `Showing all ${items.length} cards`
                  : `Previewing ${displayedItems.length} of ${items.length} cards`}
              </span>
              {items.length > 4 && (
                <button
                  type="button"
                  onClick={() => setShowAllCards((prev) => !prev)}
                  className="text-xs font-bold text-amber-500 hover:text-amber-600 underline cursor-pointer"
                >
                  {showAllCards ? "Show 4 Previews" : `View All Cards (${items.length})`}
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
                onClick={() => setActiveModal(TESTIMONIALS_GRID)}
                className="text-amber-500 hover:text-amber-600 text-xs font-bold underline cursor-pointer"
              >
                Open Full Editor ({items.length})
              </button>
            </div>
          </div>

          {isLoading && items.length === 0 ? (
            <MediaGridSkeleton
              count={8}
              cols="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3.5"
              cardHeight="h-44 sm:h-48"
            />
          ) : items.length === 0 ? (
            <div className="p-8 text-center bg-white dark:bg-[#101438] rounded-xl border border-dashed border-slate-300 dark:border-slate-700">
              <SparklesIcon size={32} className="mx-auto text-slate-300 dark:text-slate-600 mb-2" />
              <p className="text-xs font-bold text-slate-500">No testimonial cards added yet.</p>
              <Button
                variant="primary"
                size="xs"
                className="mt-3"
                leftIcon={<PlusIcon size={12} />}
                onClick={() => setActiveModal(TESTIMONIALS_GRID)}
              >
                Add Testimonial Cards
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {isBulkBusy && (
                <>
                  <MediaCardSkeleton key="bulk-skel-1" height="h-44 sm:h-48" />
                  <MediaCardSkeleton key="bulk-skel-2" height="h-44 sm:h-48" />
                  <MediaCardSkeleton key="bulk-skel-3" height="h-44 sm:h-48" />
                  <MediaCardSkeleton key="bulk-skel-4" height="h-44 sm:h-48" />
                </>
              )}
              {displayedItems.map((rev, idx) => (
                <div
                  key={rev.id || idx}
                  onClick={() => toggleAccordionSelect(rev.id)}
                  className={`group bg-white dark:bg-[#101438] border rounded-2xl overflow-hidden shadow-2xs hover:shadow-md transition-all duration-200 flex flex-col justify-between cursor-pointer ${selectedAccordionIds.includes(rev.id)
                      ? "border-amber-500 ring-2 ring-amber-500/60 bg-amber-500/5 dark:bg-amber-500/10"
                      : "border-slate-200/90 dark:border-slate-800/90 hover:border-amber-400/60"
                    }`}
                >
                  <div className="h-44 sm:h-48 overflow-hidden bg-slate-100 dark:bg-slate-800/60 relative flex items-center justify-center">
                    {rev.image ? (
                      <RenderImage
                        fileKey={rev.image}
                        alt={`Testimonial #${idx + 1}`}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 text-xs gap-1.5 bg-slate-50 dark:bg-slate-900/60">
                        <span className="text-[11px] font-semibold text-slate-400">
                          No Image Uploaded
                        </span>
                      </div>
                    )}

                    <label
                      onClick={(e) => e.stopPropagation()}
                      className="absolute top-2 left-2 z-10 p-1 rounded-md bg-black/60 hover:bg-black/80 backdrop-blur-xs cursor-pointer flex items-center justify-center transition-all"
                      title="Select card"
                    >
                      <input
                        type="checkbox"
                        checked={selectedAccordionIds.includes(rev.id)}
                        onChange={() => toggleAccordionSelect(rev.id)}
                        className="w-3.5 h-3.5 rounded text-amber-500 focus:ring-amber-500 cursor-pointer accent-amber-500"
                      />
                    </label>

                    <div className="absolute top-2 right-2 bg-[#0c1033]/85 backdrop-blur-xs px-2 py-0.5 rounded-full border border-white/20 text-white text-[10px] font-bold">
                      #{idx + 1}
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSingleDeleteAccordion(rev, idx);
                      }}
                      className="absolute bottom-2 right-2 p-1.5 rounded-lg bg-black/60 hover:bg-red-600 text-white opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                      title="Delete card"
                    >
                      <Trash2Icon size={12} />
                    </button>
                  </div>
                </div>
              ))}

              {!showAllCards && remainingCount > 0 && (
                <div
                  onClick={() => setShowAllCards(true)}
                  className="group cursor-pointer bg-amber-500/5 dark:bg-amber-500/10 border border-dashed border-amber-500/30 rounded-2xl p-4 flex flex-col items-center justify-center text-center gap-2 hover:bg-amber-500/10 hover:border-amber-500/50 transition-all min-h-[176px]"
                >
                  <div className="w-10 h-10 rounded-full bg-amber-500/20 text-amber-500 flex items-center justify-center font-bold text-sm">
                    +{remainingCount}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                      +{remainingCount} More Cards
                    </p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                      Click to expand all {items.length} cards
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </Accordion>

      <Modal
        isOpen={activeModal === TESTIMONIALS_GRID}
        onClose={() => setActiveModal(null)}
        title="Edit Testimonials Cards Showcase"
        subtitle="Modify section headers, upload testimonial cards, or bulk upload multiple review images."
        icon={SparklesIcon}
        maxWidth="max-w-4xl"
        footer={
          <>
            <Button variant="outline" size="sm" onClick={() => setActiveModal(null)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              size="sm"
              type="submit"
              form="testimonials-grid-form"
              isLoading={isSaving}
              leftIcon={<CheckIcon size={14} />}
            >
              Save Section Changes
            </Button>
          </>
        }
      >
        <Formik
          initialValues={getInitialTestimonials(testimonials)}
          enableReinitialize
          onSubmit={async (values) => {
            await updateSection("testimonials", getInitialTestimonials(values));
            setActiveModal(null);
          }}
        >
          {({ values, setFieldValue }) => {
            const isAllModalSelected =
              values.items?.length > 0 &&
              values.items.every((it) => selectedModalIds.includes(it.id));

            const toggleModalSelect = (id) => {
              setSelectedModalIds((prev) =>
                prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
              );
            };

            const handleModalSelectAll = () => {
              if (isAllModalSelected) {
                setSelectedModalIds([]);
              } else {
                setSelectedModalIds(values.items.map((it) => it.id));
              }
            };

            const onConfirmModalBulkDelete = async () => {
              if (!selectedModalIds.length) return;
              const ok = await confirm({
                title: "Remove Testimonial Cards",
                message: `Are you sure you want to remove ${selectedModalIds.length} selected testimonial card(s) from the list? Click 'Save Section Changes' to persist.`,
                confirmText: `Remove ${selectedModalIds.length} Cards`,
                confirmVariant: "delete",
              });
              if (ok) {
                const idSet = new Set(selectedModalIds.map(String));
                const remaining = (values.items || []).filter(
                  (it) => !idSet.has(String(it.id))
                );
                setFieldValue("items", remaining);
                setSelectedModalIds([]);
                showToast({
                  title: "Cards Removed",
                  message: `Removed ${selectedModalIds.length} cards. Click 'Save Section Changes' to persist.`,
                  type: TOAST_TYPE.SUCCESS,
                });
              }
            };

            const onSingleRemoveModal = async (item, idx, removeFn) => {
              const ok = await confirm({
                title: "Remove Testimonial Card",
                message: `Are you sure you want to remove Image #${idx + 1}? Click 'Save Section Changes' to persist.`,
                confirmText: "Remove Card",
                confirmVariant: "delete",
              });
              if (ok) {
                removeFn(idx);
                setSelectedModalIds((prev) =>
                  prev.filter((id) => id !== item.id)
                );
              }
            };

            return (
              <Form id="testimonials-grid-form" className="space-y-4">
                <FormikInput
                  name="tag_title"
                  label="Section Tag Title"
                  placeholder="Enter tag title"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <FormikInput
                    name="title_dark"
                    label="Heading Part 1 (Dark Text)"
                    placeholder="Enter primary heading"
                  />
                  <FormikInput
                    name="title_light"
                    label="Heading Part 2 (Amber Highlight)"
                    placeholder="Enter highlighted heading"
                  />
                </div>

                <FormikInput
                  as="textarea"
                  rows={2}
                  name="desc"
                  label="Section Description"
                  placeholder="Enter section description..."
                />

                <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <Label text={`Testimonial Images (${values.items?.length || 0})`} />
                      {values.items?.length > 0 && (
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
                            handleBulkUpload(results, values.items || [], setFieldValue),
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
                          handleAddTestimonial(setFieldValue, values.items || [])
                        }
                      >
                        Add Card
                      </Button>
                    </div>
                  </div>

                  <FieldArray name="items">
                    {({ remove }) => (
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                        {values.items && values.items.length > 0 ? (
                          values.items.map((item, idx) => (
                            <TestimonialImageCard
                              key={item.id || idx}
                              item={item}
                              idx={idx}
                              isSelected={selectedModalIds.includes(item.id)}
                              onToggleSelect={() => toggleModalSelect(item.id)}
                              onRemove={() => onSingleRemoveModal(item, idx, remove)}
                              onUpload={(url) =>
                                setFieldValue(`items.${idx}.image`, url)
                              }
                            />
                          ))
                        ) : (
                          <div className="col-span-full p-8 text-center text-xs text-slate-400 border border-dashed border-slate-300 dark:border-slate-800 rounded-xl">
                            No testimonial cards added yet. Click &ldquo;Add Card&rdquo; or &ldquo;Bulk Select Images&rdquo; above.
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
          title="Update Testimonials Sequence"
          maxWidth="max-w-[96vw] xl:max-w-[90vw]"
          columns="grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5"
          items={items.map((t, tIdx) => ({
            id: t.id,
            title: t.title || `Testimonial #${tIdx + 1}`,
            subtitle: t.role || "",
            image: t.image,
          }))}
          isSaving={isSaving}
          onSave={async (ordered) => {
            const byId = new Map(items.map((t) => [String(t.id), t]));
            const next = ordered.map((o) => byId.get(String(o.id))).filter(Boolean);
            await updateSection(
              "testimonials",
              { ...testimonials, items: next },
              {
                toastTitle: "Sequence Updated",
                toastMessage: "Testimonial card order saved. The website now follows this order.",
              },
            );
            return true;
          }}
        />
      )}
    </>
  );
};

export default TestimonialsGrid;
