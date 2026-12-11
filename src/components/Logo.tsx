type LogoProps = {
  className?: string;
  variant?: "dark" | "light";
};

/**
 * Marca MarketNexa: una pieza geométrica con nodos conectados (nexo)
 * acompañada del wordmark editorial.
 */
export function Logo({ className = "", variant = "dark" }: LogoProps) {
  return (
    <svg
      className={`logo logo--${variant} ${className}`.trim()}
      viewBox="0 0 236 48"
      role="img"
      aria-label="MarketNexa"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="mnx-mark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FF5C39" />
          <stop offset="55%" stopColor="#F5B82E" />
          <stop offset="100%" stopColor="#FF5C39" />
        </linearGradient>
      </defs>
      <rect x="1" y="2" width="44" height="44" rx="14" fill="url(#mnx-mark)" />
      <path
        d="M12.5 33.5V15l19 18.5V15"
        fill="none"
        stroke="#17102B"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12.5" cy="15" r="2.6" fill="#F8F2E7" />
      <circle cx="31.5" cy="33.5" r="2.6" fill="#F8F2E7" />
      <text className="logo__word" x="57" y="34">
        market
        <tspan className="logo__accent">nexa</tspan>
      </text>
    </svg>
  );
}
