// Indian Wedding Line Art Illustrations

// Bride & Groom Traditional Outline
export const BrideGroomIllustration = ({ className = "" }: { className?: string }) => {
  return (
    <svg
      className={className}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {/* Groom */}
        <g opacity="1">
          {/* Head & Turban */}
          <circle cx="70" cy="60" r="12" />
          <path d="M58 54 Q70 48 82 54 L82 58 L58 58 Z" fill="currentColor" fillOpacity="0.1" />
          {/* Body - Sherwani */}
          <path d="M70 72 L65 95 L65 120 M70 72 L75 95 L75 120" />
          <path d="M60 80 L65 80 L65 110 M80 80 L75 80 L75 110" />
          <path d="M65 85 L75 85 M65 95 L75 95" strokeWidth="0.8" />
          {/* Arms */}
          <path d="M60 80 L55 95 L55 105" />
          <path d="M80 80 L90 90 L95 95" />
        </g>
        
        {/* Bride */}
        <g opacity="1">
          {/* Head with Jewelry */}
          <circle cx="130" cy="60" r="12" />
          {/* Maang Tikka */}
          <path d="M130 48 L130 54 M128 50 L132 50" strokeWidth="1" />
          {/* Dupatta/Veil */}
          <path d="M118 58 Q130 52 142 58 L142 75 Q130 70 118 75 Z" fill="currentColor" fillOpacity="0.05" />
          {/* Lehenga - Flared dress */}
          <path d="M130 72 L120 95 L115 120 M130 72 L140 95 L145 120" />
          <path d="M115 120 Q130 125 145 120" />
          {/* Decorative patterns on lehenga */}
          <path d="M122 85 L125 90 L128 85 M132 85 L135 90 L138 85" strokeWidth="0.8" />
          <path d="M120 100 Q130 105 140 100" strokeWidth="0.8" />
          {/* Arms with bangles */}
          <path d="M120 80 L115 95 L115 105" />
          <path d="M140 80 L145 95 L145 105" />
          <circle cx="115" cy="105" r="2" strokeWidth="0.8" />
          <circle cx="145" cy="105" r="2" strokeWidth="0.8" />
        </g>
        
        {/* Heart between them */}
        <path d="M95 90 Q95 85 100 85 Q105 85 105 90 Q105 85 110 85 Q115 85 115 90 Q115 100 105 110 Q95 100 95 90" fill="currentColor" fillOpacity="0.08" />
      </g>
    </svg>
  );
};

// Mandap (Wedding Pavilion) Frame
export const MandapFrame = ({ className = "" }: { className?: string }) => {
  return (
    <svg
      className={className}
      viewBox="0 0 300 250"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity="1">
        {/* Pillars */}
        <rect x="30" y="80" width="12" height="140" />
        <rect x="258" y="80" width="12" height="140" />
        
        {/* Decorative pillar tops */}
        <path d="M24 80 L48 80 L42 70 L36 75 L30 70 Z" fill="currentColor" fillOpacity="0.3" />
        <path d="M252 80 L276 80 L270 70 L264 75 L258 70 Z" fill="currentColor" fillOpacity="0.3" />
        
        {/* Top canopy */}
        <path d="M20 80 Q150 60 280 80" />
        <path d="M30 75 Q150 55 270 75" strokeWidth="1.5" />
        
        {/* Decorative tassels */}
        <g strokeWidth="1">
          <path d="M60 80 L60 90 M60 90 L58 95 L60 95 L62 95 Z" />
          <path d="M100 75 L100 85 M100 85 L98 90 L100 90 L102 90 Z" />
          <path d="M150 70 L150 80 M150 80 L148 85 L150 85 L152 85 Z" />
          <path d="M200 75 L200 85 M200 85 L198 90 L200 90 L202 90 Z" />
          <path d="M240 80 L240 90 M240 90 L238 95 L240 95 L242 95 Z" />
        </g>
        
        {/* Floral decorations on top */}
        <g strokeWidth="1.2">
          <circle cx="150" cy="50" r="8" />
          <path d="M145 45 L150 50 L155 45 M145 55 L150 50 L155 55" />
          <circle cx="80" cy="65" r="5" />
          <circle cx="220" cy="65" r="5" />
        </g>
        
        {/* Base platform */}
        <path d="M20 220 L280 220 L275 230 L25 230 Z" fill="currentColor" fillOpacity="0.1" />
      </g>
    </svg>
  );
};

