import { useGetAnnouncementsQuery } from "../../../../services/api/homeApi";
import InfoListCard from "./InfoListCard";

function Announcements() {
  const { data, isLoading, isError } = useGetAnnouncementsQuery();
  if (isLoading) return <div className="info-card info-card-state" aria-busy="true">در حال دریافت اطلاعیه‌ها…</div>;
  if (isError || !data) return <div className="info-card info-card-state" role="status">دریافت اطلاعیه‌ها با مشکل مواجه شد.</div>;
  return <InfoListCard title="اطلاعیه‌ها" data={data} />;
}

export default Announcements;
