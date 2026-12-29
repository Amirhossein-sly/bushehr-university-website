function GuideIllustration() {
  return (
    <div className="guide__illustration" aria-hidden="true">
      <svg viewBox="0 0 260 260" xmlns="http://www.w3.org/2000/svg" focusable="false">
        <defs>
          <linearGradient id="guide-illustration-bg" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#0B4F8A" />
            <stop offset="1" stopColor="#00A6D6" />
          </linearGradient>
        </defs>
        <rect width="260" height="260" fill="url(#guide-illustration-bg)" />
        <circle cx="130" cy="230" r="120" fill="rgba(255,255,255,0.06)" />
        <rect x="30" y="176" width="200" height="18" rx="4" fill="rgba(255,255,255,0.9)" />
        <rect x="42" y="150" width="176" height="30" rx="6" fill="rgba(255,255,255,0.75)" />
        <rect x="150" y="118" width="46" height="34" rx="4" fill="rgba(255,255,255,0.85)" />
        <rect x="168" y="152" width="10" height="8" fill="rgba(255,255,255,0.6)" />
        <circle cx="95" cy="108" r="20" fill="#ffe0c2" />
        <path d="M75 150c0-16 9-30 20-30s20 14 20 30" fill="rgba(255,255,255,0.95)" />
        <circle cx="190" cy="112" r="16" fill="#ffd4a8" />
        <path d="M174 150c0-13 7-24 16-24s16 11 16 24" fill="rgba(255,255,255,0.7)" />
        <circle cx="130" cy="56" r="18" fill="#fff" />
        <text x="130" y="63" fill="#0B4F8A" fontSize="22" fontWeight="700" textAnchor="middle">i</text>
      </svg>
    </div>
  );
}

export default GuideIllustration;
