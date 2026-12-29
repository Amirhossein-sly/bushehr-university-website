export type ScienceThumbnailIcon =
  | "medical-cross"
  | "mosquito"
  | "document"
  | "molecule";

export interface ScienceArticle {
  id: string;
  title: string;
  publishedAt: string;
  tag: string;
  url: string | null;
  thumbnailGradient: string;
  thumbnailIcon: ScienceThumbnailIcon;
}

/** Response data returned by the home science-reader endpoint. */
export interface ScienceHighlightsResponse {
  archiveUrl: string | null;
  articles: ScienceArticle[];
}
