import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import NewsCard from "./NewsCard";
import type { NewsCollections, NewsItem, NewsTabKey } from "../../types/news.types";

const newsTabs: { key: NewsTabKey; label: string }[] = [
  { key: "featured", label: "اخبار برگزیده" },
  { key: "latest", label: "اخبار" },
  { key: "popular", label: "اخبار پربازدید" },
];

const LEAVE_DURATION = 160;
const ENTER_DURATION = 380;

interface TrackPosition {
  current: number;
  maxIndex: number;
}

function getTrackPosition(
  track: HTMLElement,
  itemSelector: string,
): TrackPosition {
  const items = Array.from(
    track.querySelectorAll<HTMLElement>(itemSelector),
  );

  if (items.length < 2 || !track.clientWidth) {
    return { current: 0, maxIndex: 0 };
  }

  // In the reference template the list changes to a vertical block at 601px.
  if (window.getComputedStyle(track).display !== "flex") {
    return { current: 0, maxIndex: 0 };
  }

  const style = window.getComputedStyle(track);
  const rtl = style.direction === "rtl";
  const padding = Number.parseFloat(style.paddingLeft) || 0;
  const gap = Number.parseFloat(style.columnGap) || 0;
  const firstItemWidth = items[0].offsetWidth;

  if (!firstItemWidth) return { current: 0, maxIndex: 0 };

  const perView = Math.max(
    1,
    Math.round((track.clientWidth - 2 * padding) / (firstItemWidth + gap)),
  );
  const maxIndex = Math.max(0, items.length - perView);
  const trackRect = track.getBoundingClientRect();

  let current = 0;
  let closestDistance = Number.POSITIVE_INFINITY;

  items.forEach((item, index) => {
    const itemRect = item.getBoundingClientRect();
    const offset = rtl
      ? trackRect.right - padding - itemRect.right
      : itemRect.left - (trackRect.left + padding);
    const distance = Math.abs(offset);

    if (distance < closestDistance) {
      closestDistance = distance;
      current = index;
    }
  });

  return { current: Math.min(current, maxIndex), maxIndex };
}

function scrollTrackToIndex(
  track: HTMLElement,
  itemSelector: string,
  index: number,
  maxIndex: number,
) {
  const items = Array.from(
    track.querySelectorAll<HTMLElement>(itemSelector),
  );
  const target = items[Math.max(0, Math.min(maxIndex, index))];
  if (!target) return;

  const style = window.getComputedStyle(track);
  const rtl = style.direction === "rtl";
  const padding = Number.parseFloat(style.paddingLeft) || 0;
  const trackRect = track.getBoundingClientRect();
  const targetRect = target.getBoundingClientRect();
  const offset = rtl
    ? trackRect.right - padding - targetRect.right
    : targetRect.left - (trackRect.left + padding);

  track.scrollBy({
    left: rtl ? -offset : offset,
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
  });
}

function NewsListItem({ news }: { news: NewsItem }) {
  const [, fallbackMonth = "", fallbackDay = ""] = news.publishedAt.split("/");
  const day = news.dateBadge?.day ?? fallbackDay;
  const month = news.dateBadge?.month ?? fallbackMonth;

  return (
    <a className="list-item" href={news.url ?? undefined} aria-disabled={!news.url}>
      <div className="date-badge">
        <div className="d">{day}</div>
        <div className="m">{month}</div>
      </div>

      <div className="headline">{news.title}</div>
    </a>
  );
}

interface NewsHubProps {
  news: NewsCollections;
}

