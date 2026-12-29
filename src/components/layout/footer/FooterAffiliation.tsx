import { Building2 } from "lucide-react";
import type { FooterAffiliation as FooterAffiliationData } from "../../../types/layout/footer.types";

type FooterAffiliationProps = { affiliation: FooterAffiliationData };

function FooterAffiliation({ affiliation }: FooterAffiliationProps) {
  if (!affiliation.isActive) return null;

  return (
    <div className="footer-affiliation">
      <Building2 aria-hidden="true" />
      <p>
        <strong>{affiliation.title}</strong>
        <span>{affiliation.subtitle}</span>
      </p>
    </div>
  );
}

export default FooterAffiliation;
