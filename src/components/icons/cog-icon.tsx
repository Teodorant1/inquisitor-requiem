/* eslint-disable @typescript-eslint/no-unsafe-assignment */
export function CogIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Outer gear teeth */}
      {[...Array(12)].map((_, i) => (
        <rect
          key={i}
          x="45"
          y="2"
          width="10"
          height="16"
          rx="2"
          fill="currentColor"
          transform={`rotate(${i * 30} 50 50)`}
        />
      ))}
      {/* Outer ring */}
      <circle
        cx="50"
        cy="50"
        r="38"
        stroke="currentColor"
        strokeWidth="6"
        fill="none"
      />
      {/* Inner ring */}
      <circle
        cx="50"
        cy="50"
        r="24"
        stroke="currentColor"
        strokeWidth="4"
        fill="none"
      />
      {/* Skull center */}
      <ellipse cx="50" cy="46" rx="14" ry="12" fill="currentColor" />
      <ellipse cx="44" cy="44" rx="4" ry="5" fill="var(--background)" />
      <ellipse cx="56" cy="44" rx="4" ry="5" fill="var(--background)" />
      <path
        d="M46 54 L50 58 L54 54"
        stroke="var(--background)"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Jaw */}
      <rect x="44" y="56" width="12" height="6" rx="1" fill="currentColor" />
      <line
        x1="46"
        y1="56"
        x2="46"
        y2="62"
        stroke="var(--background)"
        strokeWidth="1"
      />
      <line
        x1="50"
        y1="56"
        x2="50"
        y2="62"
        stroke="var(--background)"
        strokeWidth="1"
      />
      <line
        x1="54"
        y1="56"
        x2="54"
        y2="62"
        stroke="var(--background)"
        strokeWidth="1"
      />
    </svg>
  );
}
