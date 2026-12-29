import type { CSSProperties, ReactNode } from "react";

import { useGetScienceHighlightsQuery } from "../../../../services/api/homeApi";
import type {
  ScienceArticle,
  ScienceThumbnailIcon,
} from "../../types/science.types";

import "./ScienceSection.css";

function ScienceIcon({ name }: { name: ScienceThumbnailIcon }) {
  const iconPaths: Record<ScienceThumbnailIcon, ReactNode> = {
    "medical-cross": (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M8 12h8M12 8v8" />
      </>
    ),
    mosquito: <path d="M12 2a10 10 0 100 20 10 10 0 000-20z" />,
    document: (
      <>
        <path d="M9 12h6M9 16h6" />
        <rect height="17" rx="2" width="14" x="5" y="4" />
      </>
    ),
    molecule: (
      <>
        <circle cx="12" cy="12" r="3" />
        <circle cx="6" cy="6" r="1.5" />
        <circle cx="18" cy="6" r="1.5" />
        <circle cx="6" cy="18" r="1.5" />
        <circle cx="18" cy="18" r="1.5" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      viewBox="0 0 24 24"
    >
      {iconPaths[name]}
    </svg>
  );
}

function ScienceArticleCard({ article }: { article: ScienceArticle }) {
  const thumbnailStyle = {
    background: article.thumbnailGradient,
  } satisfies CSSProperties;

  const cardContent = (
    <>
      <div className="elmkhan-thumb" style={thumbnailStyle}>
        <ScienceIcon name={article.thumbnailIcon} />
        <span className="elmkhan-date">{article.publishedAt}</span>
      </div>
      <div className="elmkhan-body">
        <span className="elmkhan-tag">{article.tag}</span>
        <h3 className="elmkhan-title">{article.title}</h3>
      </div>
    </>
  );

  if (article.url) {
    return (
      <a className="elmkhan-item" href={article.url}>
        {cardContent}
      </a>
    );
  }

  return (
    <article className="elmkhan-item">
      {cardContent}
    </article>
  );
}

function ScienceSection() {
  const { data, isLoading, isError } = useGetScienceHighlightsQuery();

  return (
    <section
      aria-busy={isLoading}
      className="elmkhan-card"
      id="science-section"
    >
      <div className="science-inner">
        <div className="info-card-head">
          <h2 className="info-card-title">
            <span aria-hidden="true" className="dot" />
            تازه‌های علم خوان
          </h2>

          {data?.archiveUrl ? (
            <a className="btn-archive icon-btn" href={data.archiveUrl}>
              <svg
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M11 5H6a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2v-5" />
                <path d="M15 3h6v6M10 14L21 3" />
              </svg>
              آرشیو
            </a>
          ) : (
            <button className="btn-archive icon-btn" disabled type="button">
              <svg
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M11 5H6a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2v-5" />
                <path d="M15 3h6v6M10 14L21 3" />
              </svg>
              آرشیو
            </button>
          )}
        </div>

        {data ? (
          <div className="elmkhan-list">
            {data.articles.map((article) => (
              <ScienceArticleCard article={article} key={article.id} />
            ))}
          </div>
        ) : (
          <p className="science-api-status" role={isError ? "alert" : "status"}>
            {isError
              ? "دریافت تازه‌های علم خوان با خطا مواجه شد."
              : "در حال دریافت تازه‌های علم خوان..."}
          </p>
        )}
      </div>
    </section>
  );
}

export default ScienceSection;
