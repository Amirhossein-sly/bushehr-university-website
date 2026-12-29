export type NewsTabKey = "featured" | "latest" | "popular";

export type NewsIconKey =
  | "building"
  | "person"
  | "globe"
  | "education"
  | "profile"
  | "university";

export interface NewsDateBadge {
  day: string;
  month: string;
}

export interface NewsItem {
  id: string;
  title: string;
  publishedAt: string;
  dateBadge?: NewsDateBadge;
  imageUrl?: string;
  icon?: NewsIconKey;
  url: string | null;
  category?: string;
  views?: number;
}

export interface NewsCollections {
  featured: NewsItem[];
  latest: NewsItem[];
  popular: NewsItem[];
}


/** Response data returned by the home news endpoint. */
export interface HomeNewsResponse {
  tickerMessage: string;
  news: NewsCollections;
}
