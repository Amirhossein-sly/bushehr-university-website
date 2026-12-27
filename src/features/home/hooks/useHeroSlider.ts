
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

  const safeSlideIndex =
    slideCount <= 0 || currentSlideIndex >= slideCount
      ? 0
      : currentSlideIndex;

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

  const goToSlide = (index: number) => {
    if (index < 0 || index >= slideCount) {
      return;
    }

    setCurrentSlideIndex(index);
  };

  return {
    currentSlideIndex: safeSlideIndex,
    goToSlide,
  };
}
