import type { HealthCounty } from "../../types/health-profile.types";

interface CountySelectorProps {
  counties: HealthCounty[];
  selectedCountyId: string;
  onCountySelect: (countyId: string) => void;
}

function CountySelector({ counties, selectedCountyId, onCountySelect }: CountySelectorProps) {
  return (
    <div className="health-profile__county-chips" aria-label="انتخاب شهرستان">
      {counties.map((county) => (
        <button
          key={county.id}
          type="button"
          className={`health-profile__county-chip${selectedCountyId === county.id ? " is-active" : ""}`}
          aria-pressed={selectedCountyId === county.id}
          onClick={() => onCountySelect(county.id)}
        >
          {county.name}
        </button>
      ))}
    </div>
  );
}

export default CountySelector;
