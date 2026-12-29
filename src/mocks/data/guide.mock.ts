import type { GuideData } from "../../features/home/types/guide.types";

export const guideMock: GuideData = {
  title: "راهنمای مراجعین",
  links: [
    { id: "appointments", title: "نوبت‌دهی", url: null, isExternal: true, isActive: true, order: 1 },
    { id: "electronic-admission", title: "پذیرش الکترونیکی", url: null, isExternal: true, isActive: true, order: 2 },
    { id: "floor-guide", title: "راهنمای طبقات", url: null, isExternal: false, isActive: true, order: 3 },
    { id: "e-service-desk", title: "میز خدمت الکترونیک", url: null, isExternal: true, isActive: true, order: 4 },
    { id: "online-payment", title: "پرداخت آنلاین صورتحساب", url: null, isExternal: true, isActive: true, order: 5 },
    { id: "departments-contact", title: "تماس با بخش‌ها", url: null, isExternal: false, isActive: true, order: 6 },
    { id: "satisfaction-survey", title: "نظرسنجی رضایت مراجعین", url: null, isExternal: true, isActive: true, order: 7 },
    { id: "other-services", title: "سایر خدمات", url: null, isExternal: false, isActive: true, order: 8 },
  ],
};
