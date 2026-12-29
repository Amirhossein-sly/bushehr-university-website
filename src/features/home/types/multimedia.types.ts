export type HomeMediaType = "image" | "video";

export interface HomeMediaItem {
  id: string;
  type: HomeMediaType;
  title: string;
  thumbnailUrl: string;
  mediaUrl: string;
  alt: string;
}

export interface HomeMultimediaResponse {
  archiveUrl: string | null;
  items: HomeMediaItem[];
}
