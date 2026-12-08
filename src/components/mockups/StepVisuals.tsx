import type { CSSProperties, ReactNode } from "react";
import {
  Activity,
  Check,
  CircleDollarSign,
  ClipboardCheck,
  Clock,
  Database,
  FileText,
  HardDrive,
  Lock,
  Server,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

/*
 * Illustrations for the three "How it works" steps (homepage): flat 2D — solid Tevico teal shapes with a
 * touch of Comprinno blue, thin outlines, no glows or shadows, almost no gradients. Each is one SVG
 * (360 × 300). Motion: .tv-sv-* / .tv-hs-* in globals.css.
 */
const TEAL = "#4CCBBF";
const DEEP = "#0F8076";
const BLUE = "#0088F8";
const INK = "#0B1F26";

/** A flat card (thin teal border, no raised edge) that floats gently, each step slightly out of step. */
function Stage({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <div className="relative">
      <div
        className="tv-float-soft relative h-[300px] overflow-hidden border border-primary-20 bg-[#F7FBFB]"
        style={{ animationDelay: `${delay}s` }}
      >
        <svg viewBox="0 0 360 300" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden>
          {children}
        </svg>
      </div>
    </div>
  );
}

/* --- shared pieces --- */
const FLAT: Record<string, string> = { "sv-orb": TEAL, "sv-orbBlue": BLUE, "sv-orbSoft": "#DBF4F2" };
function Orb({ cx, cy, r, Icon, fill = "sv-orb", ic = "#FFFFFF", className, style }: { cx: number; cy: number; r: number; Icon?: LucideIcon; fill?: string; ic?: string; className?: string; style?: CSSProperties }) {
  const s = r * 0.95;
  const soft = fill === "sv-orbSoft";
  return (
    <g className={className} style={style}>
      <circle cx={cx} cy={cy} r={r} fill={FLAT[fill] ?? TEAL} stroke={soft ? "#A5E4DE" : "none"} strokeWidth={soft ? 2 : 0} />
      {Icon && <Icon x={cx - s / 2} y={cy - s / 2} size={s} color={ic} strokeWidth={1.8} />}
    </g>
  );
}

function TevicoTile({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g>
      <rect x={x} y={y} width={s} height={s} rx={s * 0.22} fill={TEAL} />
      <text x={x + s / 2} y={y + s * 0.7} textAnchor="middle" fontSize={s * 0.56} fontWeight={800} fill="#FFFFFF">
        t
      </text>
    </g>
  );
}

const Tick = ({ cx, cy, r = 8, delay = 0 }: { cx: number; cy: number; r?: number; delay?: number }) => (
  <g className="tv-sv-tick" style={{ animationDelay: `${delay}s` }}>
    <circle cx={cx} cy={cy} r={r} fill={TEAL} stroke="#FFFFFF" strokeWidth={1.5} />
    <Check x={cx - r * 0.6} y={cy - r * 0.6} size={r * 1.2} color="#FFFFFF" strokeWidth={3.5} />
  </g>
);

const Beam = ({ d, w = 2.5 }: { d: string; w?: number }) => (
  <g fill="none" strokeLinecap="round">
    <path d={d} stroke="#A5E4DE" strokeWidth={w} />
    <path d={d} stroke={TEAL} strokeWidth={w} strokeDasharray="5 10" className="tv-sv-flow" />
  </g>
);

/** a label under (or beside) a shape: one size and weight everywhere */
const Label = ({ x, y, children, anchor = "middle" }: { x: number; y: number; children: ReactNode; anchor?: "start" | "middle" | "end" }) => (
  <text x={x} y={y} textAnchor={anchor} fontSize={11.5} fontWeight={700} fill={INK}>
    {children}
  </text>
);

/** a small white tag with a label, so it reads cleanly over lines and rings */
const Tag = ({ cx, cy, text, w }: { cx: number; cy: number; text: string; w: number }) => (
  <g>
    <rect x={cx - w / 2} y={cy - 11} width={w} height={22} rx={11} fill="#FFFFFF" stroke="#A5E4DE" strokeWidth={1.2} />
    <text x={cx} y={cy + 4} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={INK}>
      {text}
    </text>
  </g>
);

/* 01 — You connect your cloud: your cloud (and what runs in it) → read-only bridge → Tevico, in minutes */
export function ConnectVisual() {
  return (
    <Stage>
      {/* your cloud, with its services hanging below */}
      <g className="tv-a-bob">
        <g fill="#CDEFEA">
          <rect x={42} y={108} width={96} height={36} rx={18} />
          <circle cx={68} cy={110} r={24} />
          <circle cx={98} cy={96} r={32} />
          <circle cx={124} cy={116} r={20} />
        </g>
      </g>
      {[
        { x: 56, I: Server },
        { x: 90, I: Database },
        { x: 124, I: HardDrive },
      ].map(({ x, I }, i) => (
        <g key={x}>
          <line x1={x} y1={146} x2={x} y2={162} stroke="#A5E4DE" strokeWidth={1.5} strokeDasharray="2 3" />
          <Orb cx={x} cy={176} r={13} Icon={I} fill={i === 1 ? "sv-orbBlue" : "sv-orb"} className="tv-hs-pop" style={{ animationDelay: `${0.2 + i * 0.15}s` }} />
        </g>
      ))}
      <Label x={90} y={214}>Your cloud</Label>

      {/* the read-only bridge */}
      <Beam d="M146 118 Q206 52 262 118" />
      <Orb cx={204} cy={84} r={17} Icon={Lock} fill="sv-orbBlue" />
      <Tag cx={204} cy={124} text="Read-only" w={78} />

      {/* Tevico */}
      <g className="tv-a-bob" style={{ animationDelay: "-2s" }}>
        <TevicoTile x={258} y={126} s={62} />
        <Tick cx={318} cy={128} r={9} delay={1.2} />
      </g>
      <Label x={289} y={214}>Tevico</Label>

      {/* in minutes */}
      <g>
        <rect x={105} y={244} width={150} height={26} rx={13} fill="#FFFFFF" stroke="#A5E4DE" strokeWidth={1.2} />
        <Clock x={117} y={250} size={14} color={DEEP} strokeWidth={2} />
        <text x={137} y={261} fontSize={10.5} fontWeight={700} fill={INK}>Connected in ~5 min</text>
      </g>
    </Stage>
  );
}

/* 02 — Tevico takes over: the hub runs checks across cost, security, reliability and compliance */
const C = { x: 180, y: 140 };
const R = 92;
const AREAS: { Icon: LucideIcon; x: number; y: number; label: string; tx: number; ty: number; w: number }[] = [
  { Icon: CircleDollarSign, x: C.x, y: C.y - R, label: "Cost", tx: C.x + 58, ty: C.y - R, w: 50 },
  { Icon: ShieldCheck, x: C.x + R, y: C.y, label: "Security", tx: C.x + R, ty: C.y + 58, w: 70 },
  { Icon: Activity, x: C.x, y: C.y + R, label: "Reliability", tx: C.x + 70, ty: C.y + R, w: 82 },
  { Icon: ClipboardCheck, x: C.x - R, y: C.y, label: "Compliance", tx: C.x - R, ty: C.y + 58, w: 86 },
];

export function TakeOverVisual() {
  return (
    <Stage delay={-2.6}>
      <circle cx={C.x} cy={C.y} r={R} fill="none" stroke="#A5E4DE" strokeWidth={1.5} />
      <circle cx={C.x} cy={C.y} r={62} fill="#EAF8F6" stroke={TEAL} strokeOpacity={0.5} strokeWidth={1.5} strokeDasharray="3 7" />
      {/* checks travelling round the ring */}
      <g className="tv-sv-sweep" style={{ transformBox: "view-box", transformOrigin: `${C.x}px ${C.y}px`, animationDuration: "14s" }}>
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
          return <circle key={i} cx={+(C.x + Math.cos(a) * R).toFixed(2)} cy={+(C.y + Math.sin(a) * R).toFixed(2)} r={i % 2 ? 2 : 3} fill={i % 3 ? TEAL : BLUE} />;
        })}
      </g>
      <TevicoTile x={C.x - 28} y={C.y - 40} s={56} />
      <Tag cx={C.x} cy={C.y + 34} text="250+ checks" w={88} />
      {AREAS.map(({ Icon, x, y, label, tx, ty, w }, i) => (
        <g key={label}>
          <Orb cx={x} cy={y} r={20} Icon={Icon} fill={i === 1 ? "sv-orbBlue" : "sv-orb"} className="tv-a-bob" style={{ animationDelay: `${-i * 1.2}s` }} />
          <Tick cx={x + 16} cy={y - 15} r={7} delay={0.4 + i * 0.6} />
          <Tag cx={tx} cy={ty} text={label} w={w} />
        </g>
      ))}
    </Stage>
  );
}

