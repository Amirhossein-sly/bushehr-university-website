import { UserRound } from "lucide-react";
import type { President } from "../../types/presidents.types";

interface PresidentCardProps { president: President; }

function PresidentCard({ president }: PresidentCardProps) {
  const term = `از ${president.startYear} تا ${president.endYear ?? "کنون"}`;
  const content = (
    <>
      <div className="president-avatar" aria-hidden="true">
        {president.avatarUrl ? <img src={president.avatarUrl} alt="" loading="lazy" /> : <UserRound />}
      </div>
      <div className="p-name">{president.fullName}</div>
      <div className="p-term">{term}</div>
    </>
  );

  return president.biographyUrl ? (
    <a className={`president-card${president.isCurrent ? " is-current" : ""}`} href={president.biographyUrl}>
      {content}
    </a>
  ) : (
    <article className={`president-card${president.isCurrent ? " is-current" : ""}`}>
      {content}
    </article>
  );
}

export default PresidentCard;