// Floral Border Decoration - Simple Vine Only
export const FloralBorder = ({ className = "" }: { className?: string }) => {
  return (
    <svg
      className={className}
      viewBox="0 0 400 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="1">
        {/* Simple connecting vine without circles */}
        <path d="M0 50 Q50 45 100 50 Q150 55 200 50 Q250 45 300 50 Q350 55 400 50" />
        
        {/* Small decorative leaves */}
        <path d="M80 45 Q80 40 85 42 Q90 44 85 48" strokeWidth="1" />
        <path d="M180 45 Q180 40 185 42 Q190 44 185 48" strokeWidth="1" />
        <path d="M280 45 Q280 40 285 42 Q290 44 285 48" strokeWidth="1" />
        
        {/* Simple flower motifs - no overlapping circles */}
        <path d="M100 50 L95 45 L100 40 L105 45 Z" strokeWidth="1" opacity="0.6" />
        <path d="M200 50 L195 45 L200 40 L205 45 Z" strokeWidth="1" opacity="0.6" />
        <path d="M300 50 L295 45 L300 40 L305 45 Z" strokeWidth="1" opacity="0.6" />
      </g>
    </svg>
  );
};

// Diya (Oil Lamp) Illustration
export const DiyaIllustration = ({ className = "" }: { className?: string }) => {
  return (
    <svg
      className={className}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" opacity="0.12">
        {/* Flame */}
        <path d="M40 20 Q35 30 40 40 Q45 30 40 20" strokeWidth="1.5" fill="currentColor" fillOpacity="0.1" />
        <path d="M40 25 Q37 30 40 35 Q43 30 40 25" strokeWidth="1" />
        
        {/* Diya bowl */}
        <ellipse cx="40" cy="50" rx="18" ry="6" strokeWidth="2" />
        <path d="M22 50 Q22 55 40 58 Q58 55 58 50" strokeWidth="1.5" fill="currentColor" fillOpacity="0.05" />
        
        {/* Diya spout */}
        <path d="M58 50 Q62 50 64 52 Q64 54 62 54 L58 52" strokeWidth="1.5" />
        
        {/* Decorative dots on bowl */}
        <circle cx="30" cy="50" r="1" fill="currentColor" />
        <circle cx="40" cy="50" r="1" fill="currentColor" />
        <circle cx="50" cy="50" r="1" fill="currentColor" />
        
        {/* Base */}
        <ellipse cx="40" cy="58" rx="12" ry="4" strokeWidth="1.5" />
      </g>
    </svg>
  );
};

// Kalash (Holy Pot) with Coconut
export const KalashIllustration = ({ className = "" }: { className?: string }) => {
  return (
    <svg
      className={className}
      viewBox="0 0 80 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" opacity="1">
        {/* Coconut on top */}
        <circle cx="40" cy="25" r="8" strokeWidth="1.5" />
        <path d="M35 25 L45 25 M37 22 L43 28 M37 28 L43 22" strokeWidth="0.8" />
        
        {/* Mango leaves */}
        <path d="M32 33 Q28 30 26 33 M40 30 Q40 26 40 30 M48 33 Q52 30 54 33" strokeWidth="1.2" />
        <path d="M30 35 Q26 32 24 35 M36 32 Q36 28 36 32 M44 32 Q44 28 44 32 M50 35 Q54 32 56 35" strokeWidth="1.2" />
        
        {/* Pot neck */}
        <path d="M35 35 L35 45 M45 35 L45 45" strokeWidth="1.5" />
        <path d="M35 35 Q40 33 45 35" strokeWidth="1.5" />
        
        {/* Main pot body */}
        <path d="M35 45 Q32 60 35 75 M45 45 Q48 60 45 75" strokeWidth="2" />
        <path d="M35 75 Q40 77 45 75" strokeWidth="2" />
        
        {/* Decorative patterns on pot */}
        <circle cx="40" cy="52" r="2" strokeWidth="0.8" />
        <path d="M36 58 Q40 60 44 58" strokeWidth="0.8" />
        <path d="M36 65 L38 67 L40 65 L42 67 L44 65" strokeWidth="0.8" />
        
        {/* Base */}
        <ellipse cx="40" cy="80" rx="12" ry="4" strokeWidth="1.5" />
      </g>
    </svg>
  );
};

