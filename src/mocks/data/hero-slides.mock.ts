import type { HeroSlide } from "../../features/home/types/hero.types";

/**
 * Mock API payload based on the assets and slide configuration in the reference template.
 * The media URLs are deliberately represented as API response values.
 */
export const heroSlidesMock: HeroSlide[] = [
  {
    id: "slide-video",
    type: "video",
    mediaUrl: "/src/assets/media/hero-video.mp4",
    order: 1,
    isActive: true,
  },
  {
    id: "slide-shoar",
    type: "image",
    mediaUrl: "/src/assets/images/hero-slide-01.jpg",
    alt: "بنر شعار سال",
    order: 2,
    isActive: true,
  },
  {
    id: "slide-muharram",
    type: "image",
    mediaUrl: "/src/assets/images/hero-slide-02.jpg",
    alt: "تصویر محرم",
    order: 3,
    isActive: true,
  },
];
