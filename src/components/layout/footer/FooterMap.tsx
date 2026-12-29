import { useEffect, useState } from "react";
import { ChevronDown, MapPin } from "lucide-react";
import type { FooterContactInfo } from "../../../types/layout/footer.types";

type FooterMapProps = { contact: FooterContactInfo };

function FooterMap({ contact }: FooterMapProps) {
  const [isDesktop, setIsDesktop] = useState(
    () => window.matchMedia("(min-width: 601px)").matches,
  );

  const [isOpen, setIsOpen] = useState(false);

  const [hasLoaded, setHasLoaded] = useState(
    () => window.matchMedia("(min-width: 601px)").matches,
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 601px)");

    const handleViewportChange = (event: MediaQueryListEvent) => {
      setIsDesktop(event.matches);
      setIsOpen(false);

      if (event.matches) {
        setHasLoaded(true);
      }
    };

    mediaQuery.addEventListener("change", handleViewportChange);

    return () => {
      mediaQuery.removeEventListener("change", handleViewportChange);
    };
  }, []);

  if (!contact.mapEmbedUrl && !contact.mapUrl) return null;

  const handleToggle = () => {
    setIsOpen((current) => !current);
    setHasLoaded(true);
  };

  return (
    <>
      {contact.mapEmbedUrl && (
        <>
          <button
            type="button"
            className="footer-map-toggle"
            aria-expanded={isDesktop || isOpen}
            aria-controls="footerMap"
            onClick={handleToggle}
          >
            <span>{isOpen ? contact.mapHideLabel : contact.mapToggleLabel}</span>
            <ChevronDown aria-hidden="true" />
          </button>

          <div
            className={`footer-map${isDesktop || isOpen ? " is-open" : ""}`}
            id="footerMap"
          >
            {hasLoaded && (
              <iframe
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={contact.mapEmbedUrl}
                title={contact.mapTitle}
              />
            )}
          </div>
        </>
      )}

      {contact.mapUrl && (
        <a
          className="footer-map-link"
          href={contact.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MapPin aria-hidden="true" />
          {contact.mapLinkLabel}
        </a>
      )}
    </>
  );
}

export default FooterMap;