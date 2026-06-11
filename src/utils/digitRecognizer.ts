/**
 * Handwritten Digit Recognizer
 * 
 * Uses template matching: the user's drawing is downscaled to a 10×10 grid
 * and compared against multiple reference templates per digit using cosine
 * similarity.  Structural features (aspect ratio, center emptiness, weight
 * distribution) are used as tiebreakers.
 */

/* ═══════════════════════════════════════════════════════════════════════════
   1.  TEMPLATES  — 10×10 binary patterns, '#' = ink, '.' = blank
   ═══════════════════════════════════════════════════════════════════════════ */

interface Tmpl { digit: number; rows: string[] }

const TEMPLATES: Tmpl[] = [
  /* ── 0 ─────────────────────────────────── */
  { digit: 0, rows: [
    '..######..',
    '.##....##.',
    '##......##',
    '##......##',
    '##......##',
    '##......##',
    '##......##',
    '##......##',
    '.##....##.',
    '..######..',
  ]},
  { digit: 0, rows: [            // rounder variant
    '..######..',
    '.##....##.',
    '.##....##.',
    '##......##',
    '##......##',
    '##......##',
    '##......##',
    '.##....##.',
    '.##....##.',
    '..######..',
  ]},

  /* ── 1 ─────────────────────────────────── */
  { digit: 1, rows: [            // with small serif
    '....##....',
    '...###....',
    '..####....',
    '....##....',
    '....##....',
    '....##....',
    '....##....',
    '....##....',
    '....##....',
    '..######..',
  ]},
  { digit: 1, rows: [            // plain vertical
    '....##....',
    '....##....',
    '....##....',
    '....##....',
    '....##....',
    '....##....',
    '....##....',
    '....##....',
    '....##....',
    '....##....',
  ]},
  { digit: 1, rows: [            // thick / wide‐serif
    '...###....',
    '..####....',
    '.#.###....',
    '...###....',
    '...###....',
    '...###....',
    '...###....',
    '...###....',
    '...###....',
    '.########.',
  ]},

  /* ── 2 ─────────────────────────────────── */
  { digit: 2, rows: [
    '..######..',
    '.##....##.',
    '........##',
    '.......##.',
    '......##..',
    '....##....',
    '..##......',
    '.##.......',
    '##........',
    '##########',
  ]},
  { digit: 2, rows: [            // softer curve
    '.########.',
    '##......##',
    '........##',
    '.......##.',
    '.....###..',
    '...###....',
    '.###......',
    '##........',
    '##........',
    '##########',
  ]},

  /* ── 3 ─────────────────────────────────── */
  { digit: 3, rows: [
    '..######..',
    '.##....##.',
    '........##',
    '........##',
    '...#####..',
    '........##',
    '........##',
    '........##',
    '.##....##.',
    '..######..',
  ]},
  { digit: 3, rows: [
    '.#######..',
    '......###.',
    '........##',
    '.......##.',
    '....####..',
    '.......##.',
    '........##',
    '........##',
    '......###.',
    '.#######..',
  ]},

  /* ── 4 ─────────────────────────────────── */
  { digit: 4, rows: [
    '......##..',
    '.....###..',
    '....####..',
    '...##.##..',
    '..##..##..',
    '.##...##..',
    '##########',
    '......##..',
    '......##..',
    '......##..',
  ]},
  { digit: 4, rows: [            // closed style
    '##....##..',
    '##....##..',
    '##....##..',
    '##....##..',
    '.########.',
    '......##..',
    '......##..',
    '......##..',
    '......##..',
    '......##..',
  ]},

  /* ── 5 ─────────────────────────────────── */
  { digit: 5, rows: [
    '##########',
    '##........',
    '##........',
    '##........',
    '.########.',
    '........##',
    '........##',
    '........##',
    '.##....##.',
    '..######..',
  ]},
  { digit: 5, rows: [
    '.########.',
    '##........',
    '##........',
    '#########.',
    '........##',
    '........##',
    '........##',
    '........##',
    '##.....##.',
    '.#######..',
  ]},

  /* ── 6 ─────────────────────────────────── */
  { digit: 6, rows: [
    '..######..',
    '.##....##.',
    '##........',
    '##........',
    '########..',
    '##.....##.',
    '##......##',
    '##......##',
    '.##....##.',
    '..######..',
  ]},
  { digit: 6, rows: [
    '...######.',
    '..##......',
    '.##.......',
    '##........',
    '#########.',
    '##......##',
    '##......##',
    '##......##',
    '.##....##.',
    '..######..',
  ]},

  /* ── 7 ─────────────────────────────────── */
  { digit: 7, rows: [
    '##########',
    '........##',
    '.......##.',
    '......##..',
    '.....##...',
    '....##....',
    '...##.....',
    '...##.....',
    '...##.....',
    '...##.....',
  ]},
  { digit: 7, rows: [            // straighter descent
    '##########',
    '.......###',
    '.......##.',
    '......##..',
    '......##..',
    '.....##...',
    '.....##...',
    '....##....',
    '....##....',
    '....##....',
  ]},

  /* ── 8 ─────────────────────────────────── */
  { digit: 8, rows: [
    '..######..',
    '.##....##.',
    '##......##',
    '.##....##.',
    '..######..',
    '.##....##.',
    '##......##',
    '##......##',
    '.##....##.',
    '..######..',
  ]},
  { digit: 8, rows: [            // rounder
    '..######..',
    '.##....##.',
    '.##....##.',
    '.##....##.',
    '..######..',
    '.##....##.',
    '.##....##.',
    '.##....##.',
    '.##....##.',
    '..######..',
  ]},

  /* ── 9 ─────────────────────────────────── */
  { digit: 9, rows: [
    '..######..',
    '.##....##.',
    '##......##',
    '##......##',
    '.########.',
    '........##',
    '........##',
    '........##',
    '.##....##.',
    '..######..',
  ]},
  { digit: 9, rows: [            // with curved tail
    '..######..',
    '.##....##.',
    '##......##',
    '##......##',
    '.########.',
    '........##',
    '.......##.',
    '......##..',
    '.....##...',
    '...###....',
  ]},
];

