import { useState } from "react";
import { useGetGuideQuery } from "../../../../services/api/homeApi";
import GuideHeader from "./GuideHeader";
import GuideIllustration from "./GuideIllustration";
import GuideLinks from "./GuideLinks";
import "./GuideSection.css";

function GuideSection() {
  const { data, isLoading, isError } = useGetGuideQuery();
  const [expanded, setExpanded] = useState(false);

  if (isLoading) return <section className="guide" aria-label="راهنمای مراجعین"><div className="guide__status">در حال دریافت راهنمای مراجعین…</div></section>;
  if (isError || !data) return <section className="guide" aria-label="راهنمای مراجعین"><div className="guide__status" role="status">دریافت اطلاعات راهنمای مراجعین با خطا مواجه شد.</div></section>;

  return (
    <section className={`guide${expanded ? " is-expanded" : ""}`} aria-labelledby="guide-title">
      <div className="guide__title-wrap">
        <GuideHeader title={data.title} expanded={expanded} onToggle={() => setExpanded((value) => !value)} />
      </div>
      <div className="guide__body">
        <GuideIllustration />
        <div id="guide-links" className="guide__links-wrap" aria-hidden={!expanded}>
          <GuideLinks links={data.links.filter((link) => link.isActive)} />
        </div>
      </div>
    </section>
  );
}

export default GuideSection;
