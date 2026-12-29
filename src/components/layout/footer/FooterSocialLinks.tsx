
import {
  FaFacebookF,
  FaPinterestP,
  FaTelegramPlane,
} from "react-icons/fa";
import type { IconType } from "react-icons";
import type {
  FooterSocialIcon,
  FooterSocialLink,
} from "../../../types/layout/footer.types";

const socialIcons: Record<FooterSocialIcon, IconType> = {
  facebook: FaFacebookF,
  pinterest: FaPinterestP,
  telegram: FaTelegramPlane,
};

type FooterSocialLinksProps = {
  links: FooterSocialLink[];
};

function FooterSocialLinks({ links }: FooterSocialLinksProps) {
  const visibleLinks = links
    .filter((link) => link.isActive)
    .sort((a, b) => a.order - b.order);

  if (visibleLinks.length === 0) return null;

  return (
    <div className="footer-social" aria-label="شبکه‌های اجتماعی">
      {visibleLinks.map((social) => {
        const Icon = socialIcons[social.icon];

        return social.url ? (
          <a
            key={social.id}
            href={social.url}
            aria-label={social.title}
            title={social.title}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon aria-hidden="true" />
          </a>
        ) : (
          <span
            key={social.id}
            className="footer-social-placeholder"
            title={social.title}
          >
            <Icon aria-hidden="true" />
          </span>
        );
      })}
    </div>
  );
}

export default FooterSocialLinks;
