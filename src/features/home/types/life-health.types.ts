export type LifeHealthTileTone = "lt1" | "lt2" | "lt3" | "lt4" | "lt5" | "lt6";

export interface LifeHealthItem {
  id: string;
  title: string;
  url: string | null;
  tone: LifeHealthTileTone;
  isTall: boolean;
}

export interface LifeHealthData {
  items: LifeHealthItem[];
}
