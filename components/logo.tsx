export function Logo({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g transform="translate(50 50)">
        {/* Outer petals */}
        <path
          d="M0 -40 C 15 -20, 10 -5, 0 0 C -10 -5, -15 -20, 0 -40 Z"
          fill="#581c87"
          opacity="0.4"
        />
        <g transform="rotate(120)">
          <path
            d="M0 -40 C 15 -20, 10 -5, 0 0 C -10 -5, -15 -20, 0 -40 Z"
            fill="#581c87"
            opacity="0.4"
          />
        </g>
        <g transform="rotate(240)">
          <path
            d="M0 -40 C 15 -20, 10 -5, 0 0 C -10 -5, -15 -20, 0 -40 Z"
            fill="#581c87"
            opacity="0.4"
          />
        </g>

        {/* Inner petals */}
        <g transform="rotate(60)">
          <path
            d="M0 -30 C 10 -15, 8 -4, 0 0 C -8 -4, -10 -15, 0 -30 Z"
            fill="#581c87"
            opacity="0.8"
          />
        </g>
        <g transform="rotate(180)">
          <path
            d="M0 -30 C 10 -15, 8 -4, 0 0 C -8 -4, -10 -15, 0 -30 Z"
            fill="#581c87"
            opacity="0.8"
          />
        </g>
        <g transform="rotate(300)">
          <path
            d="M0 -30 C 10 -15, 8 -4, 0 0 C -8 -4, -10 -15, 0 -30 Z"
            fill="#581c87"
            opacity="0.8"
          />
        </g>
        {/* Center */}
        <circle cx="0" cy="0" r="6" fill="#581c87" />
      </g>
    </svg>
  );
}
