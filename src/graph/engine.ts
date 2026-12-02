// A 3D graph renderer on Canvas 2D, built to the look of the AI Coding Dictionary's graph:
// shaded discs, depth of field (near nodes melt into pale bokeh), hairline edges with
// beads travelling along them, quiet mono labels, and a flood mode where the whole page takes
// a section colour. No 3D library: a perspective projection, a depth sort and the 2D context.
export interface GNode { id: string; label: string; group: number; imp: number; x: number; y: number; z: number; state: number; lead?: boolean }
export interface GView { hx?: number; hy?: number; yaw?: number; pitch?: number; insetL?: number; sway?: number }
export interface GTheme { ink: string; paper: string; dark: boolean; groups?: string[] }

type RGB = [number, number, number];
type GraphPigment = { shade: RGB; ink: RGB; accent: RGB; wash: RGB };
type Point = { x: number; y: number };
type LabelMetrics = { lines: string[]; width: number };
const TAU = Math.PI * 2;
const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeO = (t: number) => 1 - Math.pow(1 - t, 3);
const settle = (current: number, target: number, amount: number, tolerance: number) =>
  Math.abs(current - target) < tolerance ? target : lerp(current, target, amount);
const PITCH_LIMIT = 1.35;
const GLIDE_DECAY = 2.8;
const FILTER_EDGE_STEPS = 16;
const MONO = '"JetBrains Mono", ui-monospace, "Cascadia Mono", "SF Mono", Menlo, Consolas, monospace';
const LIGHT: RGB = [245, 244, 240];
const FLOOD_INK: RGB = [37, 30, 38];

