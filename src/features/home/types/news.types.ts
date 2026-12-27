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
  href: string;
  category?: string;
  views?: number;
}

export interface NewsMockData {
  featured: NewsItem[];
  latest: NewsItem[];
  popular: NewsItem[];
}
