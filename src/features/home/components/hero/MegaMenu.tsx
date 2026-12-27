import "./MegaMenu.css";

interface MegaMenuProps {
  isOpen: boolean;
}

const menuItems = [
  {
    title: "حوزه ریاست",
    icon: (
      <>
        <path d="M12 3l8 4-8 4-8-4 8-4z" />
        <path d="M4 11v5c0 1.5 3.5 3 8 3s8-1.5 8-3v-5" />
      </>
    ),
    links: ["رئیس دانشگاه", "دفتر ریاست", "روابط عمومی", "حراست"],
  },
  {
    title: "معاونت‌ها",
    icon: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path d="M8 2v4M16 2v4M4 10h16" />
      </>
    ),
    links: [
      "معاونت آموزشی",
      "معاونت پژوهشی و فناوری",
      "معاونت درمان",
      "معاونت بهداشتی",
      "معاونت غذا و دارو",
      "معاونت توسعه مدیریت و منابع",
    ],
  },
  {
    title: "دانشکده‌ها",
    icon: (
      <>
        <path d="M12 3L2 8l10 5 10-5-10-5z" />
        <path d="M6 10.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-5.5" />
      </>
    ),
    links: [
      "دانشکده پزشکی",
      "دانشکده پرستاری و مامایی",
      "دانشکده بهداشت",
      "دانشکده دندانپزشکی",
      "دانشکده پیراپزشکی",
    ],
  },
  {
    title: "پژوهشکده",
    icon: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" />
      </>
    ),
    links: ["پژوهشکده خلیج فارس", "پژوهشکده زیست پزشکی", "طرح‌های پژوهشی"],
  },
  {
    title: "کتابخانه",
    icon: (
      <>
        <path d="M4 19.5A2.5 2.5 0 016.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" />
      </>
    ),
    links: ["کتابخانه مرکزی", "کتابخانه دیجیتال", "پایگاه‌های اطلاعاتی"],
  },
  {
    title: "بیمارستان",
    icon: (
      <>
        <path d="M4 21V9l8-6 8 6v12" />
        <path d="M9 21v-6h6v6" />
      </>
    ),
    links: ["بیمارستان‌های تابعه", "نوبت‌دهی درمانگاه", "اورژانس ۱۱۵"],
  },
  {
    title: "شبکه بهداشت و درمان",
    icon: (
      <>
        <circle cx="6" cy="6" r="2.5" />
        <circle cx="18" cy="6" r="2.5" />
        <circle cx="12" cy="18" r="2.5" />
        <path d="M8 7.5L11 16M16 7.5L13 16M8.5 6h7" />
      </>
    ),
    links: [
      "شبکه بهداشت و درمان شهرستان بوشهر",
      "شبکه‌های بهداشتی درمانی تابعه",
      "مراکز بهداشتی درمانی",
    ],
  },
];

function MegaMenu({ isOpen }: MegaMenuProps) {
  return (
    <nav
      id="megaMenu"
      className={`mega-menu ${isOpen ? "open" : ""}`}
      aria-hidden={!isOpen}
    >
      <div className="mega-inner">
        {menuItems.map((item) => (
          <div className="mega-col" key={item.title}>
            <div className="mega-col-title">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                {item.icon}
              </svg>

              <span>{item.title}</span>
            </div>

            {item.links.map((link) => (
              <a href="#" key={link}>
                {link}
              </a>
            ))}
          </div>
        ))}
      </div>
    </nav>
  );
}

export default MegaMenu;
