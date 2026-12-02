// Deterministic 3D force layout (Fruchterman-Reingold flavour) with soft per-group anchors.
export interface LayoutOpts {
  groups: number;
  seed?: number;
  iters?: number;
  k?: number;
  radius?: number;
  levels?: number[]; // optional: pull nodes towards a height by level (skill tree)
  levelGap?: number;
  anchor?: number; // pull towards the group's anchor point
  gravity?: number; // pull towards the centre
  spread?: number; // how far apart the group anchors sit
  jitter?: number; // starting scatter around each anchor
  fit?: number; // percentile of node distances that maps to `radius` (default 0.9)
  round?: number; // 0..1: how far to even out the cloud's three principal axes (default 0.7)
}

function mulberry32(a: number) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function layout3D(group: number[], edges: [number, number][], o: LayoutOpts): Float32Array {
  const n = group.length;
  const P = new Float32Array(n * 3);
  const D = new Float32Array(n * 3);
  const rnd = mulberry32(o.seed ?? 11);
  const g = Math.max(1, o.groups);
  const k = o.k ?? 24;
  const k3 = k * k * k;
  const iters = o.iters ?? 300;
  const A = new Float32Array(g * 3);
  const R0 = o.spread ?? 70;
  const flat = o.levels ? 0.3 : 1;
  for (let i = 0; i < g; i++) {
    const y = 1 - ((i + 0.5) * 2) / g;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const th = i * 2.399963229728653;
    A[i * 3] = Math.cos(th) * r * R0;
    A[i * 3 + 1] = y * R0 * flat;
    A[i * 3 + 2] = Math.sin(th) * r * R0;
  }
  for (let i = 0; i < n; i++) {
    const a = group[i] * 3;
    for (let c = 0; c < 3; c++) P[i * 3 + c] = A[a + c] + (rnd() - 0.5) * (o.jitter ?? 55);
  }
  const ka = o.anchor ?? 0.22;
  const kg = o.gravity ?? 0.02;
  const t0 = 14;
  for (let it = 0; it < iters; it++) {
    const t = t0 * (1 - it / iters) + 0.2;
    D.fill(0);
    for (let i = 0; i < n; i++) {
      const xi = P[i * 3], yi = P[i * 3 + 1], zi = P[i * 3 + 2];
      for (let j = i + 1; j < n; j++) {
        const dx = xi - P[j * 3], dy = yi - P[j * 3 + 1], dz = zi - P[j * 3 + 2];
        const d2 = dx * dx + dy * dy + dz * dz + 0.05;
        const f = k3 / (d2 * Math.sqrt(d2));
        const fx = dx * f, fy = dy * f, fz = dz * f;
        D[i * 3] += fx; D[i * 3 + 1] += fy; D[i * 3 + 2] += fz;
        D[j * 3] -= fx; D[j * 3 + 1] -= fy; D[j * 3 + 2] -= fz;
      }
    }
    for (const [a, b] of edges) {
      const dx = P[a * 3] - P[b * 3], dy = P[a * 3 + 1] - P[b * 3 + 1], dz = P[a * 3 + 2] - P[b * 3 + 2];
      const d = Math.sqrt(dx * dx + dy * dy + dz * dz) + 0.01;
      const f = d / k;
      const fx = dx * f, fy = dy * f, fz = dz * f;
      D[a * 3] -= fx; D[a * 3 + 1] -= fy; D[a * 3 + 2] -= fz;
      D[b * 3] += fx; D[b * 3 + 1] += fy; D[b * 3 + 2] += fz;
    }
    for (let i = 0; i < n; i++) {
      const a = group[i] * 3;
      D[i * 3] += (A[a] - P[i * 3]) * ka - P[i * 3] * kg;
      D[i * 3 + 1] += (A[a + 1] - P[i * 3 + 1]) * ka - P[i * 3 + 1] * kg;
      D[i * 3 + 2] += (A[a + 2] - P[i * 3 + 2]) * ka - P[i * 3 + 2] * kg;
      if (o.levels) D[i * 3 + 1] += ((o.levels[i] - 2.5) * (o.levelGap ?? 26) - P[i * 3 + 1]) * 0.9;
    }
    for (let i = 0; i < n; i++) {
      const dx = D[i * 3], dy = D[i * 3 + 1], dz = D[i * 3 + 2];
      const len = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1;
      const s = Math.min(len, t) / len;
      P[i * 3] += dx * s; P[i * 3 + 1] += dy * s; P[i * 3 + 2] += dz * s;
    }
  }
  let cx = 0, cy = 0, cz = 0;
  for (let i = 0; i < n; i++) { cx += P[i * 3]; cy += P[i * 3 + 1]; cz += P[i * 3 + 2]; }
  cx /= n || 1; cy /= n || 1; cz /= n || 1;
  const rad: number[] = [];
  for (let i = 0; i < n; i++) {
    P[i * 3] -= cx; P[i * 3 + 1] -= cy; P[i * 3 + 2] -= cz;
    rad.push(Math.hypot(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]));
  }
  if (!o.levels && n > 3) roundOff(P, n, o.round ?? 0.7);
  for (let i = 0; i < n; i++) rad[i] = Math.hypot(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]);
  // scale by a high percentile so a few outliers cannot shrink the whole cloud
  rad.sort((a, b) => a - b);
  const m = n ? rad[Math.min(n - 1, Math.floor((n - 1) * (o.fit ?? 0.9)))] : 0;
  const s = m > 0 ? (o.radius ?? 100) / m : 1;
  for (let i = 0; i < P.length; i++) P[i] *= s;
  return P;
}

/**
 * Turns the cloud so its longest axis runs across the screen, then evens the three axes out
 * (by `amount`) so two big communities read as a ball rather than a dumbbell.
 */
