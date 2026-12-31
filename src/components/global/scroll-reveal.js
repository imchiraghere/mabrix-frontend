import React, { useEffect, useRef, useState } from "react";

const CHILD_TRANSFORMS = [
  "translate3d(0, 26px, 0)",
  "translate3d(-22px, 14px, 0)",
  "translate3d(22px, 14px, 0)",
  "translate3d(0, 20px, 0) scale(0.96)",
];

const ScrollReveal = ({
  variant = "fade-up",
  staggerChildren = true,
  children,
  className = "",
}) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    if (
      typeof window === "undefined" ||
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      setVisible(true);
      return undefined;
    }

    // Tag nested grid/card items once so they cascade smoothly on reveal
    let taggedNodes = [];
    const tagChildren = () => {
      if (!staggerChildren) return;
      const candidates = el.querySelectorAll(
        "section .grid > *, section article, section blockquote"
      );
      let idx = 0;
      candidates.forEach((node) => {
        if (idx >= 12) return; // keep animations snappy on large lists
        if (node.dataset.srTagged === "1") return;
        node.dataset.srTagged = "1";
        node.classList.add("sr-stagger-item");
        node.style.setProperty("--sr-delay", `${90 + idx * 75}ms`);
        node.style.setProperty(
          "--sr-child-from",
          CHILD_TRANSFORMS[idx % CHILD_TRANSFORMS.length]
        );
        taggedNodes.push(node);
        idx += 1;
      });
    };

    tagChildren();

    // If dynamic chunk loads slightly after mount, tag newly inserted items
    const mutationObserver = new MutationObserver(() => {
      if (!visible) tagChildren();
    });
    mutationObserver.observe(el, { childList: true, subtree: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(el);
            mutationObserver.disconnect();
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -55px 0px",
      }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [staggerChildren]);

  return (
    <div
      ref={ref}
      data-sr-variant={variant}
      data-sr-state={visible ? "visible" : "hidden"}
      className={`sr-section ${className}`.trim()}
    >
      {children}
    </div>
  );
};

export default ScrollReveal;
