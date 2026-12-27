import { useEffect, useRef } from "react";
import { COUNT_UP_DEFAULTS } from "@/utils/const";

  const parseCountItem = (item) => {
    if (item.target != null) {
      return {
        target: Number(item.target) || 0,
        suffix: item.suffix || "",
        prefix: item.prefix || "",
      };
    }
    const strVal = String(item.value || "");
    const match = strVal.match(/\d+/);
    return {
      target: match ? parseInt(match[0], 10) : 0,
      suffix: strVal.replace(/\d+/g, ""),
      prefix: item.prefix || "",
    };
  };

  const formatCountValue = ({ prefix, suffix }, value) => `${prefix}${value}${suffix}`;

  export function useCountUp(
    items = [],
    {
      duration = COUNT_UP_DEFAULTS.DURATION,
      threshold = COUNT_UP_DEFAULTS.THRESHOLD,
    } = {}
  ) {
    const sectionRef = useRef(null);
    const numberRefs = useRef([]);

    useEffect(() => {
      const node = sectionRef.current;
      if (!node || !items.length) return;

      let animId = null;
      const parsedItems = items.map(parseCountItem);

      const setValues = (factor) => {
        parsedItems.forEach((info, i) => {
          const el = numberRefs.current[i];
          if (el) el.textContent = formatCountValue(info, Math.round(info.target * factor));
        });
      };

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (animId !== null) {
            cancelAnimationFrame(animId);
            animId = null;
          }

            if (!entry.isIntersecting) {
              setValues(0);
              return;
            }

              const startTime = performance.now();
              const step = (now) => {
                const progress = Math.min((now - startTime) / duration, 1);
                const ease = 1 - Math.pow(1 - progress, 3);
                setValues(ease);
                if (progress < 1) {
                  animId = requestAnimationFrame(step);
                } else {
                  animId = null;
                }
              };

          animId = requestAnimationFrame(step);
        },
        { threshold }
      );

      observer.observe(node);

      return () => {
        observer.disconnect();
        if (animId !== null) cancelAnimationFrame(animId);
      };
    }, [items, duration, threshold]);

    return { sectionRef, numberRefs };
  }

  export default useCountUp;
