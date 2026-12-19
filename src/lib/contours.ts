/**
 * Build-time generator for topographic contour lines (closed, wobbly rings
 * around one or more "summits"). Deterministic: the same seed gives the same
 * SVG, so the markup is stable between builds.
 */

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Closed Catmull-Rom spline through the points, as an SVG path. */
function closedPath(pts: [number, number][]): string {
  const n = pts.length;
  const f = (v: number) => v.toFixed(1);
  let d = `M${f(pts[0][0])},${f(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % n];
    const p3 = pts[(i + 2) % n];
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += `C${f(c1x)},${f(c1y)} ${f(c2x)},${f(c2y)} ${f(p2[0])},${f(p2[1])}`;
  }
  return d + 'Z';
}

export interface Summit {
  x: number;
  y: number;
  rings: number;
  step: number;
  start?: number;
  stretch?: number;
}

export interface ContourLine {
  d: string;
  index: boolean;
}

export function contours(seed: number, summits: Summit[], points = 72): ContourLine[] {
  const rnd = mulberry32(seed);
  const lines: ContourLine[] = [];
  for (const s of summits) {
    // a few low-frequency harmonics shared by all rings of one summit, so the
    // rings stay roughly parallel like real contour lines
    const harmonics = Array.from({ length: 4 }, (_, k) => ({
      freq: k + 2,
      amp: 0.05 + rnd() * 0.07,
      phase: rnd() * Math.PI * 2,
      drift: (rnd() - 0.5) * 0.35,
    }));
    const stretch = s.stretch ?? 1.25;
    for (let r = 0; r < s.rings; r++) {
      const radius = (s.start ?? s.step) + r * s.step;
      const pts: [number, number][] = [];
      for (let i = 0; i < points; i++) {
        const a = (i / points) * Math.PI * 2;
        let k = 1;
        for (const h of harmonics) k += h.amp * Math.sin(h.freq * a + h.phase + h.drift * r);
        pts.push([s.x + Math.cos(a) * radius * k * stretch, s.y + Math.sin(a) * radius * k]);
      }
      lines.push({ d: closedPath(pts), index: r % 5 === 4 });
    }
  }
  return lines;
}
