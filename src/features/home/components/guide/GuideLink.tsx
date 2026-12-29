import type { GuideLink as GuideLinkData } from "../../types/guide.types";

interface GuideLinkProps { link: GuideLinkData; }

function GuideLink({ link }: GuideLinkProps) {
  const className = "guide__link";
  const content = <><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m15 6-6 6 6 6" /></svg><span>{link.title}</span></>;

  if (!link.url || !link.isActive) {
    return <div className={`${className} guide__link--unavailable`} aria-disabled="true">{content}</div>;
  }

  return (
    <a className={className} href={link.url} target={link.isExternal ? "_blank" : undefined} rel={link.isExternal ? "noreferrer" : undefined}>
      {content}
    </a>
  );
}

export default GuideLink;
