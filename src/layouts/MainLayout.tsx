
import { Outlet } from "react-router";
import { useState } from "react";

import MobileNavbar from "../components/layout/MobileNavbar";
import SiteFooter from "../components/layout/footer";

function MainLayout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleMenuToggle = () => {
    setIsMenuOpen((prev) => !prev);
  };

  return (
    <>
      <MobileNavbar
        isMenuOpen={isMenuOpen}
        onMenuToggle={handleMenuToggle}
      />

      <main>
        <Outlet
          context={{
            isMenuOpen,
            onMenuToggle: handleMenuToggle,
          }}
        />
      </main>
      <SiteFooter />
    </>
  );
}

export default MainLayout;
