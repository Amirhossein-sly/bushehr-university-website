import { ShieldCheck } from "lucide-react";
import type { FooterTrustBadge as FooterTrustBadgeData } from "../../../types/layout/footer.types";

type FooterTrustBadgeProps = { badge: FooterTrustBadgeData };

function FooterTrustBadge({ badge }: FooterTrustBadgeProps) {
  if (!badge.isActive) return null;

  const content = (
    <>
      {badge.imageUrl ? (
        <img src={badge.imageUrl} alt={badge.title} loading="lazy" />
      ) : (
        <ShieldCheck aria-hidden="true" />
      )}
      <span>{badge.title}</span>
    </>
  );

  return badge.url ? (
    <a className="enamad-badge" href={badge.url} target="_blank" rel="noopener noreferrer">
      {content}
    </a>
  ) : (
    <div className="enamad-badge" aria-label={badge.title}>
      {content}
    </div>
  );
}

export default FooterTrustBadge;
