import { useState } from "react";

import MobileNavbar from "./components/layout/MobileNavbar";
import Hero from "./components/sections/Hero";

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleMenuToggle = () => {
    setIsMenuOpen((prev) => !prev);
  };

  return (
    <>
      <MobileNavbar isMenuOpen={isMenuOpen} onMenuToggle={handleMenuToggle} />

      <main>
        <Hero />
      </main>
    </>
  );
}

export default App;
