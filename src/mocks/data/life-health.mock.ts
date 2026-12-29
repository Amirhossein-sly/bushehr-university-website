import type { LifeHealthData } from "../../features/home/types/life-health.types";

export const lifeHealthMock: LifeHealthData = {
  items: [
    { id: "sports", title: "تربیت بدنی و فعالیت ورزشی", url: null, tone: "lt1", isTall: true },
    { id: "student-health", title: "بهداشت و درمان دانشجویان", url: null, tone: "lt2", isTall: false },
    { id: "congratulations-condolences", title: "پیام‌های تبریک و تسلیت", url: null, tone: "lt3", isTall: false },
    { id: "counseling", title: "مشاوره و راهنمایی دانشجویان", url: null, tone: "lt4", isTall: false },
    { id: "dormitory", title: "خوابگاه دانشجویی", url: null, tone: "lt5", isTall: false },
    { id: "culture-social", title: "فرهنگی و اجتماعی", url: null, tone: "lt6", isTall: true },
  ],
};
