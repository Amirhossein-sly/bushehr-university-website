import { useEffect, useState } from "react";

interface UseHeroSliderOptions {
  slideCount: number;
  interval?: number;
}

export function useHeroSlider({
  slideCount,
  interval = 6000,
}: UseHeroSliderOptions) {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  // اگر تعداد اسلایدها تغییر کرد، اندیس را معتبر نگه می‌داریم.
  useEffect(() => {
    setCurrentSlideIndex((currentIndex) => {
      if (slideCount <= 0) {
        return 0;
      }

      return currentIndex >= slideCount ? 0 : currentIndex;
    });
  }, [slideCount]);

  // چرخش خودکار اسلایدها
  useEffect(() => {
    if (slideCount <= 1) {
      return;
    }

    const timer = window.setInterval(() => {
      setCurrentSlideIndex((currentIndex) => {
        return (currentIndex + 1) % slideCount;
      });
    }, interval);

    return () => {
      window.clearInterval(timer);
    };
  }, [slideCount, interval]);

  // انتخاب مستقیم اسلاید
  const goToSlide = (index: number) => {
    if (index < 0 || index >= slideCount) {
      return;
    }

    setCurrentSlideIndex(index);
  };

  return {
    currentSlideIndex,
    goToSlide,
  };
}
