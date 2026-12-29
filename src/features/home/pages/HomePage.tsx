import { useOutletContext } from "react-router";

import Hero from "../components/hero/Hero";
import NewsSection from "../components/news/NewsSection";
import SystemsSection from "../components/systems/SystemsSection";
import ScienceSection from "../components/science/ScienceSection";
import LifeHealthSection from "../components/life-health/LifeHealthSection";
import AnnouncementsTendersSection from "../components/announcements-tenders/AnnouncementsTendersSection";
import EventsSection from "../components/events/EventsSection";
import MultimediaSection from "../components/multimedia/MultimediaSection";
import HealthProfileSection from "../components/health-profile/HealthProfileSection";
import GuideSection from "../components/guide/GuideSection";
import PresidentsSection from "../components/presidents";

interface HomePageContext {
  isMenuOpen: boolean;
  onMenuToggle: () => void;
}

function HomePage() {
  const { isMenuOpen, onMenuToggle } = useOutletContext<HomePageContext>();

  return (
    <>
      <Hero isMenuOpen={isMenuOpen} onMenuToggle={onMenuToggle} />
      <NewsSection />
      <SystemsSection />
      <ScienceSection />
      <LifeHealthSection />
      <AnnouncementsTendersSection />
      <EventsSection />
      <MultimediaSection />
      <HealthProfileSection />
      <GuideSection />
      <PresidentsSection />
    </>
  );
}

export default HomePage;
