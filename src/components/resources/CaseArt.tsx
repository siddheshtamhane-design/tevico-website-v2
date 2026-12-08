/*
 * Case-study thumbnails: small 2D scenes, solid and matte (flat fills, a darker offset underneath for weight, no
 * gloss), each showing what its story is about. Tevico teals with Comprinno blue accents. viewBox 320 × 180.
 */

export const T1 = "#DBF4F2"; // pale teal
export const T2 = "#A9E7DF";
export const T3 = "#4CCBBF"; // Tevico teal
export const T4 = "#0F8076"; // deep teal
export const NAVY = "#024C66";
export const B1 = "#CFE6FB";
export const B2 = "#0088F8"; // Comprinno blue
export const W = "#FFFFFF";

export function Svg({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 320 180" className="relative h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden>
      {children}
    </svg>
  );
}

/** A solid shield with a tick, its darker offset underneath. */
export function Shield({ x, y, s = 1, fill = T3, under = T4 }: { x: number; y: number; s?: number; fill?: string; under?: string }) {
  const d = "M0 -26 L22 -18 V2 C22 16 12 26 0 32 C-12 26 -22 16 -22 2 V-18 Z";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={d} fill={under} transform="translate(0 5)" />
      <path d={d} fill={fill} />
      <path d="M-9 2 L-2 9 L11 -5" fill="none" stroke={W} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

/** A small solid card with an offset base. */
export function Card({ x, y, w, h, fill = W, under = T2 }: { x: number; y: number; w: number; h: number; fill?: string; under?: string }) {
  return (
    <>
      <rect x={x} y={y + 5} width={w} height={h} fill={under} />
      <rect x={x} y={y} width={w} height={h} fill={fill} />
    </>
  );
}

export const Tick = ({ x, y, c = T3 }: { x: number; y: number; c?: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r="7" fill={c} />
    <path d="M-3 0 L-1 2.5 L3.5 -2.5" fill="none" stroke={W} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

/** Featured: compliance readiness — a certificate stamped ISO 27001 and SOC 2, with its checklist. */
export function ComplianceArt() {
  return (
    <Svg>
      <Card x={86} y={26} w={124} h={130} />
      <rect x={86} y={26} width={124} height={22} fill={T4} />
      <rect x={98} y={33} width={60} height={8} fill={T2} />
      {[62, 82, 102, 122].map((y, i) => (
        <g key={y}>
          <Tick x={102} y={y} c={i === 3 ? B2 : T3} />
          <rect x={116} y={y - 4} width={i % 2 ? 58 : 74} height={8} fill={T1} />
        </g>
      ))}
      {/* stamps */}
      <g transform="translate(222 64)">
        <circle r="30" fill={NAVY} transform="translate(0 5)" />
        <circle r="30" fill={T3} />
        <circle r="23" fill="none" stroke={W} strokeWidth="2" strokeDasharray="3 3" />
        <text y="-2" textAnchor="middle" fontSize="11" fontWeight="800" fill={W}>
          ISO
        </text>
        <text y="11" textAnchor="middle" fontSize="9" fontWeight="700" fill={W}>
          27001
        </text>
      </g>
      <g transform="translate(246 128)">
        <circle r="24" fill={NAVY} transform="translate(0 4)" />
        <circle r="24" fill={B2} />
        <text y="-1" textAnchor="middle" fontSize="10" fontWeight="800" fill={W}>
          SOC 2
        </text>
        <text y="11" textAnchor="middle" fontSize="7.5" fontWeight="700" fill={B1}>
          READY
        </text>
      </g>
      <Shield x={64} y={116} s={0.9} />
    </Svg>
  );
}

/** AI telematics: a connected car streaming to a protected cloud, compliance checked. */
export function TelematicsArt() {
  return (
    <Svg>
      {/* road */}
      <rect x="20" y="140" width="190" height="8" fill={T2} />
      {[30, 70, 110, 150, 190].map((x) => (
        <rect key={x} x={x} y="143" width="22" height="2" fill={W} />
      ))}
      {/* car */}
      <g transform="translate(42 98)">
        <path d="M8 30 L22 8 H86 L104 30 Z" fill={T4} transform="translate(0 4)" />
        <path d="M8 30 L22 8 H86 L104 30 Z" fill={T3} />
        <rect x="0" y="30" width="116" height="16" fill={T4} />
        <rect x="30" y="13" width="22" height="13" fill={T1} />
        <rect x="58" y="13" width="22" height="13" fill={T1} />
        <circle cx="26" cy="46" r="10" fill={NAVY} />
        <circle cx="26" cy="46" r="4" fill={T2} />
        <circle cx="92" cy="46" r="10" fill={NAVY} />
        <circle cx="92" cy="46" r="4" fill={T2} />
      </g>
      {/* signal */}
      {[14, 26, 38].map((r, i) => (
        <path key={r} d={`M${100 - r * 0.7} ${86 - r * 0.7} A${r} ${r} 0 0 1 ${100 + r * 0.7} ${86 - r * 0.7}`} fill="none" stroke={i === 2 ? B2 : T3} strokeWidth="5" strokeLinecap="round" />
      ))}
      <path d="M128 52 C160 30 190 30 214 44" fill="none" stroke={B1} strokeWidth="4" strokeDasharray="2 8" strokeLinecap="round" />
      {/* cloud with shield */}
      <g transform="translate(238 58)">
        <path d="M-44 22 H44 A20 20 0 0 0 40 -16 A30 30 0 0 0 -14 -22 A24 24 0 0 0 -44 22 Z" fill={T2} transform="translate(0 5)" />
        <path d="M-44 22 H44 A20 20 0 0 0 40 -16 A30 30 0 0 0 -14 -22 A24 24 0 0 0 -44 22 Z" fill={W} />
      </g>
      <Shield x={238} y={56} s={0.8} />
      <Card x={210} y={104} w={84} h={40} />
      <Tick x={224} y={116} />
      <rect x={236} y={112} width={46} height={7} fill={T1} />
      <Tick x={224} y={133} c={B2} />
      <rect x={236} y={129} width={36} height={7} fill={T1} />
    </Svg>
  );
}

/** Consumer electronics: a product (headphones) over a governed tree of accounts. */
export function ElectronicsArt() {
  return (
    <Svg>
      {/* headphones */}
      <g transform="translate(88 86)">
        <path d="M-44 10 A44 44 0 0 1 44 10" fill="none" stroke={T4} strokeWidth="12" transform="translate(0 4)" />
        <path d="M-44 10 A44 44 0 0 1 44 10" fill="none" stroke={T3} strokeWidth="12" />
        <rect x="-58" y="4" width="26" height="44" rx="4" fill={T4} />
        <rect x="-54" y="8" width="18" height="36" rx="3" fill={T2} />
        <rect x="32" y="4" width="26" height="44" rx="4" fill={T4} />
        <rect x="36" y="8" width="18" height="36" rx="3" fill={B2} />
      </g>
      {/* governance tree */}
      <path d="M232 52 V78 M190 78 H274 M190 78 V100 M232 78 V100 M274 78 V100" fill="none" stroke={T2} strokeWidth="4" />
      <Card x={208} y={26} w={48} h={28} fill={T4} under={NAVY} />
      <rect x={218} y={36} width={28} height={7} fill={T2} />
      {[190, 232, 274].map((x, i) => (
        <g key={x}>
          <Card x={x - 22} y={100} w={44} h={28} fill={i === 2 ? B1 : W} under={i === 2 ? B2 : T2} />
          <rect x={x - 14} y={109} width={28} height={6} fill={i === 2 ? B2 : T1} />
        </g>
      ))}
      <Shield x={232} y={158} s={0.55} />
    </Svg>
  );
}

/** Oral health platform: its app — cost and security on one dashboard. */
export function HealthPlatformArt() {
  return (
    <Svg>
      <Card x={40} y={24} w={240} h={132} />
      <rect x={40} y={24} width={240} height={18} fill={T1} />
      {[50, 60, 70].map((x) => (
        <circle key={x} cx={x} cy={33} r="3" fill={T3} />
      ))}
      {/* tooth mark */}
      <g transform="translate(84 92)">
        <circle r="30" fill={T3} />
        <path d="M-14 -12 C-14 -20 -4 -20 0 -15 C4 -20 14 -20 14 -12 C14 -2 10 4 8 16 C7 20 3 20 2 14 L0 6 L-2 14 C-3 20 -7 20 -8 16 C-10 4 -14 -2 -14 -12 Z" fill={W} />
      </g>
      {/* cost bars */}
      {[38, 30, 24, 16].map((h, i) => (
        <rect key={i} x={136 + i * 16} y={112 - h * 1.4} width={11} height={h * 1.4} fill={i === 3 ? B2 : T3} />
      ))}
      <rect x={130} y={114} width={70} height={3} fill={T2} />
      {/* security score */}
      <g transform="translate(244 92)">
        <circle r="24" fill="none" stroke={T1} strokeWidth="8" />
        <circle r="24" fill="none" stroke={T4} strokeWidth="8" pathLength="100" strokeDasharray="86 100" transform="rotate(-90)" />
        <text y="5" textAnchor="middle" fontSize="13" fontWeight="800" fill={NAVY}>
          86
        </text>
      </g>
      <rect x={130} y={128} width={130} height={8} fill={T1} />
      <rect x={130} y={128} width={86} height={8} fill={T3} />
    </Svg>
  );
}

/** Climate intelligence: a secured web app over the globe. */
export function ClimateArt() {
  return (
    <Svg>
      {/* globe */}
      <g transform="translate(108 96)">
        <circle r="56" fill={T4} transform="translate(0 5)" />
        <circle r="56" fill={T3} />
        <path d="M-30 -36 C-14 -30 -18 -14 -4 -10 C8 -6 4 10 14 16 C22 22 18 36 10 46 M24 -46 C30 -34 42 -30 50 -20" fill="none" stroke={T2} strokeWidth="9" strokeLinecap="round" />
        <ellipse rx="56" ry="18" fill="none" stroke={W} strokeWidth="2" opacity="0.6" />
      </g>
      {/* web app window */}
      <Card x={168} y={40} w={124} h={92} />
      <rect x={168} y={40} width={124} height={16} fill={NAVY} />
      <rect x={178} y={45} width={50} height={6} fill={T3} />
      <rect x={180} y={68} width={64} height={8} fill={T1} />
      <rect x={180} y={84} width={48} height={8} fill={T1} />
      <path d="M180 120 L198 108 L214 114 L234 98 L252 104" fill="none" stroke={B2} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
      {/* lock */}
      <g transform="translate(270 112)">
        <path d="M-9 -6 V-12 A9 9 0 0 1 9 -12 V-6" fill="none" stroke={NAVY} strokeWidth="5" />
        <rect x="-14" y="-6" width="28" height="24" fill={NAVY} transform="translate(0 3)" />
        <rect x="-14" y="-6" width="28" height="24" fill={B2} />
        <circle cy="5" r="3.5" fill={W} />
      </g>
      <Tick x={186} y={150} />
      <Tick x={204} y={150} />
      <Tick x={222} y={150} c={B2} />
    </Svg>
  );
}

/** AI healthcare cost efficiency: a heartbeat, and the monthly cost stepping down. */
export function HealthcareCostArt() {
  return (
    <Svg>
      <Card x={32} y={34} w={150} h={112} />
      <path d="M44 96 H78 L88 70 L100 124 L112 56 L124 108 L132 96 H170" fill="none" stroke={T3} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
      <g transform="translate(160 56)">
        <path d="M0 6 C-8 -4 -20 2 -14 12 L0 24 L14 12 C20 2 8 -4 0 6 Z" fill={B2} />
      </g>
      {/* cost bars stepping down */}
      {[86, 72, 58, 44].map((h, i) => (
        <g key={i}>
          <rect x={204 + i * 22} y={146 - h + 5} width={16} height={h} fill={i === 3 ? NAVY : T4} />
          <rect x={204 + i * 22} y={146 - h} width={16} height={h} fill={i === 3 ? B2 : T3} />
        </g>
      ))}
      <rect x={196} y={146} width={100} height={4} fill={T2} />
      <path d="M210 44 L286 84" stroke={NAVY} strokeWidth="4" strokeLinecap="round" />
      <path d="M276 86 L288 85 L284 74" fill="none" stroke={NAVY} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      {/* coin */}
      <g transform="translate(218 40)">
        <circle r="14" fill={T4} transform="translate(0 3)" />
        <circle r="14" fill={T2} />
        <text y="5" textAnchor="middle" fontSize="14" fontWeight="800" fill={T4}>
          $
        </text>
      </g>
    </Svg>
  );
}
