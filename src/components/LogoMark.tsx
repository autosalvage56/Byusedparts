type LogoProps = {
  className?: string;
  size?: number;
  withGlow?: boolean;
};

/**
 * Byused Parts brand mark — a hex bolt-head silhouette with a "BP" monogram.
 * Used in the header, footer, and as the favicon source.
 */
export function LogoMark({ className = "", size = 44, withGlow = false }: LogoProps) {
  return (
    <div
      className={`relative inline-flex items-center justify-center overflow-hidden rounded-sm bg-primary ${withGlow ? "red-glow" : ""} ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 64 64"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        aria-hidden="true"
      >
        {/* Inner highlight hex */}
        <path
          d="M32 11 L50 21.5 L50 42.5 L32 53 L14 42.5 L14 21.5 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="text-primary-foreground/40"
        />
        {/* BP monogram */}
        <text
          x="32"
          y="42"
          textAnchor="middle"
          fontFamily="Impact, 'Bebas Neue', 'Arial Narrow', sans-serif"
          fontSize="26"
          fontWeight="900"
          letterSpacing="-1"
          className="fill-primary-foreground"
        >
          BP
        </text>
      </svg>
      {/* Shine sweep on hover (parent must have .group) */}
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
    </div>
  );
}
