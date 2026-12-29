import type { HealthProfileResponse } from "../../features/home/types/health-profile.types";

export const healthProfileMock: HealthProfileResponse = {
  categories: [
    { id: "general", title: "عمومی" },
    { id: "treatment", title: "درمانی" },
    { id: "health", title: "بهداشتی" },
    { id: "research", title: "پژوهشی" },
    { id: "education", title: "آموزشی" },
    { id: "students", title: "دانشجویی" },
    { id: "food-drug", title: "غذا و دارو" },
  ],
  statistics: [
    { id: "network-points", title: "تعداد نقاط متصل به شبکه دانشگاه", value: 325, icon: "network" },
    { id: "websites", title: "تعداد وب‌سایت", value: 30, icon: "website" },
    { id: "dedicated-income-growth", title: "رشد درآمد اختصاصی", value: 51, suffix: "٪", icon: "income" },
    { id: "active-projects", title: "تعداد پروژه‌های در حال اجرا", value: 38, icon: "projects" },
    { id: "employees", title: "تعداد کارکنان", value: 4987, icon: "employees" },
  ],
  counties: [
    { id: "dashtestan", name: "دشتستان", treatmentCenters: 12, healthCenters: 34, emergencyBases: 5, population: 187000, pageUrl: null },
    { id: "tangestan", name: "تنگستان", treatmentCenters: 7, healthCenters: 21, emergencyBases: 3, population: 65000, pageUrl: null },
    { id: "dashti", name: "دشتی", treatmentCenters: 9, healthCenters: 28, emergencyBases: 4, population: 98000, pageUrl: null },
    { id: "bushehr", name: "بوشهر", treatmentCenters: 22, healthCenters: 45, emergencyBases: 8, population: 223000, pageUrl: null },
    { id: "kangan", name: "کنگان", treatmentCenters: 6, healthCenters: 18, emergencyBases: 4, population: 72000, pageUrl: null },
    { id: "jam", name: "جم", treatmentCenters: 4, healthCenters: 13, emergencyBases: 2, population: 40000, pageUrl: null },
    { id: "dayyer", name: "دیر", treatmentCenters: 5, healthCenters: 16, emergencyBases: 3, population: 52000, pageUrl: null },
    { id: "genaveh", name: "گناوه", treatmentCenters: 5, healthCenters: 15, emergencyBases: 3, population: 55000, pageUrl: null },
    { id: "deylam", name: "دیلم", treatmentCenters: 3, healthCenters: 10, emergencyBases: 1, population: 35000, pageUrl: null },
    { id: "assaluyeh", name: "عسلویه", treatmentCenters: 4, healthCenters: 11, emergencyBases: 2, population: 48000, pageUrl: null },
  ],
  defaultCountyId: "genaveh",
};