function NewsHub({ news }: NewsHubProps) {
  const [activeTab, setActiveTab] = useState<NewsTabKey>("featured");
  const [renderedTab, setRenderedTab] = useState<NewsTabKey>("featured");
  const [panelPhase, setPanelPhase] = useState<
    "idle" | "leaving" | "entering"
  >("idle");
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [maxCardIndex, setMaxCardIndex] = useState(0);
  const [activeListIndex, setActiveListIndex] = useState(0);
  const [maxListIndex, setMaxListIndex] = useState(0);

  const cardRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const listTrackRef = useRef<HTMLDivElement>(null);
  const listFadeRef = useRef<HTMLDivElement>(null);
  const pendingTabRef = useRef<NewsTabKey>("featured");
  const leaveTimerRef = useRef<number | null>(null);
  const enterTimerRef = useRef<number | null>(null);
  const heightTimerRef = useRef<number | null>(null);

  const activeNews = news[renderedTab] ?? [];

  const clearTransitionTimers = useCallback(() => {
    if (leaveTimerRef.current !== null) {
      window.clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }

    if (enterTimerRef.current !== null) {
      window.clearTimeout(enterTimerRef.current);
      enterTimerRef.current = null;
    }
  }, []);

  const handleTabChange = useCallback(
    (nextTab: NewsTabKey) => {
      if (nextTab === pendingTabRef.current) return;

      pendingTabRef.current = nextTab;
      setActiveTab(nextTab);
      setActiveCardIndex(0);
      setActiveListIndex(0);
      clearTransitionTimers();

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (reduceMotion) {
        if (heightTimerRef.current !== null) {
          window.clearTimeout(heightTimerRef.current);
          heightTimerRef.current = null;
        }
        if (cardRef.current) cardRef.current.style.height = "";
        setRenderedTab(nextTab);
        setPanelPhase("idle");
        return;
      }

      setPanelPhase("leaving");

      leaveTimerRef.current = window.setTimeout(() => {
        setRenderedTab(pendingTabRef.current);
        setPanelPhase("entering");

        enterTimerRef.current = window.setTimeout(() => {
          setPanelPhase("idle");
          enterTimerRef.current = null;
        }, ENTER_DURATION);

        leaveTimerRef.current = null;
      }, LEAVE_DURATION);
    },
    [clearTransitionTimers],
  );

  useLayoutEffect(() => {
    const card = cardRef.current;
    if (!card || panelPhase !== "entering") return;

    if (heightTimerRef.current !== null) {
      window.clearTimeout(heightTimerRef.current);
      heightTimerRef.current = null;
    }

    const startHeight = card.getBoundingClientRect().height;
    card.style.height = `${startHeight}px`;

    const frame = window.requestAnimationFrame(() => {
      const targetHeight = card.scrollHeight;
      card.style.height = `${targetHeight}px`;

      heightTimerRef.current = window.setTimeout(() => {
        if (cardRef.current === card) card.style.height = "";
        heightTimerRef.current = null;
      }, ENTER_DURATION + 80);
    });

    return () => window.cancelAnimationFrame(frame);
  }, [renderedTab, panelPhase]);

  // Featured cards: dots represent visible scroll positions, as in the template.
  useEffect(() => {
    if (renderedTab !== "featured") return;

    const track = trackRef.current;
    if (!track) return;

    let frame = 0;
    const update = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const position = getTrackPosition(track, ".news-card");
        setActiveCardIndex(position.current);
        setMaxCardIndex(position.maxIndex);
      });
    };

    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const observer = new ResizeObserver(update);
    observer.observe(track);
    update();

    // Preserve the reference template's mouse-drag behavior on featured cards.
    let pointerDown = false;
    let moved = false;
    let startX = 0;
    let startScroll = 0;

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      pointerDown = true;
      moved = false;
      startX = event.clientX;
      startScroll = track.scrollLeft;
      track.classList.add("is-dragging");
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!pointerDown) return;
      const deltaX = event.clientX - startX;
      if (Math.abs(deltaX) > 4) moved = true;
      track.scrollLeft = startScroll - deltaX;
    };

    const onPointerUp = () => {
      if (!pointerDown) return;
      pointerDown = false;
      track.classList.remove("is-dragging");
      if (moved) update();
    };

    const onDragStart = (event: DragEvent) => event.preventDefault();
    const onClickCapture = (event: MouseEvent) => {
      if (!moved) return;
      event.preventDefault();
      event.stopPropagation();
      moved = false;
    };

    track.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
    track.addEventListener("dragstart", onDragStart);
    track.addEventListener("click", onClickCapture, true);

    return () => {
      window.cancelAnimationFrame(frame);
      track.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      observer.disconnect();
      track.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      track.removeEventListener("dragstart", onDragStart);
      track.removeEventListener("click", onClickCapture, true);
      track.classList.remove("is-dragging");
    };
  }, [renderedTab]);

  // Latest and popular: horizontal swipe on mobile, vertical scroll on tablet/desktop.
  useEffect(() => {
    if (renderedTab === "featured") return;

    const track = listTrackRef.current;
    const fade = listFadeRef.current;
    if (!track) return;

    let frame = 0;
    const update = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const position = getTrackPosition(track, ".list-item");
        setActiveListIndex(position.current);
        setMaxListIndex(position.maxIndex);

        if (fade) {
          const hasVerticalOverflow = track.scrollHeight > track.clientHeight + 2;
          const atBottom =
            track.scrollTop + track.clientHeight >= track.scrollHeight - 4;
          fade.classList.toggle(
            "is-hidden",
            !hasVerticalOverflow || atBottom,
          );
        }
      });
    };

    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const observer = new ResizeObserver(update);
    observer.observe(track);
    update();

    return () => {
      window.cancelAnimationFrame(frame);
      track.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      observer.disconnect();
    };
  }, [renderedTab]);

  const goToCard = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    scrollTrackToIndex(track, ".news-card", index, maxCardIndex);
    setActiveCardIndex(Math.max(0, Math.min(maxCardIndex, index)));
  };

  const goToListItem = (index: number) => {
    const track = listTrackRef.current;
    if (!track) return;
    scrollTrackToIndex(track, ".list-item", index, maxListIndex);
    setActiveListIndex(Math.max(0, Math.min(maxListIndex, index)));
  };

  useEffect(
    () => () => {
      clearTransitionTimers();
      if (heightTimerRef.current !== null) {
        window.clearTimeout(heightTimerRef.current);
      }
    },
    [clearTransitionTimers],
  );

  return (
    <div className="news-hub-card" ref={cardRef}>
      <div className="news-hub-head">
        <div
          className="news-hub-tabs"
          role="tablist"
          aria-label="دسته‌بندی اخبار"
        >
          {newsTabs.map((tab) => (
            <button
              key={tab.key}
              id={`news-tab-${tab.key}`}
              type="button"
              role="tab"
              data-tab={tab.key}
              aria-controls="news-hub-panel"
              aria-selected={activeTab === tab.key}
              className={`hub-tab ${activeTab === tab.key ? "active" : ""}`}
              onClick={() => handleTabChange(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="featured-actions">
          <a
            className="btn-newsportal"
            href="https://news.bpums.ac.ir"
            target="_blank"
            rel="noopener noreferrer"
            title="ورود به وب‌سایت خبری تحلیلی دانشگاه"
          >
            <span className="npb-btn-icon" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 8h18M8 12h8M8 15h5" />
              </svg>
            </span>
            <span className="npb-btn-text">
              <span className="npb-btn-label">وب‌سایت خبری تحلیلی</span>
              <span className="npb-btn-domain">news.bpums.ac.ir</span>
            </span>
          </a>

          <button
            className="btn-archive icon-btn"
            type="button"
            title="آرشیو اخبار"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M11 5H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5" />
              <path d="M15 3h6v6" />
              <path d="M10 14 21 3" />
            </svg>
            آرشیو
          </button>

          <button
            className="btn-rss icon-btn"
            type="button"
            title="خوراک RSS"
            aria-label="خوراک RSS"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 11a9 9 0 0 1 9 9" />
              <path d="M4 4a16 16 0 0 1 16 16" />
              <circle
                cx="5"
                cy="19"
                r="1.5"
                fill="currentColor"
                stroke="none"
              />
            </svg>
          </button>
        </div>
      </div>

      <div
        id="news-hub-panel"
        className={`hub-panel ${
          panelPhase === "leaving"
            ? "is-leaving"
            : panelPhase === "entering"
              ? "is-entering"
              : ""
        }`}
        role="tabpanel"
        aria-labelledby={`news-tab-${renderedTab}`}
        aria-live="polite"
      >
        {renderedTab === "featured" ? (
          <>
            <div className="news-slide" ref={trackRef}>
              {activeNews.map((news) => (
                <NewsCard key={news.id} news={news} />
              ))}
            </div>

            <div className="news-swipe-controls" dir="rtl">
              <button
                className="news-swipe-btn news-swipe-prev"
                type="button"
                aria-label="خبر قبلی"
                onClick={() => goToCard(activeCardIndex - 1)}
                disabled={activeCardIndex <= 0}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>

              <div
                className="news-swipe-dots"
                role="tablist"
                aria-label="اخبار برگزیده"
              >
                {Array.from({ length: maxCardIndex + 1 }, (_, index) => (
                  <button
                    key={index}
                    className={`news-swipe-dot ${
                      activeCardIndex === index ? "active" : ""
                    }`}
                    type="button"
                    role="tab"
                    aria-label={`خبر ${index + 1}`}
                    aria-selected={activeCardIndex === index}
                    onClick={() => goToCard(index)}
                  />
                ))}
              </div>

              <button
                className="news-swipe-btn news-swipe-next"
                type="button"
                aria-label="خبر بعدی"
                onClick={() => goToCard(activeCardIndex + 1)}
                disabled={activeCardIndex >= maxCardIndex}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="list-scroll-wrap">
              <div className="list-items" ref={listTrackRef}>
                {activeNews.map((news) => (
                  <NewsListItem key={news.id} news={news} />
                ))}
              </div>

              <div className="list-fade" ref={listFadeRef} aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </div>
            </div>

            <div
              className="news-swipe-controls list-swipe-controls"
              dir="rtl"
            >
              <button
                className="news-swipe-btn news-swipe-prev"
                type="button"
                aria-label="مورد قبلی"
                onClick={() => goToListItem(activeListIndex - 1)}
                disabled={activeListIndex <= 0}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>

              <div
                className="news-swipe-dots"
                role="tablist"
                aria-label={renderedTab === "latest" ? "اخبار" : "اخبار پربازدید"}
              >
                {Array.from({ length: maxListIndex + 1 }, (_, index) => (
                  <button
                    key={index}
                    className={`news-swipe-dot ${
                      activeListIndex === index ? "active" : ""
                    }`}
                    type="button"
                    role="tab"
                    aria-label={`مورد ${index + 1}`}
                    aria-selected={activeListIndex === index}
                    onClick={() => goToListItem(index)}
                  />
                ))}
              </div>

              <button
                className="news-swipe-btn news-swipe-next"
                type="button"
                aria-label="مورد بعدی"
                onClick={() => goToListItem(activeListIndex + 1)}
                disabled={activeListIndex >= maxListIndex}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default NewsHub;
