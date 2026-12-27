import { useState, useMemo, useRef } from "react";
import Accordion from "../../../components/accordion";
import Button from "../../../components/button";
import RenderImage from "../../../components/render-image";
import ReorderModal from "../../../components/reorder-modal";
import MediaUploadDialog from "../../../components/media-upload-dialog";
import { MediaCardSkeleton } from "../../../components/skeleton";
import { usePageProvider } from "../provider";
import { VIDEO } from "../helper";
import { parseVideoUrl } from "../../../utils/video-url";
import { useConfirmModal } from "../../../components/confirm-modal";
import { useMediaUpload } from "../../../hooks/use-media-upload";
import {
  VideoIcon,
  PlusIcon,
  PencilIcon,
  Trash2Icon,
  CirclePlayIcon,
  HashIcon,
  SunIcon,
  PlayIcon,
  GripVerticalIcon,
  SearchIcon,
  UploadIcon,
} from "@animateicons/react/lucide";

const VideoCardPreview = ({ videoUrl, title = "", className = "" }) => {
  const parsed = parseVideoUrl(videoUrl);
  if (parsed.kind === "empty") return null;

  if (parsed.kind === "youtube" && parsed.thumbnailUrl) {
    return (
      <img
        src={parsed.thumbnailUrl}
        alt={title || "YouTube Video"}
        loading="lazy"
        className={className}
      />
    );
  }

  if (parsed.kind === "file") {
    return (
      <RenderImage
        fileKey={videoUrl}
        alt={title}
        loading="lazy"
        className={className}
        autoPlay={false}
        muted
        forceVideo
      />
    );
  }

  return (
    <div className="w-full h-full bg-gradient-to-br from-[#0c1033] via-[#151b4b] to-[#1b1969] flex items-center justify-center">
      <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/20 text-[10px] font-bold text-amber-300 uppercase tracking-wider">
        {parsed.kind === "vimeo" ? "Vimeo Video" : "External Link"}
      </span>
    </div>
  );
};

const renderVideoSequenceCard = (item, index) => (
  <div className="group relative w-full aspect-[16/10] bg-slate-950 overflow-hidden">
    <VideoCardPreview
      videoUrl={item.video}
      title={item.title}
      className="w-full h-full object-cover pointer-events-none"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-slate-950/45 pointer-events-none" />

    <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 z-10 pointer-events-none">
      <div className="flex items-center gap-1.5 min-w-0">
        <span className="px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[11px] font-black shadow-md shrink-0">
          #{index + 1}
        </span>
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-900/85 backdrop-blur-md border border-white/20 text-white text-[11px] font-semibold shadow-md truncate">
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
            title="Edit Video Details"
          >
            <PencilIcon size={12} />
          </button>
        )}
        <span className="w-7 h-7 rounded-full bg-slate-950/75 text-white backdrop-blur-md flex items-center justify-center shadow-md">
          <GripVerticalIcon size={13} />
        </span>
      </div>
    </div>

    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
      <div className="w-11 h-11 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center shadow-xl">
        <PlayIcon size={18} className="ml-0.5" />
      </div>
    </div>

    <div className="absolute inset-x-0 bottom-0 px-3 pb-2.5 pt-6 pointer-events-none z-10">
      <p className="text-xs font-bold text-white truncate" title={item.title}>{item.title}</p>
      <p className="text-[10px] font-medium text-amber-300/90">Drag to reorder</p>
    </div>
  </div>
);

