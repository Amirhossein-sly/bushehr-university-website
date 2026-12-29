
import { heroSlidesMock } from "./data/hero-slides.mock";
import { homeNewsMock } from "./data/home-news.mock";
import { systemsMock } from "./data/systems.mock";
import { scienceHighlightsMock } from "./data/science-highlights.mock";
import { lifeHealthMock } from "./data/life-health.mock";
import { announcementsMock } from "./data/announcements.mock";
import { tendersMock } from "./data/tenders.mock";
import { eventsMock } from "./data/events.mock";
import { multimediaMock } from "./data/multimedia.mock";
import { healthProfileMock } from "./data/health-profile.mock";
import { guideMock } from "./data/guide.mock";
import { presidentsMock } from "./data/presidents.mock";
import { footerMock } from "./data/footer.mock";

const mockResponses: Record<string, unknown> = {
  "/api/v1/home/hero-slides": heroSlidesMock,
  "/api/v1/home/news": homeNewsMock,
  "/api/v1/home/systems": systemsMock,
  "/api/v1/home/science-highlights": scienceHighlightsMock,
  "/api/v1/home/life-health": lifeHealthMock,
  "/api/v1/home/announcements": announcementsMock,
  "/api/v1/home/tenders": tendersMock,
  "/api/v1/home/events": eventsMock,
  "/api/v1/home/multimedia": multimediaMock,
  "/api/v1/home/health-profile": healthProfileMock,
  "/api/v1/home/guide": guideMock,
  "/api/v1/home/presidents": presidentsMock,
  "/api/v1/site/footer": footerMock,
};

export function getMockResponse(pathname: string): unknown | undefined {
  return mockResponses[pathname];
}

export function createMockNewsletterSubscription(email: string) {
  return {
    success: true,
    message: `درخواست عضویت برای ${email} با موفقیت ثبت شد.`,
  };
}
