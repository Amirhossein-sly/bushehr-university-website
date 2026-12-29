import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { useGetHomeMultimediaQuery } from "../../../../services/api/homeApi";
import type { HomeMediaItem } from "../../types/multimedia.types";
import MediaItem from "./MediaItem";
import "./MultimediaSection.css";

function MultimediaSection() {
  const { data, isLoading, isError } = useGetHomeMultimediaQuery();
  const [selectedItem, setSelectedItem] = useState<HomeMediaItem | null>(null);

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedItem(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedItem]);

  const items = data?.items.slice(0, 5) ?? [];

  return (
    <section className="media-section" id="multimedia" aria-labelledby="multimedia-title">
      <div className="media-inner">
        <header className="media-head">
          <h2 className="media-title" id="multimedia-title">چند رسانه‌ای</h2>
        </header>

        {isLoading ? (
          <p className="media-status" role="status">در حال دریافت رسانه‌ها...</p>
        ) : isError ? (
          <p className="media-status" role="alert">دریافت رسانه‌ها با خطا مواجه شد.</p>
        ) : items.length ? (
          <div className="media-grid" aria-label="رسانه‌های دانشگاه">
            {items.map((item, index) => (
              <MediaItem
                key={item.id}
                item={item}
                featured={index === 0}
                onSelect={setSelectedItem}
              />
            ))}
          </div>
        ) : (
          <p className="media-status">رسانه‌ای برای نمایش وجود ندارد.</p>
        )}

        {data?.archiveUrl ? (
          <a className="media-archive-btn" href={data.archiveUrl}>آرشیو تصاویر و فیلم‌ها</a>
        ) : (
          <span className="media-archive-btn media-archive-btn--disabled" aria-disabled="true">
            آرشیو تصاویر و فیلم‌ها
          </span>
        )}
      </div>

      {selectedItem && (
        <div
          className="media-viewer"
          role="presentation"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="media-viewer__dialog"
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="media-viewer__close"
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="بستن نمایشگر رسانه"
            >
              <X />
            </button>
            {selectedItem.type === "video" ? (
              <video className="media-viewer__content" src={selectedItem.mediaUrl} controls autoPlay playsInline>
                مرورگر شما از پخش ویدئو پشتیبانی نمی‌کند.
              </video>
            ) : (
              <img className="media-viewer__content" src={selectedItem.mediaUrl} alt={selectedItem.alt} />
            )}
            <p className="media-viewer__title">{selectedItem.title}</p>
          </div>
        </div>
      )}
    </section>
  );
}

export default MultimediaSection;
