import { useState, useEffect } from "react";
import { TYPEWRITER_DEFAULTS } from "@/utils/const";

  export function useTypewriter(
    text = "",
    {
      speed = TYPEWRITER_DEFAULTS.SPEED,
      delay = TYPEWRITER_DEFAULTS.DELAY,
      cursorDelay = TYPEWRITER_DEFAULTS.CURSOR_DELAY,
    } = {}
  ) {
    const [displayedText, setDisplayedText] = useState("");
    const [isDone, setIsDone] = useState(false);
    const [showCursor, setShowCursor] = useState(true);

    useEffect(() => {
      if (!text) {
        setDisplayedText("");
        setIsDone(true);
        setShowCursor(false);
        return;
      }

      setDisplayedText("");
      setIsDone(false);
      setShowCursor(true);

      let rafId = null;
      let startTime = null;

      const tick = (now) => {
        if (!startTime) startTime = now;
        const elapsed = now - startTime;

        if (elapsed < delay) {
          rafId = requestAnimationFrame(tick);
          return;
        }

        const typingElapsed = elapsed - delay;
        const charsToShow = Math.min(Math.floor(typingElapsed / speed), text.length);

        setDisplayedText(text.slice(0, charsToShow));

        if (charsToShow < text.length) {
          rafId = requestAnimationFrame(tick);
        } else {
          setIsDone(true);
          if (cursorDelay > 0) {
            const finishTime = now;
            const cursorTick = (cursorNow) => {
              if (cursorNow - finishTime >= cursorDelay) {
                setShowCursor(false);
                rafId = null;
              } else {
                rafId = requestAnimationFrame(cursorTick);
              }
            };
            rafId = requestAnimationFrame(cursorTick);
          } else {
            setShowCursor(false);
            rafId = null;
          }
        }
      };

      rafId = requestAnimationFrame(tick);

      return () => {
        if (rafId !== null) cancelAnimationFrame(rafId);
      };
    }, [text, speed, delay, cursorDelay]);

    return { displayedText, isDone, showCursor };
  }

  export default useTypewriter;
