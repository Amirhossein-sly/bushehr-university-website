import { useState } from "react";
import { Play } from "lucide-react";
import type { HomeMediaItem } from "../../types/multimedia.types";

interface MediaItemProps {
  item: HomeMediaItem;
  featured?: boolean;
  onSelect: (item: HomeMediaItem) => void;
}

function MediaItem({ item, featured = false, onSelect }: MediaItemProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <button
      className={`media-thumb${featured ? " media-thumb--featured" : ""}`}
      type="button"
      onClick={() => onSelect(item)}
      aria-label={`${item.type === "video" ? "پخش ویدئو" : "مشاهده تصویر"}: ${item.title}`}
    >
      {!imageFailed ? (
        <img
          className="media-thumb__image"
          src={item.thumbnailUrl}
          alt={item.alt}
          loading="lazy"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <span className="media-thumb__fallback" aria-hidden="true" />
      )}
      <span className="media-thumb__shade" aria-hidden="true" />
      <span className="media-thumb__caption">{item.title}</span>
      {item.type === "video" && (
        <span className="media-play" aria-hidden="true">
          <span className="media-play__circle"><Play fill="currentColor" /></span>
        </span>
      )}
    </button>
  );
}

export default MediaItem;
