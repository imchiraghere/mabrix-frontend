import React, { useState, useCallback, useMemo, useRef, useEffect } from "react";
import { ZoomInIcon, SunIcon, VideoIcon, PlayIcon, ImageIcon, ExternalLinkIcon } from "@animateicons/react/lucide";
import SectionHeading from "@/components/global/section-heading";
import ImagePreviewModal from "@/components/global/image-preview-modal";
import RenderImage from "@/components/global/render-image";
import useProgressiveRender from "@/utils/hooks/use-progressive-render";
import { getFileSignedUrl } from "@/api/files";
import { parseVideoUrl } from "@/utils/video-url";
import { CONTAINER_CLASS, MOMENTS_GRID_DEFAULTS } from "@/utils/const";

const DIRECT_URL_REGEX = /^(https?:|blob:|data:|\/)/i;
const formatVideoSrc = (url) => (url.includes("#") ? url : `${url}#t=0.1`);

const isAutoNumericTitle = (val) => {
  const str = String(val ?? "").trim();
  return !str || /^\d+$/.test(str);
};

const getResponsivePhotoCols = (width) => {
  if (!width || width >= 1024) return 4;
  if (width >= 768) return 3;
  return width >= 640 ? 2 : 1;
};

const getShortestColIndex = (heights) => {
  let minCol = 0;
  for (let c = 1; c < heights.length; c++) {
    if (heights[c] < heights[minCol]) minCol = c;
  }
  return minCol;
};

const MomentCard = ({ item, index, aspectClass, aspectStyle, onOpenPreview }) => (
  <div
    id={`moment-item-${index}`}
    onClick={(e) => {
      e.preventDefault();
      e.stopPropagation();
      onOpenPreview(index);
    }}
    style={aspectStyle}
    className={`group relative w-full ${aspectClass} rounded-2xl sm:rounded-3xl overflow-hidden bg-slate-50 border border-slate-200/90 hover:border-amber-400 shadow-sm hover:shadow-[0_16px_36px_rgba(255,190,24,0.18)] transition-all duration-300 transform hover:-translate-y-1.5 cursor-pointer select-none`}
  >
    <div className="absolute inset-0">
      <RenderImage
        fileKey={item.img}
        alt={item.title || item.alt || "MABRIX Moment"}
        loading="lazy"
        fillSkeleton
        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
      />
    </div>

    <div className="absolute inset-0 bg-slate-950/35 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-between p-3.5 sm:p-4.5 pointer-events-none z-20">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md border border-white/20 text-white text-xs font-semibold shadow-md">
          <SunIcon size={13} className="text-amber-400" />
          <span>MABRIX</span>
        </span>
        <span className="w-9 h-9 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center shadow-lg transform translate-y-1 group-hover:translate-y-0 transition-transform">
          <ZoomInIcon size={17} />
        </span>
      </div>
      <div />
    </div>
  </div>
);

const VideoCard = ({ item, index, onOpenPreview }) => {
  const rawVideo = item?.video || "";
  const parsedVideo = parseVideoUrl(rawVideo);
  const isFileVideo = parsedVideo.kind === "file";
  const isExternalLink = parsedVideo.kind === "external";
  const isDirectVideo = isFileVideo && DIRECT_URL_REGEX.test(rawVideo);
  const posterSrc = parsedVideo.thumbnailUrl || item?.poster || item?.thumbnail || item?.img || undefined;

  const [isLoaded, setIsLoaded] = useState(() => !isFileVideo && !posterSrc);
  const [videoSrc, setVideoSrc] = useState(() => (rawVideo && isDirectVideo ? formatVideoSrc(rawVideo) : ""));
  const videoRef = useRef(null);

  useEffect(() => {
    if (!rawVideo || !isFileVideo) return undefined;
    if (isDirectVideo) {
      setVideoSrc(formatVideoSrc(rawVideo));
      return undefined;
    }

    let active = true;
    getFileSignedUrl({ file_url: rawVideo })
      .then((res) => {
        if (!active) return;
        const resolved = res?.data?.data || res?.data?.url || (typeof res?.data === "string" ? res.data : "");
        if (resolved) setVideoSrc(formatVideoSrc(resolved));
      })
      .catch(() => { });

      return () => {
        active = false;
      };
    }, [rawVideo, isFileVideo, isDirectVideo]);

  const handleMouseEnter = () => {
    if (isFileVideo && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => { });
    }
  };

