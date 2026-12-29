import type { PresidentsResponse } from "../../features/home/types/presidents.types";

// Names and dates below reproduce the sample content in the supplied HTML template.
// Replace them with institution-approved records when the final content is provided.
export const presidentsMock: PresidentsResponse = {
  title: "روسای دانشگاه در گذر زمان",
  viewAllUrl: null,
  presidents: [
    { id: "president-1", fullName: "دکتر علی بهادر", startYear: 1396, endYear: 1398, avatarUrl: null, biographyUrl: null, isCurrent: false, order: 1 },
    { id: "president-2", fullName: "دکتر مهرزاد لطفی", startYear: 1398, endYear: 1400, avatarUrl: null, biographyUrl: null, isCurrent: false, order: 2 },
    { id: "president-3", fullName: "دکتر سید وحید حسینی", startYear: 1400, endYear: 1403, avatarUrl: null, biographyUrl: null, isCurrent: false, order: 3 },
    { id: "president-4", fullName: "دکتر سید بصیر هاشمی", startYear: 1403, endYear: null, avatarUrl: null, biographyUrl: null, isCurrent: true, order: 4 },
  ],
};
