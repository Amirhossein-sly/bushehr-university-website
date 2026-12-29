import type { GuideLink as GuideLinkData } from "../../types/guide.types";
import GuideLink from "./GuideLink";

interface GuideLinksProps { links: GuideLinkData[]; }

function GuideLinks({ links }: GuideLinksProps) {
  return <div className="guide__links">{[...links].sort((a, b) => a.order - b.order).map((link) => <GuideLink key={link.id} link={link} />)}</div>;
}

export default GuideLinks;
