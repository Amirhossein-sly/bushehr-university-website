import { useGetLifeHealthQuery } from "../../../../services/api/homeApi";
import "./LifeHealthSection.css";

function LifeHealthSection() {
  const { data, isLoading, isError } = useGetLifeHealthQuery();

  if (isLoading) {
    return (
      <section className="life-card" aria-labelledby="life-health-title" aria-busy="true">
        <div className="life-head">
          <span className="lh-dash" aria-hidden="true" />
          <h2 className="life-title" id="life-health-title">زندگی و سلامت</h2>
        </div>
        <div className="life-collage">
          {Array.from({ length: 6 }, (_, index) => (
            <div className={`life-tile life-tile-skeleton${index === 0 || index === 5 ? " tall" : ""}`} key={index} />
          ))}
        </div>
      </section>
    );
  }

  if (isError || !data) {
    return (
      <section className="life-card" aria-labelledby="life-health-title">
        <div className="life-head">
          <span className="lh-dash" aria-hidden="true" />
          <h2 className="life-title" id="life-health-title">زندگی و سلامت</h2>
        </div>
        <p className="life-error" role="status">دریافت اطلاعات این بخش با مشکل مواجه شد.</p>
      </section>
    );
  }

  return (
    <section className="life-card" aria-labelledby="life-health-title">
      <div className="life-head">
        <span className="lh-dash" aria-hidden="true" />
        <h2 className="life-title" id="life-health-title">زندگی و سلامت</h2>
      </div>
      <div className="life-collage">
        {data.items.map((item) => {
          const className = `life-tile ${item.tone}${item.isTall ? " tall" : ""}`;
          return item.url ? (
            <a className={className} href={item.url} key={item.id}>
              <span>{item.title}</span>
            </a>
          ) : (
            <div className={className} key={item.id}>
              <span>{item.title}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default LifeHealthSection;
