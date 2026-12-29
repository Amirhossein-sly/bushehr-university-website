import { Clock3, FileText, GraduationCap, House, Monitor } from "lucide-react";
import type { FooterBadge, FooterBadgeIcon } from "../../../types/layout/footer.types";

const badgeIcons: Record<FooterBadgeIcon, typeof GraduationCap> = {
  "graduation-cap": GraduationCap,
  home: House,
  monitor: Monitor,
  clock: Clock3,
  "file-text": FileText,
};

type FooterBadgesProps = { badges: FooterBadge[] };

function FooterBadges({ badges }: FooterBadgesProps) {
  const visibleBadges = badges
    .filter((badge) => badge.isActive)
    .sort((a, b) => a.order - b.order);

  return (
    <div className="footer-badges" aria-label="دسترسی‌های دانشگاه">
      {visibleBadges.map((badge) => {
        const Icon = badgeIcons[badge.icon];
        const content = <Icon aria-hidden="true" />;

        return badge.url ? (
          <a
            key={badge.id}
            className="footer-badge"
            href={badge.url}
            aria-label={badge.label}
            title={badge.label}
            target={badge.isExternal ? "_blank" : undefined}
            rel={badge.isExternal ? "noopener noreferrer" : undefined}
          >
            {content}
          </a>
        ) : (
          <span key={badge.id} className="footer-badge" title={badge.label}>
            {content}
          </span>
        );
      })}
    </div>
  );
}

export default FooterBadges;
