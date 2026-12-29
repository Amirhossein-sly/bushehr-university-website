import { useEffect, useState } from "react";
import type { FooterLinkGroup } from "../../../types/layout/footer.types";

type FooterLinkGroupsProps = { groups: FooterLinkGroup[] };

function FooterLinkGroups({ groups }: FooterLinkGroupsProps) {
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 601px)");
    const updateViewport = () => setIsDesktop(mediaQuery.matches);
    updateViewport();
    mediaQuery.addEventListener("change", updateViewport);
    return () => mediaQuery.removeEventListener("change", updateViewport);
  }, []);

  const visibleGroups = groups
    .filter((group) => group.isActive)
    .sort((a, b) => a.order - b.order);

  const toggleGroup = (id: string) => {
    setOpenGroups((current) => ({ ...current, [id]: !current[id] }));
  };

  return (
    <>
      {visibleGroups.map((group) => {
        const links = group.links
          .filter((link) => link.isActive)
          .sort((a, b) => a.order - b.order);
        const isOpen = Boolean(openGroups[group.id]);
        const headingId = `footer-group-${group.id}`;
        const listId = `footer-links-${group.id}`;

        return (
          <section
            key={group.id}
            className={`footer-col footer-link-group${group.isCollapsibleOnMobile ? " footer-acc" : ""}${isOpen ? " is-open" : ""}`}
            aria-labelledby={headingId}
          >
            {group.isCollapsibleOnMobile ? (
              <button
                className="footer-col-title footer-accordion-trigger"
                id={headingId}
                type="button"
                aria-expanded={isDesktop || isOpen}
                aria-controls={listId}
                disabled={isDesktop}
                onClick={() => toggleGroup(group.id)}
              >
                {group.title}
              </button>
            ) : (
              <h2 className="footer-col-title" id={headingId}>
                {group.title}
              </h2>
            )}
            <ul
              className="footer-link-list"
              id={listId}
              style={{ maxHeight: isOpen ? `${links.length * 64}px` : "0px" }}
            >
              {links.map((link) => (
                <li key={link.id}>
                  {link.url ? (
                    <a
                      href={link.url}
                      target={link.isExternal ? "_blank" : undefined}
                      rel={link.isExternal ? "noopener noreferrer" : undefined}
                    >
                      {link.title}
                    </a>
                  ) : (
                    <span>{link.title}</span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </>
  );
}

export default FooterLinkGroups;
