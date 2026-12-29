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
  url: string | null;
  icon: SystemIconKey;
}

/** Data contract returned by the university systems endpoint. */
export interface SystemsData {
  tabs: SystemsAudienceTab[];
  systems: UniversitySystem[];
}
