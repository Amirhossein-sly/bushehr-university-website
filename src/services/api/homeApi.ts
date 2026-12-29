
import { baseApi } from "./baseApi";
import { API_ENDPOINTS } from "./endpoints";

import type { HeroSlide } from "../../features/home/types/hero.types";
import type { HomeNewsResponse } from "../../features/home/types/news.types";
import type { SystemsData } from "../../features/home/types/systems.types";
import type { ScienceHighlightsResponse } from "../../features/home/types/science.types";
import type { LifeHealthData } from "../../features/home/types/life-health.types";
import type { HomeNoticeList } from "../../features/home/types/announcements-tenders.types";
import type { HomeEventsResponse } from "../../features/home/types/events.types";
import type { HomeMultimediaResponse } from "../../features/home/types/multimedia.types";
import type { HealthProfileResponse } from "../../features/home/types/health-profile.types";
import type { GuideData } from "../../features/home/types/guide.types";
import type { PresidentsResponse } from "../../features/home/types/presidents.types";

import type {
  FooterData,
  FooterNewsletterSubscriptionRequest,
  FooterNewsletterSubscriptionResponse,
} from "../../types/layout/footer.types";

interface ApiResponse<T> {
  data: T;
}

export const homeApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getHeroSlides: builder.query<HeroSlide[], void>({
      query: () => API_ENDPOINTS.home.heroSlides,
      transformResponse: (response: ApiResponse<HeroSlide[]>) =>
        response.data,
      providesTags: ["HeroSlides"],
    }),

    getHomeNews: builder.query<HomeNewsResponse, void>({
      query: () => API_ENDPOINTS.home.news,
      transformResponse: (response: ApiResponse<HomeNewsResponse>) =>
        response.data,
      providesTags: ["News"],
    }),

    getUniversitySystems: builder.query<SystemsData, void>({
      query: () => API_ENDPOINTS.home.systems,
      transformResponse: (response: ApiResponse<SystemsData>) =>
        response.data,
      providesTags: ["Systems"],
    }),

    getScienceHighlights: builder.query<ScienceHighlightsResponse, void>({
      query: () => API_ENDPOINTS.home.scienceHighlights,
      transformResponse: (response: ApiResponse<ScienceHighlightsResponse>) =>
        response.data,
      providesTags: ["ScienceHighlights"],
    }),

    getLifeHealth: builder.query<LifeHealthData, void>({
      query: () => API_ENDPOINTS.home.lifeHealth,
      transformResponse: (response: ApiResponse<LifeHealthData>) =>
        response.data,
      providesTags: ["LifeHealth"],
    }),

    getAnnouncements: builder.query<HomeNoticeList, void>({
      query: () => API_ENDPOINTS.home.announcements,
      transformResponse: (response: ApiResponse<HomeNoticeList>) =>
        response.data,
      providesTags: ["Announcements"],
    }),

    getTenders: builder.query<HomeNoticeList, void>({
      query: () => API_ENDPOINTS.home.tenders,
      transformResponse: (response: ApiResponse<HomeNoticeList>) =>
        response.data,
      providesTags: ["Tenders"],
    }),

    getHomeEvents: builder.query<HomeEventsResponse, void>({
      query: () => API_ENDPOINTS.home.events,
      transformResponse: (response: ApiResponse<HomeEventsResponse>) =>
        response.data,
      providesTags: ["Events"],
    }),

    getHomeMultimedia: builder.query<HomeMultimediaResponse, void>({
      query: () => API_ENDPOINTS.home.multimedia,
      transformResponse: (response: ApiResponse<HomeMultimediaResponse>) =>
        response.data,
      providesTags: ["Multimedia"],
    }),

    getGuide: builder.query<GuideData, void>({
      query: () => API_ENDPOINTS.home.guide,
      transformResponse: (response: ApiResponse<GuideData>) =>
        response.data,
      providesTags: ["Guide"],
    }),

    getSiteFooter: builder.query<FooterData, void>({
      query: () => API_ENDPOINTS.site.footer,
      transformResponse: (response: ApiResponse<FooterData>) =>
        response.data,
      providesTags: ["Footer"],
    }),

    subscribeFooterNewsletter: builder.mutation<
      FooterNewsletterSubscriptionResponse,
      FooterNewsletterSubscriptionRequest
    >({
      query: (body) => ({
        url: API_ENDPOINTS.site.footerNewsletter,
        method: "POST",
        body,
      }),
      transformResponse: (
        response: ApiResponse<FooterNewsletterSubscriptionResponse>,
      ) => response.data,
      invalidatesTags: ["FooterNewsletter"],
    }),

    getHealthProfile: builder.query<HealthProfileResponse, void>({
      query: () => API_ENDPOINTS.home.healthProfile,
      transformResponse: (response: ApiResponse<HealthProfileResponse>) =>
        response.data,
      providesTags: ["HealthProfile"],
    }),

    getPresidents: builder.query<PresidentsResponse, void>({
      query: () => API_ENDPOINTS.home.presidents,
      transformResponse: (response: ApiResponse<PresidentsResponse>) =>
        response.data,
      providesTags: ["Presidents"],
    }),
  }),

  overrideExisting: false,
});

export const {
  useGetHeroSlidesQuery,
  useGetHomeNewsQuery,
  useGetUniversitySystemsQuery,
  useGetScienceHighlightsQuery,
  useGetLifeHealthQuery,
  useGetAnnouncementsQuery,
  useGetTendersQuery,
  useGetHomeEventsQuery,
  useGetHomeMultimediaQuery,
  useGetHealthProfileQuery,
  useGetGuideQuery,
  useGetSiteFooterQuery,
  useSubscribeFooterNewsletterMutation,
  useGetPresidentsQuery,
} = homeApi;
