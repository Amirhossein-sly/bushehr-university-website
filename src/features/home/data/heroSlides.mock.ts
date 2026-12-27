import type { HeroSlide } from "../types/hero.types";

import heroVideo from "../../../assets/media/hero-video.mp4";
import heroSlide01 from "../../../assets/images/hero-slide-01.jpg";
import heroSlide02 from "../../../assets/images/hero-slide-02.jpg";

export const heroSlides: HeroSlide[] = [
  {
    id: "slide-video",
    type: "video",
    src: heroVideo,
    order: 1,
    isActive: true,
  },
  {
    id: "slide-shoar",
    type: "image",
    src: heroSlide01,
    alt: "بنر شعار سال",
    order: 2,
    isActive: true,
  },
  {
    id: "slide-muharram",
    type: "image",
    src: heroSlide02,
    alt: "تصویر محرم",
    order: 3,
    isActive: true,
  },
];
