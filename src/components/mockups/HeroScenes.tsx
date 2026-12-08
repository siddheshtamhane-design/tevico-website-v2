/*
 * Hero visuals, drawn on canvas: soft, fluid, organic forms with a matte, diffused gradient (≈80% Tevico teal,
 * ≈20% Comprinno blue — no shine), no words — each picture tells its scene's title on its own. Every draw function takes
 * the time (seconds) so the forms breathe and wobble gently instead of sitting as rigid geometry.
 * Drawing area: 712 × 340.
 */
export const SCENE_W = 712;
export const SCENE_H = 340;

type G = CanvasRenderingContext2D;
export type HeroScene = { title: string; caption: string; draw: (g: G, t: number) => void };

const TEAL_LIGHT = "#A9E7DF";
const TEAL = "#4CCBBF";
const TEAL_DEEP = "#4FBFB5";
const BLUE = "#6AB4EC";
const TAU = Math.PI * 2;

/* ---------- matte fill: a wide, diffused gradient (teal → a touch of blue), no shine ---------- */
function soft(g: G, x: number, y: number, w: number, h: number, alpha = 1, angle = 0.6) {
  const dx = Math.cos(angle) * w, dy = Math.sin(angle) * h;
  const gr = g.createLinearGradient(x - dx * 0.15, y - dy * 0.15, x + dx * 1.1, y + dy * 1.1);
  gr.addColorStop(0, "#A9E7DF");
  gr.addColorStop(0.3, "#86DDD3");
  gr.addColorStop(0.6, "#62D0C4");
  gr.addColorStop(0.82, "#5BC3CF");
  gr.addColorStop(1, "#6AB4EC");
  g.save();
  g.globalAlpha *= alpha;
  g.fillStyle = gr;
  g.fill();
  g.restore();
}

/** an organic blob: an ellipse whose edge ripples slowly */
function blob(g: G, cx: number, cy: number, rx: number, ry: number, seed: number, t: number, amp = 0.05) {
  g.beginPath();
  for (let i = 0; i <= 72; i++) {
    const a = (i / 72) * TAU;
    const k = 1 + amp * (Math.sin(3 * a + seed + t * 0.9) + 0.6 * Math.sin(5 * a + seed * 1.7 - t * 0.7));
    const x = cx + Math.cos(a) * rx * k, y = cy + Math.sin(a) * ry * k;
    if (i) g.lineTo(x, y);
    else g.moveTo(x, y);
  }
  g.closePath();
}

function softBlob(g: G, cx: number, cy: number, rx: number, ry: number, seed: number, t: number, alpha = 1, amp = 0.05) {
  blob(g, cx, cy, rx, ry, seed, t, amp);
  soft(g, cx - rx, cy - ry, rx * 2, ry * 2, alpha);
}

/** a cloud: a few breathing lobes on a soft base */
function cloud(g: G, cx: number, cy: number, s: number, t: number, alpha = 1, seed = 0) {
  const lobes: [number, number, number][] = [[-0.48, 0.08, 0.42], [-0.05, -0.2, 0.56], [0.42, 0.06, 0.4]];
  g.beginPath();
  lobes.forEach(([x, y, r], i) => {
    const rr = r * s * (1 + 0.035 * Math.sin(t * 1.1 + i * 2 + seed));
    g.moveTo(cx + x * s + rr, cy + y * s);
    g.arc(cx + x * s, cy + y * s, rr, 0, TAU);
  });
  g.roundRect(cx - 0.85 * s, cy + 0.02 * s, 1.7 * s, 0.5 * s, 0.25 * s);
  soft(g, cx - 0.95 * s, cy - 0.8 * s, 1.9 * s, 1.35 * s, alpha);
}

