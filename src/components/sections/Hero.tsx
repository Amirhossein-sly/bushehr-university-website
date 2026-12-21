import { useEffect, useMemo, useRef, useState } from "react";

import HeroTopbar from "../layout/HeroTopbar";
import MegaMenu from "../layout/MegaMenu";

import { heroSlides } from "../../features/home/data/heroSlides.mock";
import { useHeroSlider } from "../../features/home/hooks/useHeroSlider";

import universityLogo from "../../assets/images/university-logo.png";

function Hero() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVideoReady, setIsVideoReady] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);

  const activeSlides = useMemo(
    () =>
      heroSlides
        .filter((slide) => slide.isActive)
        .sort((a, b) => a.order - b.order),
    [],
  );

  const { currentSlideIndex, goToSlide } = useHeroSlider({
    slideCount: activeSlides.length,
    interval: 6000,
  });

  const currentSlide = activeSlides[currentSlideIndex];

  const handleMenuToggle = () => {
    setIsMenuOpen((prev) => !prev);
  };

  // مدیریت پخش و توقف ویدیو متناسب با اسلاید فعال
  useEffect(() => {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    if (currentSlide?.type === "video") {
      const playPromise = video.play();

      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // جلوگیری از خطای autoplay در مرورگر
        });
      }
    } else {
      video.pause();
    }
  }, [currentSlide?.id, currentSlide?.type]);

  return (
    <>
      <div className="hero" id="page-top">
        {/* Hero Slides */}
        {activeSlides.map((slide, index) => (
          <div
            className={`hero-slide ${index === currentSlideIndex ? "active" : ""}`}
            id={slide.id}
            key={slide.id}
          >
            {slide.type === "video" ? (
              <>
                <div className="hero-fallback-bg"></div>

                <video
                  ref={videoRef}
                  className={`hero-video ${isVideoReady ? "is-ready" : ""}`}
                  id="heroVideo"
                  loop
                  muted
                  playsInline
                  poster={slide.poster ?? ""}
                  onPlaying={() => setIsVideoReady(true)}
                  onError={() => setIsVideoReady(false)}
                >
                  <source src={slide.src} type="video/mp4" />
                </video>
              </>
            ) : (
              <img
                src={slide.src}
                alt={slide.alt ?? ""}
                decoding="async"
                draggable={false}
              />
            )}
          </div>
        ))}

        <div className="hero-overlay"></div>

        {/* Topbar */}
        <HeroTopbar isMenuOpen={isMenuOpen} onMenuToggle={handleMenuToggle} />

        {/* Quick Access */}
        <div className="hero-quick-access">
          <button
            aria-controls="sideNavLeft"
            aria-expanded="false"
            aria-label="تنظیمات نمایش"
            className="qa-settings"
            title="تنظیمات نمایش"
            type="button"
          >
            <svg
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <circle cx="12" cy="12" r="3"></circle>
              <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 11-2.83-2.83l-.06-.06A1.65 1.65 0 004.6 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06A1.65 1.65 0 009 4.6a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"></path>
            </svg>
          </button>

          <button className="qa-btn">
            <svg
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M3 21h18M5 21V8l7-5 7 5v13"></path>
              <path d="M9 21v-6h6v6"></path>
            </svg>
            <span className="qa-text">شهروندان</span>
          </button>

          <button className="qa-btn">
            <svg
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
            <span className="qa-text">کارکنان</span>
          </button>

          <button className="qa-btn">
            <svg
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <rect height="16" rx="2" width="16" x="4" y="4"></rect>
              <path d="M8 2v4M16 2v4M4 10h16"></path>
            </svg>
            <span className="qa-text">اساتید</span>
          </button>

          <button className="qa-btn">
            <svg
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M12 3L2 8l10 5 10-5-10-5z"></path>
              <path d="M6 10.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-5.5"></path>
            </svg>
            <span className="qa-text">دانشجویان</span>
          </button>
        </div>

        {/* University Brand */}
        <div className="hero-brand">
          <div className="logo-seal">
            <img src={universityLogo} alt="لوگو دانشگاه" />
          </div>

          <div>
            <div className="name-fa">
              دانشگاه علوم پزشکی و خدمات بهداشتی درمانی بوشهر
            </div>

            <div className="name-en">
              Bushehr University of Medical Sciences
            </div>
          </div>
        </div>

        {/* Hero Dots */}
        <div className="hero-dots" id="heroDots">
          {activeSlides.map((slide, index) => (
            <span
              className={index === currentSlideIndex ? "active" : ""}
              data-slide={slide.id}
              key={slide.id}
              onClick={() => goToSlide(index)}
              role="button"
              tabIndex={0}
              aria-label={`رفتن به اسلاید ${index + 1}`}
              aria-current={index === currentSlideIndex ? "true" : undefined}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  goToSlide(index);
                }
              }}
            ></span>
          ))}
        </div>
      </div>

      {/* Mega Menu */}
      <MegaMenu isOpen={isMenuOpen} />
    </>
  );
}

export default Hero;
