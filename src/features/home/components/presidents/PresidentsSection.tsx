import { useEffect, useMemo, useState } from "react";
import { useGetPresidentsQuery } from "../../../../services/api/homeApi";
import PresidentsHeader from "./PresidentsHeader";
import PresidentsNavigation from "./PresidentsNavigation";
import PresidentsTimeline from "./PresidentsTimeline";
import "./PresidentsSection.css";

function PresidentsSection() {
  const { data, isLoading, isError } = useGetPresidentsQuery();
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(4);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 601px) and (max-width: 900px)");
    const updatePageSize = () => {
      setPageSize(media.matches ? 2 : 4);
      setPage(0);
    };
    updatePageSize();
    media.addEventListener("change", updatePageSize);
    return () => media.removeEventListener("change", updatePageSize);
  }, []);

  const presidents = useMemo(
    () => [...(data?.presidents ?? [])].sort((a, b) => a.order - b.order),
    [data?.presidents],
  );
  // The original template has two pagination indicators on tablet/desktop.
  // On tablet each page contains two cards; desktop keeps its four-column layout.
  const pageCount = pageSize === 2 ? Math.max(2, Math.ceil(presidents.length / 2)) : 2;
  const activePage = Math.min(page, pageCount - 1);
  const visiblePresidents = pageSize === 2
    ? presidents.slice(activePage * 2, activePage * 2 + 2)
    : presidents;

  if (isLoading) {
    return <section className="presidents-card"><div className="presidents-status">در حال دریافت اطلاعات رؤسای دانشگاه…</div></section>;
  }
  if (isError || !data) {
    return <section className="presidents-card"><div className="presidents-status" role="status">دریافت اطلاعات رؤسای دانشگاه با خطا مواجه شد.</div></section>;
  }

  return (
    <section className="presidents-card" aria-labelledby="presidents-title">
      <PresidentsHeader title={data.title} />
      <div className="presidents-row">
        <PresidentsNavigation
          page={activePage}
          pageCount={pageCount}
          onPrevious={() => setPage((value) => Math.max(0, value - 1))}
          onNext={() => setPage((value) => Math.min(pageCount - 1, value + 1))}
        />
        <PresidentsTimeline presidents={visiblePresidents} />
      </div>
      <div className="presidents-dots" aria-label="صفحات رؤسای دانشگاه">
        {Array.from({ length: 2 }, (_, index) => (
          <button
            key={index}
            type="button"
            className={index === activePage ? "active" : ""}
            aria-label={`صفحه ${index + 1}`}
            aria-current={index === activePage ? "page" : undefined}
            onClick={() => setPage(index)}
          />
        ))}
      </div>
    </section>
  );
}

export default PresidentsSection;
