import { useGetHomeNewsQuery } from "../../../../services/api/homeApi";
import NewsHub from "./NewsHub";
import NewsTicker from "./NewsTicker";

import "./NewsSection.css";

function NewsSection() {
  const { data, isLoading, isError } = useGetHomeNewsQuery();

  return (
    <section className="news-section" id="news-section" aria-busy={isLoading}>
      <div className="news-container">
        <NewsTicker message={data?.tickerMessage ?? ""} />

        <div className="news-grid">
          {data ? (
            <NewsHub news={data.news} />
          ) : (
            <p className="news-api-status" role={isError ? "alert" : "status"}>
              {isError ? "دریافت اخبار با خطا مواجه شد." : "در حال دریافت اخبار..."}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export default NewsSection;
