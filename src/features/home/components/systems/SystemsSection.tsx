import { useEffect, useRef, useState } from "react";

import type { SystemsAudienceKey, UniversitySystem } from "../../types/systems.types";
import SystemIcon from "./SystemIcon";
import { useGetUniversitySystemsQuery } from "../../../../services/api/homeApi";

import "./SystemsSection.css";

const MOBILE_QUERY = "(max-width: 600px)";
const COLLAPSED_ITEMS = 4;

function SystemsSection() {
  const { data: systemsData, isLoading, isError } = useGetUniversitySystemsQuery();
  const [activeAudience, setActiveAudience] =
    useState<SystemsAudienceKey>("students");
  const [isExpanded, setIsExpanded] = useState(false);
  const [isCollapsing, setIsCollapsing] = useState(false);
  const [animatedHeight, setAnimatedHeight] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [isBusy, setIsBusy] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const fallbackTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const media = window.matchMedia(MOBILE_QUERY);
    const updateViewport = () => {
      setIsMobile(media.matches);
      setIsExpanded(false);
      setIsCollapsing(false);
      setAnimatedHeight(null);
      setIsBusy(false);
      if (fallbackTimerRef.current !== null) {
        window.clearTimeout(fallbackTimerRef.current);
        fallbackTimerRef.current = null;
      }
    };

    updateViewport();
    media.addEventListener("change", updateViewport);
    return () => {
      media.removeEventListener("change", updateViewport);
      if (fallbackTimerRef.current !== null) {
        window.clearTimeout(fallbackTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || animatedHeight === null) return;

    const finish = () => {
      if (isCollapsing) setIsExpanded(false);
      setAnimatedHeight(null);
      setIsCollapsing(false);
      setIsBusy(false);
    };

    const handleTransitionEnd = (event: TransitionEvent) => {
      if (event.target === grid && event.propertyName === "height") finish();
    };

    grid.addEventListener("transitionend", handleTransitionEnd);
    fallbackTimerRef.current = window.setTimeout(finish, 700);

    return () => {
      grid.removeEventListener("transitionend", handleTransitionEnd);
      if (fallbackTimerRef.current !== null) {
        window.clearTimeout(fallbackTimerRef.current);
        fallbackTimerRef.current = null;
      }
    };
  }, [animatedHeight, isCollapsing]);

  const getCollapsedHeight = (items: NodeListOf<HTMLElement>) => {
    const grid = gridRef.current;
    if (!grid) return 0;

    const gridTop = grid.getBoundingClientRect().top;
    let bottom = 0;
    for (let index = 0; index < COLLAPSED_ITEMS && index < items.length; index += 1) {
      bottom = Math.max(bottom, items[index].getBoundingClientRect().bottom);
    }
    return bottom - gridTop;
  };

  const toggleSystems = () => {
    const grid = gridRef.current;
    const root = rootRef.current;
    if (!grid || !root || isBusy || !isMobile) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const items = grid.querySelectorAll<HTMLElement>(".system-card");
    const opening = !isExpanded;

    if (reduceMotion) {
      setIsExpanded(opening);
      return;
    }

    setIsBusy(true);
    const startHeight = grid.getBoundingClientRect().height;
    setAnimatedHeight(startHeight);

    if (opening) {
      setIsExpanded(true);
      requestAnimationFrame(() => {
        if (gridRef.current) {
          setAnimatedHeight(gridRef.current.scrollHeight);
        }
      });
    } else {
      const endHeight = getCollapsedHeight(items);
      setIsCollapsing(true);
      requestAnimationFrame(() => setAnimatedHeight(endHeight));
    }
  };

  const renderSystem = (system: UniversitySystem) => (
    <a className="system-card" href={system.url ?? undefined} aria-disabled={!system.url} key={system.id}>
      <SystemIcon name={system.icon} />
      <span>{system.title}</span>
    </a>
  );

  return (
    <section className="systems-section" id="systems-section">
      <div className="systems-inner">
        <div className="systems-title-wrap">
          <h2 className="systems-title">سامانه‌های دانشگاه</h2>
        </div>

        <div
          className={`systems-body${isExpanded ? " is-expanded" : ""}${
            isCollapsing ? " is-collapsing" : ""
          }`}
          ref={rootRef}
        >
          <div className="systems-tabs" id="systemsTabs" role="tablist" aria-label="گروه مخاطبان سامانه‌ها">
            {(systemsData?.tabs ?? []).map((tab) => (
              <a
                aria-selected={activeAudience === tab.id}
                className={`systems-tab${activeAudience === tab.id ? " active" : ""}`}
                href="#"
                key={tab.id}
                onClick={(event) => {
                  event.preventDefault();
                  setActiveAudience(tab.id);
                }}
                role="tab"
              >
                {tab.label}
              </a>
            ))}
          </div>

          {isLoading || isError ? (
            <p className="systems-api-status" role={isError ? "alert" : "status"}>
              {isError ? "دریافت سامانه‌ها با خطا مواجه شد." : "در حال دریافت سامانه‌ها..."}
            </p>
          ) : null}

          <div
            className="systems-grid"
            ref={gridRef}
            style={animatedHeight === null ? undefined : { height: `${animatedHeight}px` }}
          >
            {(systemsData?.systems ?? []).map(renderSystem)}
          </div>

          <button
            aria-expanded={isExpanded}
            className="systems-more"
            disabled={isBusy}
            onClick={toggleSystems}
            type="button"
          >
            <span>{isExpanded ? "نمایش کمتر" : "مشاهده همه سامانه‌ها"}</span>
            <svg
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

export default SystemsSection;
