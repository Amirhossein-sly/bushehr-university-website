export type SystemsAudienceKey = "students" | "faculty" | "staff" | "citizens";

export type SystemIconKey =
  | "document"
  | "book"
  | "monitor"
  | "graduation"
  | "checklist"
  | "medical-book"
  | "search"
  | "list";

export interface SystemsAudienceTab {
  id: SystemsAudienceKey;
  label: string;
}

export interface UniversitySystem {
  id: string;
  title: string;
  href: string;
  icon: SystemIconKey;
}

/** Shared data contract for the mock data and the future API response. */
export interface SystemsData {
  tabs: SystemsAudienceTab[];
  systems: UniversitySystem[];
}
