import { useState, useMemo, useRef } from "react";
import Accordion from "../../../components/accordion";
import Button from "../../../components/button";
import SectionHeading from "../../../components/section-heading";
import RenderImage from "../../../components/render-image";
import ReorderModal from "../../../components/reorder-modal";
import MediaUploadDialog from "../../../components/media-upload-dialog";
import { MediaCardSkeleton } from "../../../components/skeleton";
import { usePageProvider } from "../provider";
import { PHOTO, HEADER } from "../helper";
import { useConfirmModal } from "../../../components/confirm-modal";
import { useMediaUpload } from "../../../hooks/use-media-upload";
import {
  CameraIcon,
  PlusIcon,
  PencilIcon,
  Trash2Icon,
  SearchIcon,
  UploadIcon,
  HashIcon,
  GripVerticalIcon,
  SunIcon,
  ZoomInIcon,
} from "@animateicons/react/lucide";

// Mirrors the website masonry (moments-grid.js) so the sequence preview matches the live layout.
const CARD_ASPECT_RATIOS = [
  "aspect-[4/5]", "aspect-[16/11]", "aspect-[3/4]", "aspect-square",
  "aspect-[16/10]", "aspect-[4/5]", "aspect-[3/2]", "aspect-[3/4]",
  "aspect-square", "aspect-[16/11]", "aspect-[4/5]", "aspect-[16/10]",
];

// Sequence modal card: mirrors the website MomentCard UI (moments-grid.js) with drag & quick-edit controls.
const renderPhotoSequenceCard = (item, index, meta) => {
  const aspectClass =
    meta?.aspectStyle
      ? ""
      : meta?.aspectClass || CARD_ASPECT_RATIOS[index % CARD_ASPECT_RATIOS.length];
  return (
    <div
      style={meta?.aspectStyle}
      className={`group relative w-full ${aspectClass} rounded-2xl overflow-hidden bg-slate-50 dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800`}
    >
      <RenderImage
        fileKey={item.image}
        alt={item.title || "Raysteeds Moment"}
        loading="lazy"
        className="w-full h-full object-cover pointer-events-none transition-transform duration-500 group-hover:scale-105"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-slate-950/35 pointer-events-none" />

      <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 z-10 pointer-events-none">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[11px] font-black shadow-md shrink-0">
            #{index + 1}
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-900/80 backdrop-blur-md border border-white/20 text-white text-[11px] font-semibold shadow-md truncate">
            <SunIcon size={11} className="text-amber-400 shrink-0" />
            <span className="truncate">{item.subtitle || "Raysteeds"}</span>
          </span>
        </div>

        <div className="flex items-center gap-1 shrink-0 pointer-events-auto">
          {item.onEdit && (
            <button
              type="button"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                item.onEdit();
              }}
              className="w-7 h-7 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 flex items-center justify-center shadow-md cursor-pointer transition-colors"
              title="Edit Photo Details"
            >
              <PencilIcon size={12} />
            </button>
          )}
          <span className="w-7 h-7 rounded-full bg-slate-950/75 text-white backdrop-blur-md flex items-center justify-center shadow-md">
            <GripVerticalIcon size={13} />
          </span>
        </div>
      </div>

      <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-end justify-between gap-2 pointer-events-none z-10">
        <div className="min-w-0">
          {item.title && item.title !== "Photo" && (
            <p className="text-xs font-bold text-white truncate drop-shadow-xs">
              {item.title}
            </p>
          )}
          <p className="text-[10px] font-semibold text-amber-300/95">
            Drag to reorder
          </p>
        </div>
        <span className="w-7 h-7 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
          <ZoomInIcon size={13} />
        </span>
      </div>
    </div>
  );
};

