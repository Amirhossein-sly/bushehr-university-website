import mapImage from "../../../../assets/images/health-profile/bushehr-province-map.png";
import type { HealthCounty } from "../../types/health-profile.types";
import { countyMapAreas } from "./county-map-areas";
import CountyHotspot from "./CountyHotspot";

interface ProvinceMapProps {
  counties: HealthCounty[];
  selectedCountyId: string;
  onCountySelect: (countyId: string) => void;
}

function ProvinceMap({ counties, selectedCountyId, onCountySelect }: ProvinceMapProps) {
  return (
    <div className="health-profile__map" aria-label="نقشه تعاملی شهرستان‌های استان بوشهر">
      <img src={mapImage} alt="نقشه شهرستان‌های استان بوشهر" />
      {countyMapAreas.map((area) => {
        const county = counties.find((item) => item.id === area.countyId);
        if (!county) return null;
        return (
          <CountyHotspot
            key={area.countyId}
            countyId={county.id}
            countyName={county.name}
            polygon={area.polygon}
            isSelected={selectedCountyId === county.id}
            onSelect={onCountySelect}
          />
        );
      })}
    </div>
  );
}

export default ProvinceMap;
