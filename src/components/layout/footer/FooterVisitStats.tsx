import type { FooterVisitStats } from "../../../types/layout/footer.types";

type FooterVisitStatsProps = { stats: FooterVisitStats };

function formatValue(value: number | null): string {
  if (value === null) return "—";
  return new Intl.NumberFormat("fa-IR").format(value);
}

function FooterVisitStats({ stats }: FooterVisitStatsProps) {
  if (!stats.isEnabled) return null;

  const items = stats.items.slice().sort((a, b) => a.order - b.order);

  return (
    <section className="footer-visits" aria-labelledby="footer-visits-title">
      <h2 className="footer-meta-title" id="footer-visits-title">
        {stats.title}
      </h2>
      <ul className="visit-stats">
        {items.map((item) => (
          <li key={item.id}>
            <span className="visit-label">{item.label}</span>
            <span className="visit-val">{formatValue(item.value)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default FooterVisitStats;
