import { useNewsTicker } from "../../hooks/useNewsTicker";

interface NewsTickerProps {
  message: string;
}

function NewsTicker({ message }: NewsTickerProps) {
  const { viewportRef, textRef } = useNewsTicker(message);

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
