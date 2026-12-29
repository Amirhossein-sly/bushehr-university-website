export interface GuideLink {
  id: string;
  title: string;
  url: string | null;
  isExternal: boolean;
  isActive: boolean;
  order: number;
}

export interface GuideData {
  title: string;
  links: GuideLink[];
}
