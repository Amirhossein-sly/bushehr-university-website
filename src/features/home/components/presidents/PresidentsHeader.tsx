import { ArrowLeft } from "lucide-react";

interface PresidentsHeaderProps { title: string; }

function PresidentsHeader({ title }: PresidentsHeaderProps) {
  return (
    <div className="presidents-head">
      <h2 id="presidents-title" className="ph-title">{title}</h2>
      <div className="ph-line" />
      <button className="ph-viewall" type="button">
        <ArrowLeft aria-hidden="true" />
        مشاهده همه
      </button>
    </div>
  );
}

export default PresidentsHeader;