/* 03 — We manage it, around the clock: a live view where issues turn fixed, a 24×7 clock, and the report */
export function FixVisual() {
  const area = "M44 124 C70 116 84 96 104 102 S140 82 160 90 S196 74 212 78 L212 136 L44 136 Z";
  const line = "M44 124 C70 116 84 96 104 102 S140 82 160 90 S196 74 212 78";
  return (
    <Stage delay={-5.2}>
      {/* the live panel */}
      <rect x={30} y={40} width={196} height={220} rx={14} fill="#FFFFFF" stroke="#A5E4DE" strokeWidth={1.5} />
      <circle cx={48} cy={62} r={3.5} fill={TEAL} className="tv-live" />
      <text x={58} y={66} fontSize={11} fontWeight={700} fill={DEEP}>Live · this week</text>
      <path d={area} fill={TEAL} opacity={0.15} />
      <path d={line} fill="none" stroke={TEAL} strokeWidth={2.5} strokeLinecap="round" pathLength={1} className="tv-hs-draw" />
      <circle cx={212} cy={78} r={4} fill={BLUE} />
      {["Idle volume removed", "Public bucket closed", "Old key rotated"].map((t, i) => {
        const y = 164 + i * 30;
        return (
          <g key={t}>
            <rect x={42} y={y - 12} width={172} height={24} rx={12} fill="#F1FAF8" />
            <g className="tv-sv-open" style={{ animationDelay: `${i * 0.8}s` }}>
              <circle cx={56} cy={y} r={6} fill={BLUE} />
            </g>
            <g className="tv-sv-fixed" style={{ animationDelay: `${i * 0.8}s` }}>
              <circle cx={56} cy={y} r={7} fill={TEAL} />
              <Check x={51.5} y={y - 4.5} size={9} color="#FFFFFF" strokeWidth={3.5} />
            </g>
            <text x={70} y={y + 4} fontSize={10.5} fontWeight={600} fill={INK}>{t}</text>
          </g>
        );
      })}

      {/* the 24×7 clock */}
      <Orb cx={292} cy={86} r={30} fill="sv-orbSoft" />
      <line x1={292} y1={86} x2={292} y2={72} stroke={DEEP} strokeWidth={2.5} strokeLinecap="round" />
      <g className="tv-sv-spin" style={{ transformBox: "view-box", transformOrigin: "292px 86px", animationDuration: "6s" }}>
        <line x1={292} y1={86} x2={306} y2={86} stroke={BLUE} strokeWidth={2} strokeLinecap="round" />
      </g>
      <circle cx={292} cy={86} r={3} fill={DEEP} />
      <Label x={292} y={136}>24×7</Label>

      {/* the report */}
      <g className="tv-a-bob" style={{ animationDelay: "-1.5s" }}>
        <rect x={264} y={160} width={56} height={70} rx={10} fill="#FFFFFF" stroke="#A5E4DE" strokeWidth={1.5} />
        <FileText x={274} y={170} size={16} color={DEEP} strokeWidth={1.8} />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={274} y={194 + i * 10} width={[34, 26, 30][i]} height={4} rx={2} fill={i === 0 ? TEAL : "#BFE9E3"} />
        ))}
        <Tick cx={318} cy={162} r={8} delay={1.6} />
      </g>
      <Label x={292} y={252}>Monthly report</Label>
    </Stage>
  );
}
