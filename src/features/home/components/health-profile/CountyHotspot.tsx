import type { CSSProperties } from "react";

interface CountyHotspotProps {
  countyId: string;
  countyName: string;
  polygon: string;
  isSelected: boolean;
  onSelect: (countyId: string) => void;
}

function CountyHotspot({ countyId, countyName, polygon, isSelected, onSelect }: CountyHotspotProps) {
  return (
    <button
      type="button"
      className={`health-profile__map-hotspot${isSelected ? " is-active" : ""}`}
      data-county={countyName}
      style={{ clipPath: polygon } as CSSProperties}
      aria-label={`نمایش اطلاعات شهرستان ${countyName}`}
      aria-pressed={isSelected}
      onClick={() => onSelect(countyId)}
    />
  );
}

export default CountyHotspot;
