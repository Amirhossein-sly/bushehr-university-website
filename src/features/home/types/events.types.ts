export type HomeEventIcon =
  | "check-circle"
  | "sun"
  | "graduation-cap"
  | "heart"
  | "landmark"
  | "monitor"
  | "user-round";

export type HomeEventTone = "teal" | "blue" | "brown" | "maroon" | "green" | "orange" | "purple";

export interface HomeEventItem {
  id: string;
  title: string;
  dateLabel: string;
  url: string | null;
  icon: HomeEventIcon;
  tone: HomeEventTone;
}

export interface HomeEventsResponse {
  archiveUrl: string | null;
  items: HomeEventItem[];
}
