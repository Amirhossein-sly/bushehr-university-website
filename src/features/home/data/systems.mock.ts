import type { SystemsData } from "../types/systems.types";

/**
 * Mock content transcribed from source-template.html.
 * The reference template has one shared list; its audience tabs only switch
 * the active visual state and do not filter the cards.
 */
export const systemsMockData: SystemsData = {
  tabs: [
    { id: "students", label: "دانشجویان" },
    { id: "faculty", label: "هیات علمی" },
    { id: "staff", label: "کارکنان" },
    { id: "citizens", label: "شهروندان" },
  ],
  systems: [
    { id: "hamava", title: "هم‌آوا", href: "#", icon: "document" },
    {
      id: "professional-continuing-education",
      title: "سامانه آموزش مداوم حرفه‌ای",
      href: "#",
      icon: "book",
    },
    {
      id: "medical-sciences-visual-magazine",
      title: "مجله تصویری علوم پزشکی",
      href: "#",
      icon: "monitor",
    },
    {
      id: "professional-continuing-education-2",
      title: "سامانه آموزش مداوم حرفه‌ای",
      href: "#",
      icon: "book",
    },
    {
      id: "navid-smart-learning",
      title: "مدیریت یادگیری نوید هوشمند",
      href: "#",
      icon: "graduation",
    },
    { id: "arman", title: "آرمان", href: "#", icon: "checklist" },
    { id: "tabib", title: "سامانه طبیب", href: "#", icon: "medical-book" },
    { id: "researchyar", title: "پژوهشیار", href: "#", icon: "search" },
    {
      id: "electronic-exam",
      title: "آزمون الکترونیکی",
      href: "#",
      icon: "list",
    },
    { id: "digital-library", title: "کتابخانه دیجیتال", href: "#", icon: "book" },
  ],
};
