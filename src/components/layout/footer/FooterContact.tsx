import { Mail, MapPin, Phone } from "lucide-react";
import type { FooterContactInfo, FooterContactKind } from "../../../types/layout/footer.types";
import FooterMap from "./FooterMap";

const contactIcons: Record<FooterContactKind, typeof MapPin> = {
  address: MapPin,
  phone: Phone,
  email: Mail,
};

type FooterContactProps = { contact: FooterContactInfo };

function FooterContact({ contact }: FooterContactProps) {
  const items = contact.items
    .filter((item) => item.isActive)
    .sort((a, b) => a.order - b.order);

  return (
    <section className="footer-col footer-contact-col" aria-labelledby="footer-contact-title">
      <h2 className="footer-col-title" id="footer-contact-title">
        {contact.title}
      </h2>
      <ul className="footer-contact">
        {items.map((item) => {
          const Icon = contactIcons[item.kind];
          return (
            <li key={item.id}>
              <Icon aria-hidden="true" />
              {item.url ? (
                <a href={item.url} aria-label={item.label}>{item.value}</a>
              ) : (
                <span>{item.value}</span>
              )}
            </li>
          );
        })}
      </ul>
      <FooterMap contact={contact} />
    </section>
  );
}

export default FooterContact;