function roundOff(P: Float32Array, n: number, amount: number): void {
  const S = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
  for (let i = 0; i < n; i++) for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) S[a][b] += (P[i * 3 + a] * P[i * 3 + b]) / n;
  // Jacobi eigen-decomposition of the 3x3 covariance matrix
  const A = S.map((r) => r.slice());
  const V = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  for (let sweep = 0; sweep < 30; sweep++) {
    for (const [p, q] of [[0, 1], [0, 2], [1, 2]]) {
      if (Math.abs(A[p][q]) < 1e-12) continue;
      const th = (A[q][q] - A[p][p]) / (2 * A[p][q]);
      const t = Math.sign(th || 1) / (Math.abs(th) + Math.sqrt(th * th + 1));
      const c = 1 / Math.sqrt(t * t + 1), s = t * c;
      for (let k = 0; k < 3; k++) { const akp = A[k][p], akq = A[k][q]; A[k][p] = c * akp - s * akq; A[k][q] = s * akp + c * akq; }
      for (let k = 0; k < 3; k++) { const apk = A[p][k], aqk = A[q][k]; A[p][k] = c * apk - s * aqk; A[q][k] = s * apk + c * aqk; }
      for (let k = 0; k < 3; k++) { const vkp = V[k][p], vkq = V[k][q]; V[k][p] = c * vkp - s * vkq; V[k][q] = s * vkp + c * vkq; }
    }
  }
  const sd = [0, 1, 2].map((k) => Math.sqrt(Math.max(1e-9, A[k][k])));
  const ord = [0, 1, 2].sort((a, b) => sd[b] - sd[a]);
  const gm = Math.cbrt(sd[0] * sd[1] * sd[2]);
  const scale = ord.map((k) => Math.pow(gm / sd[k], amount));
  const out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    for (let r = 0; r < 3; r++) {
      const k = ord[r];
      out[i * 3 + r] = (P[i * 3] * V[0][k] + P[i * 3 + 1] * V[1][k] + P[i * 3 + 2] * V[2][k]) * scale[r];
    }
  }
  P.set(out);
}

export interface TreeOpts {
  order: number[]; // track ids in reading order, four per band
  levels: number[];
}

/** Keep tiers inside their track lanes and give crowded tiers extra rows. */
export function layoutTree(group: number[], edges: [number, number][], o: TreeOpts): Float32Array {
  const positions = new Float32Array(group.length * 3);
  if (!group.length) return positions;

  const order = [...new Set([...o.order, ...group])];
  const columns = Math.min(4, order.length);
  const bands = Math.ceil(order.length / columns);
  const firstTier = Math.min(...o.levels);
  const tierCount = Math.max(...o.levels) - firstTier + 1;
  const laneGap = 88;
  const rowGap = 17;
  const slotsPerRow = 4;
  const lanes = order.map(() => Array.from({ length: tierCount }, () => [] as number[]));
  const laneByTrack = new Map(order.map((track, i) => [track, i]));
  group.forEach((track, i) => {
    lanes[laneByTrack.get(track)!][o.levels[i] - firstTier].push(i);
  });

  // Use the same tier spacing in each lane, even if only one track needs an extra row.
  const tierCenters = new Float32Array(tierCount);
  let tierExtent = 0;
  for (let tier = 0; tier < tierCount; tier++) {
    const rows = Math.max(1, ...lanes.map((lane) => Math.ceil(lane[tier].length / slotsPerRow)));
    const height = rows * rowGap;
    tierCenters[tier] = tierExtent + height / 2;
    tierExtent += height + 29;
  }
  const tierMiddle = (tierCenters[0] + tierCenters[tierCount - 1]) / 2;
  const bandGap = tierExtent + 26;
  const laneCenters = order.map((_, i) => {
    const remaining = order.length - Math.floor(i / columns) * columns;
    return (i % columns - (Math.min(columns, remaining) - 1) / 2) * laneGap;
  });
  const prerequisites = Array.from({ length: group.length }, () => [] as number[]);
  const positioned = new Uint8Array(group.length);
  for (const [from, to] of edges) prerequisites[to].push(from);

  for (let tier = 0; tier < tierCount; tier++) {
    for (let lane = 0; lane < order.length; lane++) {
      const ids = lanes[lane][tier];
      if (!ids.length) continue;
      const x = laneCenters[lane];
      const band = Math.floor(lane / columns);
      const y = ((bands - 1) / 2 - band) * bandGap + tierCenters[tier] - tierMiddle;
      const z = (x / laneGap) ** 2 * 6 - 6;
      const prerequisiteX = (index: number) => {
        const needs = prerequisites[index];
        if (!needs.length) return x;
        return needs.reduce((sum, prior) => {
          const fallback = laneCenters[laneByTrack.get(group[prior])!];
          return sum + (positioned[prior] ? positions[prior * 3] : fallback);
        }, 0) / needs.length;
      };
      ids.sort((a, b) => prerequisiteX(a) - prerequisiteX(b) || a - b);

      const rowCount = Math.ceil(ids.length / slotsPerRow);
      const rowSize = Math.ceil(ids.length / rowCount);
      ids.forEach((index, j) => {
        const row = Math.floor(j / rowSize);
        const column = j % rowSize;
        const rowLength = Math.min(rowSize, ids.length - row * rowSize);
        const offset = column - (rowLength - 1) / 2;
        positions[index * 3] = x + offset * (rowLength === 2 ? 28 : 20);
        positions[index * 3 + 1] = y + ((rowCount - 1) / 2 - row) * rowGap + offset * 2;
        positions[index * 3 + 2] = z + (column % 2 === 0 ? 4 : -4);
        positioned[index] = 1;
      });
    }
  }
  return positions;
}
