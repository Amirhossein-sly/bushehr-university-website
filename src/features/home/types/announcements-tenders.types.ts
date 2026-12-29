export interface HomeNoticeItem {
  id: string;
  title: string;
  publishedAt: string;
  url: string | null;
}

export interface HomeNoticeList {
  archiveUrl: string | null;
  items: HomeNoticeItem[];
}
