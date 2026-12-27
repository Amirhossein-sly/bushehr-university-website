
import { useEffect, useRef } from "react";

const TYPING_SPEED = 45;
const PAUSE_AFTER_TYPING = 1000;
const PAUSE_AFTER_REVEAL = 2200;
const PAUSE_BEFORE_TYPING = 700;
const REVEAL_SPEED = 90;
const MIN_OVERFLOW = 4;
const MIN_REVEAL_DURATION = 1800;
const HIDDEN_RETRY_DELAY = 500;

export function useNewsTicker(text: string) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const tickerText = textRef.current;
    const viewport = viewportRef.current;

    if (!tickerText || !viewport) return;

    const fullText = text.trim();

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) {
      tickerText.textContent = fullText;
      return;
    }

    let index = 0;
    let timeoutId: number | undefined;

    const schedule = (callback: () => void, delay: number) => {
      timeoutId = window.setTimeout(callback, delay);
    };

    function typeText() {
      // تا زمانی که تیکر مخفی است، اجرای تایپ متوقف می‌ماند.
      if (!viewport || !viewport.offsetParent) {
        schedule(typeText, HIDDEN_RETRY_DELAY);
        return;
      }

      if (index < fullText.length) {
        tickerText!.textContent += fullText[index];
        index++;

        schedule(typeText, TYPING_SPEED);
      } else {
        schedule(revealOverflow, PAUSE_AFTER_TYPING);
      }
    }

    function revealOverflow() {
      const overflow = Math.ceil(
        tickerText!.scrollWidth - viewport!.clientWidth,
      );

      if (overflow > MIN_OVERFLOW) {
        const duration = Math.max(
          MIN_REVEAL_DURATION,
          (overflow / REVEAL_SPEED) * 1000,
        );

        tickerText!.style.transition = `transform ${duration}ms linear`;

        // اعمال transition پیش از تغییر موقعیت متن
        void tickerText!.offsetWidth;

        tickerText!.style.transform = `translateX(${overflow}px)`;

        schedule(restart, duration + PAUSE_AFTER_REVEAL);
      } else {
        schedule(restart, PAUSE_AFTER_REVEAL);
      }
    }

    function restart() {
      tickerText!.style.transition = "none";
      tickerText!.style.transform = "translateX(0)";

      // اعمال فوری موقعیت اولیه
      void tickerText!.offsetWidth;

      tickerText!.textContent = "";
      index = 0;

      schedule(typeText, PAUSE_BEFORE_TYPING);
    }

    tickerText.textContent = "";
    tickerText.style.transition = "none";
    tickerText.style.transform = "translateX(0)";

    typeText();

    return () => {
      if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId);
      }

      tickerText.style.transition = "none";
      tickerText.style.transform = "translateX(0)";
    };
  }, [text]);

  return {
    viewportRef,
    textRef,
  };
}
