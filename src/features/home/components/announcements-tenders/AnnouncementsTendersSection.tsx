import Announcements from "./Announcements";
import Tenders from "./Tenders";
import "./AnnouncementsTendersSection.css";

function AnnouncementsTendersSection() {
  return (
    <section className="info-grid" aria-label="اطلاعیه‌ها، مناقصات و مزایده‌ها">
      <Announcements />
      <Tenders />
    </section>
  );
}

export default AnnouncementsTendersSection;
