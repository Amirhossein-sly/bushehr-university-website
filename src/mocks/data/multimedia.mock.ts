import type { HomeMultimediaResponse } from "../../features/home/types/multimedia.types";

/** Sample API-shaped content. Replace URLs with the media URLs returned by the backend. */
export const multimediaMock: HomeMultimediaResponse = {
  archiveUrl: "/multimedia",
  items: [
    {
      id: "university-video-report",
      type: "video",
      title: "گزارش تصویری فعالیت‌های دانشگاه علوم پزشکی بوشهر",
      thumbnailUrl: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=85",
      mediaUrl: "/uploads/multimedia/university-video-report.mp4",
      alt: "گزارش تصویری فعالیت‌های دانشگاه",
    },
    {
      id: "healthcare-team",
      type: "image",
      title: "فعالیت کادر درمان در مراکز آموزشی و درمانی",
      thumbnailUrl: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=800&q=85",
      mediaUrl: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=1600&q=90",
      alt: "فعالیت کادر درمان",
    },
    {
      id: "medical-research",
      type: "image",
      title: "فعالیت‌های پژوهشی دانشگاه",
      thumbnailUrl: "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=800&q=85",
      mediaUrl: "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1600&q=90",
      alt: "پژوهش در حوزه علوم پزشکی",
    },
    {
      id: "university-conference",
      type: "video",
      title: "نشست‌ها و همایش‌های علمی دانشگاه",
      thumbnailUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=85",
      mediaUrl: "/uploads/multimedia/university-conference.mp4",
      alt: "همایش علمی دانشگاه",
    },
    {
      id: "student-life",
      type: "image",
      title: "رویدادها و فعالیت‌های دانشجویی",
      thumbnailUrl: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=800&q=85",
      mediaUrl: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1600&q=90",
      alt: "فعالیت دانشجویان",
    },
  ],
};
