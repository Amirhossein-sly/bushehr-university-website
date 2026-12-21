import { useState } from "react";
import "./HeroTopbar.css";

interface HeroTopbarProps {
  isMenuOpen: boolean;
  onMenuToggle: () => void;
}

const HeroTopbar = ({ isMenuOpen, onMenuToggle }: HeroTopbarProps) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <div className="hero-topbar">
      {/* گروه اول: شعار سال، پرچم و انتخاب زبان */}
      <div className="hero-group hero-brand-group">
        <span className="motto">
          اقتصاد مقاومتی در سایه‌ی وحدت ملی و امنیت ملی
        </span>

        <span className="flag-chip" aria-hidden="true" />

        <div className="lang-switch">
          <span style={{ fontWeight: 600 }}>العربیه</span>
          <span style={{ opacity: 0.6 }}>/</span>
          <span style={{ opacity: 0.85 }}>English</span>
        </div>
      </div>

      {/* گروه دوم: ابزارهای کاربردی */}
      <div className="hero-group hero-tools-group">
        {/* تاریخ */}
        <span className="util-item" style={{ cursor: "default" }}>
          <svg
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <rect height="17" rx="2" width="18" x="3" y="4" />
            <path d="M3 9h18M8 3v3M16 3v3" />
          </svg>
          <span>سه‌شنبه ۳۰ تیر ۱۴۰۵</span>
        </span>

        <span className="divider-dot" />

        {/* میز خدمت */}
        <a className="util-item" href="#">
          <svg
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path d="M4 21V9l8-6 8 6v12" />
            <path d="M9 21v-6h6v6" />
          </svg>
          <span>میز خدمت</span>
        </a>

        <span className="divider-dot" />

        {/* جستجو */}
        <span className="hero-search-wrap">
          <button
            aria-controls="heroSearchPanel"
            aria-expanded={isSearchOpen}
            aria-label="جستجو"
            className={`util-item search-toggle-btn ${
              isSearchOpen ? "active" : ""
            }`}
            type="button"
            onClick={() => setIsSearchOpen((prev) => !prev)}
          >
            <svg
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.3-4.3" />
            </svg>
          </button>

          <form
            aria-label="جستجوی سایت"
            className={`hero-search-panel ${isSearchOpen ? "open" : ""}`}
            id="heroSearchPanel"
            role="search"
            onSubmit={handleSearch}
          >
            <button
              aria-label="بستن جستجو"
              className="search-close-btn"
              type="button"
              onClick={() => setIsSearchOpen(false)}
            >
              <svg
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>

            <input
              autoComplete="off"
              id="heroSearchInput"
              placeholder="جستجو در سایت..."
              type="search"
            />

            <button
              aria-label="ارسال جستجو"
              className="search-submit-btn"
              type="submit"
            >
              <svg
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="M21 21l-4.3-4.3" />
              </svg>
            </button>
          </form>
        </span>

        <span className="divider-dot" />

        {/* ایمیل */}
        <a className="util-item" href="#">
          <svg
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <rect height="14" rx="2" width="18" x="3" y="5" />
            <path d="M3 7l9 6 9-6" />
          </svg>
        </a>

        <span className="divider-dot" />

        {/* صفحه اصلی */}
        <a className="util-item" href="#" aria-label="صفحه اصلی">
          <svg
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path d="M3 11l9-8 9 8M5 10v10h14V10" />
          </svg>
        </a>

        <span className="divider-dot" />

        {/* منوی همبرگری */}
        <button
          aria-label={isMenuOpen ? "بستن منو" : "باز کردن منو"}
          aria-expanded={isMenuOpen}
          aria-controls="megaMenu"
          className={`hamburger ${isMenuOpen ? "open" : ""}`}
          id="heroHamburger"
          type="button"
          onClick={onMenuToggle}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </div>
  );
};

export default HeroTopbar;
