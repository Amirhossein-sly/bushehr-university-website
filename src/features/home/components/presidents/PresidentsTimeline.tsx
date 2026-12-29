import PresidentCard from "./PresidentCard";
import type { President } from "../../types/presidents.types";

interface PresidentsTimelineProps { presidents: President[]; }

function PresidentsTimeline({ presidents }: PresidentsTimelineProps) {
  return <div className="presidents-grid">{presidents.map((president) => <PresidentCard key={president.id} president={president} />)}</div>;
}

export default PresidentsTimeline;
