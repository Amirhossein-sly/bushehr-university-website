import type { SystemsData } from "../../features/home/types/systems.types";

/**
 * Mock content transcribed from source-template.html.
 * The reference template has one shared list; its audience tabs only switch
 * the active visual state and do not filter the cards.
 */
export const systemsMock: SystemsData = {
  tabs: [
    { id: "students", label: "دانشجویان" },
    { id: "faculty", label: "هیات علمی" },
    { id: "staff", label: "کارکنان" },
    { id: "citizens", label: "شهروندان" },
  ],
  systems: [
    { id: "hamava", title: "هم‌آوا", url: null, icon: "document" },
    {
      id: "professional-continuing-education",
      title: "سامانه آموزش مداوم حرفه‌ای",
      url: null,
      icon: "book",
    },
    {
      id: "medical-sciences-visual-magazine",
      title: "مجله تصویری علوم پزشکی",
      url: null,
      icon: "monitor",
    },
    {
      id: "professional-continuing-education-2",
      title: "سامانه آموزش مداوم حرفه‌ای",
      url: null,
      icon: "book",
    },
    {
      id: "navid-smart-learning",
      title: "مدیریت یادگیری نوید هوشمند",
      url: null,
      icon: "graduation",
    },
    { id: "arman", title: "آرمان", url: null, icon: "checklist" },
    { id: "tabib", title: "سامانه طبیب", url: null, icon: "medical-book" },
    { id: "researchyar", title: "پژوهشیار", url: null, icon: "search" },
    {
      id: "electronic-exam",
      title: "آزمون الکترونیکی",
      url: null,
      icon: "list",
    },
    { id: "digital-library", title: "کتابخانه دیجیتال", url: null, icon: "book" },
  ],
};
