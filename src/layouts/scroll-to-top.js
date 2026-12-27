import React, { useState, useEffect } from "react";
import { ChevronUpIcon } from "@animateicons/react/lucide";

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className={`fixed bottom-26 right-9 sm:right-10 z-40 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-gradient-to-r from-amber-500 via-amber-400 to-[#ffbe18] text-slate-950 shadow-lg hover:shadow-2xl hover:shadow-amber-500/40 hover:-translate-y-1 active:scale-95 transition-all duration-300 flex items-center justify-center cursor-pointer border border-amber-300/80 group ${isVisible
        ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
        : "opacity-0 translate-y-4 scale-75 pointer-events-none"
        }`}
    >
      <ChevronUpIcon size={24} className="stroke-[3]" />
    </button>
  );
}
export default ScrollToTop;