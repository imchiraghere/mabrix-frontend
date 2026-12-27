import { useState, useEffect, useRef, useCallback } from "react";
import { PROGRESSIVE_RENDER_DEFAULTS } from "@/utils/const";

export default function useProgressiveRender({
  totalCount = PROGRESSIVE_RENDER_DEFAULTS.TOTAL_COUNT,
  initialCount = PROGRESSIVE_RENDER_DEFAULTS.INITIAL_COUNT,
  batchSize = PROGRESSIVE_RENDER_DEFAULTS.BATCH_SIZE,
  rootMarginPx = PROGRESSIVE_RENDER_DEFAULTS.ROOT_MARGIN_PX,
  enabled = PROGRESSIVE_RENDER_DEFAULTS.ENABLED,
} = {}) {
  const [visibleCount, setVisibleCount] = useState(() =>
    totalCount > 0 ? Math.min(initialCount, totalCount) : initialCount
  );
  const sentinelRef = useRef(null);
  const rafIdRef = useRef(null);

  useEffect(() => {
    setVisibleCount((prev) => {
      if (totalCount <= 0) return initialCount;
      return Math.min(Math.max(prev, initialCount), totalCount);
    });
  }, [totalCount, initialCount]);

  const clampedVisibleCount = totalCount > 0 ? Math.min(visibleCount, totalCount) : 0;
  const hasMore = enabled && clampedVisibleCount < totalCount;

  const loadNextBatch = useCallback(() => {
    setVisibleCount((prev) =>
      prev >= totalCount ? prev : Math.min(prev + batchSize, totalCount)
    );
  }, [batchSize, totalCount]);

  const checkAndLoadIfNearBottom = useCallback(() => {
    if (!enabled || !hasMore || rafIdRef.current !== null) return;
    const el = sentinelRef.current;
    if (!el) return;

    const { top } = el.getBoundingClientRect();
    const viewportHeight = window.innerHeight || document.documentElement?.clientHeight || 0;

    if (top <= viewportHeight + rootMarginPx) {
      rafIdRef.current = window.requestAnimationFrame(() => {
        rafIdRef.current = null;
        loadNextBatch();
      });
    }
  }, [enabled, hasMore, rootMarginPx, loadNextBatch]);

  useEffect(() => {
    if (!enabled || !hasMore) return;

    const el = sentinelRef.current;
    let observer = null;

    if (el && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            checkAndLoadIfNearBottom();
          }
        },
        {
          root: null,
          rootMargin: `${rootMarginPx}px 0px`,
          threshold: 0,
        }
      );
      observer.observe(el);
    }

    window.addEventListener("scroll", checkAndLoadIfNearBottom, { passive: true });
    window.addEventListener("resize", checkAndLoadIfNearBottom, { passive: true });

    checkAndLoadIfNearBottom();

    return () => {
      if (observer) observer.disconnect();
      window.removeEventListener("scroll", checkAndLoadIfNearBottom);
      window.removeEventListener("resize", checkAndLoadIfNearBottom);
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, [enabled, hasMore, rootMarginPx, checkAndLoadIfNearBottom]);

  return {
    visibleCount: clampedVisibleCount,
    hasMore,
    sentinelRef,
  };
}
