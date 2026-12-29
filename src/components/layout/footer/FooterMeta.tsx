import type { FooterAffiliation, FooterTrustBadge, FooterVisitStats } from "../../../types/layout/footer.types";
import FooterVisitStatsSection from "./FooterVisitStats";
import FooterTrustBadgeSection from "./FooterTrustBadge";
import FooterAffiliationSection from "./FooterAffiliation";

type FooterMetaProps = {
  visitStats: FooterVisitStats;
  trustBadge: FooterTrustBadge;
  affiliation: FooterAffiliation;
};

function FooterMeta({ visitStats, trustBadge, affiliation }: FooterMetaProps) {
  return (
    <div className="footer-meta">
      <FooterVisitStatsSection stats={visitStats} />
      <div className="footer-seals">
        <FooterTrustBadgeSection badge={trustBadge} />
        <FooterAffiliationSection affiliation={affiliation} />
      </div>
    </div>
  );
}

export default FooterMeta;
