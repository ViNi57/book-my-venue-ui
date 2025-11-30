// Royal Embroidery Border Component
export const IndianBorder = ({ className = "" }: { className?: string }) => {
  return (
    <svg
      className={className}
      viewBox="0 0 1200 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
    >
      {/* Repeating Royal Embroidery Border Pattern */}
      <defs>
        <pattern id="royalBorder" x="0" y="0" width="60" height="40" patternUnits="userSpaceOnUse">
          {/* Intricate embroidery-inspired motif */}
          <path
            d="M30 8 Q35 10 35 15 Q35 20 30 22 Q25 20 25 15 Q25 10 30 8 M20 15 Q22 18 25 15 M35 15 Q38 18 40 15 M28 22 L28 28 Q28 32 32 32 Q32 28 32 28 L32 22"
            stroke="currentColor"
            strokeWidth="1.2"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.4"
          />
          <circle cx="30" cy="15" r="1.5" fill="currentColor" opacity="0.3" />
        </pattern>
      </defs>
      <rect width="1200" height="40" fill="url(#royalBorder)" />
    </svg>
  );
};

// Royal Elephant Motif with Embroidery Details
export const ElephantMotif = ({ className = "" }: { className?: string }) => {
  return (
    <svg
      className={className}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Ornate Royal Elephant with Decorative Elements */}
      <g opacity="1">
        {/* Elephant body outline */}
        <path
          d="M35 30 Q30 25 25 30 L25 40 Q25 45 30 50 L30 75 M40 30 Q45 25 50 30 L50 40 Q50 45 45 50 L45 75 M30 40 Q35 35 40 40 Q45 35 50 40 M30 50 L50 50 Q55 50 60 55 L60 75 M70 55 Q75 50 80 55 L80 75"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Trunk with decorative curl */}
        <path
          d="M55 35 Q55 30 60 30 Q65 30 70 35 Q75 40 70 45 Q65 50 60 50"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Decorative saddle/blanket pattern */}
        <path
          d="M32 52 L48 52 M34 56 L46 56 M36 60 L44 60"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.6"
        />
        {/* Royal crown/headpiece */}
        <path
          d="M32 28 L38 28 L35 25 L32 28 M42 28 L48 28 L45 25 L42 28"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="currentColor"
          opacity="0.5"
        />
      </g>
    </svg>
  );
};

// Royal Embroidered Corner Mandala
export const MandalaCorner = ({ className = "" }: { className?: string }) => {
  return (
    <svg
      className={className}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Intricate Corner Mandala with Embroidery Details */}
      <g opacity="0.15" stroke="currentColor" strokeWidth="1.5">
        {/* Layered arcs */}
        <path d="M10 10 Q60 10 60 60" strokeLinecap="round" />
        <path d="M15 15 Q60 15 60 60" strokeLinecap="round" />
        <path d="M20 20 Q60 20 60 60" strokeLinecap="round" />
        <path d="M25 25 Q60 25 60 60" strokeLinecap="round" opacity="0.7" />
        <path d="M30 30 Q60 30 60 60" strokeLinecap="round" opacity="0.5" />
        {/* Decorative petals */}
        <path d="M60 40 Q50 35 60 30" fill="currentColor" opacity="0.3" />
        <path d="M40 60 Q35 50 30 60" fill="currentColor" opacity="0.3" />
        {/* Center ornament */}
        <circle cx="60" cy="60" r="6" fill="none" />
        <circle cx="60" cy="60" r="3" fill="currentColor" opacity="0.4" />
        {/* Decorative dots */}
        <circle cx="50" cy="50" r="1.5" fill="currentColor" />
        <circle cx="40" cy="40" r="1.5" fill="currentColor" />
        <circle cx="30" cy="30" r="1.5" fill="currentColor" />
      </g>
    </svg>
  );
};