/** a flowing tendril / ribbon between two points that sways */
function ribbon(g: G, x1: number, y1: number, x2: number, y2: number, bend: number, t: number, width: number, alpha = 0.8, seed = 0) {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  const nx = -(y2 - y1), ny = x2 - x1, len = Math.hypot(nx, ny) || 1;
  const b = bend + Math.sin(t * 1.2 + seed) * 10;
  const cx = mx + (nx / len) * b, cy = my + (ny / len) * b;
  const gr = g.createLinearGradient(x1, y1, x2, y2);
  gr.addColorStop(0, "#A9E7DF");
  gr.addColorStop(0.7, "#6FD4C8");
  gr.addColorStop(1, "#6AB4EC");
  g.save();
  g.globalAlpha *= alpha;
  g.strokeStyle = gr;
  g.lineWidth = width;
  g.lineCap = "round";
  g.beginPath();
  g.moveTo(x1, y1);
  g.quadraticCurveTo(cx, cy, x2, y2);
  g.stroke();
  g.restore();
  return { x1, y1, cx, cy, x2, y2 };
}
const qpt = (c: { x1: number; y1: number; cx: number; cy: number; x2: number; y2: number }, u: number) => [
  (1 - u) * (1 - u) * c.x1 + 2 * (1 - u) * u * c.cx + u * u * c.x2,
  (1 - u) * (1 - u) * c.y1 + 2 * (1 - u) * u * c.cy + u * u * c.y2,
];

/** small lights travelling along a ribbon (data flowing) */
function flow(g: G, c: ReturnType<typeof ribbon>, t: number, n = 3, speed = 0.35, r = 3) {
  g.save();
  g.fillStyle = "#FFFFFF";
  for (let i = 0; i < n; i++) {
    const u = (t * speed + i / n) % 1;
    const [x, y] = qpt(c, u);
    g.globalAlpha = 0.9 * Math.sin(Math.PI * u);
    g.beginPath();
    g.arc(x, y, r, 0, TAU);
    g.fill();
  }
  g.restore();
}

/** a crescent: the disc (x1, y1, r1) with the disc (x2, y2, r2) taken out of it, traced along both edges */
function crescent(g: G, x1: number, y1: number, r1: number, x2: number, y2: number, r2: number) {
  const dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy);
  const a = (r1 * r1 - r2 * r2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, r1 * r1 - a * a));
  const mx = x1 + (dx * a) / d, my = y1 + (dy * a) / d;
  const p1 = [mx + (h * dy) / d, my - (h * dx) / d], p2 = [mx - (h * dy) / d, my + (h * dx) / d];
  const ang = (cx: number, cy: number, p: number[]) => Math.atan2(p[1] - cy, p[0] - cx);
  g.beginPath();
  g.arc(x1, y1, r1, ang(x1, y1, p1), ang(x1, y1, p2), true); // outer edge, the long way round
  g.arc(x2, y2, r2, ang(x2, y2, p2), ang(x2, y2, p1), false); // inner edge, back inside the disc
  g.closePath();
}

/* ---------- white marks drawn on top of the soft forms ---------- */
function ink(g: G, width: number, fn: () => void, alpha = 0.95) {
  g.save();
  g.globalAlpha *= alpha;
  g.strokeStyle = "#FFFFFF";
  g.fillStyle = "#FFFFFF";
  g.lineWidth = width;
  g.lineCap = "round";
  g.lineJoin = "round";
  g.beginPath();
  fn();
  g.stroke();
  g.restore();
}
const check = (g: G, x: number, y: number, s: number) =>
  ink(g, s * 0.22, () => {
    g.moveTo(x - s * 0.45, y + s * 0.02);
    g.lineTo(x - s * 0.12, y + s * 0.32);
    g.lineTo(x + s * 0.48, y - s * 0.3);
  });
/** the Tevico "t" */
const tMark = (g: G, x: number, y: number, s: number) =>
  ink(g, s * 0.2, () => {
    g.moveTo(x - s * 0.12, y - s * 0.62);
    g.lineTo(x - s * 0.12, y + s * 0.22);
    g.quadraticCurveTo(x - s * 0.12, y + s * 0.55, x + s * 0.32, y + s * 0.55);
    g.moveTo(x - s * 0.42, y - s * 0.2);
    g.lineTo(x + s * 0.32, y - s * 0.2);
  });

/** a small soft orb with a white check — "done" */
function doneOrb(g: G, x: number, y: number, r: number, t: number, seed = 0) {
  softBlob(g, x, y, r, r, seed, t, 1, 0.03);
  check(g, x, y, r * 0.9);
}

/* ===================== the scenes ===================== */

