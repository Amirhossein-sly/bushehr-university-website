export type HealthCategoryId =
  | "general"
  | "treatment"
  | "health"
  | "research"
  | "education"
  | "students"
  | "food-drug";

export interface HealthCategory {
  id: HealthCategoryId;
  title: string;
}

export type HealthStatisticIcon = "network" | "website" | "income" | "projects" | "employees";

export interface HealthStatistic {
  id: string;
  title: string;
  value: number;
  suffix?: string;
  icon: HealthStatisticIcon;
}

export interface HealthCounty {
  id: string;
  name: string;
  treatmentCenters: number;
  healthCenters: number;
  emergencyBases: number;
  population: number;
  pageUrl: string | null;
}

export interface HealthProfileResponse {
  categories: HealthCategory[];
  statistics: HealthStatistic[];
  counties: HealthCounty[];
  defaultCountyId: string;
}