/* ═══════════════════════════════════════════════════════════════════════════
   2.  PARSE helpers
   ═══════════════════════════════════════════════════════════════════════════ */

const SIZE = 10;

function parseTemplate(rows: string[]): number[] {
  const v: number[] = [];
  for (const row of rows) {
    for (const ch of row) v.push(ch === '#' ? 1 : 0);
  }
  return v;
}

// Pre-parse + blur all templates once
const PARSED: { digit: number; vec: number[] }[] = TEMPLATES.map(t => ({
  digit: t.digit,
  vec: blur(parseTemplate(t.rows)),
}));

/* ═══════════════════════════════════════════════════════════════════════════
   3.  MATH helpers
   ═══════════════════════════════════════════════════════════════════════════ */

function blur(flat: number[]): number[] {
  const out = new Array(SIZE * SIZE).fill(0);
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      let s = 0, c = 0;
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const ny = y + dy, nx = x + dx;
          if (ny >= 0 && ny < SIZE && nx >= 0 && nx < SIZE) {
            s += flat[ny * SIZE + nx];
            c++;
          }
        }
      }
      out[y * SIZE + x] = s / c;
    }
  }
  return out;
}

function cosine(a: number[], b: number[]): number {
  let dot = 0, ma = 0, mb = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    ma  += a[i] * a[i];
    mb  += b[i] * b[i];
  }
  return dot / (Math.sqrt(ma) * Math.sqrt(mb) + 1e-9);
}

/* ═══════════════════════════════════════════════════════════════════════════
   4.  PIXEL helpers
   ═══════════════════════════════════════════════════════════════════════════ */

