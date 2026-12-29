import type { FooterData } from "../../types/layout/footer.types";

/**
 * Sample CMS-shaped footer content based on the supplied legacy template.
 * Unknown real-world destinations, social URLs, trust seal credentials and
 * analytics values intentionally remain null until supplied by the backend/CMS.
 */
export const footerMock: FooterData = {
  badges: [
    { id: "education", label: "آموزش", icon: "graduation-cap", url: null, isExternal: false, isActive: true, order: 1 },
    { id: "university", label: "دانشگاه", icon: "home", url: null, isExternal: false, isActive: true, order: 2 },
    { id: "digital-services", label: "خدمات الکترونیک", icon: "monitor", url: null, isExternal: false, isActive: true, order: 3 },
    { id: "time", label: "زمان‌بندی", icon: "clock", url: null, isExternal: false, isActive: true, order: 4 },
    { id: "resources", label: "منابع و اطلاعات", icon: "file-text", url: null, isExternal: false, isActive: true, order: 5 },
  ],
  contact: {
    title: "ارتباط با ما",
    items: [
      { id: "address", kind: "address", label: "نشانی دانشگاه", value: "بوشهر، خیابان معلم، روبروی جایگاه نماز جمعه، دانشگاه علوم پزشکی", url: null, isActive: true, order: 1 },
      { id: "phone", kind: "phone", label: "تلفن", value: "۰۷۷۳۳۳۳۸۲۰", url: "tel:0773333820", isActive: true, order: 2 },
      { id: "email", kind: "email", label: "ایمیل", value: "info@bpums.ac.ir", url: "mailto:info@bpums.ac.ir", isActive: true, order: 3 },
    ],
    mapEmbedUrl: "https://www.google.com/maps?q=%D8%AF%D8%A7%D9%86%D8%B4%DA%AF%D8%A7%D9%87%20%D8%B9%D9%84%D9%88%D9%85%20%D9%BE%D8%B2%D8%B4%DA%A9%DB%8C%20%D8%A8%D9%88%D8%B4%D9%87%D8%B1&output=embed",
    mapUrl: "https://www.google.com/maps?q=%D8%AF%D8%A7%D9%86%D8%B4%DA%AF%D8%A7%D9%87%20%D8%B9%D9%84%D9%88%D9%85%20%D9%BE%D8%B2%D8%B4%DA%A9%DB%8C%20%D8%A8%D9%88%D8%B4%D9%87%D8%B1",
    mapTitle: "نقشه موقعیت دانشگاه علوم پزشکی بوشهر",
    mapLinkLabel: "مشاهده مسیر در Google Maps",
    mapToggleLabel: "نمایش نقشه",
    mapHideLabel: "پنهان کردن نقشه",
  },
  linkGroups: [
    {
      id: "useful-links",
      title: "لینک‌های مفید",
      isActive: true,
      isCollapsibleOnMobile: true,
      order: 1,
      links: [
        { id: "complaints", title: "اداره رسیدگی به شکایات", url: null, isExternal: true, isActive: true, order: 1 },
        { id: "blood-transfusion", title: "اداره کل انتقال خون استان", url: null, isExternal: true, isActive: true, order: 2 },
        { id: "medical-basij", title: "بسیج جامعه پزشکی", url: null, isExternal: true, isActive: true, order: 3 },
        { id: "medical-council", title: "سازمان نظام پزشکی بوشهر", url: null, isExternal: true, isActive: true, order: 4 },
      ],
    },
    {
      id: "quick-access",
      title: "دسترسی سریع",
      isActive: true,
      isCollapsibleOnMobile: true,
      order: 2,
      links: [
        { id: "scientometrics-office", title: "اداره علم‌سنجی و پایش", url: null, isExternal: true, isActive: true, order: 1 },
        { id: "academy", title: "فرهنگستان علوم پزشکی", url: null, isExternal: true, isActive: true, order: 2 },
        { id: "central-library", title: "کتابخانه مرکزی و تأمین منابع", url: null, isExternal: true, isActive: true, order: 3 },
        { id: "government-services", title: "سامانه مدیریت خدمات دولت", url: null, isExternal: true, isActive: true, order: 4 },
        { id: "faculty-scientometrics", title: "سامانه علم‌سنجی اعضای هیأت علمی", url: null, isExternal: true, isActive: true, order: 5 },
        { id: "research-information", title: "سامانه اطلاعات پژوهشی کشور", url: null, isExternal: true, isActive: true, order: 6 },
        { id: "universities-list", title: "لیست دانشگاه‌های علوم پزشکی کشور", url: null, isExternal: true, isActive: true, order: 7 },
      ],
    },
  ],
  newsletter: {
    title: "خبرنامه",
    description: "با عضویت در خبرنامه از اخبار ما مطلع شوید",
    emailPlaceholder: "لطفاً ایمیل خود را وارد کنید",
    submitLabel: "ارسال",
    successMessage: "درخواست عضویت شما با موفقیت ثبت شد.",
    invalidEmailMessage: "لطفاً یک آدرس ایمیل معتبر وارد کنید.",
    errorMessage: "ثبت درخواست انجام نشد. لطفاً دوباره تلاش کنید.",
    isEnabled: true,
  },
  socialLinks: [
    { id: "facebook", title: "Facebook", icon: "facebook", url: null, isActive: true, order: 1 },
    { id: "pinterest", title: "Pinterest", icon: "pinterest", url: null, isActive: true, order: 2 },
    { id: "telegram", title: "Telegram", icon: "telegram", url: null, isActive: true, order: 3 },
    { id: "facebook-secondary", title: "Facebook", icon: "facebook", url: null, isActive: true, order: 4 },
  ],
  visitStats: {
    title: "آمار بازدید",
    isEnabled: true,
    // Template numbers are illustrative only; real values must come from analytics.
    items: [
      { id: "today", label: "بازدید امروز", value: null, order: 1 },
      { id: "yesterday", label: "بازدید دیروز", value: null, order: 2 },
      { id: "month", label: "بازدید ماه جاری", value: null, order: 3 },
      { id: "total", label: "کل بازدیدها", value: null, order: 4 },
    ],
  },
  trustBadge: {
    title: "نماد اعتماد الکترونیکی",
    imageUrl: null,
    url: null,
    isActive: true,
  },
  affiliation: {
    title: "وابسته به وزارت بهداشت، درمان و آموزش پزشکی",
    subtitle: "جمهوری اسلامی ایران",
    isActive: true,
  },
};
