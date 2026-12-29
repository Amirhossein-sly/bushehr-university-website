import { useState } from "react";
import { useGetHealthProfileQuery } from "../../../../services/api/homeApi";
import type { HealthCategoryId } from "../../types/health-profile.types";
import CountyInfoPanel from "./CountyInfoPanel";
import HealthProfileTabs from "./HealthProfileTabs";
import HealthStats from "./HealthStats";
import ProvinceMap from "./ProvinceMap";
import "./HealthProfileSection.css";

function HealthProfileSection() {
  const { data, isLoading, isError } = useGetHealthProfileQuery();
  const [activeCategoryId, setActiveCategoryId] = useState<HealthCategoryId>("general");
  const [selectedCountyId, setSelectedCountyId] = useState<string | null>(null);

  const selectedCounty = data?.counties.find((county) => county.id === (selectedCountyId ?? data.defaultCountyId));

  return (
    <section className="health-profile" aria-labelledby="health-profile-title">
      <div className="health-profile__inner">
        {isLoading ? (
          <p className="health-profile__status" role="status">در حال دریافت اطلاعات سلامت استان...</p>
        ) : isError || !data ? (
          <p className="health-profile__status" role="alert">دریافت نمایه اطلاعات سلامت با خطا مواجه شد.</p>
        ) : (
          <>
            <h2 className="health-profile__title" id="health-profile-title">نمایه اطلاعات سلامت استان بوشهر</h2>
            <HealthProfileTabs categories={data.categories} activeCategoryId={activeCategoryId} onChange={setActiveCategoryId} />
            <HealthStats statistics={data.statistics} />
            <div className="health-profile__body">
              <ProvinceMap counties={data.counties} selectedCountyId={selectedCounty?.id ?? data.defaultCountyId} onCountySelect={setSelectedCountyId} />
              {selectedCounty && (
                <CountyInfoPanel
                  county={selectedCounty}
                  counties={data.counties}
                  selectedCountyId={selectedCounty.id}
                  onCountySelect={setSelectedCountyId}
                />
              )}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export default HealthProfileSection;