function getPixels(canvas: HTMLCanvasElement): number[][] {
  const ctx = canvas.getContext('2d')!;
  const { width: w, height: h } = canvas;
  const d = ctx.getImageData(0, 0, w, h).data;
  const grid: number[][] = [];
  for (let y = 0; y < h; y++) {
    const row: number[] = [];
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      row.push((d[i] + d[i + 1] + d[i + 2]) / 3 > 40 ? 1 : 0);
    }
    grid.push(row);
  }
  return grid;
}

function getBBox(grid: number[][]) {
  let x0 = grid[0].length, x1 = 0, y0 = grid.length, y1 = 0;
  for (let y = 0; y < grid.length; y++)
    for (let x = 0; x < grid[0].length; x++)
      if (grid[y][x]) {
        if (x < x0) x0 = x;  if (x > x1) x1 = x;
        if (y < y0) y0 = y;  if (y > y1) y1 = y;
      }
  return { x0, x1, y0, y1 };
}

/** Area-averaged downscale of bounding-box region → SIZE × SIZE flat array.
 *  Stretches the bbox to fill the grid (normalises aspect ratio). */
function downscale(grid: number[][], bb: ReturnType<typeof getBBox>): number[] {
  const bw = bb.x1 - bb.x0 + 1;
  const bh = bb.y1 - bb.y0 + 1;
  const out: number[] = [];
  for (let ty = 0; ty < SIZE; ty++) {
    for (let tx = 0; tx < SIZE; tx++) {
      const sy0 = bb.y0 + (ty / SIZE) * bh;
      const sy1 = bb.y0 + ((ty + 1) / SIZE) * bh;
      const sx0 = bb.x0 + (tx / SIZE) * bw;
      const sx1 = bb.x0 + ((tx + 1) / SIZE) * bw;
      let s = 0, c = 0;
      for (let sy = Math.floor(sy0); sy < Math.ceil(sy1); sy++) {
        for (let sx = Math.floor(sx0); sx < Math.ceil(sx1); sx++) {
          if (grid[sy]?.[sx] !== undefined) { s += grid[sy][sx]; c++; }
        }
      }
      out.push(c > 0 ? s / c : 0);
    }
  }
  return out;
}

/* ═══════════════════════════════════════════════════════════════════════════
   5.  STRUCTURAL FEATURES  (used as score adjusters)
   ═══════════════════════════════════════════════════════════════════════════ */

function regionDensity(grid: number[][], x0: number, y0: number, x1: number, y1: number) {
  let s = 0, c = 0;
  for (let y = Math.floor(y0); y < Math.ceil(y1); y++)
    for (let x = Math.floor(x0); x < Math.ceil(x1); x++)
      if (grid[y]?.[x] !== undefined) { s += grid[y][x]; c++; }
  return c > 0 ? s / c : 0;
}

function hCrossings(grid: number[][], row: number, x0: number, x1: number) {
  let n = 0, prev = 0;
  const r = Math.min(Math.max(Math.floor(row), 0), grid.length - 1);
  for (let x = x0; x <= x1; x++) {
    const cur = grid[r]?.[x] ?? 0;
    if (cur === 1 && prev === 0) n++;
    prev = cur;
  }
  return n;
}

interface Feats {
  aspect: number;       // bw / bh
  fill: number;         // filled / bbox area
  topDens: number;      // top third density
  midDens: number;      // middle third density
  botDens: number;      // bottom third density
  leftDens: number;
  rightDens: number;
  centerEmpty: number;  // 1 – density of centre 40 % box
  crossMid: number;     // horizontal crossings at 50 %
  crossTop: number;     // at 25 %
  crossBot: number;     // at 75 %
  topLeft: number;
  topRight: number;
  botLeft: number;
  botRight: number;
  midCenter: number;    // density of horizontal band at 45-55 %
}

