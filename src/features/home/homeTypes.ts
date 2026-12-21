export type HeroSlideType = "image" | "video";

export interface HeroSlide {
  id: string;
  type: HeroSlideType;
  src: string;
  poster?: string;
  alt?: string;
  order: number;
  isActive: boolean;
}
