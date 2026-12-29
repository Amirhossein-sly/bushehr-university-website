import { ChevronLeft, ChevronRight } from "lucide-react";

interface PresidentsNavigationProps {
  page: number;
  pageCount: number;
  onPrevious: () => void;
  onNext: () => void;
}

function PresidentsNavigation({ page, pageCount, onPrevious, onNext }: PresidentsNavigationProps) {
  return (
    <>
      <button className="ph-nav" type="button" aria-label="رئیسان قبلی" onClick={onPrevious} disabled={page <= 0}>
        <ChevronRight aria-hidden="true" />
      </button>
      <button className="ph-nav" type="button" aria-label="رئیسان بعدی" onClick={onNext} disabled={page >= pageCount - 1}>
        <ChevronLeft aria-hidden="true" />
      </button>
    </>
  );
}

export default PresidentsNavigation;
