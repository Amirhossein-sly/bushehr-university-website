import { useRef, useState } from "react";
import type { HomeNoticeList } from "../../types/announcements-tenders.types";

interface InfoListCardProps {
  title: string;
  data: HomeNoticeList;
}

function ArchiveIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M11 5H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5" />
      <path d="M15 3h6v6M10 14 21 3" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function ItemArrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="m15 6-6 6 6 6" />
    </svg>
  );
}

function InfoListCard({ title, data }: InfoListCardProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const busyRef = useRef(false);
  const timerRef = useRef<number | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [collapsing, setCollapsing] = useState(false);

  const finishTransition = (opening: boolean) => {
    const list = listRef.current;
    if (!list) return;
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    if (!opening) setExpanded(false);
    setCollapsing(false);
    list.style.height = "";
    busyRef.current = false;
  };

  const toggle = () => {
    const list = listRef.current;
    if (!list || busyRef.current || window.matchMedia("(min-width: 601px)").matches) return;

    const opening = !expanded;
    const items = Array.from(list.querySelectorAll<HTMLElement>(".info-item"));
    const start = list.offsetHeight;
    const end = opening
      ? list.scrollHeight
      : items.length > 1
        ? items[1].getBoundingClientRect().bottom - list.getBoundingClientRect().top
        : 0;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setExpanded(opening);
      return;
    }

    busyRef.current = true;
    list.style.height = `${start}px`;
    if (opening) setExpanded(true);
    else setCollapsing(true);

    requestAnimationFrame(() => {
      if (listRef.current) listRef.current.style.height = `${end}px`;
    });

    timerRef.current = window.setTimeout(() => finishTransition(opening), 700);
  };

  return (
    <article className={`info-card${expanded ? " is-expanded" : ""}${collapsing ? " is-collapsing" : ""}`}>
      <div className="info-card-head">
        <h2 className="info-card-title"><span className="dot" aria-hidden="true" />{title}</h2>
        {data.archiveUrl ? (
          <a className="btn-archive icon-btn" href={data.archiveUrl}><ArchiveIcon />آرشیو</a>
        ) : (
          <span className="btn-archive icon-btn" aria-disabled="true"><ArchiveIcon />آرشیو</span>
        )}
      </div>

      <div
        className="info-list"
        ref={listRef}
        onTransitionEnd={(event) => {
          if (event.target === event.currentTarget && event.propertyName === "height" && busyRef.current) {
            finishTransition(!collapsing);
          }
        }}
      >
        {data.items.map((item) => {
          const content = (
            <>
              <ItemArrow />
              <span className="info-text">
                {item.title} - <time className="info-date">{item.publishedAt}</time>
              </span>
            </>
          );
          return item.url ? (
            <a className="info-item" href={item.url} key={item.id}>{content}</a>
          ) : (
            <div className="info-item" key={item.id}>{content}</div>
          );
        })}
      </div>

      {data.items.length > 2 && (
        <button
          type="button"
          className="info-more"
          aria-expanded={expanded}
          onClick={toggle}
        >
          <span>{expanded ? "نمایش کمتر" : "مشاهده همه"}</span>
          <ChevronIcon />
        </button>
      )}
    </article>
  );
}

export default InfoListCard;
