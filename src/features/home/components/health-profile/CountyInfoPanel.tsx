import { ArrowLeft, MapPin } from "lucide-react";
import type { HealthCounty } from "../../types/health-profile.types";
import CountySelector from "./CountySelector";

interface CountyInfoPanelProps {
  county: HealthCounty;
  counties: HealthCounty[];
  selectedCountyId: string;
  onCountySelect: (countyId: string) => void;
}

function CountyInfoPanel({ county, counties, selectedCountyId, onCountySelect }: CountyInfoPanelProps) {
  const rows = [
    { id: "treatment", label: "مراکز درمانی", value: county.treatmentCenters },
    { id: "health", label: "مراکز بهداشتی", value: county.healthCenters },
    { id: "emergency", label: "پایگاه‌های اورژانس", value: county.emergencyBases },
    { id: "population", label: "جمعیت شهرستان", value: `${county.population.toLocaleString("fa-IR")} نفر` },
  ];

  return (
    <section className="health-profile__county-panel" aria-live="polite" aria-label={`اطلاعات شهرستان ${county.name}`}>
      <CountySelector
        counties={counties}
        selectedCountyId={selectedCountyId}
        onCountySelect={onCountySelect}
      />
      <h3 className="health-profile__county-title"><MapPin aria-hidden="true" />{county.name}</h3>
      {rows.map((row) => (
        <div className={`health-profile__county-row health-profile__county-row--${row.id}`} key={row.id}>
          <span>{row.label}</span>
          <strong>{typeof row.value === "number" ? row.value.toLocaleString("fa-IR") : row.value}</strong>
        </div>
      ))}
      <a
        className="health-profile__county-link"
        href={county.pageUrl ?? undefined}
        aria-disabled={!county.pageUrl}
        title={!county.pageUrl ? "پیوند صفحه شهرستان هنوز از API دریافت نشده است" : undefined}
      >
        مشاهده صفحه اختصاصی شهرستان <ArrowLeft aria-hidden="true" />
      </a>
    </section>
  );
}

export default CountyInfoPanel;
