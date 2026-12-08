/*
 * A single 3D object: three linked hexagon tiles with real thickness, in a Comprinno-blue → Tevico-teal
 * gradient. It soars through its space (hero + customers, down to "Your CloudOps Simplified") on every axis — drifting across,
 * rising and dipping, coming towards the viewer and receding — while it slowly tumbles. Pure CSS 3D:
 * the thickness is a stack of slices along Z (darker toward the back), the face sits on top.
 */
const R = 26;
const W = Math.sqrt(3) * R;
const hex = (cx: number, cy: number, r: number) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i - Math.PI / 2;
    return `${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`;
  }).join(" ");
const CENTRES = [
  [R + 2, R + 2],
  [R + 2 + W, R + 2],
  [R + 2 + W / 2, R + 2 + 1.5 * R],
];
const VB_W = 2 * W + 4;
const VB_H = 3.5 * R + 4;
const SLICES = 20; // thickness = SLICES × 0.8 px (fine slices so the edge looks solid side-on)

function Triplet({ fill, opacity = 1 }: { fill: string; opacity?: number }) {
  return (
    <svg viewBox={`0 0 ${VB_W} ${VB_H}`} className="absolute inset-0 h-full w-full" style={{ opacity }}>
      {CENTRES.map(([cx, cy], k) => (
        <polygon key={k} points={hex(cx, cy, R - 1.2)} fill={fill} />
      ))}
    </svg>
  );
}

/** wide: fill the parent (absolute) and fly across all of it; otherwise a band 11–13rem tall. */
export function HexFlyer({ wide = false }: { wide?: boolean }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none ${wide ? "absolute inset-0" : "relative mx-auto h-44 w-full sm:h-52"}`}
    >
      <div className={`absolute left-1/2 top-1/2 -ml-[67px] -mt-[57px] h-[114px] w-[134px] scale-75 [perspective:1100px] sm:scale-100`}>
        {/* perspective sits on the flyer's direct parent — it only applies to direct children */}
        <div className={`${wide ? "tv-fly-wide" : "tv-fly"} h-full w-full [transform-style:preserve-3d]`}>
          <svg width="0" height="0" className="absolute">
            <defs>
              <linearGradient id="tvFlyFace" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#2D9BF5" />
                <stop offset="1" stopColor="#4CCBBF" />
              </linearGradient>
              <linearGradient id="tvFlySide" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#1C6FC0" />
                <stop offset="1" stopColor="#1E9E92" />
              </linearGradient>
            </defs>
          </svg>
          {/* the thickness: slices stacked back along Z */}
          {Array.from({ length: SLICES }, (_, i) => (
            <div key={i} className="absolute inset-0" style={{ transform: `translateZ(${-(i + 1) * 0.8}px)` }}>
              <Triplet fill="url(#tvFlySide)" opacity={0.9} />
            </div>
          ))}
          {/* the back face and the front face */}
          <div className="absolute inset-0" style={{ transform: `translateZ(${-(SLICES + 1) * 0.8}px)` }}>
            <Triplet fill="url(#tvFlySide)" />
          </div>
          <div className="absolute inset-0" style={{ transform: "translateZ(0)" }}>
            <Triplet fill="url(#tvFlyFace)" />
          </div>
        </div>
      </div>
    </div>
  );
}
