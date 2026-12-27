
import { useOutletContext } from "react-router";

import Hero from "../components/hero/Hero";
import NewsSection from "../components/news/NewsSection";
import SystemsSection from "../components/systems/SystemsSection";

interface HomePageContext {
  isMenuOpen: boolean;
  onMenuToggle: () => void;
}

function HomePage() {
  const { isMenuOpen, onMenuToggle } =
    useOutletContext<HomePageContext>();

  return (
    <>
      <Hero
        isMenuOpen={isMenuOpen}
        onMenuToggle={onMenuToggle}
      />

      <NewsSection />
      <SystemsSection />
    </>
  );
}

export default HomePage;
