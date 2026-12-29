
import { useEffect, useRef, useState } from "react";
import type { HealthStatistic } from "../../types/health-profile.types";
import HealthStatCard from "./HealthStatCard";

interface HealthStatsProps {
  statistics: HealthStatistic[];
}

function HealthStats({ statistics }: HealthStatsProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [hasEntered, setHasEntered] = useState(false);

  const [prefersReducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  const [values, setValues] = useState<number[]>(() =>
    statistics.map(() => 0),
  );

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || hasEntered) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [hasEntered]);

  useEffect(() => {
    if (!hasEntered || prefersReducedMotion) return;

    const startedAt = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startedAt;

      setValues(
        statistics.map((item, index) => {
          const progress = Math.min(
            Math.max((elapsed - index * 120) / 1100, 0),
            1,
          );

          const eased = 1 - Math.pow(1 - progress, 3);

          return Math.round(item.value * eased);
        }),
      );

      if (elapsed < 1100 + (statistics.length - 1) * 120) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frameId);
  }, [hasEntered, prefersReducedMotion, statistics]);

  return (
    <div className="health-profile__stats" ref={sectionRef}>
      <h3 className="health-profile__stats-title">شاخص‌های استان</h3>

      {statistics.map((statistic, index) => (
        <HealthStatCard
          key={statistic.id}
          statistic={statistic}
          animatedValue={
            prefersReducedMotion && hasEntered
              ? statistic.value
              : (values[index] ?? 0)
          }
        />
      ))}
    </div>
  );
}

export default HealthStats;
