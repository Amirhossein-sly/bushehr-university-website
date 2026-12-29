import { useGetTendersQuery } from "../../../../services/api/homeApi";
import InfoListCard from "./InfoListCard";

function Tenders() {
  const { data, isLoading, isError } = useGetTendersQuery();
  if (isLoading) return <div className="info-card info-card-state" aria-busy="true">در حال دریافت مناقصات و مزایده‌ها…</div>;
  if (isError || !data) return <div className="info-card info-card-state" role="status">دریافت مناقصات و مزایده‌ها با مشکل مواجه شد.</div>;
  return <InfoListCard title="مناقصات و مزایده‌ها" data={data} />;
}

export default Tenders;
