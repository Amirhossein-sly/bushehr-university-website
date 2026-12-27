import NewsHub from "./NewsHub";
import NewsTicker from "./NewsTicker";

import "./NewsSection.css";

function NewsSection() {
  return (
    <section className="news-section" id="news-section">
      <div className="news-container">
        <NewsTicker />

        <div className="news-grid">
          <NewsHub />
        </div>
      </div>
    </section>
  );
}

export default NewsSection;