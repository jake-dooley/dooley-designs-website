import React from "react";

type IconName =
  | "website-design"
  | "redesign"
  | "branding"
  | "hosting"
  | "care"
  | "arrowRight"
  | "arrowLeft"
  | "plus"
  | "minus"
  | "mail"
  | "phone"
  | "pin"
  | "instagram"
  | "linkedin"
  | "facebook"
  | "star"
  | "check"
  | "clock"
  | "spark"
  | "menu"
  | "x";

const PATHS: Record<IconName, React.ReactNode> = {
  "website-design": (
    <g>
      <rect x="3" y="4" width="18" height="13" rx="2" />
      <path d="M3 8h18M8 21h8M12 17v4" />
      <circle cx="6" cy="6" r="0.6" fill="currentColor" stroke="none" />
    </g>
  ),
  redesign: (
    <g>
      <path d="M3 12a9 9 0 0 1 15.5-6.2L21 8" />
      <path d="M21 3v5h-5" />
      <path d="M21 12a9 9 0 0 1-15.5 6.2L3 16" />
      <path d="M3 21v-5h5" />
    </g>
  ),
  branding: (
    <g>
      <path d="M12 19l7-7 2 2-7 7-3 1 1-3z" />
      <path d="M11 4l1 2 2 1-2 1-1 2-1-2-2-1 2-1z" />
      <path d="M5 11l.6 1.2 1.4.6-1.4.6L5 15l-.6-1.6L3 12.8l1.4-.6z" />
    </g>
  ),
  hosting: (
    <g>
      <rect x="3" y="5" width="18" height="6" rx="2" />
      <rect x="3" y="13" width="18" height="6" rx="2" />
      <path d="M7 8h.01M7 16h.01" />
    </g>
  ),
  care: (
    <g>
      <path d="M20.5 9.5a5 5 0 0 0-8.5-3 5 5 0 0 0-8.5 3c0 4 4.5 7 8.5 10 4-3 8.5-6 8.5-10z" />
      <path d="M8.5 12l2 2 4.5-4" />
    </g>
  ),
  arrowRight: <path d="M5 12h14M13 6l6 6-6 6" />,
  arrowLeft: <path d="M19 12H5M11 6l-6 6 6 6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  mail: (
    <g>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </g>
  ),
  phone: (
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 12l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
  ),
  pin: (
    <g>
      <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </g>
  ),
  instagram: (
    <g>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="3.5" />
      <path d="M17 7h.01" />
    </g>
  ),
  linkedin: (
    <g>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4" />
    </g>
  ),
  facebook: (
    <path d="M14 8h2V5h-2a3 3 0 0 0-3 3v2H9v3h2v6h3v-6h2.5l.5-3H14V8.5a.5.5 0 0 1 .5-.5z" />
  ),
  star: (
    <path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.8 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z" />
  ),
  check: <path d="M5 12l4.5 4.5L19 7" />,
  clock: (
    <g>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </g>
  ),
  spark: (
    <path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z" />
  ),
  menu: <path d="M3 6h18M3 12h18M3 18h18" />,
  x: <path d="M18 6L6 18M6 6l12 12" />,
};

interface IconProps {
  name: IconName;
  size?: number;
  stroke?: number;
  className?: string;
  style?: React.CSSProperties;
}

export default function Icon({
  name,
  size = 22,
  stroke = 1.6,
  className,
  style,
}: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={{ display: "block", flexShrink: 0, ...style }}
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  );
}