/* 1 — Connect in minutes: your cloud → a read-only, locked bridge → Tevico */
function connect(g: G, t: number) {
  cloud(g, 175, 170, 120, t);
  // a few services hanging in the cloud
  [130, 175, 220].forEach((x, i) => softBlob(g, x, 252, 15, 15, i, t, 0.85, 0.04));
  const c = ribbon(g, 262, 180, 470, 180, -70, t, 12, 0.75);
  flow(g, c, t, 4, 0.4, 3.5);
  // the lock on the bridge
  softBlob(g, 366, 130, 30, 30, 2, t, 1, 0.03);
  ink(g, 5, () => {
    g.arc(366, 124, 9, Math.PI, 0);
    g.moveTo(375, 124);
    g.lineTo(375, 130);
    g.moveTo(357, 124);
    g.lineTo(357, 130);
  });
  g.save();
  g.fillStyle = "rgba(255,255,255,0.95)";
  g.beginPath();
  g.roundRect(353, 128, 26, 19, 5);
  g.fill();
  g.fillStyle = TEAL_DEEP;
  g.beginPath();
  g.arc(366, 136, 3, 0, TAU);
  g.fill();
  g.restore();
  // Tevico
  const s = 1 + 0.02 * Math.sin(t * 1.3);
  g.beginPath();
  g.roundRect(540 - 60 * s, 175 - 60 * s, 120 * s, 120 * s, 36 * s);
  soft(g, 480, 115, 120, 120);
  tMark(g, 540, 178, 70);
  doneOrb(g, 600, 118, 17, t, 4);
}

/* 2 — Autopilot · every account: one Tevico orb reaching every cloud */
const ACCOUNTS: [number, number][] = [[105, 72], [607, 72], [70, 172], [642, 172], [105, 272], [607, 272]];
function autopilot(g: G, t: number) {
  // the orbit it keeps
  g.save();
  g.strokeStyle = "rgba(76,203,191,0.35)";
  g.lineWidth = 2;
  blob(g, 356, 172, 128, 118, 1, t, 0.02);
  g.stroke();
  g.restore();
  ACCOUNTS.forEach(([x, y], i) => {
    const c = ribbon(g, 356, 172, x, y, i % 2 ? 26 : -26, t, 5, 0.55, i);
    flow(g, c, t + i * 0.3, 2, 0.45, 2.6);
  });
  ACCOUNTS.forEach(([x, y], i) => {
    cloud(g, x, y, 48, t, 0.95, i);
    doneOrb(g, x + 30, y - 22, 9, t, i);
  });
  softBlob(g, 356, 172, 64, 64, 0.5, t, 1, 0.035);
  tMark(g, 356, 176, 62);
}

/* 3 — Cloud cost, down: spend steps down, with a falling flow over it */
const SPEND = [214, 200, 204, 166, 138, 116, 98];
function cost(g: G, t: number) {
  SPEND.forEach((h0, i) => {
    const h = h0 * (1 + 0.015 * Math.sin(t * 1.4 + i));
    const x = 150 + i * 62, w = 40;
    g.beginPath();
    g.roundRect(x, 306 - h, w, h, 20);
    soft(g, x, 306 - h, w, h, i < 3 ? 0.42 : 1, 1.4);
  });
  // the falling trend, ending in a soft arrow
  const c = ribbon(g, 160, 64, 566, 184, -40, t, 8, 0.7);
  flow(g, c, t, 3, 0.4, 3);
  const [ex, ey] = qpt(c, 1), [px, py] = qpt(c, 0.94);
  const a = Math.atan2(ey - py, ex - px);
  g.save();
  g.translate(ex, ey);
  g.rotate(a);
  g.beginPath();
  g.moveTo(14, 0);
  g.quadraticCurveTo(-4, -16, -12, -16);
  g.quadraticCurveTo(-4, 0, -12, 16);
  g.quadraticCurveTo(-4, 16, 14, 0);
  soft(g, -14, -16, 30, 32);
  g.restore();
  // the saving, set aside
  softBlob(g, 640, 250, 34, 34, 3, t, 1, 0.04);
  ink(g, 5, () => {
    g.moveTo(640, 232);
    g.lineTo(640, 268);
    g.moveTo(628, 256);
    g.lineTo(640, 268);
    g.lineTo(652, 256);
  });
}

