interface LogoProps {
  size?: number;
}

export default function Logo({ size = 32 }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Dooley Designs"
      role="img"
    >
      <rect width="64" height="64" rx="16" fill="#161514" />
      <path
        d="M20 16h11c11.046 0 20 7.163 20 16s-8.954 16-20 16H20V16z"
        fill="#ffffff"
      />
      <circle cx="31.5" cy="32" r="8.5" fill="#161514" />
      <circle cx="31.5" cy="32" r="3" fill="#ffffff" />
    </svg>
  );
}
