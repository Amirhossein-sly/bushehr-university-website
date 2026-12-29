import type { NewsIconKey, NewsItem } from "../../types/news.types";

interface NewsCardProps {
  news: NewsItem;
}

function NewsIcon({ icon }: { icon?: NewsIconKey }) {
  switch (icon) {
    case "building":
      return (
        <>
          <path d="M3 21V9l8-6 8 6v12" />
          <path d="M9 21v-6h6v6" />
        </>
      );
    case "person":
      return (
        <>
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2" />
        </>
      );
    case "globe":
      return (
        <>
          <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z" />
          <path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z" />
        </>
      );
    case "education":
      return (
        <>
          <path d="M12 3 21 7.5 12 12 3 7.5 12 3z" />
          <path d="M4 11.5V17c0 1.5 3.5 3 8 3s8-1.5 8-3v-5.5" />
        </>
      );
    case "profile":
      return (
        <>
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </>
      );
    case "university":
      return (
        <>
          <path d="M3 21h18M5 21V8l7-5 7 5v13" />
          <path d="M9 21v-6h6v6" />
        </>
      );
    default:
      return <path d="M12 3v18M3 12h18" />;
  }
}

function NewsCard({ news }: NewsCardProps) {
  return (
    <a className="news-card" href={news.url ?? undefined} aria-disabled={!news.url}>
      <div className="news-thumb" aria-hidden="true">
        {news.imageUrl ? (
          <img src={news.imageUrl} alt="" />
        ) : (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <NewsIcon icon={news.icon} />
          </svg>
        )}
      </div>

      <div className="news-body">
        <span className="news-headline">{news.title}</span>
        <time className="news-date">{news.publishedAt}</time>
      </div>
    </a>
  );
}

export default NewsCard;
