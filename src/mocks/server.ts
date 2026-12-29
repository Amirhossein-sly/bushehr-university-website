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
};

export function getMockResponse(pathname: string): unknown | undefined {
  return mockResponses[pathname];
}
