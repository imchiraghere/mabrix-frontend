import React, { useEffect, useRef, useState } from "react";

/**
 * Defers mounting heavy below-the-fold sections (e.g. Swiper carousels)
 * until they approach the viewport, eliminating initial-load TBT and forced reflows.
 */
export default function LazySection({ children, minHeight = "320px", rootMargin = "350px 0px" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (visible) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [visible, rootMargin]);

  if (visible) return children;
  return <div ref={ref} style={{ minHeight }} aria-hidden="true" />;
}
