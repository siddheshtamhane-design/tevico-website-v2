import { B1, B2, Card, NAVY, Shield, Svg, T1, T2, T3, T4, Tick, W } from "./CaseArt";

/*
 * Blog thumbnails, one per category, in the same solid, matte 2D style as the case-study scenes.
 */

/** Cost: a stack of coins and spend stepping down. */
export function BlogCostArt() {
  return (
    <Svg>
      {/* coin stack */}
      {[0, 1, 2, 3].map((k) => (
        <g key={k} transform={`translate(92 ${132 - k * 16})`}>
          <ellipse rx="40" ry="12" fill={T4} transform="translate(0 6)" />
          <rect x="-40" y="-6" width="80" height="12" fill={T4} />
          <ellipse rx="40" ry="12" cy="-6" fill={k === 3 ? T2 : T3} />
        </g>
      ))}
      <text x="92" y="76" textAnchor="middle" fontSize="16" fontWeight="800" fill={T4}>
        $
      </text>
      {/* spend chart */}
      <Card x={160} y={34} w={130} h={112} />
      {[70, 58, 46, 30].map((h, i) => (
        <rect key={i} x={176 + i * 26} y={128 - h} width="18" height={h} fill={i === 3 ? B2 : T3} />
      ))}
      <rect x={170} y={128} width={110} height={3} fill={T2} />
      <path d="M180 48 L270 92" stroke={NAVY} strokeWidth="4" strokeLinecap="round" />
      <path d="M260 94 L272 93 L268 82" fill="none" stroke={NAVY} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

/** Security: a shield with radar sweep over a set of resources, one flagged. */
export function BlogSecurityArt() {
  return (
    <Svg>
      <g transform="translate(110 92)">
        <circle r="62" fill={T1} />
        <circle r="44" fill="none" stroke={T2} strokeWidth="3" />
        <circle r="24" fill="none" stroke={T2} strokeWidth="3" />
        <path d="M0 0 L0 -62 A62 62 0 0 1 54 -30 Z" fill={T3} opacity="0.55" />
        <circle cx="30" cy="-34" r="6" fill={B2} />
        <circle cx="-34" cy="20" r="5" fill={T4} />
        <circle cx="18" cy="36" r="5" fill={T4} />
      </g>
      <Shield x={110} y={92} s={0.9} />
      {/* findings list */}
      <Card x={196} y={40} w={100} h={100} />
      {[58, 82, 106].map((y, i) => (
        <g key={y}>
          <Tick x={212} y={y} c={i === 0 ? B2 : T3} />
          <rect x={226} y={y - 4} width={i === 0 ? 56 : 46} height={8} fill={i === 0 ? B1 : T1} />
        </g>
      ))}
      <rect x={206} y={124} width={80} height={8} fill={T3} />
    </Svg>
  );
}

/** Operations: gears turning a server rack, with uptime holding steady. */
export function BlogOpsArt() {
  const gear = (r: number) =>
    Array.from({ length: 8 }, (_, k) => {
      const a = (k / 8) * Math.PI * 2;
      return `M${+(Math.cos(a) * r).toFixed(2)} ${+(Math.sin(a) * r).toFixed(2)} L${+(Math.cos(a) * (r + 9)).toFixed(2)} ${+(Math.sin(a) * (r + 9)).toFixed(2)}`;
    }).join(" ");
  return (
    <Svg>
      {/* server rack */}
      <Card x={44} y={30} w={96} h={124} fill={NAVY} under={T4} />
      {[44, 78, 112].map((y, i) => (
        <g key={y}>
          <rect x={54} y={y} width={76} height={26} fill={T4} />
          <circle cx={64} cy={y + 13} r="4" fill={i === 1 ? B2 : T3} />
          <rect x={74} y={y + 10} width={46} height={6} fill={T2} />
        </g>
      ))}
      {/* gears */}
      <g transform="translate(196 74)">
        <path d={gear(26)} stroke={T4} strokeWidth="12" strokeLinecap="round" transform="translate(0 4)" />
        <circle r="28" fill={T4} transform="translate(0 4)" />
        <path d={gear(26)} stroke={T3} strokeWidth="12" strokeLinecap="round" />
        <circle r="28" fill={T3} />
        <circle r="10" fill={W} />
      </g>
      <g transform="translate(252 118)">
        <path d={gear(16)} stroke={NAVY} strokeWidth="9" strokeLinecap="round" transform="translate(0 3)" />
        <circle r="18" fill={NAVY} transform="translate(0 3)" />
        <path d={gear(16)} stroke={B2} strokeWidth="9" strokeLinecap="round" />
        <circle r="18" fill={B2} />
        <circle r="6" fill={W} />
      </g>
      {/* uptime */}
      <rect x={168} y={140} width={66} height={22} fill={W} />
      <text x={201} y={155} textAnchor="middle" fontSize="11" fontWeight="800" fill={T4}>
        99.9%
      </text>
    </Svg>
  );
}

/** Product: the Tevico app with a new feature released. */
export function BlogProductArt() {
  return (
    <Svg>
      <Card x={40} y={26} w={220} h={128} />
      <rect x={40} y={26} width={220} height={18} fill={T1} />
      {[50, 60, 70].map((x) => (
        <circle key={x} cx={x} cy={35} r="3" fill={T3} />
      ))}
      <rect x={40} y={44} width={44} height={110} fill={T1} />
      {[56, 72, 88, 104].map((y, i) => (
        <rect key={y} x={50} y={y} width={24} height={7} fill={i === 1 ? T3 : T2} />
      ))}
      <rect x={96} y={56} width={70} height={10} fill={NAVY} />
      <rect x={96} y={74} width={150} height={34} fill={T1} />
      <path d="M102 100 L124 88 L142 94 L166 80 L190 86 L214 78 L238 82" fill="none" stroke={T4} strokeWidth="3" strokeLinejoin="round" />
      <rect x={96} y={116} width={70} height={26} fill={T3} />
      <rect x={174} y={116} width={72} height={26} fill={B1} />
      {/* NEW tag */}
      <g transform="translate(262 52) rotate(8)">
        <rect x="-26" y="-12" width="52" height="24" fill={NAVY} transform="translate(0 4)" />
        <rect x="-26" y="-12" width="52" height="24" fill={B2} />
        <text y="5" textAnchor="middle" fontSize="11" fontWeight="800" fill={W}>
          NEW
        </text>
      </g>
      <path d="M280 104 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4 z" fill={T3} />
    </Svg>
  );
}

/** Featured: an open article with a chart and key takeaways. */
export function BlogFeaturedArt() {
  return (
    <Svg>
      {/* open book */}
      <path d="M50 40 H156 V150 H50 Z" fill={T2} transform="translate(0 5)" />
      <path d="M164 40 H270 V150 H164 Z" fill={T2} transform="translate(0 5)" />
      <rect x={50} y={40} width={106} height={110} fill={W} />
      <rect x={164} y={40} width={106} height={110} fill={W} />
      <rect x={156} y={40} width={8} height={115} fill={T4} />
      <rect x={64} y={54} width={70} height={10} fill={NAVY} />
      {[74, 86, 98, 110, 122].map((y, i) => (
        <rect key={y} x={64} y={y} width={i % 2 ? 62 : 78} height={6} fill={T1} />
      ))}
      {[46, 62, 34, 72].map((h, i) => (
        <rect key={i} x={180 + i * 18} y={108 - h} width="12" height={h} fill={i === 3 ? B2 : T3} />
      ))}
      <rect x={176} y={108} width={78} height={3} fill={T2} />
      <Tick x={186} y={128} />
      <rect x={198} y={124} width={56} height={7} fill={T1} />
    </Svg>
  );
}
