import React, { useEffect, useState, useRef } from "react";
import { resolveFileUrl } from "../../utils/file-url";
import { S3_BASE_URL } from "@/utils/const";

const imageCache = {};

export const invalidateImageCache = (key) => {
  if (key) delete imageCache[key];
};

export const isVideoUrl = (url) => {
  if (!url || typeof url !== "string") return false;
  if (/\.(jpe?g|png|webp|gif|svg|avif)(\?.*)?$/i.test(url)) return false;
  if (/^data:image\//i.test(url)) return false;
  return (
    /\.(mp4|webm|ogg|mov|m4v)(\?.*)?$/i.test(url) ||
    /^data:video\//i.test(url) ||
    url.includes("/videos/")
  );
};

const IMAGE_WIDTHS = [640, 828, 1080, 1200, 1920];

const shouldOptimizeImage = (url) => {
  if (!url || typeof url !== "string") return false;
  if (url.startsWith("data:") || url.startsWith("blob:") || url.startsWith("/_next/")) return false;
  if (/\.(svg|gif)(\?.*)?$/i.test(url)) return false;
  if (/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/|$)/i.test(url)) return false;
  return url.startsWith("https://") || url.startsWith("http://") || url.startsWith("/");
};

const buildNextImageSrc = (url, width, quality = 75) =>
  `/_next/image?url=${encodeURIComponent(url)}&w=${width}&q=${quality}`;

const getInitialSyncSrc = (fileKey) => {
  if (!fileKey) return null;
  const rawKey = typeof fileKey === "string" ? fileKey : fileKey?.file_url || fileKey?.url || null;
  if (!rawKey || typeof rawKey !== "string") return null;
  if (rawKey.startsWith("http") || rawKey.startsWith("blob:") || rawKey.startsWith("data:") || rawKey.startsWith("/")) {
    return rawKey;
  }
  if (!isVideoUrl(rawKey)) {
    return resolveFileUrl(rawKey);
  }
  return imageCache[rawKey] || null;
};

