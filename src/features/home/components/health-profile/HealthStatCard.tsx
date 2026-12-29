import { CheckCheck, Globe2, Network, TrendingUp, Users } from "lucide-react";
import type { HealthStatistic } from "../../types/health-profile.types";

const iconMap = {
  network: Network,
  website: Globe2,
  income: TrendingUp,
  projects: CheckCheck,
  employees: Users,
};

interface HealthStatCardProps {
  statistic: HealthStatistic;
  animatedValue: number;
}

function HealthStatCard({ statistic, animatedValue }: HealthStatCardProps) {
  const Icon = iconMap[statistic.icon];

  return (
    <article className="health-profile__stat">
      <span className="health-profile__stat-ring" aria-hidden="true">
        <span className="health-profile__stat-circle"><Icon /></span>
      </span>
      <span className="health-profile__stat-number">
        {animatedValue.toLocaleString("fa-IR")}{statistic.suffix ?? ""}
      </span>
      <span className="health-profile__stat-label">{statistic.title}</span>
    </article>
  );
}

export default HealthStatCard;
