
import "./SideNavigation.css";

const navigationItems = [
  {
    target: "page-top",
    title: "بالای صفحه",
    icon: (
      <path d="M3 11l9-8 9 8M5 10v10h14V10" />
    ),
  },
  {
    target: "news-section",
    title: "اخبار",
    icon: (
      <>
        <rect height="14" rx="2" width="18" x="3" y="4" />
        <path d="M8 21h8M8 9h8M8 13h5" />
      </>
    ),
  },
  {
    target: "events-section",
    title: "رویدادها",
    icon: (
      <>
        <rect height="17" rx="2" width="18" x="3" y="4" />
        <path d="M3 9h18M8 3v3M16 3v3" />
      </>
    ),
  },
  {
    target: "contact-section",
    title: "تماس با ما",
    icon: (
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.362 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0122 16.92z" />
    ),
  },
];

function SideNavigation() {
  const handleNavigate = (targetId: string) => {
    document.getElementById(targetId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <nav className="side-nav right" aria-label="دسترسی سریع">
      {navigationItems.map((item) => (
        <button
          key={item.target}
          type="button"
          title={item.title}
          aria-label={item.title}
          onClick={() => handleNavigate(item.target)}
        >
          <svg
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            {item.icon}
          </svg>
        </button>
      ))}

      <div className="divider" />

      <button
        type="button"
        title="بازگشت به بالا"
        aria-label="بازگشت به بالا"
        onClick={handleScrollToTop}
      >
        <svg
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </button>
    </nav>
  );
}

export default SideNavigation;
