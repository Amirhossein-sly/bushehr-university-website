import type { HealthCategory, HealthCategoryId } from "../../types/health-profile.types";

interface HealthProfileTabsProps {
  categories: HealthCategory[];
  activeCategoryId: HealthCategoryId;
  onChange: (categoryId: HealthCategoryId) => void;
}

function HealthProfileTabs({ categories, activeCategoryId, onChange }: HealthProfileTabsProps) {
  return (
    <nav className="health-profile__tabs" aria-label="دسته‌بندی نمایه اطلاعات سلامت">
      {categories.map((category) => (
        <button
          key={category.id}
          type="button"
          className={`health-profile__tab${activeCategoryId === category.id ? " is-active" : ""}`}
          aria-pressed={activeCategoryId === category.id}
          onClick={() => onChange(category.id)}
        >
          {category.title}
        </button>
      ))}
    </nav>
  );
}

export default HealthProfileTabs;
