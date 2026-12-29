import { useGetHomeEventsQuery } from "../../../../services/api/homeApi";
import EventPoster from "./EventPoster";
import "./EventsSection.css";

function EventsSection() {
  const { data, isLoading, isError } = useGetHomeEventsQuery();

  return (
    <section className="events-section" id="events-section" aria-labelledby="events-section-title">
      <div className="events-section__inner">
        <header className="events-section__head">
          <h2 className="events-section__title" id="events-section-title">
            <span className="events-section__dot" aria-hidden="true" />
            رویدادها
          </h2>
          {data?.archiveUrl && (
            <a className="events-section__archive" href={data.archiveUrl}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M11 5H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5" />
                <path d="M15 3h6v6M10 14 21 3" />
              </svg>
              آرشیو
            </a>
          )}
        </header>

        {isLoading ? (
          <p className="events-section__status" role="status">در حال دریافت رویدادها...</p>
        ) : isError ? (
          <p className="events-section__status" role="alert">دریافت رویدادها با خطا مواجه شد.</p>
        ) : data?.items.length ? (
          <div className="events-section__list" aria-label="فهرست رویدادها">
            {data.items.map((event) => <EventPoster key={event.id} event={event} />)}
          </div>
        ) : (
          <p className="events-section__status">در حال حاضر رویدادی ثبت نشده است.</p>
        )}
      </div>
    </section>
  );
}

export default EventsSection;
