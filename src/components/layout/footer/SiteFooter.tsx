import { useGetSiteFooterQuery } from "../../../services/api/homeApi";
import FooterBadges from "./FooterBadges";
import FooterContact from "./FooterContact";
import FooterLinkGroups from "./FooterLinkGroups";
import FooterNewsletter from "./FooterNewsletter";
import FooterSocialLinks from "./FooterSocialLinks";
import FooterMeta from "./FooterMeta";
import "./SiteFooter.css";

function SiteFooter() {
  const { data, isLoading, isError } = useGetSiteFooterQuery();

  if (isLoading || !data) {
    return (
      <footer className="site-footer" id="contact-section" aria-busy={isLoading}>
        <div className="footer-loading" role={isError ? "alert" : "status"}>
          {isError ? "دریافت اطلاعات فوتر با خطا مواجه شد." : "در حال بارگذاری اطلاعات فوتر…"}
        </div>
      </footer>
    );
  }

  return (
    <footer className="site-footer" id="contact-section">
      <FooterBadges badges={data.badges} />
      <div className="footer-grid">
        <FooterContact contact={data.contact} />
        <FooterLinkGroups groups={data.linkGroups} />
        <section className="footer-col footer-newsletter" aria-label="خبرنامه و شبکه‌های اجتماعی">
          <FooterNewsletter newsletter={data.newsletter} />
          <FooterSocialLinks links={data.socialLinks} />
        </section>
      </div>
      <FooterMeta
        visitStats={data.visitStats}
        trustBadge={data.trustBadge}
        affiliation={data.affiliation}
      />
    </footer>
  );
}

export default SiteFooter;