const MomentsVideos = () => {
  const {
    moments,
    videos,
    updateSection,
    isSaving,
    isLoading,
    openAccordion,
    toggleAccordion,
    handleOpenAddVideo,
    handleOpenEditVideo,
    handleDeleteVideo,
    handleBulkDeleteVideos,
    handleBulkUploadVideos,
    bulkUploadingVideos,
    isSectionActive,
    toggleSectionStatus,
  } = usePageProvider();

  const { confirm } = useConfirmModal();

  const [search, setSearch] = useState("");
  const [selectedVideoIds, setSelectedVideoIds] = useState([]);
  const [isSequenceModalOpen, setIsSequenceModalOpen] = useState(false);
  const bulkFileInputRef = useRef(null);
  const mediaUpload = useMediaUpload();
  const isBulkBusy = bulkUploadingVideos || mediaUpload.isUploading;

  const filtered = useMemo(() => {
    if (!search.trim()) return videos;
    const q = search.toLowerCase();
    return videos.filter(
      (v) =>
        v.title?.toLowerCase().includes(q) ||
        v.tag?.toLowerCase().includes(q),
    );
  }, [videos, search]);

  const isAllSelected =
    filtered.length > 0 &&
    filtered.every((v) => selectedVideoIds.includes(v.id));

  const toggleSelectVideo = (id) => {
    setSelectedVideoIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleSelectAll = () => {
    if (isAllSelected) {
      setSelectedVideoIds([]);
    } else {
      setSelectedVideoIds(filtered.map((v) => v.id));
    }
  };

  const onConfirmBulkDelete = async () => {
    if (!selectedVideoIds.length) return;
    const ok = await confirm({
      title: "Bulk Delete Videos",
      message: `Are you sure you want to permanently delete ${selectedVideoIds.length} selected videos from the gallery? This action cannot be undone.`,
      confirmText: `Delete ${selectedVideoIds.length} Videos`,
      confirmVariant: "delete",
    });
    if (ok) {
      await handleBulkDeleteVideos(selectedVideoIds);
      setSelectedVideoIds([]);
    }
  };

  const onSingleDeleteVideo = async (video) => {
    const ok = await confirm({
      title: "Delete Video",
      message: `Are you sure you want to delete video "${video.title || `#${video.id}`}"? This action cannot be undone.`,
      confirmText: "Delete Video",
      confirmVariant: "delete",
    });
    if (ok) {
      handleDeleteVideo(video.id);
    }
  };

  return (
    <>
      <MediaUploadDialog {...mediaUpload.dialogProps} />
      <Accordion
        index={4}
        title={`Installation Reels & Project Videos (${videos.length} Total)`}
        subtitle="Drone footage, engineering walkthroughs, solar inverter synchronization, and on-site client handovers."
        icon={VideoIcon}
        isOpen={openAccordion === VIDEO}
        onToggle={() => toggleAccordion(VIDEO)}
        canEdit={false}
        isActive={isSectionActive(VIDEO)}
        onStatusToggle={() => toggleSectionStatus(VIDEO, "Videos Gallery")}
        extraActions={
          <div className="flex items-center gap-2 flex-wrap">
            <input
              type="file"
              ref={bulkFileInputRef}
              multiple
              accept="video/*"
              className="hidden"
              onChange={(e) => mediaUpload.selectFiles(e, handleBulkUploadVideos)}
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
                handleOpenAddVideo();
              }}
            >
              Add New Video
            </Button>
          </div>
        }
      >
        <div className="bg-slate-50 dark:bg-[#0c102c] p-4 sm:p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white dark:bg-[#101438] p-3 rounded-xl border border-slate-200/80 dark:border-slate-800">
            <div className="relative flex-1 max-w-sm">
              <SearchIcon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search videos by title or tag..."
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

              {selectedVideoIds.length > 0 && (
                <Button
                  variant="delete"
                  size="xs"
                  leftIcon={<Trash2Icon size={12} />}
                  onClick={onConfirmBulkDelete}
                >
                  Bulk Delete ({selectedVideoIds.length})
                </Button>
              )}

              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                Showing {filtered.length} of {videos.length} videos
                {selectedVideoIds.length > 0 ? ` (${selectedVideoIds.length} selected)` : ""}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {isBulkBusy && (
              <>
                <MediaCardSkeleton key="bulk-vid-skel-1" height="h-36" />
                <MediaCardSkeleton key="bulk-vid-skel-2" height="h-36" />
                <MediaCardSkeleton key="bulk-vid-skel-3" height="h-36" />
              </>
            )}
            {isLoading && videos.length === 0 ? (
              Array.from({ length: 6 }).map((_, idx) => (
                <MediaCardSkeleton key={`init-vid-skel-${idx}`} height="h-36" />
              ))
            ) : (
              filtered.map((video, idx) => (
                <div
                  key={video.id || idx}
                  onClick={() => toggleSelectVideo(video.id)}
                  className={`group bg-white dark:bg-[#101438] border rounded-2xl overflow-hidden shadow-2xs hover:shadow-md transition-all duration-200 flex flex-col justify-between cursor-pointer ${selectedVideoIds.includes(video.id)
                    ? "border-amber-500 ring-2 ring-amber-500/60 bg-amber-500/5 dark:bg-amber-500/10"
                    : "border-slate-200/90 dark:border-slate-800/90 hover:border-amber-400/50"
                    }`}
                >
                  <div>
                    <div className="h-36 overflow-hidden bg-slate-950 relative flex items-center justify-center">
                      <VideoCardPreview
                        videoUrl={video.video}
                        title={video.title}
                        className="w-full h-full object-cover"
                      />
                      <label
                        onClick={(e) => e.stopPropagation()}
                        className="absolute top-2.5 left-2.5 z-10 p-1 rounded-md bg-black/60 hover:bg-black/80 backdrop-blur-xs cursor-pointer flex items-center justify-center transition-all"
                        title="Select video"
                      >
                        <input
                          type="checkbox"
                          checked={selectedVideoIds.includes(video.id)}
                          onChange={() => toggleSelectVideo(video.id)}
                          className="w-3.5 h-3.5 rounded text-amber-500 focus:ring-amber-500 cursor-pointer accent-amber-500"
                        />
                      </label>
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/20 transition-colors pointer-events-none">
                        <div className="w-10 h-10 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                          <CirclePlayIcon size={22} />
                        </div>
                      </div>
                      {video.tag && (
                        <div className="absolute top-2.5 right-2.5 bg-[#0c1033]/80 backdrop-blur-xs px-2.5 py-0.5 rounded-full border border-white/20 text-white text-[10px] font-bold">
                          {video.tag}
                        </div>
                      )}
                    </div>

                    <div className="p-3.5 space-y-1">
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white line-clamp-1">
                        {video.title || "Untitled Video"}
                      </h4>
                      <p className="text-[11px] font-mono text-slate-400 truncate">
                        {video.video}
                      </p>
                    </div>
                  </div>

                  <div className="p-3 pt-2 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                    <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400 font-mono">
                      #{idx + 1}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenEditVideo(video);
                        }}
                        className="px-2.5 py-1 rounded-lg text-xs font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-amber-500 hover:text-slate-950 transition-colors flex items-center gap-1 cursor-pointer"
                      >
                        <PencilIcon size={11} />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSingleDeleteVideo(video);
                        }}
                        className="p-1 rounded-lg text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer"
                        title="Delete Video"
                      >
                        <Trash2Icon size={14} />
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
          title="Customize & Reorder Videos Grid"
          subtitle="Matches the live website video grid. Drag cards to change positions or click edit on any video."
          items={videos.map((v) => ({
            id: v.id,
            title: v.title || "Video",
            subtitle: v.tag || "",
            video: v.video,
            onEdit: () => handleOpenEditVideo(v),
          }))}
          renderCard={renderVideoSequenceCard}
          maxWidth="max-w-[96vw] xl:max-w-[90vw]"
          columns="grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 items-start"
          isSaving={isSaving}
          onSave={async (ordered) => {
            const byId = new Map(videos.map((v) => [String(v.id), v]));
            const next = ordered.map((o) => byId.get(String(o.id))).filter(Boolean);
            await updateSection(
              "moments",
              { ...moments, videos: next },
              {
                toastTitle: "Sequence Updated",
                toastMessage: "Video order saved. The website now follows this order.",
              },
            );
            setIsSequenceModalOpen(false);
          }}
        />
      )}
    </>
  );
};

export default MomentsVideos;