function parseColor(c: string): RGB {
  const s = c.trim();
  if (s[0] === '#') {
    const h = s.length === 4 ? s.slice(1).split('').map((x) => x + x).join('') : s.slice(1, 7);
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  const m = s.match(/[\d.]+/g);
  return m && m.length >= 3 ? [Number(m[0]), Number(m[1]), Number(m[2])] : [0, 0, 0];
}
const mixc = (a: RGB, b: RGB, t: number): RGB => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const rgb = (c: RGB): string => `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`;
const rgba = (c: RGB, a: number): string => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${clamp(a, 0, 1).toFixed(3)})`;

export class GraphView {
  readonly canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private w = 1;
  private h = 1;
  private dpr = 1;
  nodes: GNode[] = [];
  edges: [number, number][] = [];
  private directed = false;
  private adj: number[][] = [];
  private inc: number[][] = [];
  private byId = new Map<string, number>();
  private trackColors: RGB[] = [];
  private pigments: GraphPigment[] = [];
  private nbSet: Set<number> | null = null;
  private seenE = new Uint8Array(0);
  // camera
  private tx = 0; private ty = 0; private tz = 0;
  private dist = 300; private yaw = 0.55; private pitch = 0.3; private fov = 0.92;
  private homeDist = 300;
  private zoomT = 300;
  private zoomAnchor: Point | null = null;
  private cloudR = 110;
  private ext = { hx: 112, hy: 112 };
  private swayAmp = 0; private yaw0 = 0; private swayDir = 1;
  private pitch0 = 0.32;
  private insetL = 0; private insetLT = 0;
  private nodeScale = 1;
  private insetR = 0; private insetB = 0; private insetRT = 0; private insetBT = 0;
  private anim: { t0: number; dur: number; f: number[]; t: number[] } | null = null;
  private yawT = 0.55; private pitchT = 0.3;   // where the camera is gliding to
  private yawVelocity = 0;
  private pitchVelocity = 0;
  private glossaryIntroduced = false;
  private openingOrbit: { elapsed: number; pitch: number } | null = null;
  // interaction state
  sel = -1;
  private hov = -1;
  private selectionAt = 0;
  private hoverPoint: Point | null = null;
  private hoverEffects = new Map<number, number>();
  private hoverInfluence = new Float32Array(0);
  private hoverAmount = 0;
  private focusDisplay: { index: number; neighbors: Set<number>; amount: number } | null = null;
  private focusProjection = new Float32Array(0);
  private attractionFocus = -1;
  private attractionMembers = new Uint8Array(0);
  private attractionOffsets = new Float32Array(0);
  private attractionVelocity = new Float32Array(0);
  private hasAttractionOffsets = false;
  private track = -1;
  private trackDistance = 0;
  private trackFade = new Map<number, number>();
  private match: Set<number> | null = null;
  // colour: ink and paper follow the theme; flood replaces the page colour with a section hue
  private ink: RGB = [22, 24, 27];
  private paper: RGB = [231, 230, 225];
  private dark = false;
  private hue: RGB = [232, 69, 75];
  private hueT = this.hue;
  private floodOn = false;
  private flood = 0;
  private introT = 1;
  private running = false;
  private raf = 0;
  private last: number | null = null;
  private time = 0;
  private floatTime = 0;
  private spreadTime = 1;
  private ambientOffsets = new Float32Array(0);
  private lastInteract = 0;
  private dragging = false;
  private reduced = false;
  private osReduced = false;
  // projection cache
  private SX = new Float32Array(0); private SY = new Float32Array(0); private SZ = new Float32Array(0);
  private SR = new Float32Array(0); private CO = new Float32Array(0);
  private PRJ = new Uint8Array(0); private VIS = new Uint8Array(0);
  private nodeOpacity = new Float32Array(0);
  private order: number[] = [];
  private segs: number[][] = Array.from({ length: 8 * (FILTER_EDGE_STEPS + 1) }, () => []);
  private tmp = [0, 0, 0];
  private cam = { cx: 0, cy: 0, cz: 0, fx: 0, fy: 0, fz: 0, rx: 0, ry: 0, rz: 0, ux: 0, uy: 0, uz: 0, focal: 1, ox: 0, oy: 0, sc: 1 };
  private labelText: string[] = [];
  private labelOpacity = new Float32Array(0);
  private labelTarget = new Float32Array(0);
  private labelPriority = new Float32Array(0);
  private labelAnchor = new Int8Array(0);
  private labelCandidates: number[] = [];
  private labelMetrics = new Map<string, LabelMetrics>();
  onPick: (id: string) => void = () => {};
  onEmptyPick: () => void = () => {};
  onHover: (id: string | null) => void = () => {};

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('2D canvas is not available');
    this.ctx = ctx;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.osReduced = motion.matches;
    motion.addEventListener('change', () => {
      this.osReduced = motion.matches;
      if (this.osReduced) this.resetCameraMotion();
      this.requestFrame();
    });
    document.addEventListener('visibilitychange', () => {
      this.last = null;
      this.requestFrame();
    });
    this.bind();
    new ResizeObserver(() => this.resize()).observe(canvas);
    this.resize();
  }

  /* ---------------- data ---------------- */
  setData(nodes: GNode[], edges: [number, number][], directed: boolean, view?: GView): void {
    this.nodes = nodes;
    this.ext = { hx: view?.hx ?? 112, hy: view?.hy ?? 112 };
    this.insetLT = view?.insetL ?? 0; this.insetL = this.insetLT;
    this.edges = edges;
    this.directed = directed;
    this.byId = new Map(nodes.map((n, i) => [n.id, i]));
    this.adj = nodes.map(() => []);
    this.inc = nodes.map(() => []);
    edges.forEach(([a, b], e) => {
      this.adj[a].push(b); this.adj[b].push(a);
      this.inc[a].push(e); this.inc[b].push(e);
    });
    const n = nodes.length;
    this.labelText = nodes.map((node) => directed ? node.label : node.label.toUpperCase());
    this.labelOpacity = new Float32Array(n);
    this.labelTarget = new Float32Array(n);
    this.labelPriority = new Float32Array(n);
    this.labelAnchor = new Int8Array(n).fill(-1);
    const firstGlossary = n > 0 && !directed && !this.glossaryIntroduced;
    this.glossaryIntroduced ||= firstGlossary;
    this.SX = new Float32Array(n); this.SY = new Float32Array(n); this.SZ = new Float32Array(n);
    this.SR = new Float32Array(n); this.CO = new Float32Array(n);
    this.PRJ = new Uint8Array(n); this.VIS = new Uint8Array(n);
    this.nodeOpacity = new Float32Array(n);
    this.attractionFocus = -1;
    this.attractionMembers = new Uint8Array(n);
    this.attractionOffsets = new Float32Array(n * 3);
    this.attractionVelocity = new Float32Array(n * 3);
    this.hasAttractionOffsets = false;
    this.hoverPoint = null;
    this.hoverEffects.clear();
    this.hoverInfluence = new Float32Array(n);
    this.hoverAmount = 0;
    this.focusDisplay = null;
    this.focusProjection = new Float32Array(n * 2);
    this.seenE = new Uint8Array(edges.length);
    this.sel = -1; this.hov = -1; this.track = -1; this.match = null; this.nbSet = null;
    this.trackDistance = 0;
    this.trackFade = new Map(nodes.map(({ group }) => [group, 1]));
    this.canvas.style.cursor = '';
    this.tx = 0; this.ty = 0; this.tz = 0;
    // the cloud's radius: a high percentile, so a stray node does not set the depth of field
    const rad = nodes.map((p) => Math.hypot(p.x, p.y, p.z)).sort((a, b) => a - b);
    this.cloudR = Math.max(60, rad.length ? rad[Math.floor((rad.length - 1) * 0.94)] : 110);
    this.homeDist = this.fit();
    this.nodeScale = clamp(Math.sqrt(260 / Math.max(1, n)), 0.85, 1.5);
    this.dist = this.cameraReduced ? this.homeDist : this.homeDist * 1.3;
    this.zoomT = this.dist;
    this.zoomAnchor = null;
    this.yaw = view?.yaw ?? 0.55; this.pitch = view?.pitch ?? 0.32;
    this.yawT = this.yaw; this.pitchT = this.pitch;
    this.swayAmp = view?.sway ?? 0; this.yaw0 = this.yaw; this.swayDir = 1;
    this.pitch0 = this.pitch;
    this.introT = this.cameraReduced ? 1 : 0;
    this.floatTime = 0;
    this.spreadTime = firstGlossary && !this.cameraReduced ? 0 : 1;
    this.ambientOffsets = new Float32Array(n * 3);
    if (this.spreadTime === 0) {
      nodes.forEach((node, i) => {
        this.ambientOffsets[i * 3] = -0.48 * node.x;
        this.ambientOffsets[i * 3 + 1] = -0.48 * node.y;
        this.ambientOffsets[i * 3 + 2] = -0.48 * node.z;
      });
    }
    this.anim = null;
    this.computePigments();
    this.labelMetrics.clear();
    this.fly([0, 0, 0], this.homeDist, 650);
    if (this.spreadTime === 0) this.openingOrbit = { elapsed: 0, pitch: this.pitch };
  }

  setStates(states: number[]): void {
    this.nodes.forEach((n, i) => { n.state = states[i] ?? 0; });
    this.requestFrame();
  }

  setTheme(t: GTheme): void {
    this.ink = parseColor(t.ink);
    this.paper = parseColor(t.paper);
    this.dark = t.dark;
    this.trackColors = t.groups?.map(parseColor) ?? [];
    this.computePigments();
    this.requestFrame();
  }

  /** A hex colour floods the page with that hue (discs and lines turn light); null returns to the theme. */
  setFlood(hue: string | null): void {
    if (hue) {
      this.hueT = parseColor(hue);
      if (this.flood === 0) this.hue = this.hueT;
    }
    this.floodOn = hue !== null;
    this.requestFrame();
  }

  /** Call once web fonts have loaded so cached label widths are measured again. */
  refreshFonts(): void { this.labelMetrics.clear(); this.requestFrame(); }

  setMatch(ids: string[] | null): void {
    this.match = ids ? new Set(ids.map((id) => this.byId.get(id)).filter((v): v is number => v !== undefined)) : null;
    if (this.match) this.stopOpeningOrbit();
    this.lastInteract = performance.now();
    this.yawVelocity = 0;
    this.pitchVelocity = 0;
    this.requestFrame();
  }

  setInsets(right: number, bottom: number): void {
    this.insetRT = right;
    this.insetBT = bottom;
    this.requestFrame();
  }

  private computePigments(): void {
    const colors = this.trackColors.length ? this.trackColors : [this.ink];
    this.pigments = colors.map((color) => {
      const ink = mixc(this.ink, color, this.dark ? 0.45 : 0.38);
      return {
        shade: mixc(ink, this.paper, this.dark ? 0.34 : 0.4),
        ink,
        accent: mixc(this.ink, color, this.dark ? 0.68 : 0.61),
        wash: mixc(LIGHT, color, 0.13),
      };
    });
  }

  /* ---------------- camera ---------------- */
  private get cameraReduced(): boolean { return this.reduced || this.osReduced; }

  /** Pause decorative graph motion while keeping all pointer and keyboard navigation available. */
  setMotionPaused(paused: boolean): void {
    if (this.reduced === paused) return;
    this.reduced = paused;
    if (paused) this.resetCameraMotion();
    this.requestFrame();
  }

  private resetCameraMotion(): void {
    this.yawVelocity = 0;
    this.pitchVelocity = 0;
    if (this.spreadTime < 1 || this.reduced) this.ambientOffsets.fill(0);
    if (this.reduced) {
      this.attractionOffsets.fill(0);
      this.attractionVelocity.fill(0);
      this.hasAttractionOffsets = false;
    }
    this.openingOrbit = null;
    this.spreadTime = 1;
  }

  private stopOpeningOrbit(): void {
    if (this.openingOrbit?.elapsed === 0) {
      this.spreadTime = 1;
      this.ambientOffsets.fill(0);
    }
    this.openingOrbit = null;
  }

  fly(t: number[], dist: number, dur = 520): void {
    const now = performance.now();
    this.stopOpeningOrbit();
    this.anim = { t0: now, dur, f: [this.tx, this.ty, this.tz, this.dist], t: [t[0], t[1], t[2], dist] };
    this.zoomAnchor = null;
    this.lastInteract = now;
    this.yawVelocity = 0;
    this.pitchVelocity = 0;
    this.requestFrame();
  }

  select(id: string | null, fly = true): void {
    const i = id == null ? -1 : (this.byId.get(id) ?? -1);
    if (i !== this.sel) this.selectionAt = this.time;
    this.sel = i;
    this.nbSet = i >= 0 ? new Set(this.adj[i]) : null;
    if (this.nbSet) {
      this.focusDisplay = { index: i, neighbors: this.nbSet, amount: this.focusDisplay?.amount ?? 0 };
      if (this.hov !== i) this.setHover(-1);
    }
    if (i >= 0) {
      this.stopOpeningOrbit();
      if (fly) this.fly(this.nodePosition(i), this.homeDist * (this.directed ? 0.46 : 0.59), this.directed ? 520 : 1400);
    } else if (fly) this.home();
    this.requestFrame();
  }

  home(): void {
    if (this.track >= 0 && this.frameTrack()) return;
    this.fly([0, 0, 0], this.homeDist, 460);
  }

  private cancelFlight(): void {
    this.stopOpeningOrbit();
    if (!this.anim) return;
    this.anim = null;
    this.zoomT = this.dist;
  }

  /** Dolly along the pointer ray so what is under the pointer stays in place. */
  private zoomAt(distance: number, anchor: Point | null): void {
    const delta = distance - this.dist;
    this.dist = distance;
    if (delta === 0 || !anchor) return;
    const left = this.w > 820 ? this.insetL : 0;
    const focal = (0.5 * this.h) / Math.tan(this.fov / 2);
    const x = delta * (anchor.x - (this.w + left - this.insetR) / 2) / focal;
    const y = delta * (anchor.y - (this.h - this.insetB) / 2) / focal;
    const cy = Math.cos(this.yaw), sy = Math.sin(this.yaw);
    const cp = Math.cos(this.pitch), sp = Math.sin(this.pitch);
    // Keep repeated off-axis zooms from moving the whole graph out of reach.
    const limit = Math.max(this.cloudR * 1.2, Math.hypot(this.tx, this.ty, this.tz));
    this.tx -= x * cy + y * sp * sy;
    this.ty += y * cp;
    this.tz += x * sy - y * sp * cy;
    const offset = Math.hypot(this.tx, this.ty, this.tz);
    if (offset > limit) {
      this.tx *= limit / offset;
      this.ty *= limit / offset;
      this.tz *= limit / offset;
    }
  }

  focusTrack(g: number): void {
    this.track = g;
    this.trackDistance = 0;
    this.attractionFocus = -1;
    this.attractionMembers.fill(0);
    if (this.hov >= 0 && !this.trackAllows(this.hov)) this.setHover(-1);
    this.requestFrame();
    if (this.sel < 0) this.home();
  }

  private trackAllows(i: number): boolean {
    return this.track < 0 || this.nodes[i].group === this.track;
  }

  private trackOpacity(i: number): number { return this.trackFade.get(this.nodes[i].group) ?? 1; }

  private trackEdgeOpacity(a: number, b: number): number {
    return Math.min(this.trackOpacity(a), this.trackOpacity(b));
  }

  private targetLeftInset(): number {
    return this.w > 820 && this.track >= 0 && this.sel < 0 ? Math.max(245, this.insetLT) : this.insetLT;
  }

  private frameTrack(): boolean {
    const yaw = this.directed ? this.yaw0 : this.yaw;
    const pitch = this.directed ? this.pitch0 : this.pitch;
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    const local: [number, number, number][] = [];
    const low = [Infinity, Infinity, Infinity], high = [-Infinity, -Infinity, -Infinity];
    for (const n of this.nodes) {
      if (n.group !== this.track) continue;
      const side = n.x * cy - n.z * sy;
      const radial = n.x * sy + n.z * cy;
      const coordinates: [number, number, number] = [side, n.y * cp - radial * sp, -n.y * sp - radial * cp];
      local.push(coordinates);
      for (let i = 0; i < 3; i++) {
        low[i] = Math.min(low[i], coordinates[i]);
        high[i] = Math.max(high[i], coordinates[i]);
      }
    }
    if (!local.length) return false;

    const [cx, cu, cf] = low.map((value, i) => (value + high[i]) / 2);
    const radial = -cu * sp - cf * cp;
    const center = [cx * cy + radial * sy, cu * cp - cf * sp, -cx * sy + radial * cy];
    const mobile = this.w <= 820;
    const left = mobile ? 0 : this.targetLeftInset();
    const halfW = Math.max(20, (this.w - left - this.insetRT) / 2 - (mobile ? 29 : 45));
    const halfH = Math.max(20, (this.h - this.insetBT) / 2 - (mobile ? 135 : 92));
    const focal = (0.5 * this.h) / Math.tan(this.fov / 2);
    let distance = 75;
    for (const [x, up, forward] of local) {
      const depth = forward - cf;
      distance = Math.max(distance, 45 - depth, Math.abs(x - cx) * focal / halfW - depth, Math.abs(up - cu) * focal / halfH - depth);
    }
    this.trackDistance = distance;
    // Keep the projected tier grid front-facing and avoid rewinding completed orbit revolutions.
    this.yawT = this.yaw + Math.atan2(Math.sin(yaw - this.yaw), Math.cos(yaw - this.yaw));
    this.pitchT = pitch;
    this.fly(center, distance, 620);
    return true;
  }

  /* ---------------- loop ---------------- */
  resize(): void {
    const r = this.canvas.getBoundingClientRect();
    const changed = Math.abs(this.w - r.width) > 0.5 || Math.abs(this.h - r.height) > 0.5;
    this.w = Math.max(1, r.width);
    this.h = Math.max(1, r.height);
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.round(this.w * this.dpr);
    this.canvas.height = Math.round(this.h * this.dpr);
    const home = this.fit();
    const scale = home / this.homeDist;
    this.dist *= scale;
    this.zoomT *= scale;
    if (this.anim) {
      this.anim.f[3] *= scale;
      this.anim.t[3] *= scale;
    }
    this.homeDist = home;
    if (changed && this.track >= 0 && this.sel < 0) this.home();
    this.requestFrame();
  }

  /** Camera distance at which the whole cloud fits the shorter side of the canvas. */
  private fit(): number {
    const focal = (0.5 * this.h) / Math.tan(this.fov / 2);
    const avail = Math.max(200, this.w - (this.w > 820 ? this.insetLT : 0));
    const need = Math.max(this.ext.hx / (0.46 * avail), this.ext.hy / (0.46 * this.h));
    return clamp(focal * need, 190, 1000);
  }

  start(): void {
    this.running = true;
    this.requestFrame();
  }

  stop(): void {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
    this.running = false;
    this.last = null;
  }

  private requestFrame(): void {
    if (!this.running || this.raf || document.hidden) return;
    this.raf = requestAnimationFrame((now) => {
      this.raf = 0;
      if (document.hidden) return;
      this.frame(now);
      if (!this.reduced) this.requestFrame();
    });
  }

  private frame(now: number): void {
    const dt = this.last === null ? 0 : clamp((now - this.last) / 1000, 0, 0.05);
    this.last = now;
    this.time += dt;
    this.introT = this.cameraReduced ? 1 : Math.min(1, this.introT + dt / 0.6);
    const f = this.cameraReduced ? 1 : 1 - Math.exp(-dt * 15);
    this.insetL = settle(this.insetL, this.targetLeftInset(), f, 0.1);
    this.insetR = settle(this.insetR, this.insetRT, f, 0.1);
    this.insetB = settle(this.insetB, this.insetBT, f, 0.1);
    if (this.anim) {
      const a = this.anim;
      const k = this.cameraReduced ? 1 : clamp((now - a.t0) / a.dur, 0, 1);
      const e = easeO(k);
      this.tx = lerp(a.f[0], a.t[0], e); this.ty = lerp(a.f[1], a.t[1], e); this.tz = lerp(a.f[2], a.t[2], e);
      this.dist = lerp(a.f[3], a.t[3], e);
      this.zoomT = this.dist;
      if (k >= 1) this.anim = null;
    } else {
      const zoom = this.cameraReduced || this.dragging ? 1 : 1 - Math.exp(-dt * 17);
      this.zoomAt(settle(this.dist, this.zoomT, zoom, 0.05), this.zoomAnchor);
      if (this.dist === this.zoomT) this.zoomAnchor = null;
    }
    const color = this.reduced ? 1 : 1 - Math.exp(-dt * 10);
    this.flood = settle(this.flood, this.floodOn ? 1 : 0, color, 0.002);
    if (this.hue !== this.hueT) {
      const hue: RGB = [
        settle(this.hue[0], this.hueT[0], color, 0.1),
        settle(this.hue[1], this.hueT[1], color, 0.1),
        settle(this.hue[2], this.hueT[2], color, 0.1),
      ];
      this.hue = hue.every((channel, i) => channel === this.hueT[i]) ? this.hueT : hue;
    }
    const trackStep = this.reduced ? 1 : 1 - Math.exp(-dt * 16);
    for (const [group, alpha] of this.trackFade) {
      this.trackFade.set(group, settle(alpha, Number(this.track < 0 || group === this.track), trackStep, 0.002));
    }
    if (!this.reduced && !this.dragging && !this.zoomAnchor) {
      this.floatTime += dt;
      this.spreadTime = Math.min(1, this.spreadTime + dt / 2);
    }
    if (this.openingOrbit && this.hov >= 0) this.stopOpeningOrbit();
    if (this.openingOrbit) {
      const shot = this.openingOrbit;
      shot.elapsed += dt;
      const remaining = 1 - clamp(shot.elapsed / 3.6, 0, 1);
      this.yaw = this.yawT = this.yaw0 - 5.5 * remaining ** 2.3;
      this.pitch = this.pitchT = shot.pitch + 0.28 * remaining ** 1.5;
      this.lastInteract = now;
      if (remaining === 0) this.openingOrbit = null;
    } else if (!this.cameraReduced && !this.dragging && !this.anim && !this.zoomAnchor && this.sel < 0 && this.hov < 0 && !this.match) {
      this.glide(now, dt);
    }
    const kf = this.cameraReduced ? 1 : 1 - Math.exp(-dt * (this.dragging ? 32 : 18));
    this.yaw = settle(this.yaw, this.yawT, kf, 0.0001);
    this.pitch = settle(this.pitch, this.pitchT, kf, 0.0001);
    this.updateHoverEffects(dt);
    if (this.focusDisplay) {
      const target = Number(this.sel >= 0);
      const step = this.reduced ? 1 : 1 - Math.exp(-dt * (target ? 4.8 : 6));
      this.focusDisplay.amount = settle(this.focusDisplay.amount, target, step, 0.003);
      if (target === 0 && this.focusDisplay.amount === 0) this.focusDisplay = null;
    }
    this.project(dt);
    this.draw(dt);
    // Moving discs may pass beneath a still pointer. They need a direct hit to claim it.
    if (this.hoverPoint && !this.dragging && !this.anim && !this.zoomAnchor) {
      this.setHover(this.findHover(this.hoverPoint, false));
    }
  }

  private updateHoverEffects(dt: number): void {
    if (this.hov >= 0 && !this.hoverEffects.has(this.hov)) this.hoverEffects.set(this.hov, 0);
    if (!this.hoverEffects.size && this.hoverAmount === 0) return;
    this.hoverInfluence.fill(0);
    this.hoverAmount = 0;
    for (const [i, previous] of this.hoverEffects) {
      const active = i === this.hov;
      const step = this.reduced ? 1 : 1 - Math.exp(-dt * (active ? 6.5 : 7));
      const strength = settle(previous, Number(active), step, 0.004);
      if (!active && strength === 0) {
        this.hoverEffects.delete(i);
        continue;
      }
      this.hoverEffects.set(i, strength);
      this.hoverAmount = Math.max(this.hoverAmount, strength);
      this.hoverInfluence[i] = Math.max(this.hoverInfluence[i], strength);
      for (const neighbor of this.adj[i]) {
        this.hoverInfluence[neighbor] = Math.max(this.hoverInfluence[neighbor], strength);
      }
    }
  }

  private glide(now: number, dt: number): void {
    if (Math.abs(this.yawVelocity) > 0.02 || Math.abs(this.pitchVelocity) > 0.02) {
      const decay = Math.exp(-dt * GLIDE_DECAY);
      const travel = (1 - decay) / GLIDE_DECAY;
      this.yawT += this.yawVelocity * travel;
      this.pitchT = clamp(this.pitchT + this.pitchVelocity * travel, -PITCH_LIMIT, PITCH_LIMIT);
      this.yawVelocity *= decay;
      this.pitchVelocity *= decay;
      this.lastInteract = now;
      return;
    }
    if (this.track >= 0) return;
    const ramp = clamp((now - this.lastInteract - 500) / 1400, 0, 1);
    const drift = dt * ramp * ramp * (3 - 2 * ramp);
    if (this.swayAmp <= 0) {
      this.yawT += drift * 0.045;
      return;
    }
    // The course map sways around its front view so the prerequisite tiers stay readable.
    const angle = Math.atan2(Math.sin(this.yawT - this.yaw0), Math.cos(this.yawT - this.yaw0));
    if (angle > this.swayAmp) this.swayDir = -1;
    else if (angle < -this.swayAmp) this.swayDir = 1;
    const edge = 0.3 + 0.7 * Math.cos(clamp(angle / this.swayAmp, -1, 1) * Math.PI / 2);
    this.yawT += drift * 0.07 * edge * this.swayDir;
  }

  private nodePosition(i: number, includeAttraction = true): number[] {
    const { x, y, z } = this.nodes[i];
    const k = i * 3;
    this.tmp[0] = x + this.ambientOffsets[k];
    this.tmp[1] = y + this.ambientOffsets[k + 1];
    this.tmp[2] = z + this.ambientOffsets[k + 2];
    if (includeAttraction && !this.reduced && this.hasAttractionOffsets) {
      this.tmp[0] += this.attractionOffsets[k];
      this.tmp[1] += this.attractionOffsets[k + 1];
      this.tmp[2] += this.attractionOffsets[k + 2];
    }
    return this.tmp;
  }

  private updateAmbient(i: number, step: number): void {
    if (i === this.hov || i === this.sel) return; // keep the disc under the pointer or focus ring steady
    const { x, y, z } = this.nodes[i];
    const phase = i * 2.39;
    const t = this.floatTime * (0.58 + 0.075 * (i % 7));
    const scale = (this.osReduced ? 0.55 : 1) * (this.directed ? 0.35 : 1);
    const amount = this.cloudR * (0.014 + 0.002 * (i % 5)) * Math.min(1, this.floatTime * 2) * scale;
    const delay = ((i * 7) % 23) / 96;
    const spread = -0.48 * (1 - clamp((this.spreadTime - delay) / (1 - delay), 0, 1)) ** 2;
    const k = i * 3, offset = this.ambientOffsets;
    offset[k] = lerp(offset[k], x * spread + amount * Math.sin(t + phase), step);
    offset[k + 1] = lerp(offset[k + 1], y * spread + amount * Math.cos(t * 1.22 + phase * 1.7), step);
    offset[k + 2] = lerp(offset[k + 2], z * spread + amount * 0.65 * Math.sin(t * 0.68 + phase * 2.1), step);
  }

  private pullAxis(i: number, target: number, dt: number, rate: number, decay: number): void {
    // A critically damped step keeps velocity continuous when focus changes mid-flight.
    const gap = this.attractionOffsets[i] - target;
    const speed = this.attractionVelocity[i];
    if (gap === 0 && speed === 0) return;
    const impulse = (speed + rate * gap) * dt;
    const remaining = (gap + impulse) * decay;
    const nextSpeed = (speed - rate * impulse) * decay;
    if (Math.abs(remaining) < 0.012 && Math.abs(nextSpeed) < 0.08) {
      this.attractionOffsets[i] = target;
      this.attractionVelocity[i] = 0;
    } else {
      this.attractionOffsets[i] = target + remaining;
      this.attractionVelocity[i] = nextSpeed;
    }
  }

  private project(dt: number): void {
    const n = this.nodes.length;
    const cp = Math.cos(this.pitch), sp = Math.sin(this.pitch), cy = Math.cos(this.yaw), sy = Math.sin(this.yaw);
    const c = this.cam;
    c.cx = this.tx + this.dist * cp * sy; c.cy = this.ty + this.dist * sp; c.cz = this.tz + this.dist * cp * cy;
    c.fx = -cp * sy; c.fy = -sp; c.fz = -cp * cy;
    c.rx = cy; c.ry = 0; c.rz = -sy;
    c.ux = -sp * sy; c.uy = cp; c.uz = -sp * cy;
    c.focal = (0.5 * this.h) / Math.tan(this.fov / 2);
    const L = this.w > 820 ? this.insetL : 0;
    c.ox = (this.w + L - this.insetR) / 2; c.oy = (this.h - this.insetB) / 2;
    c.sc = 1;
    const { SX, SY, SZ, SR, CO, PRJ, VIS } = this;
    const vk = clamp(Math.min(this.w, this.h * 1.45) / 900, 0.72, 1.3);
    const F = Math.max(30, this.dist * c.sc);
    const ambient = this.reduced || this.dragging || this.zoomAnchor ? 0 : 1 - Math.exp(-dt * 15);
    // thin-lens circle of confusion: the focal plane sits at the orbit target; a small dead zone keeps the
    // whole cloud sharp when it is seen from afar, and blur grows quickly as the camera moves in
    const A = 2.4 * c.focal;
    const focus = this.reduced ? -1 : this.sel >= 0 ? this.sel : this.hov;
    const display = this.focusDisplay;
    const focusStep = this.reduced ? 1 : 1 - Math.exp(-dt * 17);
    const ratio = this.directed ? 0.18 : 0.3;
    if (focus !== this.attractionFocus) {
      this.attractionFocus = focus;
      this.attractionMembers.fill(0);
      if (focus >= 0) for (const i of this.adj[focus]) if (this.trackAllows(i)) this.attractionMembers[i] = 1;
    }
    const [fx, fy, fz] = focus >= 0 ? this.nodePosition(focus) : [0, 0, 0];
    const updateOffsets = focus >= 0 || this.hasAttractionOffsets;
    const attractionRate = focus >= 0 ? 12 : 11;
    const attractionDecay = Math.exp(-dt * attractionRate);
    const advanceAttraction = dt > 0 && !this.dragging && !this.zoomAnchor;
    let hasOffsets = false;
    for (let i = 0; i < n; i++) {
      const nd = this.nodes[i];
      if (ambient > 0) this.updateAmbient(i, ambient);
      let [x, y, z0] = this.nodePosition(i, false);
      if (updateOffsets) {
        const offsets = this.attractionOffsets;
        const k = i * 3;
        // Pin the hovered and selected discs so their hit targets stay fixed while neighbors move.
        if (i === focus || i === this.hov) {
          this.attractionVelocity[k] = 0;
          this.attractionVelocity[k + 1] = 0;
          this.attractionVelocity[k + 2] = 0;
        } else if (advanceAttraction) {
          let ax = 0, ay = 0, az = 0;
          if (this.attractionMembers[i]) {
            ax = fx - x; ay = fy - y; az = fz - z0;
            const pull = Math.min(ratio, this.cloudR * ratio / Math.max(1, Math.hypot(ax, ay, az)));
            ax *= pull; ay *= pull; az *= pull;
          }
          this.pullAxis(k, ax, dt, attractionRate, attractionDecay);
          this.pullAxis(k + 1, ay, dt, attractionRate, attractionDecay);
          this.pullAxis(k + 2, az, dt, attractionRate, attractionDecay);
        }
        x += offsets[k]; y += offsets[k + 1]; z0 += offsets[k + 2];
        hasOffsets ||= offsets[k] !== 0 || offsets[k + 1] !== 0 || offsets[k + 2] !== 0
          || this.attractionVelocity[k] !== 0 || this.attractionVelocity[k + 1] !== 0 || this.attractionVelocity[k + 2] !== 0;
      }
      const dx = x - c.cx, dy = y - c.cy, dz = z0 - c.cz;
      const z = dx * c.fx + dy * c.fy + dz * c.fz;
      if (z < 8 || this.trackOpacity(i) === 0) { PRJ[i] = 0; VIS[i] = 0; continue; }
      const s = c.focal / z;
      SX[i] = c.ox + (dx * c.rx + dy * c.ry + dz * c.rz) * s;
      SY[i] = c.oy - (dx * c.ux + dy * c.uy + dz * c.uz) * s;
      SZ[i] = z;
      const base = this.directed ? 2.3 + 8.4 * nd.imp ** 1.25 : 1.8 + 19 * nd.imp ** 1.6;
      const breathing = this.reduced || this.directed || i === this.hov || i === this.sel
        ? 1 : 1 + (this.osReduced ? 0.007 : 0.013) * Math.sin(this.floatTime * 0.74 + i * 1.34);
      const radius = Math.min(base * this.nodeScale * vk * Math.pow((this.homeDist * c.sc) / z, 0.92) * breathing, this.directed ? 30 : 25);
      const defocus = A * Math.abs(1 / F - 1 / z) * 0.5;
      const co = Math.max(0, defocus - (this.directed ? 2.2 : 3)) * vk;
      SR[i] = radius;
      CO[i] = co;
      if (!this.directed) {
        const role = i === display?.index ? 17 : display?.neighbors.has(i) ? 6 : 0;
        const amount = role > 0 ? display?.amount ?? 0 : 0;
        const k = i * 2, projection = this.focusProjection;
        const boost = Math.max(0, role * vk - radius) * amount;
        projection[k] = settle(projection[k], boost, focusStep, 0.02);
        projection[k + 1] = settle(projection[k + 1], amount, focusStep, 0.002);
        SR[i] += projection[k];
        CO[i] = lerp(co, Math.min(co, 0.7), projection[k + 1]);
      }
      PRJ[i] = 1;
      VIS[i] = SX[i] > -60 && SX[i] < this.w + 60 && SY[i] > -60 && SY[i] < this.h + 60 ? 1 : 0;
    }
    this.hasAttractionOffsets = hasOffsets;
  }

  private measureLabel(index: number, font: string, limit: number, wrap: boolean): LabelMetrics {
    const key = `${index}|${font}|${limit}|${wrap}`;
    const cached = this.labelMetrics.get(key);
    if (cached) return cached;

    const text = this.labelText[index];
    const measure = (line: string) => this.ctx.measureText(line).width;
    const shorten = (line: string, ellipsis = '') => {
      const fullWidth = measure(line);
      if (fullWidth <= limit) return line;
      let length = Math.floor(line.length * (limit - measure(ellipsis)) / fullWidth);
      let prefix = line.slice(0, Math.max(0, length)).trimEnd() + ellipsis;
      while (length > 0 && measure(prefix) > limit) {
        prefix = line.slice(0, --length).trimEnd() + ellipsis;
      }
      return prefix;
    };
    const lines = [shorten(text, '…')];
    if (wrap && lines[0] !== text) {
      const head = shorten(text);
      const split = text.lastIndexOf(' ', head.length);
      if (split > 0) {
        lines[0] = text.slice(0, split);
        lines.push(shorten(text.slice(split).trimStart(), '…'));
      }
    }
    const metrics = { lines, width: Math.max(...lines.map(measure)) };
    this.labelMetrics.set(key, metrics);
    return metrics;
  }

  /* ---------------- drawing ---------------- */
  private draw(dt: number): void {
    const ctx = this.ctx, w = this.w, h = this.h;
    const n = this.nodes.length;
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    if (!n) return;
    const { SX, SY, SZ, SR, CO, PRJ, VIS } = this;
    const fl = this.flood;
    const bg = mixc(this.paper, this.hue, fl);
    const fg = mixc(this.ink, FLOOD_INK, fl);
    const fgS = rgb(fg), bgS = rgb(bg);
    const pigment = (i: number) => this.pigments[this.nodes[i].group] ?? this.pigments[0];
    const accent = (i: number) => rgb(mixc(pigment(i).accent, FLOOD_INK, fl));
    const order = this.order;
    order.length = 0;
    for (let i = 0; i < n; i++) if (VIS[i]) order.push(i);
    order.sort((a, b) => SZ[b] - SZ[a]);
    const F = this.dist * this.cam.sc;
    const R = this.cloudR;
    const fog = (z: number) => clamp((z - (F - 0.5 * R)) / (1.7 * R), 0, 1);
    const sel = this.sel, hov = this.hov, nb = this.nbSet;
    const display = this.focusDisplay;
    const focusAmount = display?.amount ?? 0;
    const isBackdrop = (i: number): boolean => !!display && i !== display.index && !display.neighbors.has(i);
    const selectionAge = this.time - this.selectionAt;
    const selected = this.reduced ? 1 : easeO(clamp(selectionAge / 0.2, 0, 1));
    const dimOf = (i: number) => {
      let d = 1;
      if (sel < 0) d *= 1 - (this.directed ? 0.55 : 0.72) * Math.max(0, this.hoverAmount - this.hoverInfluence[i]);
      if (this.match && !this.match.has(i)) d *= 0.14;
      return d;
    };
    const intro = this.reduced ? 1 : easeO(clamp(this.introT * 1.6, 0, 1));
    const closeness = clamp(this.homeDist / Math.max(60, this.dist) - 1, 0, 2.2);
    const detail = clamp((closeness - 0.12) / 1.25, 0, 1);
    const contrast = (i: number): number => {
      if (i === sel) return 1;
      const nd = this.nodes[i];
      if (this.directed) {
        const near = nd.lead ? 1 : nd.state === 2 ? 0.76 : 0.92;
        return lerp(near * (1 - 0.26 * fog(SZ[i])), 1, this.hoverInfluence[i]);
      }
      const depth = clamp((F + 0.62 * R - SZ[i]) / (1.18 * R), 0, 1);
      const weight = clamp(depth * (0.22 + 0.62 * nd.imp) + (nd.imp - 0.19) * 1.2, 0, 1);
      const reveal = nb?.has(i) || this.match?.has(i) || (this.track >= 0 && nd.group === this.track);
      const strength = Math.max(reveal ? 0.78 : 0, 0.88 * this.hoverInfluence[i]);
      const shade = lerp(0.035 + 0.89 * weight ** 1.45, 0.57 + 0.36 * nd.imp, Math.max(strength, detail));
      return lerp(shade, 1, this.hoverEffects.get(i) ?? 0);
    };

    // Keep within-track prerequisites readable at rest and bring the other paths forward on focus.
    const calm = this.directed ? (0.127 + 0.062 * detail) * (1 - 0.85 * focusAmount) * intro : 0.09 * (detail * (1 - focusAmount)) ** 2 * intro;
    if (calm > 0.002) {
      const segs = this.segs;
      for (const s of segs) s.length = 0;
      for (const [a, b] of this.edges) {
        if (!PRJ[a] || !PRJ[b] || (!VIS[a] && !VIS[b])) continue;
        const fade = Math.round(this.trackEdgeOpacity(a, b) * FILTER_EDGE_STEPS);
        if (fade === 0) continue;
        const depth = Math.min(3, Math.floor(fog((SZ[a] + SZ[b]) / 2) * 4));
        const crossTrack = this.directed && this.nodes[a].group !== this.nodes[b].group;
        const dim = crossTrack || dimOf(a) < 0.5 || dimOf(b) < 0.5;
        segs[fade * 8 + depth * 2 + Number(dim)].push(SX[a], SY[a], SX[b], SY[b]);
      }
      ctx.strokeStyle = fgS;
      ctx.lineWidth = 0.8;
      for (let k = 0; k < segs.length; k++) {
        const arr = segs[k];
        if (!arr.length) continue;
        const depth = (k & 7) >> 1;
        ctx.globalAlpha = ((k >> 3) / FILTER_EDGE_STEPS) * (1 - 0.2 * depth) ** 2 * calm * (k & 1 ? 0.2 : 1);
        ctx.beginPath();
        for (let q = 0; q < arr.length; q += 4) { ctx.moveTo(arr[q], arr[q + 1]); ctx.lineTo(arr[q + 2], arr[q + 3]); }
        ctx.stroke();
      }
    }

    // Sparse beads flow outward along the active curved paths.
    this.seenE.fill(0);
    const bead = (from: number, to: number, cx: number, cy: number, e: number, strong: boolean, activation: number, color: string) => {
      if (this.reduced) return;
      const x0 = SX[from], y0 = SY[from], x1 = SX[to], y1 = SY[to];
      const len = Math.hypot(x1 - x0, y1 - y0);
      if (len < 22) return;
      const density = clamp(len / (this.directed ? 20 : 30), 0, this.directed ? 20 : 8);
      const count = Math.ceil(density);
      const blur = 1 - 0.5 * Math.min(1, (CO[from] + CO[to]) / 40);
      ctx.fillStyle = color;
      for (let q = 0; q < count; q++) {
        const variation = ((e * 73 + q * 37) % 101) / 100;
        const phase = q * 0.618 + e * 0.382 + variation * 0.12;
        const speed = this.directed ? 0.12 : 0.13 + 0.15 * variation;
        const u = (phase + this.time * speed) % 1;
        const rad = (strong ? 1.05 : 0.9) + variation * 0.62;
        const presence = Math.min(1, density - q, (len - 22) / 12);
        ctx.globalAlpha = (strong ? 0.94 : 0.9) * Math.min(1, u * 8, (1 - u) * 8) * presence * blur * activation * intro;
        const x = lerp(lerp(x0, cx, u), lerp(cx, x1, u), u);
        const y = lerp(lerp(y0, cy, u), lerp(cy, y1, u), u);
        ctx.beginPath(); ctx.arc(x, y, rad, 0, TAU); ctx.fill();
      }
    };
    const lit = (i: number, activation: number, strong: boolean) => {
      const color = accent(i);
      ctx.strokeStyle = color;
      for (const e of this.inc[i]) {
        const a = this.edges[e][0], b = this.edges[e][1];
        if (!PRJ[a] || !PRJ[b]) continue;
        const edgeActivation = activation * this.trackEdgeOpacity(a, b);
        if (edgeActivation < 0.002) continue;
        if (!strong && sel >= 0 && (isBackdrop(a) || isBackdrop(b))) continue;
        if (this.seenE[e] && !strong) continue;
        this.seenE[e] = 1;
        const blur = 1 - 0.45 * Math.min(1, (CO[a] + CO[b]) / 50);
        ctx.globalAlpha = (strong ? 0.47 : 0.28) * blur * edgeActivation * intro;
        ctx.lineWidth = strong ? 0.95 : 0.85;
        const bend = (e % 2 ? 1 : -1) * (this.directed ? 0.07 : 0.14);
        const cx = (SX[a] + SX[b]) / 2 - (SY[b] - SY[a]) * bend;
        const cy = (SY[a] + SY[b]) / 2 + (SX[b] - SX[a]) * bend;
        ctx.beginPath(); ctx.moveTo(SX[a], SY[a]); ctx.quadraticCurveTo(cx, cy, SX[b], SY[b]); ctx.stroke();
        const from = this.directed ? a : (a === i ? a : b);
        bead(from, from === a ? b : a, cx, cy, e, strong, edgeActivation, color);
      }
    };
    if (sel >= 0) lit(sel, selected, true);
    if (hov >= 0 && hov !== sel) lit(hov, this.hoverEffects.get(hov) ?? 0, false);
    for (const [i, strength] of this.hoverEffects) if (i !== sel && i !== hov) lit(i, strength, false);

    // 3 · discs, far to near. Out-of-focus discs grow, pale and soften into bokeh.
    for (const i of order) {
      const nd = this.nodes[i];
      const backdrop = isBackdrop(i) ? focusAmount : 0;
      const r = lerp(SR[i], clamp(SR[i], 3, 17), backdrop);
      const co = lerp(CO[i], clamp(CO[i] + 1.2, 1.2, 4.5), backdrop);
      const rr = Math.hypot(r, co);
      const soft = clamp(co / rr, 0, 1);
      let a = contrast(i) * dimOf(i) * intro * this.trackOpacity(i);
      a = lerp(a, Math.min(0.09, a * 0.2), backdrop);
      a *= 0.12 + 0.88 * (r / rr) ** 1.4;
      if (fl > 0.001) a *= lerp(1, 0.47 + 0.53 * nd.imp, fl);
      this.nodeOpacity[i] = a;
      if (a < 0.025) continue;
      const colors = pigment(i);
      const depth = clamp((F + 0.62 * R - SZ[i]) / (1.14 * R), 0, 1);
      const warmth = i === sel ? 1 : Math.max(this.hoverEffects.get(i) ?? 0, this.hoverInfluence[i] * 0.68, nb?.has(i) ? 0.75 * focusAmount : 0);
      let col = mixc(colors.shade, colors.ink, Math.min(1, 0.2 + depth * 0.7 + nd.imp * 0.22));
      if (this.directed && nd.lead) col = mixc(colors.accent, FLOOD_INK, 0.48);
      if (warmth > 0) col = mixc(col, colors.accent, warmth);
      if (backdrop > 0) col = mixc(col, this.ink, 0.55 * backdrop);
      if (fl > 0.001) col = mixc(col, colors.wash, fl);
      ctx.globalAlpha = a;
      if (co > 0.85 && soft > 0.085) {
        const x = SX[i], y = SY[i];
        const g = ctx.createRadialGradient(x, y, 0, x, y, rr);
        const edge = Math.min(0.64, soft * 0.78);
        g.addColorStop(0, rgb(col));
        g.addColorStop(1 - edge, rgba(col, 1 - 0.26 * soft));
        g.addColorStop(1, rgba(col, 0));
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(x, y, rr, 0, TAU); ctx.fill();
        continue;
      }
      ctx.beginPath();
      ctx.arc(SX[i], SY[i], rr, 0, TAU);
      if (nd.state === 2) {
        ctx.fillStyle = bgS; ctx.fill();
        ctx.globalAlpha = a * (nd.lead ? 0.46 : 0.14);
        ctx.fillStyle = rgb(col); ctx.fill();
        ctx.globalAlpha = a * 0.78;
        ctx.lineWidth = nd.lead ? 1.35 : 1.05;
        ctx.strokeStyle = nd.lead ? accent(i) : rgb(col);
        ctx.stroke();
      } else {
        const shadingWeight = this.directed ? 0 : clamp((r - 7) / 4, 0, 1);
        if (shadingWeight > 0) {
          const x = SX[i], y = SY[i];
          const shading = ctx.createLinearGradient(x - r * 0.6, y - r, x + r * 0.6, y + r);
          shading.addColorStop(0, rgb(mixc(col, LIGHT, shadingWeight * (0.12 + 0.045 * warmth))));
          shading.addColorStop(0.64, rgb(col));
          shading.addColorStop(1, rgb(mixc(col, FLOOD_INK, shadingWeight * (0.08 + 0.07 * warmth))));
          ctx.fillStyle = shading;
        } else ctx.fillStyle = rgb(col);
        ctx.fill();
        if (this.directed && nd.lead && sel !== i) {
          ctx.globalAlpha = a * 0.83;
          ctx.lineWidth = 1.2;
          ctx.strokeStyle = rgb(mixc(colors.accent, FLOOD_INK, fl));
          ctx.stroke();
          ctx.globalAlpha = a;
        }
        if (nd.state === 1) {
          ctx.beginPath(); ctx.arc(SX[i], SY[i], Math.max(1, r * 0.36), 0, TAU);
          ctx.fillStyle = bgS; ctx.fill();
        }
      }
    }
    const ring = (i: number, pad: number, lw: number, a: number, stroke: string) => {
      ctx.globalAlpha = a * this.trackOpacity(i); ctx.lineWidth = lw; ctx.strokeStyle = stroke;
      ctx.beginPath(); ctx.arc(SX[i], SY[i], SR[i] + pad, 0, TAU); ctx.stroke();
    };
    if (sel >= 0 && PRJ[sel]) {
      const gap = 4 * (1 - selected);
      const color = this.directed ? fgS : accent(sel);
      ring(sel, 2.4 + gap, 2.6, 0.72 * selected, bgS);
      ring(sel, 4.2 + gap, 1.2, selected, color);
      if (!this.directed) ring(sel, 6.5 + gap, 1, 0.22 * selected, color);
    }
    for (const [i, strength] of this.hoverEffects) {
      if (i === sel || !PRJ[i]) continue;
      const opacity = (i === hov ? strength : strength ** 2.2) * (isBackdrop(i) ? 1 - focusAmount : 1);
      const gap = i === hov ? 4 * (1 - strength) : 0;
      ring(i, 1.5 + gap, 2.2, 0.65 * opacity, bgS);
      ring(i, 3.1 + gap, 1.15, 0.94 * opacity, this.directed ? fgS : accent(i));
    }

    // Settle label opacity separately from the discs, and keep established placements when they still fit.
    const compact = w <= 820;
    const right = w - this.insetR - 10;
    const top = compact && this.insetB < 6 ? 98 : 61;
    const bottom = h - this.insetB - (this.insetB > 6 ? 7 : 48);
    const availableHeight = Math.max(0, bottom - top);
    const maxLabels = Math.round(clamp(right * availableHeight / (compact ? 28500 : 33000), 4, compact ? 14 : 31));
    const courseOverview = this.directed && this.track < 0 && !this.match;
    const candidates = this.labelCandidates;
    const opacity = this.labelOpacity;
    const target = this.labelTarget;
    const priority = this.labelPriority;
    candidates.length = 0;
    target.fill(0);
    const fadeIn = this.cameraReduced ? 1 : 1 - Math.exp(-dt * 12);
    const fadeOut = this.cameraReduced ? 1 : 1 - Math.exp(-dt * 14);

    for (let i = 0; i < n; i++) {
      const active = i === sel || i === hov;
      if (!VIS[i] || SX[i] < 0 || SX[i] > right + 10 || SY[i] < 0 || SY[i] > bottom + 30) {
        opacity[i] = settle(opacity[i], 0, fadeOut, 0.004);
        continue;
      }
      const nd = this.nodes[i];
      const neighbor = nb?.has(i) ?? false;
      const hover = this.hoverInfluence[i];
      const lead = this.directed && !!nd.lead;
      const clarity = 1 - 0.88 * clamp(CO[i] / 25, 0, 1);
      const disc = this.nodeOpacity[i];
      const base = (0.27 + 0.62 * nd.imp) * Math.min(1, disc * 1.35) * clarity;
      const related = Math.max(neighbor ? 0.81 * focusAmount : 0, 0.74 * hover) * clarity;
      const visible = disc >= (this.directed ? 0.12 : 0.2) && !isBackdrop(i) && (!courseOverview || lead);
      target[i] = active ? (i === sel ? 1 : 0.52 + 0.48 * (this.hoverEffects.get(i) ?? 0)) : Math.max(visible ? Math.max(base, lead ? 0.8 * dimOf(i) : 0) : 0, related);
      if (!this.trackAllows(i)) target[i] = 0;
      if (target[i] < 0.045 && opacity[i] < 0.018) continue;
      const tier = i === sel ? 3000 : i === hov ? 2000 : neighbor || hover > 0.28 ? 1000 : lead ? 600 : 0;
      priority[i] = tier + nd.imp * 50 + target[i] * 50 + opacity[i] * 20;
      candidates.push(i);
    }
    candidates.sort((a, b) => priority[b] - priority[a] || a - b);

    const placed: number[] = [];
    for (const i of order) {
      const active = i === sel || i === hov;
      if (!active && (this.nodeOpacity[i] < 0.42 || SR[i] < 6.5 || CO[i] > 5)) continue;
      const r = SR[i] * (active ? 1 : 0.74) + (active ? 5 : 1);
      placed.push(SX[i] - r, SY[i] - r, SX[i] + r, SY[i] + r);
    }
    const free = (left: number, y0: number, right: number, y1: number): boolean => {
      for (let i = 0; i < placed.length; i += 4) {
        if (left < placed[i + 2] && right > placed[i] && y0 < placed[i + 3] && y1 > placed[i + 1]) return false;
      }
      return true;
    };
    let count = 0;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    const lsp = ctx as unknown as { letterSpacing?: string };
    const hasSpacing = 'letterSpacing' in ctx;
    for (const i of candidates) {
      const selectedLabel = i === sel;
      const active = selectedLabel || i === hov;
      const related = priority[i] >= 1000;
      const lead = this.directed && !!this.nodes[i].lead;
      const mustPlace = active || (lead && !compact);
      const wanted = count < maxLabels || active || lead ? target[i] : 0;
      if (wanted < 0.018 && opacity[i] < 0.018) { opacity[i] = 0; continue; }

      const nd = this.nodes[i];
      const perspective = clamp((this.homeDist / SZ[i]) ** 0.22, 0.94, 1.12);
      const baseSize = selectedLabel ? (compact ? 12.5 : 14) : active || lead ? (compact ? 11.5 : 12.5) : 8.7 + nd.imp * 2.3;
      const size = Math.round(baseSize * (active || lead || compact ? 1 : perspective) * 2) / 2;
      const font = `${selectedLabel ? 640 : active || lead ? 600 : related ? 540 : 480} ${size}px ${MONO}`;
      ctx.font = font;
      if (hasSpacing) lsp.letterSpacing = `${(size * (active ? 0.036 : 0.052)).toFixed(2)}px`;
      const limit = Math.max(16, Math.floor(Math.min(right - 16, active ? (compact ? 178 : 230) : (compact ? 114 : 156)) / 8) * 8);
      const { lines, width } = this.measureLabel(i, font, limit, active || lead);
      if (width > right - 16 || availableHeight < size + 4) {
        opacity[i] = settle(opacity[i], 0, fadeOut, 0.004);
        continue;
      }
      const lineHeight = size * 1.2;
      const halfWidth = width / 2 + (active ? 4 : 3);
      const halfHeight = (size + (lines.length - 1) * lineHeight) / 2 + 2;
      const r = Math.hypot(SR[i], Math.min(CO[i], 8)) + (active ? 6 : 3);
      const x = SX[i], y = SY[i];
      const minX = 8 + halfWidth, maxX = right - halfWidth;
      const above = y - r - halfHeight, below = y + r + halfHeight;
      const spots: [number, number][] = [
        [clamp(x, minX, maxX), above],
        [clamp(x, minX, maxX), below],
        [x + r + halfWidth, y],
        [x - r - halfWidth, y],
      ];
      const previous = this.labelAnchor[i];
      const alternatives = related || lead ? [0, 1, 2, 3] : compact ? [0, 1] : [0];
      const slots = previous < 0 ? alternatives : [previous, ...alternatives];
      let slot = -1;
      for (const candidate of slots) {
        const [cx, cy] = spots[candidate];
        if (cx < minX || cx > maxX || cy - halfHeight < top || cy + halfHeight > bottom) continue;
        if (!free(cx - halfWidth, cy - halfHeight, cx + halfWidth, cy + halfHeight)) continue;
        slot = candidate;
        break;
      }
      if (slot < 0 && !mustPlace) {
        opacity[i] = settle(opacity[i], 0, fadeOut, 0.004);
        continue;
      }
      if (slot < 0) slot = above - halfHeight >= top ? 0 : 1;
      const [cx, desiredY] = spots[slot];
      const cy = mustPlace ? clamp(desiredY, top + halfHeight, Math.max(top + halfHeight, bottom - halfHeight)) : desiredY;
      this.labelAnchor[i] = slot;
      placed.push(cx - halfWidth, cy - halfHeight, cx + halfWidth, cy + halfHeight);
      if (wanted >= 0.045) count++;

      const next = settle(opacity[i], wanted, wanted > opacity[i] ? fadeIn : fadeOut, 0.004);
      opacity[i] = next;
      if (next < 0.018) continue;

      ctx.lineWidth = active ? 3 : 1.8;
      ctx.strokeStyle = bgS;
      ctx.fillStyle = fgS;
      let lineY = cy - (lines.length - 1) * lineHeight / 2;
      for (const line of lines) {
        ctx.globalAlpha = next * this.trackOpacity(i) * (related || this.directed ? 0.85 : 0.6);
        ctx.strokeText(line, cx, lineY);
        ctx.globalAlpha = next * this.trackOpacity(i);
        ctx.fillText(line, cx, lineY);
        lineY += lineHeight;
      }
    }
    if (hasSpacing) lsp.letterSpacing = '0px';
    ctx.globalAlpha = 1;
  }

  /* ---------------- interaction ---------------- */
  private canHover(i: number): boolean {
    return this.trackAllows(i) && (this.directed || this.sel < 0 || i === this.sel || this.nbSet?.has(i) === true);
  }

  private pick(x: number, y: number, kind: 'tap' | 'hover' | 'direct-hover' = 'tap'): number {
    let best = -1, bestRank = Infinity, bestScore = Infinity;
    const hover = kind !== 'tap';
    const floor = kind === 'direct-hover' ? 0.22 : hover ? 0.085 : this.sel >= 0 ? 0.035 : 0.06;
    for (const i of this.order) {
      if (!this.trackAllows(i) || this.CO[i] > 12 || this.nodeOpacity[i] < floor || (hover && !this.canHover(i))) continue;
      const dx = x - this.SX[i], dy = y - this.SY[i];
      const radius = this.SR[i];
      const rr = kind === 'tap' ? Math.max(radius + 4, 9) : kind === 'hover' ? Math.max(radius + 2, 6) : radius;
      const d2 = dx * dx + dy * dy;
      if (d2 > rr * rr) continue;
      const solid = this.nodeOpacity[i] >= 0.23 && this.CO[i] < 5;
      const inside = d2 <= radius ** 2;
      const rank = inside ? (solid ? 0 : 1) : (solid ? 2 : 3);
      const score = inside ? this.SZ[i] : Math.sqrt(d2) - radius;
      if (rank < bestRank || (rank === bestRank && score < bestScore)) {
        best = i;
        bestRank = rank;
        bestScore = score;
      }
    }
    return best;
  }

  private findHover(at: Point, pointerMoved: boolean): number {
    const current = this.hov;
    const distance = current >= 0 ? Math.hypot(at.x - this.SX[current], at.y - this.SY[current]) : Infinity;
    const held = current >= 0 && this.VIS[current] && this.canHover(current)
      && this.CO[current] <= 12 && this.nodeOpacity[current] >= 0.045
      && distance <= Math.max(this.SR[current] + 4, 8);
    if (held && !pointerMoved) return current;

    const next = this.pick(at.x, at.y, pointerMoved ? 'hover' : 'direct-hover');
    if (!held || next === current) return next;
    // Permit a clear handoff to an adjacent disc without bouncing at shared edges.
    if (next >= 0 && distance > this.SR[current] * 0.8
      && Math.hypot(at.x - this.SX[next], at.y - this.SY[next]) <= this.SR[next] * 0.82) return next;
    return current;
  }

  private setHover(i: number): void {
    if (i >= 0 && !this.canHover(i)) i = -1;
    if (i === this.hov) return;
    this.hov = i;
    this.lastInteract = performance.now();
    this.yawVelocity = 0;
    this.pitchVelocity = 0;
    this.canvas.style.cursor = i >= 0 ? 'pointer' : '';
    this.onHover(i >= 0 ? this.nodes[i].id : null);
    this.requestFrame();
  }

  private bind(): void {
    const c = this.canvas;
    const pts = new Map<number, Point>();
    let moved = 0, downT = 0, lastMove = 0, pinch = 0;
    const local = (x: number, y: number): Point => {
      const r = c.getBoundingClientRect();
      return { x: x - r.left, y: y - r.top };
    };
    const beginGesture = () => {
      this.cancelFlight();
      this.zoomT = this.dist;
      this.zoomAnchor = null;
      this.yawT = this.yaw;
      this.pitchT = this.pitch;
      this.hoverPoint = null;
      this.setHover(-1);
    };
    const resetPinch = () => {
      const [a, b] = pts.values();
      pinch = Math.max(10, Math.hypot(a.x - b.x, a.y - b.y));
    };
    const zoomDistance = (distance: number) => clamp(distance, 40, Math.max(this.homeDist * 1.9, this.trackDistance * 1.25));
    c.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      c.setPointerCapture(e.pointerId);
      this.stopOpeningOrbit();
      if (e.pointerType === 'touch') {
        this.hoverPoint = null;
        this.setHover(-1);
      }
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      this.dragging = true;
      this.lastInteract = lastMove = performance.now();
      this.yawVelocity = 0;
      this.pitchVelocity = 0;
      if (pts.size === 1) {
        moved = 0;
        downT = lastMove;
      } else {
        moved = Infinity;
        beginGesture();
        resetPinch();
      }
    });
    c.addEventListener('pointermove', (e) => {
      const p = pts.get(e.pointerId);
      if (!p) {
        if (pts.size === 0 && e.pointerType !== 'touch') {
          const at = local(e.clientX, e.clientY);
          this.hoverPoint = at;
          this.setHover(this.findHover(at, true));
        }
        return;
      }
      const now = performance.now();
      const dx = e.clientX - p.x, dy = e.clientY - p.y;
      p.x = e.clientX; p.y = e.clientY;
      if (pts.size === 1) {
        const started = moved > 4;
        moved += Math.hypot(dx, dy);
        if (moved > 4) {
          if (!started) beginGesture();
          const yaw = -dx * 0.0055, pitch = dy * 0.0055;
          this.yawT += yaw;
          this.pitchT = clamp(this.pitchT + pitch, -PITCH_LIMIT, PITCH_LIMIT);
          const seconds = Math.max(0.008, (now - lastMove) / 1000);
          this.yawVelocity = lerp(this.yawVelocity, clamp(yaw / seconds, -1.8, 1.8), 0.6);
          this.pitchVelocity = lerp(this.pitchVelocity, clamp(pitch / seconds, -1.2, 1.2), 0.6);
          c.style.cursor = 'grabbing';
        }
      } else {
        const [a, b] = pts.values();
        const width = Math.max(10, Math.hypot(a.x - b.x, a.y - b.y));
        this.zoomT = zoomDistance(this.zoomT * pinch / width);
        this.zoomAnchor = local((a.x + b.x) / 2, (a.y + b.y) / 2);
        pinch = width;
      }
      this.lastInteract = lastMove = now;
      this.requestFrame();
    });
    const end = (e: PointerEvent) => {
      if (!pts.delete(e.pointerId)) return;
      if (pts.size >= 2) resetPinch();
      if (pts.size > 0) return;
      this.dragging = false;
      const now = performance.now();
      this.lastInteract = now;
      const released = e.type === 'pointerup';
      if (!released || now - lastMove > 80 || this.sel >= 0 || this.match) {
        this.yawVelocity = 0;
        this.pitchVelocity = 0;
      }
      c.style.cursor = this.hov >= 0 ? 'pointer' : '';
      if (released && moved <= 4 && now - downT < 600) {
        const at = local(e.clientX, e.clientY);
        const i = this.pick(at.x, at.y);
        if (i >= 0) this.onPick(this.nodes[i].id);
        else this.onEmptyPick();
      }
      this.requestFrame();
    };
    c.addEventListener('pointerup', end);
    c.addEventListener('pointercancel', end);
    c.addEventListener('lostpointercapture', end);
    c.addEventListener('pointerleave', () => {
      this.hoverPoint = null;
      this.setHover(-1);
    });
    c.addEventListener('wheel', (e) => {
      e.preventDefault();
      if (e.deltaY === 0) return;
      this.hoverPoint = null;
      this.setHover(-1);
      this.cancelFlight();
      this.yawT = this.yaw;
      this.pitchT = this.pitch;
      this.yawVelocity = 0;
      this.pitchVelocity = 0;
      const unit = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? this.h : 1;
      const delta = clamp(e.deltaY * unit, -240, 240);
      this.zoomT = zoomDistance(this.zoomT * Math.exp(delta * 0.0012));
      this.zoomAnchor = local(e.clientX, e.clientY);
      this.lastInteract = performance.now();
      this.requestFrame();
    }, { passive: false });
  }
}
