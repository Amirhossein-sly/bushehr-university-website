import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    // Set VITE_API_BASE_URL when the backend base URL is provided.
    // Keep it empty while using the local Vite mock API.
    baseUrl: import.meta.env.VITE_API_BASE_URL ?? "",
  }),
  tagTypes: [
    "HeroSlides",
    "News",
    "Systems",
    "ScienceHighlights",
    "LifeHealth",
    "Announcements",
    "Tenders",
    "Events",
    "Multimedia",
    "HealthProfile",
    "Guide",
    "Footer",
    "FooterNewsletter",
    "Presidents",
  ] as const,
  endpoints: () => ({}),
});