export default function RenderImage({
  fileKey,
  alt = "",
  className = "",
  style,
  fallback = null,
  autoPlay = true,
  muted = true,
  loop = true,
  playsInline = true,
  controls = false,
  loading: imgLoading,
  decoding = "async",
  priority = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px",
  quality = 75,
  reserveAspect = "",
  fillSkeleton = false,
}) {
  const [src, setSrc] = useState(() => getInitialSyncSrc(fileKey));
  const [loading, setLoading] = useState(() => Boolean(fileKey && !getInitialSyncSrc(fileKey)));
  const [hasError, setHasError] = useState(false);
  const [bypassOptimizer, setBypassOptimizer] = useState(false);
  const [imgReady, setImgReady] = useState(false);
  const videoRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    setHasError(false);
    setBypassOptimizer(false);
    if (!fileKey) {
      setSrc(null);
      setLoading(false);
      return;
    }

    if (fileKey && typeof fileKey === "object" && (fileKey instanceof File || fileKey.constructor?.name === "File")) {
      const objectUrl = URL.createObjectURL(fileKey);
      setSrc(objectUrl);
      return () => URL.revokeObjectURL(objectUrl);
    }

    const rawKey = typeof fileKey === "string" ? fileKey : fileKey?.file_url || fileKey?.url || null;

    if (!rawKey) {
      setSrc(null);
      setLoading(false);
      return;
    }

    if (
      typeof rawKey === "string" &&
      (rawKey.startsWith("http") || rawKey.startsWith("blob:") || rawKey.startsWith("data:") || rawKey.startsWith("/"))
    ) {
      setSrc(rawKey);
      setLoading(false);
      return;
    }

    if (!isVideoUrl(rawKey)) {
      setSrc(resolveFileUrl(rawKey));
      setLoading(false);
      return;
    }

    if (imageCache[rawKey]) {
      setSrc(imageCache[rawKey]);
      setLoading(false);
      return;
    }

    let isMounted = true;
    const fetchSignedUrl = async () => {
      try {
        setLoading(true);
        const { getFileSignedUrl } = await import("../../api/files");
        const res = await getFileSignedUrl({ file_url: rawKey });

        if (!isMounted) return;

        const resolved =
          res?.data?.data ||
          res?.data?.url ||
          (typeof res?.data === "string" ? res.data : null);

        if (resolved) {
          imageCache[rawKey] = resolved;
          setSrc(resolved);
        } else if (S3_BASE_URL) {
          const direct = `${S3_BASE_URL}/${rawKey}`;
          imageCache[rawKey] = direct;
          setSrc(direct);
        } else {
          setSrc(null);
        }
      } catch {
        if (isMounted) {
          if (S3_BASE_URL) {
            const direct = `${S3_BASE_URL}/${rawKey}`;
            imageCache[rawKey] = direct;
            setSrc(direct);
          } else {
            setHasError(true);
            setSrc(null);
          }
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchSignedUrl();

    return () => {
      isMounted = false;
    };
  }, [fileKey]);

  const isVideo = isVideoUrl(src);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !isVideo) return;

    video.defaultMuted = Boolean(muted);
    video.muted = Boolean(muted);
    video.loop = Boolean(loop);
    video.playsInline = Boolean(playsInline);

    if (autoPlay) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Handled if browser prevents autoplay
        });
      }
    } else {
      video.pause();
    }
  }, [isVideo, autoPlay, muted, loop, playsInline, src]);

  useEffect(() => {
    if ((!reserveAspect && !fillSkeleton) || isVideo || !src) return;
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setImgReady(true);
    } else {
      setImgReady(false);
    }
  }, [src, isVideo, reserveAspect, fillSkeleton]);

  if (loading && !src) {
    return (
      <div
        className={
          fillSkeleton
            ? "w-full h-full animate-pulse bg-slate-100"
            : reserveAspect
              ? `animate-pulse bg-slate-100 w-full ${reserveAspect}`
              : `animate-pulse bg-slate-100 rounded-lg ${className}`
        }
        style={style}
      />
    );
  }

  if ((!src || hasError) && fallback) {
    return fallback;
  }

  if (!src || hasError) {
    return null;
  }

  if (isVideo) {
    const videoClass = (className || "")
      .replace(/\banimate-ken-burns\b/g, "")
      .trim();

    return (
      <video
        ref={videoRef}
        key={`vid-${src}`}
        src={src}
        autoPlay={autoPlay}
        muted={muted}
        loop={loop}
        playsInline={playsInline}
        controls={controls}
        preload={autoPlay ? "metadata" : "none"}
        className={videoClass}
        style={style}
        onError={() => setHasError(true)}
      >
        <source
          src={src}
          type={
            /\.webm(\?.*)?$/i.test(src)
              ? "video/webm"
              : /\.ogg(\?.*)?$/i.test(src)
                ? "video/ogg"
                : /\.mov(\?.*)?$/i.test(src)
                  ? "video/quicktime"
                  : "video/mp4"
          }
        />
      </video>
    );
  }

  const canOptimize = !bypassOptimizer && shouldOptimizeImage(src);
  const resolvedSrc = canOptimize
    ? buildNextImageSrc(src, priority ? 1920 : 1200, quality)
    : src;
  const resolvedSrcSet = canOptimize
    ? IMAGE_WIDTHS.map((w) => `${buildNextImageSrc(src, w, quality)} ${w}w`).join(", ")
    : undefined;
  const resolvedLoading = priority ? "eager" : imgLoading || "lazy";
  const resolvedFetchPriority = priority ? "high" : undefined;

  const handleImageError = () => {
    if (canOptimize) {
      setBypassOptimizer(true);
      return;
    }
    setImgReady(true);
    setHasError(true);
  };

  if (reserveAspect || fillSkeleton) {
    return (
      <div
        className={
          fillSkeleton
            ? "relative w-full h-full overflow-hidden bg-slate-50"
            : !imgReady
              ? `relative w-full overflow-hidden ${reserveAspect} bg-slate-50`
              : "w-full"
        }
      >
        {!imgReady && (
          <div className="absolute inset-0 animate-pulse bg-slate-100 pointer-events-none" />
        )}
        <img
          ref={imgRef}
          key={`img-${src}-${bypassOptimizer ? "raw" : "opt"}`}
          src={resolvedSrc}
          srcSet={resolvedSrcSet}
          sizes={canOptimize ? sizes : undefined}
          alt={alt || ""}
          loading={resolvedLoading}
          fetchPriority={resolvedFetchPriority}
          decoding={priority ? "sync" : decoding}
          className={!imgReady ? "absolute inset-0 w-full h-full object-cover opacity-0" : `${className} opacity-100`}
          style={style}
          onLoad={() => setImgReady(true)}
          onError={handleImageError}
        />
      </div>
    );
  }

  return (
    <img
      ref={imgRef}
      key={`img-${src}-${bypassOptimizer ? "raw" : "opt"}`}
      src={resolvedSrc}
      srcSet={resolvedSrcSet}
      sizes={canOptimize ? sizes : undefined}
      alt={alt || ""}
      loading={resolvedLoading}
      fetchPriority={resolvedFetchPriority}
      decoding={priority ? "sync" : decoding}
      className={className}
      style={style}
      onError={handleImageError}
    />
  );
}

