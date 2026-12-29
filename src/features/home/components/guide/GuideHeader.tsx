interface GuideHeaderProps { title: string; expanded: boolean; onToggle: () => void; }

function GuideHeader({ title, expanded, onToggle }: GuideHeaderProps) {
  return (
    <button className="guide__header" type="button" aria-expanded={expanded} aria-controls="guide-links" onClick={onToggle}>
      <span id="guide-title" className="guide__title">{title}</span>
    </button>
  );
}

export default GuideHeader;
