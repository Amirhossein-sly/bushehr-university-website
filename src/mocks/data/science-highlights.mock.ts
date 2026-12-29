import type { ScienceHighlightsResponse } from "../../features/home/types/science.types";

/**
 * Mock response transcribed from the four cards in source-template.html.
 * Replace this payload with the backend response when its contract is confirmed.
 */
export const scienceHighlightsMock: ScienceHighlightsResponse = {
  archiveUrl: null,
  articles: [
    {
      id: "food-safety-older-adults",
      title: "پیامدهای ناایمنی غذایی در سالمندان ایران",
      publishedAt: "۱۴۰۵/۰۳/۳۰",
      tag: "علم خوان",
      url: null,
      thumbnailGradient: "linear-gradient(135deg, #8d6e63, #d7ccc8)",
      thumbnailIcon: "medical-cross",
    },
    {
      id: "biological-aedes-control",
      title: "یک ابزار بیولوژیکی قوی برای کنترل پشه آدس",
      publishedAt: "۱۴۰۵/۰۳/۳۰",
      tag: "علم خوان",
      url: null,
      thumbnailGradient: "linear-gradient(135deg, #33691e, #7cb342)",
      thumbnailIcon: "mosquito",
    },
    {
      id: "dental-materials-caries",
      title: "مواد جدید دندانپزشکی نویدبخش مبارزه با پوسیدگی دندان",
      publishedAt: "۱۴۰۵/۰۳/۳۰",
      tag: "علم خوان",
      url: null,
      thumbnailGradient: "linear-gradient(135deg, #01579b, #4fc3f7)",
      thumbnailIcon: "document",
    },
    {
      id: "nanocapsule-memory-decline",
      title: "ترکیب طبیعی نانوکپسوله‌شده زوال حافظه را در مدل حیوانی معکوس می‌کند",
      publishedAt: "۱۴۰۵/۰۳/۳۰",
      tag: "علم خوان",
      url: null,
      thumbnailGradient: "linear-gradient(135deg, #37474f, #78909c)",
      thumbnailIcon: "molecule",
    },
  ],
};
