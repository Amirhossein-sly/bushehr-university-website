import type { SystemIconKey } from "../../types/systems.types";

interface SystemIconProps {
  name: SystemIconKey;
}

function SystemIcon({ name }: SystemIconProps) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    viewBox: "0 0 24 24",
    "aria-hidden": true as const,
    focusable: false as const,
  };

  switch (name) {
    case "document":
      return (
        <svg {...common}>
          <path d="M9 12h6M9 16h4" />
          <rect height="17" rx="2" width="14" x="5" y="4" />
          <circle cx="16" cy="8" r="2" />
        </svg>
      );
    case "book":
      return (
        <svg {...common}>
          <path d="M4 5v15a1 1 0 001 1h5V4H5a1 1 0 00-1 1z" />
          <path d="M20 5v15a1 1 0 01-1 1h-5V4h5a1 1 0 011 1z" />
        </svg>
      );
    case "monitor":
      return (
        <svg {...common}>
          <rect height="14" rx="2" width="18" x="3" y="4" />
          <path d="M8 21h8M8 9h8M8 13h5" />
        </svg>
      );
    case "graduation":
      return (
        <svg {...common}>
          <path d="M12 3l9 4.5-9 4.5-9-4.5L12 3z" />
          <path d="M12 12v6M8 9.8V15c0 1.1 1.8 2 4 2s4-.9 4-2V9.8" />
        </svg>
      );
    case "checklist":
      return (
        <svg {...common}>
          <rect height="18" rx="2" width="16" x="4" y="3" />
          <path d="M9 7h6M9 12l2 2 4-4" />
        </svg>
      );
    case "medical-book":
      return (
        <svg {...common}>
          <path d="M4 5v15a1 1 0 001 1h5V4H5a1 1 0 00-1 1z" />
          <path d="M20 5v15a1 1 0 01-1 1h-5V4h5a1 1 0 011 1z" />
          <circle cx="17" cy="9" r="1.4" />
        </svg>
      );
    case "search":
      return (
        <svg {...common}>
          <circle cx="10" cy="10" r="6" />
          <path d="M14.5 14.5L20 20M7 7l1.5 3.5L12 12" />
        </svg>
      );
    case "list":
      return (
        <svg {...common}>
          <rect height="16" rx="2" width="16" x="4" y="4" />
          <path d="M8 9h8M8 13h5M8 17h3" />
        </svg>
      );
  }
}

export default SystemIcon;