function feats(grid: number[][], bb: ReturnType<typeof getBBox>): Feats {
  const bw = bb.x1 - bb.x0 + 1;
  const bh = bb.y1 - bb.y0 + 1;
  const mx = bb.x0 + bw / 2;
  const my = bb.y0 + bh / 2;
  const third = bh / 3;

  let filled = 0;
  for (let y = bb.y0; y <= bb.y1; y++)
    for (let x = bb.x0; x <= bb.x1; x++)
      filled += grid[y]?.[x] ?? 0;

  return {
    aspect:      bw / bh,
    fill:        filled / (bw * bh),
    topDens:     regionDensity(grid, bb.x0, bb.y0, bb.x1, bb.y0 + third),
    midDens:     regionDensity(grid, bb.x0, bb.y0 + third, bb.x1, bb.y0 + 2 * third),
    botDens:     regionDensity(grid, bb.x0, bb.y0 + 2 * third, bb.x1, bb.y1),
    leftDens:    regionDensity(grid, bb.x0, bb.y0, mx, bb.y1),
    rightDens:   regionDensity(grid, mx, bb.y0, bb.x1, bb.y1),
    centerEmpty: 1 - regionDensity(grid, bb.x0 + bw * 0.3, bb.y0 + bh * 0.3, bb.x0 + bw * 0.7, bb.y0 + bh * 0.7),
    crossMid:    hCrossings(grid, my, bb.x0, bb.x1),
    crossTop:    hCrossings(grid, bb.y0 + bh * 0.25, bb.x0, bb.x1),
    crossBot:    hCrossings(grid, bb.y0 + bh * 0.75, bb.x0, bb.x1),
    topLeft:     regionDensity(grid, bb.x0, bb.y0, mx, my),
    topRight:    regionDensity(grid, mx, bb.y0, bb.x1, my),
    botLeft:     regionDensity(grid, bb.x0, my, mx, bb.y1),
    botRight:    regionDensity(grid, mx, my, bb.x1, bb.y1),
    midCenter:   regionDensity(grid, bb.x0 + bw * 0.25, bb.y0 + bh * 0.42, bb.x0 + bw * 0.75, bb.y0 + bh * 0.58),
  };
}

/* ═══════════════════════════════════════════════════════════════════════════
   6.  MAIN — recognizeDigit
   ═══════════════════════════════════════════════════════════════════════════ */