const handleMouseLeave = () => {
  if (isFileVideo && videoRef.current) {
    videoRef.current.pause();
    videoRef.current.currentTime = 0.1;
  }
};

const badgeLabel =
  parsedVideo.kind === "youtube"
    ? "YOUTUBE"
    : parsedVideo.kind === "vimeo"
      ? "VIMEO"
      : isExternalLink
        ? "EXTERNAL"
        : "VIDEO";

return (
  <div
    id={`moment-video-${index}`}
    onClick={(e) => {
      e.preventDefault();
      e.stopPropagation();
      if (isExternalLink) {
        window.open(parsedVideo.originalUrl, "_blank", "noopener,noreferrer");
        return;
      }
      onOpenPreview(index);
    }}
    onMouseEnter={handleMouseEnter}
    onMouseLeave={handleMouseLeave}
    className="group relative w-full aspect-[16/10] rounded-2xl sm:rounded-3xl overflow-hidden bg-[#101438] border border-slate-200/90 hover:border-amber-400 shadow-sm hover:shadow-[0_16px_36px_rgba(255,190,24,0.22)] transition-all duration-300 transform hover:-translate-y-1.5 cursor-pointer select-none"
  >
    {!isLoaded && (
      <div className="absolute inset-0 bg-gradient-to-br from-[#0c1033] via-[#151b4b] to-[#1b1969] animate-pulse flex flex-col items-center justify-center gap-2 z-15 pointer-events-none">
        <SunIcon size={28} className="text-amber-400 animate-spin" />
        <span className="text-[11px] font-semibold text-slate-300 uppercase tracking-wider">
          Loading Video...
        </span>
      </div>
    )}

            {isFileVideo ? (
              videoSrc && (
                <video
                  ref={videoRef}
                  src={videoSrc}
                  poster={posterSrc}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  onLoadedData={() => setIsLoaded(true)}
                  onCanPlay={() => setIsLoaded(true)}
                  onError={() => setIsLoaded(true)}
                  className={`w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105 ${isLoaded ? "opacity-100" : "opacity-0"}`}
                />
              )
            ) : (
              posterSrc && (
                <img
                  src={posterSrc}
                  alt={item?.title || "MABRIX Video"}
                  loading="lazy"
                  onLoad={() => setIsLoaded(true)}
                  onError={() => setIsLoaded(true)}
                  className={`w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105 ${isLoaded ? "opacity-100" : "opacity-0"}`}
                />
              )
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-[#0c1033]/75 via-transparent to-[#0c1033]/25 group-hover:from-[#0c1033]/85 transition-all duration-300 pointer-events-none" />

            <div className="absolute top-3.5 sm:top-4 left-3.5 sm:left-4 right-3.5 sm:right-4 flex items-center justify-between pointer-events-none z-20">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/85 backdrop-blur-md border border-white/20 text-white text-xs font-semibold shadow-md">
                <SunIcon size={13} className="text-amber-400" />
                <span>{item.tag || "MABRIX"}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-bold shadow-md">
                <VideoIcon size={13} />
                <span>{badgeLabel}</span>
              </span>
            </div>

            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center shadow-2xl transition-all duration-300 transform group-hover:scale-125 group-hover:bg-[#ffbe18] group-hover:shadow-[0_0_35px_rgba(255,190,24,0.75)]">
                {isExternalLink ? (
                  <ExternalLinkIcon size={24} className="text-slate-950" />
                ) : (
                  <PlayIcon size={26} className="ml-0.5 text-slate-950 transition-transform duration-300 group-hover:scale-110" />
                )}
              </div>
            </div>

                <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 pointer-events-none z-20">
                  {!isAutoNumericTitle(item?.title) && (
                    <h3 className="text-white text-sm sm:text-base font-bold line-clamp-1 group-hover:text-amber-300 transition-colors drop-shadow-sm">
                      {item.title}
                    </h3>
                  )}
                  <p className="text-slate-300 text-xs mt-1 flex items-center gap-1.5 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                    <span>{isExternalLink ? "Click to open video link" : "Click to watch full screen"}</span>
                  </p>
                </div>
              </div>
            );
};

            const EmptyMomentsCard = ({type}) => {
  const isVideo = type === "videos";
            const Icon = isVideo ? VideoIcon : ImageIcon;

            return (
            <div className="w-full max-w-xl mx-auto py-12 sm:py-16 px-6 rounded-3xl bg-white border border-slate-200/80 shadow-xs text-center">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-400/30 text-amber-500 flex items-center justify-center mx-auto mb-4">
                <Icon size={26} />
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-[#1b1969]">
                {isVideo ? "No Videos Available Yet" : "No Photos Available Yet"}
              </h3>
              <p className="text-xs sm:text-sm font-medium text-slate-500 mt-1.5 max-w-sm mx-auto leading-relaxed">
                {isVideo
                  ? "We haven't added any captured videos yet. Please check back soon for project highlights."
                  : "We haven't added any captured photos yet. Please check back soon for project highlights."}
              </p>
            </div>
            );
};

            const MomentsGrid = ({data = {}}) => {
  const [activeTab, setActiveTab] = useState("photos");
            const [isModalOpen, setIsModalOpen] = useState(false);
            const [selectedModalIndex, setSelectedModalIndex] = useState(0);
            const [photoCols, setPhotoCols] = useState(4);
            const containerRef = useRef(null);
            const [minHeight, setMinHeight] = useState(600);

  useEffect(() => {
    const handleResize = () => setPhotoCols(getResponsivePhotoCols(window.innerWidth));
            handleResize();
            window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const allPhotos = useMemo(() => data?.photos || [], [data]);
  const allVideos = useMemo(() => data?.videos || [], [data]);

            const {
              visibleCount: visiblePhotoCount,
            hasMore: hasMorePhotos,
            sentinelRef: photoSentinelRef,
  } = useProgressiveRender({
              totalCount: allPhotos.length,
            initialCount: MOMENTS_GRID_DEFAULTS.INITIAL_PHOTOS_COUNT,
            batchSize: MOMENTS_GRID_DEFAULTS.PHOTOS_BATCH_SIZE,
            enabled: activeTab === "photos",
  });

            const {
              visibleCount: visibleVideoCount,
            hasMore: hasMoreVideos,
            sentinelRef: videoSentinelRef,
  } = useProgressiveRender({
              totalCount: allVideos.length,
            initialCount: MOMENTS_GRID_DEFAULTS.INITIAL_VIDEOS_COUNT,
            batchSize: MOMENTS_GRID_DEFAULTS.VIDEOS_BATCH_SIZE,
            enabled: activeTab === "videos",
  });

  const visiblePhotos = useMemo(() => allPhotos.slice(0, visiblePhotoCount), [allPhotos, visiblePhotoCount]);
  const visibleVideos = useMemo(() => allVideos.slice(0, visibleVideoCount), [allVideos, visibleVideoCount]);

  // Distribute by shortest column and align the final row across columns.
  const photoColumnBuckets = useMemo(() => {
    const count = Math.max(1, photoCols);
            const cols = Array.from({length: count }, () => []);
            const heights = Array(count).fill(0);
            const gapNorm = count === 3 ? 0.085 : 0.072;
            const total = allPhotos.length;
    const tailSize = count > 1 && total > 0 ? Math.min(total, count * 2) : 0;
            const tailStart = total - tailSize;
            const visibleLen = visiblePhotos.length;
    const alignTail = count > 1 && visibleLen === total && visibleLen > tailStart;
            const directEnd = alignTail ? tailStart : visibleLen;

            for (let index = 0; index < directEnd; index++) {
      const minCol = getShortestColIndex(heights);
            const preset = MOMENTS_GRID_DEFAULTS.CARD_ASPECT_RATIOS[index % MOMENTS_GRID_DEFAULTS.CARD_ASPECT_RATIOS.length];
            cols[minCol].push({item: visiblePhotos[index], index, aspectClass: preset.cls, aspectStyle: undefined });
            heights[minCol] += preset.ratio + gapNorm;
    }

            if (alignTail) {
      const simHeights = [...heights];
            const tailPlacements = [];
            const lastInCol = Array(count).fill(-1);

            for (let index = tailStart; index < total; index++) {
        const minCol = getShortestColIndex(simHeights);
            const preset = MOMENTS_GRID_DEFAULTS.CARD_ASPECT_RATIOS[index % MOMENTS_GRID_DEFAULTS.CARD_ASPECT_RATIOS.length];
            tailPlacements.push({index, col: minCol, preset });
            lastInCol[minCol] = index;
            simHeights[minCol] += preset.ratio + gapNorm;
      }

            for (const entry of tailPlacements) {
        if (entry.index !== lastInCol[entry.col]) {
              cols[entry.col].push({
                item: visiblePhotos[entry.index],
                index: entry.index,
                aspectClass: entry.preset.cls,
                aspectStyle: undefined,
              });
            heights[entry.col] += entry.preset.ratio + gapNorm;
        }
      }

            let minPossible = 0;
            let maxPossible = Infinity;
            for (let c = 0; c < count; c++) {
        if (lastInCol[c] === -1) {
              minPossible = Math.max(minPossible, heights[c]);
        } else {
              minPossible = Math.max(minPossible, heights[c] + 0.56 + gapNorm);
            maxPossible = Math.min(maxPossible, heights[c] + 1.45 + gapNorm);
        }
      }
            const targetH = Math.max(minPossible, Math.min(maxPossible, (minPossible + maxPossible) / 2));

            for (const entry of tailPlacements) {
        if (entry.index === lastInCol[entry.col]) {
          const neededRatio = Math.max(0.56, Math.min(1.45, targetH - heights[entry.col] - gapNorm));
            cols[entry.col].push({
              item: visiblePhotos[entry.index],
            index: entry.index,
            aspectClass: "",
            aspectStyle: {aspectRatio: (1 / neededRatio).toFixed(4) },
          });
            heights[entry.col] += neededRatio + gapNorm;
        }
      }
    }

            return cols;
  }, [visiblePhotos, photoCols, allPhotos.length]);

            const handleTabChange = useCallback(
    (e, newTab) => {
              e?.preventDefault();
            if (newTab === activeTab) return;

      if (containerRef.current && containerRef.current.offsetHeight > minHeight) {
              setMinHeight(containerRef.current.offsetHeight);
      }

            const html = document.documentElement;
            const originalBehavior = html.style.scrollBehavior;
            html.style.scrollBehavior = "auto";
            const currentScroll = window.scrollY;

            setActiveTab(newTab);

            window.scrollTo({top: currentScroll, left: 0, behavior: "instant" });
      requestAnimationFrame(() => {
              window.scrollTo({ top: currentScroll, left: 0, behavior: "instant" });
            html.style.scrollBehavior = originalBehavior;
      });
    },
            [activeTab, minHeight]
            );

  const handleOpenPreview = useCallback((index) => {
              setSelectedModalIndex(index);
            setIsModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
              setIsModalOpen(false);
  }, []);

            const tabs = [
            {id: "photos", label: "Photos", count: allPhotos.length, Icon: ImageIcon },
            {id: "videos", label: "Videos", count: allVideos.length, Icon: VideoIcon },
            ];

            return (
            <section
              style={{ overflowAnchor: "none" }}
              className="py-6 sm:py-8 lg:py-10 bg-slate-50/70 relative overflow-x-clip"
            >
              <div className="absolute top-1/4 -left-40 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute bottom-1/4 -right-40 w-96 h-96 bg-amber-300/10 rounded-full blur-3xl pointer-events-none" />

              <div className={CONTAINER_CLASS}>
                <div className="flex flex-col items-center text-center mb-8 sm:mb-12">
                  <SectionHeading
                    tag_title={data?.tag_title}
                    title_dark={data?.title_dark}
                    title_light={data?.title_light}
                    desc={data?.desc}
                    align="center"
                    className="!mb-4"
                  />

                  <div className="mt-2 sm:mt-4">
                    <div className="relative inline-flex p-1.5 rounded-full bg-slate-200/90 border border-slate-300 shadow-[inset_0_2px_4px_rgba(0,0,0,0.06)]">
                      <div
                        className={`absolute top-1.5 bottom-1.5 left-1.5 w-[calc(50%-6px)] rounded-full bg-gradient-to-r from-slate-900 to-[#101438] shadow-md transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ${activeTab === "photos" ? "translate-x-0" : "translate-x-full"
                          }`}
                      />

                      {tabs.map(({ id, label, count, Icon }) => {
                        const isActive = activeTab === id;
                        return (
                          <button
                            key={id}
                            type="button"
                            id={`tab-button-${id}`}
                            onClick={(e) => handleTabChange(e, id)}
                            className={`relative z-10 flex items-center justify-center gap-2 sm:gap-2.5 px-6 sm:px-8 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer select-none ${isActive ? "text-amber-400" : "text-slate-600 hover:text-slate-900"
                              }`}
                          >
                            <Icon size={17} />
                            <span>{label}</span>
                            <span
                              className={`px-2 py-0.5 rounded-full text-[11px] font-bold transition-colors duration-300 ${isActive
                                ? "bg-amber-400/20 text-amber-300 border border-amber-400/30"
                                : "bg-white/90 text-slate-700 shadow-xs"
                                }`}
                            >
                              {count}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div ref={containerRef} style={{ minHeight: `${minHeight}px`, overflowAnchor: "none" }} className="relative w-full">
                  {activeTab === "photos" ? (
                    allPhotos.length === 0 ? (
                      <EmptyMomentsCard type="photos" />
                    ) : (
                      <div key="tab-photos" className="w-full">
                        <div
                          className="grid gap-4 sm:gap-5 lg:gap-6 items-start"
                          style={{ gridTemplateColumns: `repeat(${photoColumnBuckets.length}, minmax(0, 1fr))` }}
                        >
                          {photoColumnBuckets.map((colItems, colIdx) => (
                            <div key={colIdx} className="flex flex-col gap-4 sm:gap-5 lg:gap-6 min-w-0">
                              {colItems.map(({ item, index, aspectClass, aspectStyle }) => (
                                <div key={item?.id ?? index} className="w-full">
                                  <MomentCard
                                    item={item}
                                    index={index}
                                    aspectClass={aspectClass}
                                    aspectStyle={aspectStyle}
                                    onOpenPreview={handleOpenPreview}
                                  />
                                </div>
                              ))}
                            </div>
                          ))}
                        </div>

                        <div ref={photoSentinelRef} className="w-full py-2 flex justify-center" aria-hidden="true">
                          {hasMorePhotos && (
                            <div className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-slate-200 text-xs font-medium text-slate-500 shadow-xs">
                              <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                              <span>Loading more moments...</span>
                            </div>
                          )}
                        </div>
                      </div>
                    )
                  ) : allVideos.length === 0 ? (
                    <EmptyMomentsCard type="videos" />
                  ) : (
                    <div key="tab-videos" className="w-full">
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7">
                        {visibleVideos.map((item, index) => (
                          <div key={item?.id ?? index} className="w-full">
                            <VideoCard item={item} index={index} onOpenPreview={handleOpenPreview} />
                          </div>
                        ))}
                      </div>

                      <div ref={videoSentinelRef} className="w-full py-2 flex justify-center" aria-hidden="true">
                        {hasMoreVideos && (
                          <div className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-slate-200 text-xs font-medium text-slate-500 shadow-xs">
                            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                            <span>Loading more videos...</span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <ImagePreviewModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                items={activeTab === "photos" ? allPhotos : allVideos}
                initialIndex={selectedModalIndex}
              />
            </section>
            );
};

            export default MomentsGrid;
