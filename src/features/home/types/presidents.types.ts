export interface President {
  id: string;
  fullName: string;
  startYear: number;
  endYear: number | null;
  avatarUrl: string | null;
  biographyUrl: string | null;
  isCurrent: boolean;
  order: number;
}

export interface PresidentsResponse {
  title: string;
  viewAllUrl: string | null;
  presidents: President[];
}
