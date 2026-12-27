import { useEffect, useState, useRef } from "react";
import cx from "../../utils/tailwind-merge";
import { ImageIcon } from "@animateicons/react/lucide";
import { getFileUrl } from "../../api/utils";
import { WEBSITE_URL } from "../../utils/constant";

const imageCache = {};
const inFlightUrlPromises = new Map();
const urlFetchQueue = [];
let activeUrlFetches = 0;
const MAX_CONCURRENT_URL_FETCHES = 10;

// Admin public/ only bundles logo assets; all other /assets/... files live on the website origin.
const ADMIN_LOCAL_ASSET_PREFIXES = ["/assets/images/logo/"];

const getWebsiteOrigin = () => {
  if (typeof window !== "undefined") {
    return window.location.origin;
  }
  return (WEBSITE_URL || "https://www.raysteedsenergy.com").replace(/\/+$/, "");
};

const extractRawKey = (fileKey) => {
  if (!fileKey) return null;
  const raw =
    typeof fileKey === "string"
      ? fileKey
      : fileKey?.file_url || fileKey?.url || null;
  return typeof raw === "string" && raw.trim() ? raw.trim() : null;
};

const isAdminLocalAsset = (normalizedPath) =>
  ADMIN_LOCAL_ASSET_PREFIXES.some((prefix) => normalizedPath.startsWith(prefix));

const resolveDirectUrl = (rawKey) => {
  if (!rawKey || typeof rawKey !== "string") return null;
  if (/^(https?:\/\/|blob:|data:|\/\/)/i.test(rawKey)) {
    return rawKey;
  }
  if (rawKey.startsWith("/") || /^assets\//i.test(rawKey)) {
    const normalized = rawKey.startsWith("/") ? rawKey : `/${rawKey}`;
    if (normalized.startsWith("/assets/") && !isAdminLocalAsset(normalized)) {
      return `${getWebsiteOrigin()}${normalized}`;
    }
    return normalized;
  }
  return null;
};

const onUrlTaskDone = () => {
  activeUrlFetches--;
  pumpUrlQueue();
};

const runUrlTask = (task) => {
  activeUrlFetches++;
  getFileUrl({ file_url: task.rawKey })
    .then((res) => {
      const signedUrl =
        res?.data?.data ||
        res?.data?.url ||
        (typeof res?.data === "string" ? res.data : null);
      if (signedUrl) {
        imageCache[task.rawKey] = signedUrl;
        task.resolve(signedUrl);
      } else {
        task.reject(new Error("Missing signed URL"));
      }
    })
    .catch(task.reject)
    .finally(onUrlTaskDone);
};

function pumpUrlQueue() {
  while (activeUrlFetches < MAX_CONCURRENT_URL_FETCHES && urlFetchQueue.length > 0) {
    // LIFO prioritizes the cards most recently scrolled into view over skipped cards.
    const task = urlFetchQueue.pop();
    if (task) runUrlTask(task);
  }
}

const enqueueGetFileUrl = (rawKey) => {
  if (imageCache[rawKey]) {
    return Promise.resolve(imageCache[rawKey]);
  }
  if (inFlightUrlPromises.has(rawKey)) {
    return inFlightUrlPromises.get(rawKey);
  }

  const promise = new Promise((resolve, reject) => {
    urlFetchQueue.push({ rawKey, resolve, reject });
    pumpUrlQueue();
  }).finally(() => {
    inFlightUrlPromises.delete(rawKey);
  });

  inFlightUrlPromises.set(rawKey, promise);
  return promise;
};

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

const getInitialSyncUrl = (fileKey) => {
  const rawKey = extractRawKey(fileKey);
  if (!rawKey) return null;
  const direct = resolveDirectUrl(rawKey);
  if (direct) return direct;
  return imageCache[rawKey] || null;
};

