import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { createPortal } from "react-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ExternalLinkIcon,
  Maximize2Icon,
  Minimize2Icon,
  PauseIcon,
  PlayIcon,
  RotateCwIcon,
  Volume2Icon,
  VolumeXIcon,
  XIcon,
} from "@animateicons/react/lucide";
import RenderImage from "@/components/global/render-image";
import { IMAGE_PREVIEW_DEFAULTS } from "@/utils/const";
import { parseVideoUrl } from "@/utils/video-url";

const normalizePreviewItem = (item, idx) => {
  if (typeof item === "string") {
    const isVid = IMAGE_PREVIEW_DEFAULTS.VIDEO_EXT_PATTERN.test(item);
    return {
      id: idx + 1,
      type: isVid ? "video" : "image",
      mediaKey: item,
      title: "",
      alt: "MABRIX Preview",
    };
  }

  const videoSrc =
    item?.video ||
    item?.videoUrl ||
    item?.mediaUrl ||
    (item?.type === "video" ? item?.src : "");
  const imageSrc = item?.img || item?.image || item?.src || item?.url || "";
  const isVideo =
    Boolean(videoSrc) ||
    item?.type === "video" ||
    IMAGE_PREVIEW_DEFAULTS.VIDEO_EXT_PATTERN.test(imageSrc);

  return {
    id: item?.id ?? idx + 1,
    type: isVideo ? "video" : "image",
    mediaKey: isVideo ? videoSrc || imageSrc : imageSrc,
    title:
      item?.title ||
      item?.name ||
      item?.heading ||
      (isVideo ? `MABRIX Video #${idx + 1}` : `MABRIX Moment #${idx + 1}`),
    alt: item?.alt || item?.portfolio || item?.title || "MABRIX Preview",
  };
};

const formatVideoTime = (secs) => {
  if (!Number.isFinite(secs) || secs < 0) return "0:00";
  const mins = Math.floor(secs / 60);
  const rem = Math.floor(secs % 60);
  return `${mins}:${rem < 10 ? "0" : ""}${rem}`;
};

