import {
  CheckCircle2,
  GraduationCap,
  Heart,
  Landmark,
  Monitor,
  Sun,
  UserRound,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { HomeEventIcon, HomeEventItem } from "../../types/events.types";

const eventIcons: Record<HomeEventIcon, LucideIcon> = {
  "check-circle": CheckCircle2,
  sun: Sun,
  "graduation-cap": GraduationCap,
  heart: Heart,
  landmark: Landmark,
  monitor: Monitor,
  "user-round": UserRound,
};

interface EventPosterProps {
  event: HomeEventItem;
}

function EventPoster({ event }: EventPosterProps) {
  const Icon = eventIcons[event.icon];
  const content = (
    <>
      <span className="event-poster__icon" aria-hidden="true"><Icon /></span>
      <span className="event-poster__title">{event.title}</span>
      <span className="event-poster__date">{event.dateLabel}</span>
    </>
  );

  if (event.url) {
    return (
      <a className={`event-poster event-poster--${event.tone}`} href={event.url}>
        {content}
      </a>
    );
  }

  return (
    <article className={`event-poster event-poster--${event.tone}`}>
      {content}
    </article>
  );
}

export default EventPoster;