const RenderImage = ({
  fileKey,
  alt = "",
  className = "",
  style,
  customImage,
  fallbackText,
  fallback,
  autoPlay = true,
  muted = true,
  loop = true,
  playsInline = true,
  controls = false,
  preload = "metadata",
  forceVideo = false,
  loading: imgLoading = "lazy",
  decoding = "async",
}) => {
  const isFileObject = Boolean(
    fileKey &&
    typeof fileKey === "object" &&
    (fileKey instanceof File || fileKey.constructor?.name === "File"),
  );
  const useViewportGate =
    !isFileObject &&
    imgLoading !== "eager" &&
    typeof IntersectionObserver !== "undefined";

  const [shouldLoad, setShouldLoad] = useState(() => !useViewportGate);
  const [imageUrl, setImageUrl] = useState(() =>
    useViewportGate ? null : getInitialSyncUrl(fileKey),
  );
  const [loading, setLoading] = useState(() =>
    Boolean(fileKey && (!useViewportGate ? !getInitialSyncUrl(fileKey) : true)),
  );
  const [hasError, setHasError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const containerRef = useRef(null);
  const imgRef = useRef(null);
  const videoRef = useRef(null);
  const isMounted = useRef(true);
  const fallbackTriedRef = useRef(false);
  const signedRetryRef = useRef(false);

  useEffect(() => {
    isMounted.current = true;
    return () => {
      isMounted.current = false;
    };
  }, []);

  useEffect(() => {
    if (!useViewportGate) {
      setShouldLoad(true);
      return undefined;
    }
    if (shouldLoad) return undefined;

    const node = containerRef.current;
    if (!node) {
      setShouldLoad(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
            if (entries.some((entry) => entry.isIntersecting)) {
              if (isMounted.current) {
                setShouldLoad(true);
              }
              observer.disconnect();
            }
          },
          { rootMargin: "500px 0px", threshold: 0 },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [useViewportGate, shouldLoad]);

  useEffect(() => {
    fallbackTriedRef.current = false;
    signedRetryRef.current = false;

    const el = imgRef.current;
    if (imageUrl && el && el.complete && el.naturalWidth > 0) {
      setImageLoaded(true);
    } else {
      setImageLoaded(false);
    }
  }, [imageUrl]);

  useEffect(() => {
    setHasError(false);

    if (!fileKey) {
      setImageUrl(null);
      setLoading(false);
      return undefined;
    }

    if (isFileObject) {
      const objectUrl = URL.createObjectURL(fileKey);
      setImageUrl(objectUrl);
      setLoading(false);
      return () => URL.revokeObjectURL(objectUrl);
    }

    if (!shouldLoad) {
      setLoading(true);
      return undefined;
    }

    const rawKey = extractRawKey(fileKey);
    if (!rawKey) {
      setImageUrl(null);
      setLoading(false);
      return undefined;
    }

    const directUrl = resolveDirectUrl(rawKey);
    if (directUrl) {
      setImageUrl(directUrl);
      setLoading(false);
      return undefined;
    }

    if (imageCache[rawKey]) {
      setImageUrl(imageCache[rawKey]);
      setLoading(false);
      return undefined;
    }

    let active = true;
    setLoading(true);

    enqueueGetFileUrl(rawKey)
      .then((signedUrl) => {
        if (active && isMounted.current) {
          setImageUrl(signedUrl);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active && isMounted.current) {
          setHasError(true);
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [fileKey, isFileObject, shouldLoad]);

  const isVideo = forceVideo || isVideoUrl(imageUrl);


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
        playPromise.catch(() => { });
      }
    } else {
      video.pause();
    }
  }, [isVideo, autoPlay, muted, loop, playsInline, imageUrl]);

  if (!shouldLoad || (loading && !imageUrl)) {
    return (
      <div
        ref={containerRef}
        className={cx(
          "w-full h-full flex items-center justify-center bg-slate-100 dark:bg-slate-800/70 animate-pulse rounded-xl",
          className,
        )}
        style={style}
      >
        <ImageIcon size={20} className="text-slate-300 dark:text-slate-600 shrink-0" />
      </div>
    );
  }

  if (imageUrl && !hasError) {
    if (isVideo) {
      // Non-autoplay previews: a media fragment makes the browser paint a real first frame instead of black.
      const videoSrc = !autoPlay && !imageUrl.includes("#") ? `${imageUrl}#t=0.1` : imageUrl;
      return (
        <video
          ref={videoRef}
          key={`vid-${imageUrl}`}
          src={videoSrc}
          autoPlay={autoPlay}
          muted={muted}
          loop={loop}
          playsInline={playsInline}
          preload={preload}
          controls={controls}
          className={cx("w-full h-full object-cover", className)}
          style={style}
          onLoadedMetadata={(e) => {
            if (!autoPlay && e.currentTarget.currentTime === 0) e.currentTarget.currentTime = 0.1;
          }}
          onError={() => setHasError(true)}
        />
      );
    }

    return (
      <div
        ref={containerRef}
        className={cx("relative w-full h-full overflow-hidden bg-slate-50 dark:bg-slate-900", className)}
        style={style}
      >
        {!imageLoaded && (
          <div className="absolute inset-0 w-full h-full flex items-center justify-center bg-slate-100 dark:bg-slate-800/70 animate-pulse z-1 pointer-events-none">
            <ImageIcon size={20} className="text-slate-300 dark:text-slate-600 shrink-0" />
          </div>
        )}
        <img
          ref={imgRef}
          key={`img-${imageUrl}`}
          src={imageUrl}
          alt={alt}
          loading="eager"
          decoding={decoding}
          onLoad={() => {
            if (isMounted.current) setImageLoaded(true);
          }}
          onError={(e) => {
            // Try website origin once for root-relative paths that failed locally on admin origin
            if (
              !fallbackTriedRef.current &&
              imageUrl &&
              imageUrl.startsWith("/") &&
              !imageUrl.startsWith("//")
            ) {
              fallbackTriedRef.current = true;
              const fallbackUrl = `${getWebsiteOrigin()}${imageUrl}`;
              if (e.currentTarget.src !== fallbackUrl) {
                e.currentTarget.src = fallbackUrl;
                return;
              }
            }

            // If an S3/R2 signed URL failed (e.g. expired cache entry), refresh the signed URL once
            const rawKey = extractRawKey(fileKey);
            if (
              !signedRetryRef.current &&
              rawKey &&
              !resolveDirectUrl(rawKey)
            ) {
              signedRetryRef.current = true;
              delete imageCache[rawKey];
              enqueueGetFileUrl(rawKey)
                .then((freshUrl) => {
                  if (isMounted.current && freshUrl && freshUrl !== imageUrl) {
                    setImageUrl(freshUrl);
                  } else if (isMounted.current) {
                    setHasError(true);
                    setImageLoaded(true);
                  }
                })
                .catch(() => {
                  if (isMounted.current) {
                    setHasError(true);
                    setImageLoaded(true);
                  }
                });
              return;
            }

            if (isMounted.current) {
              setHasError(true);
              setImageLoaded(true);
            }
          }}
          className={cx(
            "w-full h-full object-cover transition-opacity duration-300",
            imageLoaded ? "opacity-100" : "opacity-0",
          )}
        />
      </div>
    );
  }

  if (fallback) {
    return fallback;
  }

  if (customImage) {
    return (
      <img
        src={customImage}
        alt={alt}
        className={cx("w-full h-full object-cover", className)}
        style={style}
      />
    );
  }

  return (
    <div
      ref={containerRef}
      className={cx(
        "w-full h-full flex flex-col items-center justify-center bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 rounded-xl p-2",
        className,
      )}
      style={style}
      aria-label={alt || "Image"}
    >
      <ImageIcon size={20} className="opacity-60 shrink-0" />
      {fallbackText && (
        <span className="text-[10px] font-semibold text-slate-500 mt-1 truncate">
          {fallbackText}
        </span>
      )}
    </div>
  );
};

export default RenderImage;