const MediaSlideItem = ({ type, mediaKey, alt, isActive, rotation = 0, isFullView = false }) => {
  const isVideo = type === "video";
  const parsedVideo = isVideo ? parseVideoUrl(mediaKey) : { kind: "image" };
  const isEmbedVideo = parsedVideo.kind === "youtube" || parsedVideo.kind === "vimeo";
  const isExternalVideo = parsedVideo.kind === "external";
  const isFileVideo = isVideo && parsedVideo.kind === "file";
  const isQuarterTurn = rotation % 180 !== 0;
  const containerRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(Boolean(isFileVideo && isActive));
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const getVideoEl = useCallback(
    () => containerRef.current?.querySelector("video") || null,
    []
  );

  useEffect(() => {
    if (!isFileVideo) return undefined;
    const root = containerRef.current;
    if (!root) return undefined;

    let boundVideo = null;
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onTime = () => boundVideo && setCurrentTime(boundVideo.currentTime || 0);
    const onMeta = () => boundVideo && setDuration(boundVideo.duration || 0);
    const onVol = () => boundVideo && setIsMuted(Boolean(boundVideo.muted));

    const bindVideo = () => {
      const vid = root.querySelector("video");
      if (!vid || vid === boundVideo) return;
      if (boundVideo) {
        boundVideo.removeEventListener("play", onPlay);
        boundVideo.removeEventListener("pause", onPause);
        boundVideo.removeEventListener("timeupdate", onTime);
        boundVideo.removeEventListener("loadedmetadata", onMeta);
        boundVideo.removeEventListener("durationchange", onMeta);
        boundVideo.removeEventListener("volumechange", onVol);
      }
      boundVideo = vid;
      vid.addEventListener("play", onPlay);
      vid.addEventListener("pause", onPause);
      vid.addEventListener("timeupdate", onTime);
      vid.addEventListener("loadedmetadata", onMeta);
      vid.addEventListener("durationchange", onMeta);
      vid.addEventListener("volumechange", onVol);
      setIsPlaying(!vid.paused);
      setIsMuted(Boolean(vid.muted));
      setDuration(vid.duration || 0);
      setCurrentTime(vid.currentTime || 0);
    };

    bindVideo();
    const observer = new MutationObserver(bindVideo);
    observer.observe(root, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      if (boundVideo) {
        boundVideo.removeEventListener("play", onPlay);
        boundVideo.removeEventListener("pause", onPause);
        boundVideo.removeEventListener("timeupdate", onTime);
        boundVideo.removeEventListener("loadedmetadata", onMeta);
        boundVideo.removeEventListener("durationchange", onMeta);
        boundVideo.removeEventListener("volumechange", onVol);
      }
    };
}, [isFileVideo, mediaKey]);

const togglePlay = useCallback(() => {
  const vid = getVideoEl();
  if (!vid) return;
  if (vid.paused) vid.play().catch(() => { });
  else vid.pause();
}, [getVideoEl]);

const toggleMute = useCallback(() => {
  const vid = getVideoEl();
  if (!vid) return;
  vid.muted = !vid.muted;
  setIsMuted(vid.muted);
}, [getVideoEl]);

const handleSeek = useCallback(
  (e) => {
    const vid = getVideoEl();
    const nextTime = Number(e.target.value);
    if (vid && Number.isFinite(nextTime)) {
      vid.currentTime = nextTime;
      setCurrentTime(nextTime);
    }
  },
  [getVideoEl]
);

const sizeClass = isQuarterTurn
  ? isFullView
    ? "max-h-[92vw] max-w-[calc(100dvh-72px)] w-auto h-auto object-contain rounded-xl "
    : "max-h-[86vw] max-w-[60dvh] sm:max-w-[72dvh] lg:max-w-[76dvh] w-auto h-auto object-contain rounded-xl "
  : "max-h-full max-w-full w-full h-full object-contain rounded-xl ";

if (isEmbedVideo) {
  return (
    <div className="w-full h-full flex items-center justify-center p-2 sm:p-4">
      <div className="w-full max-w-5xl aspect-video rounded-2xl overflow-hidden bg-black border border-white/15 shadow-2xl">
        {isActive ? (
          <iframe
            src={parsedVideo.embedUrl}
            title={alt || "Video Preview"}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          />
        ) : parsedVideo.thumbnailUrl ? (
          <img src={parsedVideo.thumbnailUrl} alt={alt || "Video Preview"} className="w-full h-full object-cover" />
        ) : null}
      </div>
    </div>
  );
}

if (isExternalVideo) {
  return (
    <div className="w-full max-w-md rounded-2xl bg-slate-900/90 border border-white/15 p-6 text-center space-y-4">
      <p className="text-sm font-bold text-white">{alt || "External Video"}</p>
      <a
        href={parsedVideo.originalUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs sm:text-sm font-bold transition-colors"
      >
        <span>Open Video in New Tab</span>
        <ExternalLinkIcon size={15} />
      </a>
    </div>
  );
}

const isBarShown = !isPlaying || isHovered;

return (
  <div
    className="relative w-full h-full flex items-center justify-center"
    onMouseEnter={isFileVideo ? () => setIsHovered(true) : undefined}
    onMouseLeave={isFileVideo ? () => setIsHovered(false) : undefined}
    onTouchStart={isFileVideo ? () => setIsHovered(true) : undefined}
  >
    <div
      ref={containerRef}
        onClick={isFileVideo ? togglePlay : undefined}
      className={`relative w-full h-full flex items-center justify-center transition-transform duration-300 ease-out ${isFileVideo ? "cursor-pointer" : ""
        }`}
      style={rotation ? { transform: `rotate(${rotation}deg)` } : undefined}
    >
      <RenderImage
        fileKey={mediaKey}
        alt={isFileVideo ? "" : alt || "MABRIX Preview"}
        className={sizeClass + (isFileVideo ? "" : "select-none")}
        controls={false}
        playsInline={isFileVideo}
        muted={false}
        autoPlay={isFileVideo && isActive}
      />
    </div>

      { isFileVideo && (
        <div
          onClick={(e) => e.stopPropagation()}
          className={`absolute bottom-1 sm:bottom-2 inset-x-1 sm:inset-x-3 z-30 flex items-center gap-2.5 sm:gap-3 px-3 py-2 rounded-xl bg-[#101438]/90 backdrop-blur-md border border-white/15 text-white shadow-lg transition-all duration-300 ${isBarShown
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-2 pointer-events-none"
            }`}
        >
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause video" : "Play video"}
            className="w-8 h-8 rounded-lg bg-amber-400 hover:bg-[#ffbe18] text-slate-950 flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            {isPlaying ? <PauseIcon size={16} /> : <PlayIcon size={16} />}
          </button>

          <span className="text-[11px] font-semibold text-slate-300 tabular-nums shrink-0">
            {formatVideoTime(currentTime)}
          </span>

          <input
            type="range"
            min={0}
            max={duration || 0}
            step={0.1}
            value={Math.min(currentTime, duration || 0)}
            onChange={handleSeek}
            aria-label="Seek video"
            className="w-full h-1.5 bg-white/20 rounded-full appearance-none cursor-pointer accent-[#ffbe18]"
          />

          <span className="text-[11px] font-semibold text-slate-400 tabular-nums shrink-0">
            {formatVideoTime(duration)}
          </span>

          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute video" : "Mute video"}
            className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 hover:text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            {isMuted ? <VolumeXIcon size={16} /> : <Volume2Icon size={16} />}
          </button>
        </div>
      )}
  </div>
);
};

export default function ImagePreviewModal({
  isOpen = false,
  onClose,
  items = [],
  initialIndex = 0,
}) {
  const [rendered, setRendered] = useState(false);
  const [active, setActive] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [rotation, setRotation] = useState(0);
  const [isFullView, setIsFullView] = useState(false);
  const swiperRef = useRef(null);

  const normalizedItems = useMemo(
    () => (Array.isArray(items) ? items.map(normalizePreviewItem) : []),
    [items]
  );

  const totalItems = normalizedItems.length;

  const handleClose = useCallback(() => {
    setActive(false);
  }, []);

  useEffect(() => {
    if (!isOpen) {
      setActive(false);
      return undefined;
    }

    setRendered(true);
    setCurrentIndex(initialIndex);
    setRotation(0);
    setIsFullView(false);
    const rafId = requestAnimationFrame(() => setActive(true));
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      cancelAnimationFrame(rafId);
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen, initialIndex]);

  useEffect(() => {
    if (!rendered) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") handleClose();
      else if (e.key === "ArrowRight") swiperRef.current?.slideNext();
      else if (e.key === "ArrowLeft") swiperRef.current?.slidePrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [rendered, handleClose]);

  if (!rendered || totalItems === 0) return null;

  const currentItem = normalizedItems[currentIndex] || normalizedItems[0];
  const navControls = [
    {
      label: "Previous item",
      sideClass: "left-2 sm:left-4",
      Icon: ChevronLeftIcon,
      onClick: () => swiperRef.current?.slidePrev(),
    },
    {
      label: "Next item",
      sideClass: "right-2 sm:right-4",
      Icon: ChevronRightIcon,
      onClick: () => swiperRef.current?.slideNext(),
    },
  ];

  const modalContent = (
    <div
      role="dialog"
      aria-modal="true"
      className={
        "fixed inset-0 z-[9999] bg-black/70 backdrop-blur-md flex items-center justify-center transition-opacity duration-200 ease-out select-none " +
        (isFullView ? "p-0 " : "p-2 sm:p-4 lg:p-6 ") +
        (active ? "opacity-100" : "opacity-0 pointer-events-none")
      }
      onClick={handleClose}
      onTransitionEnd={(e) => {
        if (e.target === e.currentTarget && !active) {
          setRendered(false);
          onClose?.();
        }
      }}
    >
      <div
        className={
          "relative bg-[#101438]/75 backdrop-blur-xl overflow-hidden shadow-2xl transition-all duration-200 ease-out transform " +
          (isFullView
            ? "w-screen h-[100dvh] max-w-none rounded-none border-0 flex flex-col "
            : "w-full max-w-[96vw] sm:max-w-[92vw] xl:max-w-[1440px] rounded-xl sm:rounded-2xl border border-white/15 ") +
          (active
            ? "scale-100 opacity-100 translate-y-0"
            : "scale-95 opacity-0 translate-y-2")
        }
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-3.5 py-3 sm:px-5 sm:py-3.5 bg-[#101438]/60 backdrop-blur-md border-b border-white/10 text-white select-none shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse shrink-0" />
            {currentItem?.title && (
              <span className="text-xs sm:text-sm font-semibold text-slate-200 truncate">
                {currentItem.title}
              </span>
            )}
            {totalItems > 1 && (
              <span className="text-[11px] sm:text-xs text-slate-400 ml-1.5 sm:ml-2 shrink-0">
                ({currentIndex + 1} of {totalItems})
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0 ml-3">
            {currentItem?.type === "video" && /^https?:\/\//i.test(currentItem?.mediaKey || "") && (
              <a
                href={currentItem.mediaKey}
                target="_blank"
                rel="noopener noreferrer"
                title="Open video link in new tab"
                className="w-8 h-8 rounded-full bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 hover:text-amber-300 flex items-center justify-center transition-colors duration-200"
              >
                <ExternalLinkIcon size={15} />
              </a>
            )}
            <button
              type="button"
              onClick={() => setRotation((prev) => (prev + 90) % 360)}
              aria-label="Rotate 90 degrees"
              title="Rotate 90°"
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-200 cursor-pointer ${rotation !== 0
                ? "bg-amber-400 text-slate-950"
                : "bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 hover:text-white"
                }`}
            >
              <RotateCwIcon size={16} />
            </button>

            <button
              type="button"
              onClick={() => setIsFullView((prev) => !prev)}
              aria-label={isFullView ? "Exit full view" : "Full view"}
              title={isFullView ? "Exit full view" : "Full view"}
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-200 cursor-pointer ${isFullView
                ? "bg-amber-400 text-slate-950"
                : "bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 hover:text-white"
                }`}
            >
              {isFullView ? <Minimize2Icon size={16} /> : <Maximize2Icon size={16} />}
            </button>

            <button
              type="button"
              onClick={handleClose}
              aria-label="Close modal"
              className="w-8 h-8 rounded-full bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 hover:text-white flex items-center justify-center transition-colors duration-200 cursor-pointer"
            >
              <XIcon size={18} />
            </button>
          </div>
        </div>

        <div
          className={
            "relative w-full bg-black/45 backdrop-blur-md flex items-center justify-center overflow-hidden " +
            (isFullView ? "flex-1 min-h-0" : "h-[65dvh] sm:h-[78dvh] lg:h-[82dvh]")
          }
        >
          <Swiper
            key={"preview-slider-" + (isOpen ? initialIndex : "closed") + "-" + totalItems}
            initialSlide={initialIndex}
            onBeforeInit={(swiper) => {
              swiperRef.current = swiper;
            }}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            onSlideChange={(swiper) => {
              setCurrentIndex(swiper.realIndex);
              setRotation(0);
            }}
            loop={totalItems > 1}
            speed={450}
            className="w-full h-full"
          >
            {normalizedItems.map((item, idx) => {
              const distance = Math.abs(idx - currentIndex);
              const isNearActive =
                totalItems <= IMAGE_PREVIEW_DEFAULTS.NEAR_SLIDE_WINDOW * 2 + 1 ||
                distance <= IMAGE_PREVIEW_DEFAULTS.NEAR_SLIDE_WINDOW ||
                totalItems - distance <= IMAGE_PREVIEW_DEFAULTS.NEAR_SLIDE_WINDOW;

              return (
                <SwiperSlide
                  key={item.id ?? idx}
                  className="!flex items-center justify-center w-full h-full p-2 sm:p-3 select-none"
                >
                  {isNearActive ? (
                    <MediaSlideItem
                      type={item.type}
                      mediaKey={item.mediaKey}
                      alt={item.alt || item.title}
                      isActive={idx === currentIndex}
                      rotation={idx === currentIndex ? rotation : 0}
                      isFullView={isFullView}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center" />
                  )}
                </SwiperSlide>
              );
            })}
          </Swiper>

          {totalItems > 1 &&
            navControls.map(({ label, sideClass, Icon, onClick }) => (
              <button
                key={label}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onClick();
                }}
                aria-label={label}
                className={
                  "absolute " +
                  sideClass +
                  " top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/60 hover:bg-[#1b1969] text-white flex items-center justify-center backdrop-blur-sm transition-all duration-200 cursor-pointer shadow-lg active:scale-95"
                }
              >
                <Icon size={20} className="sm:w-[22px] sm:h-[22px]" />
              </button>
            ))}
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}