export function recognizeDigit(canvas: HTMLCanvasElement): {
  prediction: number;
  confidences: number[];
} {
  const grid = getPixels(canvas);

  // Count drawn pixels
  let total = 0;
  for (const row of grid) for (const p of row) total += p;
  if (total < 40) return { prediction: -1, confidences: [] };

  const bb = getBBox(grid);
  const bw = bb.x1 - bb.x0 + 1;
  const bh = bb.y1 - bb.y0 + 1;
  if (bw < 4 || bh < 4) return { prediction: -1, confidences: [] };

  const aspect = bw / bh;

  // ── Special case: very narrow ⇒ almost certainly "1" ──
  if (aspect < 0.22) {
    const c = new Array(10).fill(0.003);
    c[1] = 1 - 9 * 0.003;
    return { prediction: 1, confidences: c };
  }

  // ── Downscale + blur ──
  const userVec = blur(downscale(grid, bb));

  // ── Template similarity (best per digit) ──
  const bestSim = new Array(10).fill(-1);
  for (const t of PARSED) {
    const s = cosine(userVec, t.vec);
    if (s > bestSim[t.digit]) bestSim[t.digit] = s;
  }

  // ── Structural features ──
  const f = feats(grid, bb);

  // ── Feature-based adjustments ──────────────────────────────────────────
  //    Small additive bonuses / penalties on the cosine scores.
  //    Range kept to ±0.15 so templates dominate but features break ties.

  const adj = new Array(10).fill(0);

  // ·· ASPECT RATIO ··
  if (aspect < 0.35)           { adj[1] += 0.14; for (const d of [0,2,3,5,6,8]) adj[d] -= 0.06; }
  else if (aspect > 0.9)       { adj[1] -= 0.12; }

  // ·· CENTER EMPTINESS  (high → enclosed loop: 0, 6, 8, 9) ··
  if (f.centerEmpty > 0.75) {
    for (const d of [0, 8, 6, 9]) adj[d] += 0.06;
    adj[1] -= 0.08;  adj[7] -= 0.06;
  } else if (f.centerEmpty < 0.4) {
    for (const d of [0, 8]) adj[d] -= 0.06;
    adj[1] += 0.04;
  }

  // ·· TOP vs BOTTOM weight ··
  const tb = f.topDens - f.botDens;
  if (tb > 0.08)  { adj[7] += 0.10; adj[9] += 0.06; adj[6] -= 0.08; adj[2] -= 0.04; }
  if (tb < -0.08) { adj[6] += 0.08; adj[2] += 0.04; adj[7] -= 0.10; adj[9] -= 0.06; }

  // ·· LEFT vs RIGHT weight ··
  const lr = f.rightDens - f.leftDens;
  if (lr > 0.08)  { adj[3] += 0.06; adj[5] -= 0.04; }
  if (lr < -0.06) { adj[5] += 0.04; adj[3] -= 0.04; }

  // ·· BOTTOM-ROW full (horizontal base → 2, sometimes 5) ··
  if (f.botDens > 0.35 && f.botDens > f.topDens) {
    adj[2] += 0.06;
  }

  // ·· TOP-ROW full (horizontal cap → 5, 7) ··
  if (f.topDens > 0.35 && f.topDens > f.botDens * 1.3) {
    adj[7] += 0.06; adj[5] += 0.04;
  }

  // ·· MIDDLE WAIST (high centre band → 8 vs 0) ··
  if (f.midCenter > 0.3) {
    adj[8] += 0.08; adj[0] -= 0.06;
  } else if (f.midCenter < 0.1 && f.centerEmpty > 0.7) {
    adj[0] += 0.08; adj[8] -= 0.06;
  }

  // ·· HORIZONTAL CROSSINGS at midheight ··
  if (f.crossMid === 1) {
    adj[1] += 0.04; adj[7] += 0.03;
    adj[0] -= 0.04; adj[8] -= 0.04;
  }
  if (f.crossMid >= 2) {
    adj[0] += 0.04; adj[8] += 0.04; adj[4] += 0.03;
    adj[1] -= 0.06; adj[7] -= 0.04;
  }

  // ·· FILL RATIO ··
  if (f.fill > 0.55) {
    adj[1] += 0.06;   // stretched narrow → solid block
    adj[0] -= 0.04;
  }
  if (f.fill < 0.18) {
    adj[7] += 0.03; adj[1] += 0.02;
  }

  // ·· Disambiguate 5 vs 3 ··
  if (f.topLeft > f.topRight + 0.05) { adj[5] += 0.05; adj[3] -= 0.03; }
  if (f.topRight > f.topLeft + 0.05) { adj[3] += 0.05; adj[5] -= 0.03; }

  // ·· Disambiguate 6 vs 0 ··
  if (f.topRight < 0.08 && f.botDens > f.topDens) { adj[6] += 0.06; adj[0] -= 0.04; }

  // ·· Disambiguate 9 vs 0 ··
  if (f.botLeft < 0.08 && f.topDens > f.botDens) { adj[9] += 0.06; adj[0] -= 0.04; }

  // ── Combine ──
  const scores = bestSim.map((s, i) => s + adj[i]);

  // ── Softmax with temperature ──
  const T = 0.08;                       // low T → sharper distribution
  const mx = Math.max(...scores);
  const exps = scores.map(s => Math.exp((s - mx) / T));
  const sum = exps.reduce((a, b) => a + b, 0);
  const confidences = exps.map(e => e / sum);

  const prediction = confidences.indexOf(Math.max(...confidences));
  return { prediction, confidences };
}
