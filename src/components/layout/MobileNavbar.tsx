import { useState } from "react";
import {
  CalendarDays,
  GraduationCap,
  House,
  Mail,
  Search,
  Settings,
  UserRound,
  X,
} from "lucide-react";
import "./mobile-navbar.css";

type MobileNavbarProps = {
  isMenuOpen: boolean;
  onMenuToggle: () => void;
};

const accessItems = [
  { label: "شهروندان", Icon: House },
  { label: "کارکنان", Icon: UserRound },
  { label: "اساتید", Icon: CalendarDays },
  { label: "دانشجویان", Icon: GraduationCap },
];

function MobileNavbar({ isMenuOpen, onMenuToggle }: MobileNavbarProps) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const toggleSearch = () => {
    setIsSearchOpen((current) => !current);
  };

  return (
    <nav className="mobile-navbar" aria-label="ناوبری موبایل">
      <div className="mobile-nav-access" aria-label="دسترسی سریع">
        {accessItems.map(({ label, Icon }) => (
          <button
            key={label}
            type="button"
            className="mobile-access-btn"
            aria-label={label}
          >
            <Icon aria-hidden="true" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      <div className="mobile-nav-tools">
        <a
          href="mailto:info@bpums.ac.ir"
          className="mobile-icon-btn mobile-mail-btn"
          aria-label="ایمیل"
          title="ایمیل"
        >
          <Mail aria-hidden="true" />
        </a>

        <button
          type="button"
          className={`mobile-icon-btn search-toggle-btn ${
            isSearchOpen ? "active" : ""
          }`}
          aria-label="جستجو"
          aria-controls="mobileSearchPanel"
          aria-expanded={isSearchOpen}
          onClick={toggleSearch}
        >
          <Search aria-hidden="true" />
        </button>

        <button
          type="button"
          className="mobile-icon-btn mobile-settings-btn"
          aria-label="تنظیمات"
          title="تنظیمات"
        >
          <Settings aria-hidden="true" />
        </button>

        <button
          type="button"
          className="mobile-icon-btn"
          aria-label="تغییر زبان"
        >
          <span className="mobile-lang-icon">FA</span>
        </button>

        <button
          type="button"
          className={`mobile-icon-btn mobile-menu-btn ${
            isMenuOpen ? "open" : ""
          }`}
          aria-label={isMenuOpen ? "بستن منو" : "باز کردن منو"}
          aria-expanded={isMenuOpen}
          onClick={onMenuToggle}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      <form
        id="mobileSearchPanel"
        className={`mobile-search-panel ${isSearchOpen ? "open" : ""}`}
        role="search"
        aria-label="جستجوی سایت"
        onSubmit={(event) => event.preventDefault()}
      >
        <button
          type="button"
          className="search-close-btn"
          aria-label="بستن جستجو"
          onClick={() => setIsSearchOpen(false)}
        >
          <X aria-hidden="true" />
        </button>

        <input
          type="search"
          placeholder="جستجو در سایت..."
          autoComplete="off"
          aria-label="عبارت جستجو"
        />

        <button
          type="submit"
          className="search-submit-btn"
          aria-label="ارسال جستجو"
        >
          <Search aria-hidden="true" />
        </button>
      </form>
    </nav>
  );
}

export default MobileNavbar;