/* 4 — Security, scored: a shield, a score filling round it, and watchful orbs */
function security(g: G, t: number) {
  // score track + the score (82%)
  g.save();
  g.lineCap = "round";
  g.lineWidth = 12;
  g.strokeStyle = "rgba(219,244,242,1)";
  g.beginPath();
  g.arc(356, 172, 132, 0, TAU);
  g.stroke();
  const gr = g.createLinearGradient(224, 40, 488, 304);
  gr.addColorStop(0, TEAL_LIGHT);
  gr.addColorStop(0.8, TEAL);
  gr.addColorStop(1, BLUE);
  g.strokeStyle = gr;
  const fill = 0.82 * (0.94 + 0.06 * Math.sin(t * 0.8));
  g.beginPath();
  g.arc(356, 172, 132, -Math.PI / 2, -Math.PI / 2 + TAU * fill);
  g.stroke();
  g.restore();
  // the shield
  const s = 1 + 0.015 * Math.sin(t * 1.2);
  g.save();
  g.translate(356, 172);
  g.scale(s, s);
  g.beginPath();
  g.moveTo(0, -98);
  g.bezierCurveTo(30, -80, 58, -74, 82, -72);
  g.bezierCurveTo(84, 10, 60, 70, 0, 100);
  g.bezierCurveTo(-60, 70, -84, 10, -82, -72);
  g.bezierCurveTo(-58, -74, -30, -80, 0, -98);
  soft(g, -84, -98, 168, 198);
  check(g, 0, 2, 72);
  g.restore();
  // orbs it watches with
  [[148, 70], [564, 70], [140, 276], [572, 276]].forEach(([x, y], i) =>
    softBlob(g, x + Math.sin(t + i) * 4, y + Math.cos(t * 0.9 + i) * 4, 20, 20, i, t, 0.9, 0.05),
  );
}

/* 5 — Audit-ready, always: stacked reports, checked and approved, standards ticked */
function compliance(g: G, t: number) {
  const sheets: [number, number][] = [[-0.16, 0.45], [-0.06, 0.7], [0.05, 1]];
  sheets.forEach(([rot, a], i) => {
    g.save();
    g.translate(260 + i * 8, 176 + Math.sin(t + i) * 2);
    g.rotate(rot + Math.sin(t * 0.6 + i) * 0.01);
    g.beginPath();
    g.roundRect(-82, -110, 164, 220, 22);
    soft(g, -82, -110, 164, 220, a, 1.1);
    if (i === 2) {
      // lines of findings, each ticked
      [-62, -24, 14, 52].forEach((y, k) => {
        g.save();
        g.fillStyle = "rgba(255,255,255,0.9)";
        g.beginPath();
        g.roundRect(-30, y - 6, [78, 62, 70, 50][k], 12, 6);
        g.fill();
        g.beginPath();
        g.arc(-50, y, 10, 0, TAU);
        g.fill();
        g.restore();
        if (k < 3) {
          g.save();
          g.strokeStyle = TEAL_DEEP;
          g.lineWidth = 3;
          g.lineCap = "round";
          g.lineJoin = "round";
          g.beginPath();
          g.moveTo(-55, y);
          g.lineTo(-51, y + 4);
          g.lineTo(-44, y - 4);
          g.stroke();
          g.restore();
        }
      });
    }
    g.restore();
  });
  // the approval seal
  const p = 1 + 0.03 * Math.sin(t * 1.6);
  softBlob(g, 360, 250, 44 * p, 44 * p, 6, t, 1, 0.04);
  check(g, 360, 250, 40);
  // standards, each ticked
  for (let i = 0; i < 8; i++) {
    const x = 480 + (i % 2) * 96, y = 70 + Math.floor(i / 2) * 64;
    g.beginPath();
    g.roundRect(x, y, 80, 44, 22);
    soft(g, x, y, 80, 44, 0.9);
    check(g, x + 40, y + 22, 18);
  }
}

