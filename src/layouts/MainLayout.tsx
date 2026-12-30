
import { Outlet } from "react-router";
import { useState } from "react";

import MobileNavbar from "../components/layout/MobileNavbar";
import SiteFooter from "../components/layout/footer";
import SideNavigation from "../components/layout/side-navigation";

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

      <main id="page-top">
        <Outlet
          context={{
            isMenuOpen,
            onMenuToggle: handleMenuToggle,
          }}
        />
      </main>

      <SiteFooter />
      <SideNavigation />
    </>
  );
}

export default MainLayout;
