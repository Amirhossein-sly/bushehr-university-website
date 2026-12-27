
import { Outlet } from "react-router";
import { useState } from "react";

import MobileNavbar from "../components/layout/MobileNavbar";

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
    </>
  );
}

export default MainLayout;