/* 6 — Incidents, handled 24×7: a pulse spikes at night, is caught, and settles fixed */
function incidents(g: G, t: number) {
  // night: a soft crescent moon
  g.save();
  crescent(g, 92, 70, 30, 106, 60, 26);
  soft(g, 62, 40, 60, 60, 0.9);
  g.restore();
  [[150, 40], [200, 62], [620, 52]].forEach(([x, y], i) => {
    g.save();
    g.globalAlpha *= 0.5 + 0.5 * Math.sin(t * 2 + i * 2);
    g.fillStyle = TEAL;
    g.beginPath();
    g.arc(x, y, 3, 0, TAU);
    g.fill();
    g.restore();
  });
  // the pulse
  const pts: [number, number][] = [[60, 170], [280, 170], [300, 112], [326, 226], [350, 136], [368, 170], [652, 170]];
  g.save();
  const gr = g.createLinearGradient(60, 0, 652, 0);
  gr.addColorStop(0, TEAL_LIGHT);
  gr.addColorStop(0.8, TEAL);
  gr.addColorStop(1, BLUE);
  g.strokeStyle = gr;
  g.lineWidth = 7;
  g.lineCap = "round";
  g.lineJoin = "round";
  g.beginPath();
  pts.forEach(([x, y], i) => {
    const yy = y + (i === 0 || i === pts.length - 1 ? Math.sin(t * 1.5 + i) * 4 : 0);
    if (i) g.lineTo(x, yy);
    else g.moveTo(x, yy);
  });
  g.stroke();
  g.restore();
  // caught: a ring closing round the spike
  const k = (t * 0.6) % 1;
  g.save();
  g.strokeStyle = BLUE;
  g.globalAlpha *= 0.5 * (1 - k);
  g.lineWidth = 3;
  g.beginPath();
  g.arc(316, 170, 30 + k * 40, 0, TAU);
  g.stroke();
  g.restore();
  // detect → alert → fix → resolved, growing calmer
  const c = ribbon(g, 150, 282, 560, 282, 0, t, 5, 0.5);
  flow(g, c, t, 3, 0.35, 2.6);
  [150, 287, 423, 560].forEach((x, i) => softBlob(g, x, 282, 18 + i * 4, 18 + i * 4, i, t, 0.6 + i * 0.13, 0.04));
  check(g, 560, 282, 26);
}

/* 7 — Fixes on autopilot: one action spark flows into each issue and closes it */
function fixes(g: G, t: number) {
  [90, 172, 254].forEach((y, i) => {
    const c = ribbon(g, 214, 172, 392, y, i === 1 ? 0 : i ? 30 : -30, t, 6, 0.6, i);
    flow(g, c, t + i * 0.4, 2, 0.5, 3);
  });
  softBlob(g, 186, 172, 72, 72, 1, t, 1, 0.035);
  // the lightning spark
  g.save();
  g.fillStyle = "rgba(255,255,255,0.95)";
  g.beginPath();
  g.moveTo(196, 122);
  g.lineTo(160, 180);
  g.lineTo(186, 180);
  g.lineTo(174, 224);
  g.lineTo(214, 160);
  g.lineTo(188, 160);
  g.closePath();
  g.fill();
  g.restore();
  // three issues, each filling, then ticked
  [90, 172, 254].forEach((y, i) => {
    const x = 392, w = 256, h = 52;
    g.beginPath();
    g.roundRect(x, y - h / 2, w, h, 26);
    soft(g, x, y - h / 2, w, h, 0.28);
    const p = Math.min(1, ((t * 0.5 + i * 0.25) % 1.3) / 1);
    g.beginPath();
    g.roundRect(x, y - h / 2, Math.max(h, w * p), h, 26);
    soft(g, x, y - h / 2, w, h, 1);
    check(g, x + 26, y, 22);
  });
}

export const HERO_SCENES: HeroScene[] = [
  { title: "Connect in minutes", caption: "Add one read-only role and Tevico links to your AWS accounts. No agents, no code changes.", draw: connect },
  { title: "Autopilot · every account", caption: "One Tevico watches all your accounts at once, checking cost, security, reliability and compliance.", draw: autopilot },
  { title: "Cloud cost, down", caption: "Tevico finds idle and oversized resources and right-sizes them, so your monthly bill steps down.", draw: cost },
  { title: "Security, scored", caption: "250+ checks run around the clock. One clear score, and every finding comes with a ready fix.", draw: security },
  { title: "Audit-ready, always", caption: "Evidence is collected as you run and mapped to each standard, so audits stop being a scramble.", draw: compliance },
  { title: "Incidents, handled 24×7", caption: "Spikes are caught in seconds, your team is told, and most are fixed before anyone has to wake up.", draw: incidents },
  { title: "Fixes on autopilot", caption: "Pick a fix from the action library. Tevico runs it safely and closes the issue for you.", draw: fixes },
];
