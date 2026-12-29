
/**
 * Relative API paths used by the frontend.
 * Replace with backend routes when the API contract is supplied.
 */
export const API_ENDPOINTS = {
  home: {
    heroSlides: "/api/v1/home/hero-slides",
    news: "/api/v1/home/news",
    systems: "/api/v1/home/systems",
    scienceHighlights: "/api/v1/home/science-highlights",
    lifeHealth: "/api/v1/home/life-health",
    announcements: "/api/v1/home/announcements",
    tenders: "/api/v1/home/tenders",
    events: "/api/v1/home/events",
    multimedia: "/api/v1/home/multimedia",
    healthProfile: "/api/v1/home/health-profile",
    guide: "/api/v1/home/guide",
    presidents: "/api/v1/home/presidents",
  },

  site: {
    footer: "/api/v1/site/footer",
    footerNewsletter: "/api/v1/site/footer/newsletter-subscriptions",
  },
} as const;
