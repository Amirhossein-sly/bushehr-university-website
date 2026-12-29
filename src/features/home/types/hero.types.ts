export type HeroSlideType = "image" | "video";

export interface HeroSlide {
  id: string;
  type: HeroSlideType;
  mediaUrl: string;
  posterUrl?: string;
  alt?: string;
  order: number;
  isActive: boolean;
}
