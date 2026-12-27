
import { newsTickerMessage } from "../../data/news.mock";
import { useNewsTicker } from "../../hooks/useNewsTicker";

function NewsTicker() {
  const { viewportRef, textRef } = useNewsTicker(newsTickerMessage);

  return (
    <div className="news-ticker">
      <div className="news-ticker-viewport" ref={viewportRef}>
        <div className="news-ticker-track">
          <span ref={textRef} />
        </div>
      </div>
    </div>
  );
}

export default NewsTicker;