const MomentsPhotos = () => {
  const {
    moments,
    photos,
    updateSection,
    isSaving,
    isLoading,
    openAccordion,
    toggleAccordion,
    setActiveModal,
    handleOpenAddPhoto,
    handleOpenEditPhoto,
    handleDeletePhoto,
    handleBulkDeletePhotos,
    handleBulkUploadPhotos,
    bulkUploading,
    isSectionActive,
    toggleSectionStatus,
  } = usePageProvider();

  const { confirm } = useConfirmModal();

  const [search, setSearch] = useState("");
  const [selectedPhotoIds, setSelectedPhotoIds] = useState([]);
  const [isSequenceModalOpen, setIsSequenceModalOpen] = useState(false);
  const bulkFileInputRef = useRef(null);
  const mediaUpload = useMediaUpload();
  const isBulkBusy = bulkUploading || mediaUpload.isUploading;

  const filtered = useMemo(() => {
    if (!search.trim()) return photos;
    const q = search.toLowerCase();
    return photos.filter(
      (p) =>
        p.title?.toLowerCase().includes(q) ||
        p.tag?.toLowerCase().includes(q)
    );
  }, [photos, search]);

  const isAllSelected =
    filtered.length > 0 &&
    filtered.every((p) => selectedPhotoIds.includes(p.id));

  const toggleSelectPhoto = (id) => {
    setSelectedPhotoIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (isAllSelected) {
      setSelectedPhotoIds([]);
    } else {
      setSelectedPhotoIds(filtered.map((p) => p.id));
    }
  };

  const onConfirmBulkDelete = async () => {
    if (!selectedPhotoIds.length) return;
    const ok = await confirm({
      title: "Bulk Delete Photos",
      message: `Are you sure you want to permanently delete ${selectedPhotoIds.length} selected photos from the gallery? This action cannot be undone.`,
      confirmText: `Delete ${selectedPhotoIds.length} Photos`,
      confirmVariant: "delete",
    });
    if (ok) {
      handleBulkDeletePhotos(selectedPhotoIds);
      setSelectedPhotoIds([]);
    }
  };

  const onSingleDeletePhoto = async (photo) => {
    const ok = await confirm({
      title: "Delete Photo",
      message: `Are you sure you want to delete photo "${photo.title || `#${photo.id}`}"? This action cannot be undone.`,
      confirmText: "Delete Photo",
      confirmVariant: "delete",
    });
    if (ok) {
      handleDeletePhoto(photo.id);
    }
  };

  return (
    <>
      <MediaUploadDialog {...mediaUpload.dialogProps} />
      <Accordion
        index={3}
        title={`Site Installation Photos & Milestones Gallery (${photos.length} Total)`}
        subtitle="Behind-the-scenes photography from rooftop installations, solar arrays, team events, and commercial commissioning."
        icon={CameraIcon}
        isOpen={openAccordion === PHOTO}
        onToggle={() => toggleAccordion(PHOTO)}
        canEdit={false}
        isActive={isSectionActive(PHOTO)}
        onStatusToggle={() => toggleSectionStatus(PHOTO, "Photos Gallery")}
        extraActions={
          <div className="flex items-center gap-2">
            <input
              type="file"
              ref={bulkFileInputRef}
              multiple
              accept="image/*"
              className="hidden"
              onChange={(e) => mediaUpload.selectFiles(e, handleBulkUploadPhotos)}
            />
            <Button
              variant="outline"
              size="xs"
              leftIcon={<UploadIcon size={13} />}
              isLoading={isBulkBusy}
              onClick={(e) => {
                e.stopPropagation();
                bulkFileInputRef.current?.click();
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
              Customize Grid &amp; Sequence
            </Button>
            <Button
              variant="primary"
              size="xs"
              leftIcon={<PlusIcon size={13} />}
              onClick={(e) => {
                e.stopPropagation();
                handleOpenAddPhoto();
              }}
            >
              Add New Photo
            </Button>
          </div>
        }
      >
        <div className="bg-slate-50 dark:bg-[#0c102c] p-4 sm:p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4">
          <div className="pb-3 border-b border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex-1">
              <SectionHeading
                tag_title={moments?.tag_title}
                title_dark={moments?.title_dark}
                title_light={moments?.title_light}
                desc={moments?.desc}
                align="left"
                descClassName="text-slate-600 dark:text-slate-300 line-clamp-2"
              />
            </div>
            <Button
              variant="outline"
              size="xs"
              leftIcon={<PencilIcon size={12} />}
              onClick={() => setActiveModal(HEADER)}
            >
              Edit Section Heading
            </Button>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white dark:bg-[#101438] p-3 rounded-xl border border-slate-200/80 dark:border-slate-800">
            <div className="relative flex-1 max-w-sm">
              <SearchIcon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search photos by title or tag..."
                className="w-full pl-9 pr-3.5 py-1.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-[#080b20] text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-hidden focus:border-amber-500"
              />
            </div>

            <div className="flex items-center gap-2.5 flex-wrap justify-between sm:justify-end">
              <label className="inline-flex items-center gap-2 cursor-pointer select-none text-xs font-bold text-slate-700 dark:text-slate-300">
                <input
                  type="checkbox"
                  checked={isAllSelected}
                  onChange={handleSelectAll}
                  className="w-4 h-4 rounded text-amber-500 focus:ring-amber-500 cursor-pointer accent-amber-500"
                />
                <span>{isAllSelected ? "Deselect All" : "Select All"}</span>
              </label>

              {selectedPhotoIds.length > 0 && (
                <Button
                  variant="delete"
                  size="xs"
                  leftIcon={<Trash2Icon size={12} />}
                  onClick={onConfirmBulkDelete}
                >
                  Bulk Delete ({selectedPhotoIds.length})
                </Button>
              )}

              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                Showing {filtered.length} of {photos.length} photos
                {selectedPhotoIds.length > 0 ? ` (${selectedPhotoIds.length} selected)` : ""}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {isBulkBusy && (
              <>
                <MediaCardSkeleton key="bulk-skel-1" height="h-28" />
                <MediaCardSkeleton key="bulk-skel-2" height="h-28" />
                <MediaCardSkeleton key="bulk-skel-3" height="h-28" />
                <MediaCardSkeleton key="bulk-skel-4" height="h-28" />
              </>
            )}
            {isLoading && photos.length === 0 ? (
              Array.from({ length: 10 }).map((_, idx) => (
                <MediaCardSkeleton key={`init-skel-${idx}`} height="h-28" />
              ))
            ) : (
              filtered.map((photo, idx) => (
                <div
                  key={photo.id || idx}
                  onClick={() => toggleSelectPhoto(photo.id)}
                  className={`group bg-white dark:bg-[#101438] border rounded-2xl overflow-hidden shadow-2xs hover:shadow-md transition-all duration-200 flex flex-col justify-between cursor-pointer ${selectedPhotoIds.includes(photo.id)
                    ? "border-amber-500 ring-2 ring-amber-500/60 bg-amber-500/5 dark:bg-amber-500/10"
                    : "border-slate-200/90 dark:border-slate-800/90 hover:border-amber-400/50"
                    }`}
                >
                  <div>
                    <div className="h-28 overflow-hidden bg-slate-50 dark:bg-slate-900 relative">
                      <RenderImage
                        fileKey={photo.img}
                        alt={photo.alt || photo.title || "Photo"}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <label
                        onClick={(e) => e.stopPropagation()}
                        className="absolute top-2 left-2 z-10 p-1 rounded-md bg-black/60 hover:bg-black/80 backdrop-blur-xs cursor-pointer flex items-center justify-center transition-all"
                        title="Select photo"
                      >
                        <input
                          type="checkbox"
                          checked={selectedPhotoIds.includes(photo.id)}
                          onChange={() => toggleSelectPhoto(photo.id)}
                          className="w-3.5 h-3.5 rounded text-amber-500 focus:ring-amber-500 cursor-pointer accent-amber-500"
                        />
                      </label>
                      {photo.tag && (
                        <div className="absolute top-2 right-2 bg-[#0c1033]/80 backdrop-blur-xs px-2 py-0.5 rounded-full border border-white/20 text-white text-[9px] font-bold">
                          {photo.tag}
                        </div>
                      )}
                    </div>

                    <div className="p-2.5">
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">
                        {photo.title || "Untitled Moment"}
                      </h4>
                    </div>
                  </div>

                  <div
                    className="p-2 pt-1 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span className="text-[10px] font-bold font-mono text-amber-600 dark:text-amber-400">
                      #{idx + 1}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleOpenEditPhoto(photo)}
                        className="p-1 rounded-md text-slate-600 dark:text-slate-300 hover:text-amber-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                        title="Edit Photo"
                      >
                        <PencilIcon size={12} />
                      </button>
                      <button
                        type="button"
                        onClick={() => onSingleDeletePhoto(photo)}
                        className="p-1 rounded-md text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer"
                        title="Delete Photo"
                      >
                        <Trash2Icon size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </Accordion>

      {isSequenceModalOpen && (
        <ReorderModal
          isOpen={isSequenceModalOpen}
          onClose={() => setIsSequenceModalOpen(false)}
          title="Customize & Reorder Photos Grid"
          subtitle="Matches the live website masonry grid. Drag cards to change positions or click edit on any photo."
          items={photos.map((p) => ({
            id: p.id,
            title: p.title || "Photo",
            subtitle: p.tag || "",
            image: p.img,
            onEdit: () => handleOpenEditPhoto(p),
          }))}
          renderCard={renderPhotoSequenceCard}
          maxWidth="max-w-[96vw] xl:max-w-[90vw]"
          masonry
          isSaving={isSaving}
          onSave={async (ordered) => {
            const byId = new Map(photos.map((p) => [String(p.id), p]));
            const next = ordered.map((o) => byId.get(String(o.id))).filter(Boolean);
            await updateSection(
              "moments",
              { ...moments, photos: next },
              {
                toastTitle: "Sequence Updated",
                toastMessage: "Photo order saved. The website now follows this order.",
              },
            );
            return true;
          }}
        />
      )}
    </>
  );
};

export default MomentsPhotos;
