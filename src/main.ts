import './styles.css';
import raw from './generated/content.json';
import * as S from './store';
import type { Mode } from './store';
import type { Content, Lesson, Term } from './types';
import { GraphView, type GNode, type GView } from './graph/engine';
import { layout3D, layoutTree } from './graph/layout';
import { esc, I, srcList } from './ui';
import { renderBooks, renderBuild, renderReview, startQuizFor, type Ctx } from './views';

/* ------------------------------------------------------------------ data */
const C = raw as unknown as Content;
type GMode = 'terms' | 'course';
const MODES: { id: Mode; label: string; short: string }[] = [
  { id: 'terms', label: 'Glossary', short: 'Terms' },
  { id: 'course', label: 'Course map', short: 'Course' },
  { id: 'books', label: 'Books', short: 'Books' },
  { id: 'review', label: 'Review', short: 'Review' },
  { id: 'build', label: 'Build', short: 'Build' },
];
const isGraph = (m: Mode): m is GMode => m === 'terms' || m === 'course';
const TERM_LEVEL = ['', 'Foundation', 'Working knowledge', 'Deep end'];

const trackIdx = new Map(C.tracks.map((t, i) => [t.id, i]));
const trackBy = new Map(C.tracks.map((t) => [t.id, t]));
const termBy = new Map(C.terms.map((t) => [t.id, t]));
const lessonBy = new Map(C.lessons.map((l) => [l.id, l]));
const challengeBy = new Map(C.challenges.map((c) => [c.id, c]));
const trackName = (id: string): string => trackBy.get(id)?.name ?? id;
const dot = (id: string): string => `--tc:var(--t-${id})`;
const clamp = (v: number, a: number, b: number): number => Math.min(b, Math.max(a, v));
const sleep = (ms: number): Promise<void> => new Promise((r) => setTimeout(r, ms));

const $ = <T extends HTMLElement = HTMLElement>(id: string): T => {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Missing element #${id}`);
  return el as T;
};
const canvas = $<HTMLCanvasElement>('graph');
const splash = $('splash');
const modesEl = $('modes');
const legendEl = $('legend');
const progEl = $('prog');
const panel = $('panel');
const pageEl = $('page');
const ov = $('ov');
const a11y = $('a11y');
const graph = new GraphView(canvas);

/* ------------------------------------------------------------------ graph sets */
interface GSet { nodes: GNode[]; edges: [number, number][]; directed: boolean; view?: GView }
const sets: Partial<Record<GMode, GSet>> = {};
let loaded: GMode | null = null;

function buildTerms(): GSet {
  const idx = new Map(C.terms.map((t, i) => [t.id, i]));
  const seen = new Set<string>();
  const edges: [number, number][] = [];
  const deg = new Array<number>(C.terms.length).fill(0);
  C.terms.forEach((t, a) => {
    for (const r of t.related) {
      const b = idx.get(r);
      if (b === undefined || b === a) continue;
      const lo = Math.min(a, b), hi = Math.max(a, b);
      const k = `${lo}|${hi}`;
      if (seen.has(k)) continue;
      seen.add(k);
      edges.push([lo, hi]);
      deg[a]++; deg[b]++;
    }
  });
  const maxD = Math.max(1, ...deg);
  const group = C.terms.map((t) => trackIdx.get(t.track) ?? 0);
  const P = layout3D(group, edges, {
    groups: C.tracks.length, seed: 7, iters: 270, k: 19,
    anchor: 0.32, spread: 62, gravity: 0.028, round: 1, fit: 0.94,
  });
  const nodes: GNode[] = C.terms.map((t, i) => ({
    id: t.id, label: t.name, group: group[i],
    imp: clamp(0.06 + 0.86 * deg[i] / maxD + (t.level === 1 ? 0.08 : 0), 0, 1),
    x: P[i * 3], y: P[i * 3 + 1], z: P[i * 3 + 2], state: 0,
  }));
  return { nodes, edges, directed: false, view: { yaw: -1.45, pitch: -0.4 } };
}

function buildCourse(): GSet {
  const idx = new Map(C.lessons.map((l, i) => [l.id, i]));
  const edges: [number, number][] = [];
  C.lessons.forEach((l, b) => {
    for (const p of l.prereq) {
      const a = idx.get(p);
      if (a !== undefined) edges.push([a, b]);
    }
  });
  const group = C.lessons.map((l) => trackIdx.get(l.track) ?? 0);
  // Keep shared prerequisites near each other in the same band or across the gap.
  const trackLanes = ['design', 'agentic', 'human-edge', 'behavior-feel', 'pipeline', 'shaders-vfx', 'performance', 'game-core'];
  const ids = C.tracks.map((t) => t.id);
  const order = [...trackLanes.filter((id) => ids.includes(id)), ...ids.filter((id) => !trackLanes.includes(id))].map((id) => trackIdx.get(id) ?? 0);
  const P = layoutTree(group, edges, { order, levels: C.lessons.map((l) => l.level) });
  const leads = new Map<number, number>();
  C.lessons.forEach((lesson, i) => {
    const track = group[i];
    const previous = C.lessons[leads.get(track) ?? -1];
    if (!previous || lesson.level < previous.level || (lesson.level === previous.level && lesson.unlocks.length > previous.unlocks.length)) {
      leads.set(track, i);
    }
  });
  const maxU = Math.max(1, ...C.lessons.map((l) => l.unlocks.length));
  const nodes: GNode[] = C.lessons.map((l, i) => {
    const lead = leads.get(group[i]) === i;
    return {
      id: l.id, label: l.name, group: group[i], lead,
      imp: lead ? 0.96 : 0.17 + 0.63 * Math.sqrt(l.unlocks.length / maxU) + (l.level === 1 ? 0.08 : 0),
      x: P[i * 3], y: P[i * 3 + 1], z: P[i * 3 + 2], state: 0,
    };
  });
  let mx = 1, my = 1;
  for (let i = 0; i < nodes.length; i++) { mx = Math.max(mx, Math.abs(P[i * 3])); my = Math.max(my, Math.abs(P[i * 3 + 1])); }
  return { nodes, edges, directed: true, view: { hx: mx + 26, hy: my + 34, yaw: 0, pitch: 0.08, insetL: 250, sway: 0.25 } };
}

function statesFor(m: GMode): number[] {
  const d = S.get();
  if (m === 'terms') return C.terms.map((t) => ((d.cards[t.id]?.b ?? 0) >= 4 ? 1 : 0));
  return C.lessons.map((l) => {
    if (d.lessons[l.id]) return 1;
    return l.prereq.every((p) => !lessonBy.has(p) || d.lessons[p]) ? 0 : 2;
  });
}

function ensureGraph(m: GMode): void {
  if (loaded === m) return;
  const s = (sets[m] ??= m === 'terms' ? buildTerms() : buildCourse());
  graph.setData(s.nodes, s.edges, s.directed, s.view);
  graph.setStates(statesFor(m));
  loaded = m;
  focusedTrack = -1;
  document.querySelector('.empty-note')?.remove();
  if (!s.nodes.length) {
    const n = document.createElement('p');
    n.className = 'empty-note';
    n.textContent = m === 'course' ? 'The lessons for this map are still being written.' : 'No terms yet.';
    document.body.appendChild(n);
  }
}

/* ------------------------------------------------------------------ theme and sound */
const css = (name: string): string => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

// In section-colour mode the paper takes on the active track's colour.
const FLOOD: Record<string, string> = {
  design: '#d7838b', agentic: '#e7a781', 'human-edge': '#e4c978', 'game-core': '#8abd9e',
  performance: '#81babb', 'shaders-vfx': '#92acda', 'behavior-feel': '#b29ace', pipeline: '#da9eb9',
};
function syncFlood(): void {
  const on = S.get().colors && isGraph(mode);
  let hue: string | null = null;
  if (on) {
    let g = -1;
    if (graph.sel >= 0) g = graph.nodes[graph.sel]?.group ?? -1;
    else if (focusedTrack >= 0) g = focusedTrack;
    hue = FLOOD[C.tracks[g >= 0 ? g : 0]?.id ?? 'design'] ?? FLOOD.design;
    document.documentElement.style.setProperty('--hue', hue);
  }
  document.body.classList.toggle('flood', on);
  graph.setFlood(hue);
}

function applyTheme(): void {
  const d = S.get();
  const dark = d.theme === 'dark';
  const root = document.documentElement;
  root.dataset.theme = d.theme;
  const groups = C.tracks.map((t) => dark ? t.dark : t.color);
  C.tracks.forEach((t, i) => root.style.setProperty(`--t-${t.id}`, groups[i]));
  document.body.classList.toggle('colors', d.colors);
  graph.setMotionPaused(d.mapMotionPaused === true);
  graph.setTheme({ ink: css('--graph-ink'), paper: css('--graph-paper'), dark, groups });
  syncFlood();
  const bc = $('b-colors'), bt = $('b-theme'), bs = $('b-sound');
  bc.setAttribute('aria-pressed', String(d.colors));
  bt.innerHTML = dark ? I.sun : I.moon;
  bt.setAttribute('aria-label', dark ? 'Switch to light mode (t)' : 'Switch to dark mode (t)');
  bs.innerHTML = d.sound ? I.sound : I.mute;
  bs.setAttribute('aria-pressed', String(d.sound));
}

let ac: AudioContext | null = null;
function tone(freq: number, dur: number, at = 0, vol = 0.045): void {
  try {
    if (!ac) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      ac = new AC();
    }
    if (ac.state === 'suspended') void ac.resume();
    const t0 = ac.currentTime + at;
    const o = ac.createOscillator();
    const g = ac.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(freq, t0);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g);
    g.connect(ac.destination);
    o.start(t0);
    o.stop(t0 + dur + 0.03);
  } catch {
    /* audio is optional */
  }
}
type Sfx = 'pick' | 'hover' | 'done' | 'toggle' | 'close';
function sfx(k: Sfx): void {
  if (!S.get().sound) return;
  if (k === 'pick') { tone(520, 0.09); tone(780, 0.11, 0.05); }
  else if (k === 'hover') tone(980, 0.035, 0, 0.012);
  else if (k === 'done') { tone(523, 0.12); tone(659, 0.12, 0.08); tone(784, 0.22, 0.16); }
  else if (k === 'toggle') tone(660, 0.07);
  else tone(330, 0.08);
}

/* ------------------------------------------------------------------ routing */
interface Route { mode: Mode; id: string | null }
let mode: Mode = 'terms';

/**
 * Addresses are written as "#terms", "#terms-coupling", "#course-d-deep-modules", "#books-aposd":
 * letters, digits and hyphens only, which is the one hash shape that hosting pages pass along
 * to their own address bar. The older "#/terms/coupling" form is still read, so saved links keep working.
 */
function parse(): Route {
  let raw = location.hash.replace(/^#\/?/, '');
  try { raw = decodeURIComponent(raw); } catch { /* keep the raw text */ }
  let m: string, id: string;
  if (raw.includes('/')) [m, id = ''] = raw.split('/');
  else { const i = raw.indexOf('-'); m = i < 0 ? raw : raw.slice(0, i); id = i < 0 ? '' : raw.slice(i + 1); }
  const found = MODES.find((x) => x.id === m);
  return { mode: found ? found.id : 'terms', id: id || null };
}
/** `path` is "/mode" or "/mode/id", as used in the data-go attributes. */
function go(path: string): void {
  const [, m, id] = path.split('/');
  const h = `#${id ? `${m}-${id}` : m}`;
  if (location.hash === h) route();
  else location.hash = h;
}

const pageCtx: Ctx = { C, go, el: pageEl, dot, trackName };
function renderPage(r: Route): void {
  pageEl.onclick = null;
  pageEl.onchange = null;
  pageEl.onkeydown = null;
  if (r.mode === 'books') renderBooks(pageCtx, r.id);
  else if (r.mode === 'review') renderReview(pageCtx);
  else renderBuild(pageCtx, r.id);
}

function setMode(m: Mode): void {
  mode = m;
  document.body.dataset.mode = m;
  document.body.classList.toggle('paged', !isGraph(m));
  modesEl.querySelectorAll('button').forEach((b, i) => {
    if (MODES[i].id === m) b.setAttribute('aria-current', 'page');
    else b.removeAttribute('aria-current');
  });
  if (isGraph(m)) {
    pageEl.hidden = true;
    const switched = loaded !== m;
    ensureGraph(m);
    if (switched) { renderLegend(); closePanelUI(); }
    if (splash.classList.contains('gone')) graph.start();
  } else {
    graph.stop();
    pageEl.hidden = false;
    closePanelUI();
  }
  syncFlood();
  updateProg();
}

function route(): void {
  const r = parse();
  setMode(r.mode);
  if (isGraph(r.mode)) {
    const known = r.id && (r.mode === 'terms' ? termBy.has(r.id) : lessonBy.has(r.id));
    if (known) openNode(r.mode, r.id as string);
    else closePanel();
  } else renderPage(r);
}

/* ------------------------------------------------------------------ legend and progress */
let focusedTrack = -1;
function renderLegend(): void {
  if (!loaded) { legendEl.innerHTML = ''; return; }
  const counts = C.tracks.map(() => 0);
  for (const x of loaded === 'terms' ? C.terms : C.lessons) {
    const i = trackIdx.get(x.track);
    if (i !== undefined) counts[i]++;
  }
  legendEl.innerHTML = C.tracks
    .map((t, i) => `<button class="lg" data-lg="${i}" aria-pressed="${focusedTrack === i}"><i class="dot" style="${dot(t.id)}"></i><span>${esc(t.name)}</span><b>${counts[i]}</b></button>`)
    .join('');
}
function syncLegend(): void {
  legendEl.querySelectorAll('.lg').forEach((el, k) => el.setAttribute('aria-pressed', String(k === focusedTrack)));
}
legendEl.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>('[data-lg]');
  if (!b) return;
  const i = Number(b.dataset.lg);
  focusedTrack = focusedTrack === i ? -1 : i;
  const selected = graph.nodes[graph.sel];
  const outside = focusedTrack >= 0 && selected && selected.group !== focusedTrack;
  if (outside) {
    closePanelUI();
    graph.select(null, false);
  }
  graph.focusTrack(focusedTrack);
  syncLegend();
  syncFlood();
  if (outside) go(`/${mode}`);
  sfx('pick');
});

function updateProg(): void {
  const d = S.get();
  let done = 0, total = 0, label = '';
  if (mode === 'course') {
    total = C.lessons.length;
    done = C.lessons.filter((l) => d.lessons[l.id]).length;
    label = 'lessons done';
  } else {
    total = C.terms.length;
    done = C.terms.filter((t) => (d.cards[t.id]?.b ?? 0) >= 4).length;
    label = 'terms learned';
  }
  progEl.innerHTML = `<span><b>${done}</b> of ${total} ${label}</span><i><u style="width:${total ? (done / total) * 100 : 0}%"></u></i>`;
}

/* ------------------------------------------------------------------ side panel */
let openRef: { m: GMode; id: string } | null = null;

const chip = (kind: GMode, id: string, name: string, track: string, cls = ''): string =>
  `<button class="chip ${cls}" data-go="/${kind}/${id}"><i class="dot" style="${dot(track)}"></i>${esc(name)}</button>`;
const cap = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);

// the order the panel's counter and Prev / Next buttons follow: track by track
const seqOf = <T extends { track: string; name: string; level?: number }>(xs: T[], byLevel: boolean): T[] =>
  [...xs].sort((a, b) => (trackIdx.get(a.track) ?? 0) - (trackIdx.get(b.track) ?? 0) || (byLevel ? (a.level ?? 0) - (b.level ?? 0) : 0) || a.name.localeCompare(b.name));
const termSeq = seqOf(C.terms, false);
const lessonSeq = seqOf(C.lessons, true);

function panelNav(kind: GMode, id: string): { count: string; foot: string } {
  const seq = kind === 'terms' ? termSeq : lessonSeq;
  const i = seq.findIndex((x) => x.id === id);
  if (i < 0) return { count: '', foot: '' };
  const prev = seq[(i - 1 + seq.length) % seq.length], next = seq[(i + 1) % seq.length];
  const btn = (x: { id: string; name: string }, dir: 'prev' | 'next'): string =>
    `<button class="pn ${dir}" data-go="/${kind}/${x.id}"><i aria-hidden="true"></i><span><em>${dir === 'prev' ? 'Previous' : 'Next'}</em><b>${esc(x.name)}</b></span></button>`;
  return { count: `<span class="p-count"><b>${i + 1}</b> / ${seq.length}</span>`, foot: `<nav class="p-nav" aria-label="Neighbouring entries">${btn(prev, 'prev')}${btn(next, 'next')}</nav>` };
}

function termPanel(t: Term, count: string): string {
  const card = S.get().cards[t.id];
  const rel = t.related.map((id) => termBy.get(id)).filter((x): x is Term => !!x);
  const les = t.lessons.map((id) => lessonBy.get(id)).filter((x): x is Lesson => !!x);
  const eng = t.eng ? Object.entries(t.eng) : [];
  return `
    <div class="p-top">
      <p class="p-track"><i class="dot" style="${dot(t.track)}"></i>${esc(trackName(t.track))}</p>
      ${count}
      <button class="p-x" data-close aria-label="Close panel">${I.close}</button>
    </div>
    <h2 class="p-title">${esc(t.name)}</h2>
    <p class="p-meta">${esc(TERM_LEVEL[t.level] ?? 'Term')}${t.alias.length ? ` · also called ${t.alias.map(esc).join(', ')}` : ''}</p>
    <p class="p-short">${esc(t.short)}</p>
    <h3>Full definition</h3>
    <div class="p-full">${t.full.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
    ${t.ai ? `<section class="p-ai"><h3>Where AI goes wrong</h3><p>${esc(t.ai)}</p></section>` : ''}
    ${eng.length ? `<h3>In other engines</h3><dl class="p-eng">${eng.map(([k, v]) => `<dt>${esc(cap(k))}</dt><dd>${esc(v)}</dd>`).join('')}</dl>` : ''}
    ${rel.length ? `<h3>Connected terms</h3><div class="chips">${rel.map((r) => chip('terms', r.id, r.name, r.track)).join('')}</div>` : ''}
    ${les.length ? `<h3>Taught in</h3><div class="chips">${les.map((l) => chip('course', l.id, l.name, l.track)).join('')}</div>` : ''}
    ${t.src.length ? `<h3>Read more</h3>${srcList(t.src)}` : ''}
    <div class="p-actions">
      <button class="btn" data-deck="${t.id}">${card ? 'Remove from flashcards' : 'Add to flashcards'}</button>
      <button class="btn ghost" data-quiz="${t.id}">Quiz me on this</button>
    </div>`;
}

function lessonPanel(l: Lesson, count: string): string {
  const d = S.get();
  const done = !!d.lessons[l.id];
  const pre = l.prereq.map((id) => lessonBy.get(id)).filter((x): x is Lesson => !!x);
  const missing = pre.filter((p) => !d.lessons[p.id]);
  const status = done ? 'Done' : missing.length ? `Locked until ${missing.length} earlier ${missing.length === 1 ? 'lesson is' : 'lessons are'} done` : 'Ready to start';
  const unl = l.unlocks.map((id) => lessonBy.get(id)).filter((x): x is Lesson => !!x);
  const trm = l.terms.map((id) => termBy.get(id)).filter((x): x is Term => !!x);
  const ch = l.challenge ? challengeBy.get(l.challenge) : undefined;
  return `
    <div class="p-top">
      <p class="p-track"><i class="dot" style="${dot(l.track)}"></i>${esc(trackName(l.track))}</p>
      ${count}
      <button class="p-x" data-close aria-label="Close panel">${I.close}</button>
    </div>
    <h2 class="p-title">${esc(l.name)}</h2>
    <p class="p-meta">Tier ${l.level}</p>
    <p class="p-state ${done ? 'done' : ''}">${esc(status)}</p>
    <div class="p-full" style="margin-top:14px">${l.summary.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
    ${l.outcomes.length ? `<h3>You will be able to</h3><ul class="p-list">${l.outcomes.map((o) => `<li>${esc(o)}</li>`).join('')}</ul>` : ''}
    ${pre.length ? `<h3>Needs first</h3><div class="chips">${pre.map((p) => chip('course', p.id, p.name, p.track, d.lessons[p.id] ? 'done' : 'lock')).join('')}</div>` : ''}
    ${unl.length ? `<h3>Opens up</h3><div class="chips">${unl.map((u) => chip('course', u.id, u.name, u.track)).join('')}</div>` : ''}
    ${trm.length ? `<h3>Terms in this lesson</h3><div class="chips">${trm.map((t) => chip('terms', t.id, t.name, t.track)).join('')}</div>` : ''}
    ${ch ? `<h3>Practice</h3><div class="chips"><button class="chip" data-go="/build/${ch.id}"><i class="dot" style="${dot(ch.track)}"></i>${esc(ch.name)}</button></div>` : ''}
    ${l.read.length ? `<h3>Read and watch</h3>${srcList(l.read)}` : ''}
    <div class="p-actions">
      <button class="btn" data-done="${l.id}">${done ? 'Mark as not done' : 'Mark as done'}</button>
    </div>`;
}

function renderPanelContent(keepScroll: boolean): void {
  if (!openRef) return;
  const st = keepScroll ? (panel.querySelector('.p-scroll')?.scrollTop ?? 0) : 0;
  const item = openRef.m === 'terms' ? termBy.get(openRef.id) : lessonBy.get(openRef.id);
  if (!item) return;
  const nav = panelNav(openRef.m, openRef.id);
  const body = openRef.m === 'terms' ? termPanel(item as Term, nav.count) : lessonPanel(item as Lesson, nav.count);
  panel.innerHTML = `<div class="p-scroll">${body}</div>${nav.foot}`;
  const sc = panel.querySelector('.p-scroll');
  if (sc) sc.scrollTop = st;
}

function syncInsets(): void {
  if (!panel.classList.contains('open')) { graph.setInsets(0, 0); return; }
  if (window.matchMedia('(max-width: 820px)').matches) graph.setInsets(0, panel.offsetHeight + 8);
  else graph.setInsets(panel.offsetWidth + 24, 0);
}

function openNode(m: GMode, id: string): void {
  const wasOpen = !!openRef;
  openRef = { m, id };
  renderPanelContent(false);
  panel.classList.add('open');
  panel.setAttribute('aria-hidden', 'false');
  document.body.classList.add('has-panel');
  const node = graph.nodes.find((n) => n.id === id);
  if (focusedTrack >= 0 && node && node.group !== focusedTrack) {
    focusedTrack = -1;
    syncLegend();
    graph.focusTrack(-1);
  }
  graph.select(id);
  syncFlood();
  syncInsets();
  if (wasOpen || document.activeElement === document.body) panel.focus({ preventScroll: true });
}

function closePanelUI(): void {
  openRef = null;
  panel.classList.remove('open');
  panel.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('has-panel');
  syncInsets();
}
function closePanel(): void {
  closePanelUI();
  if (graph.sel >= 0) graph.select(null);
  syncFlood();
}

panel.addEventListener('click', (e) => {
  const t = (e.target as HTMLElement).closest<HTMLElement>('[data-close],[data-deck],[data-quiz],[data-done]');
  if (!t) return;
  if (t.hasAttribute('data-close')) { sfx('close'); go(`/${mode}`); return; }
  if (t.dataset.deck) {
    const id = t.dataset.deck;
    S.set((d) => { if (d.cards[id]) delete d.cards[id]; else d.cards[id] = { b: 1, d: Date.now(), n: 0 }; });
    sfx('toggle');
  } else if (t.dataset.quiz) {
    const tm = termBy.get(t.dataset.quiz);
    if (tm) { startQuizFor([tm.id, ...tm.related.slice(0, 5)]); go('/review'); }
  } else if (t.dataset.done) {
    const id = t.dataset.done;
    const was = !!S.get().lessons[id];
    S.set((d) => { if (d.lessons[id]) delete d.lessons[id]; else d.lessons[id] = Date.now(); });
    sfx(was ? 'toggle' : 'done');
  }
});

new ResizeObserver(syncInsets).observe(panel);
window.addEventListener('resize', syncInsets);

/* ------------------------------------------------------------------ overlays: search and about */
type OvKind = 'search' | 'about';
let ovKind: OvKind | null = null;
let ovReturn: HTMLElement | null = null;
interface Hit { kind: GMode; id: string; name: string; track: string; sub: string; score: number }
let hits: Hit[] = [];
let active = 0;
let query = '';

function rank(name: string, alias: string[], text: string, q: string): number {
  const n = name.toLowerCase();
  if (n === q) return 120;
  if (n.startsWith(q)) return 100;
  if (n.split(/[\s-]+/).some((w) => w.startsWith(q))) return 80;
  if (n.includes(q)) return 60;
  if (alias.some((a) => a.toLowerCase().includes(q))) return 50;
  const hay = `${n} ${alias.join(' ').toLowerCase()} ${text.toLowerCase()}`;
  if (hay.includes(q)) return 20;
  const words = q.split(/\s+/).filter(Boolean);
  return words.length > 1 && words.every((w) => hay.includes(w)) ? 10 : 0;
}

function computeHits(q: string): Hit[] {
  const s = q.trim().toLowerCase();
  const out: Hit[] = [];
  const terms = (): void => {
    for (const t of C.terms) {
      const score = s ? rank(t.name, t.alias, t.short, s) : 1;
      if (score > 0) out.push({ kind: 'terms', id: t.id, name: t.name, track: t.track, sub: t.short, score });
    }
  };
  const lessons = (): void => {
    for (const l of C.lessons) {
      const score = s ? rank(l.name, [], l.summary[0] ?? '', s) : 1;
      if (score > 0) out.push({ kind: 'course', id: l.id, name: l.name, track: l.track, sub: l.summary[0] ?? '', score });
    }
  };
  if (s) { terms(); lessons(); out.sort((a, b) => b.score - a.score || a.name.localeCompare(b.name)); return out.slice(0, 60); }
  if (mode === 'course') lessons(); else terms();
  return out.sort((a, b) => a.name.localeCompare(b.name));
}

function searchHTML(): string {
  if (!hits.length) return `<p class="s-none">Nothing matches “${esc(query)}”. Try a shorter word.</p>`;
  let last = '';
  return hits
    .map((h, i) => {
      let head = '';
      if (!query.trim()) {
        const L = h.name.charAt(0).toUpperCase();
        if (L !== last) { head = `<div class="s-letter">${esc(L)}</div>`; last = L; }
      }
      return `${head}<button class="s-row" role="option" id="sr-${i}" aria-selected="${i === active}" data-go="/${h.kind}/${h.id}"><i class="dot" style="${dot(h.track)}"></i><span class="s-name">${esc(h.name)}</span><span class="s-kind">${h.kind === 'terms' ? 'Term' : 'Lesson'}</span><span class="s-sub">${esc(h.sub)}</span></button>`;
    })
    .join('');
}

function runSearch(q: string): void {
  query = q;
  hits = computeHits(q);
  active = 0;
  const list = ov.querySelector<HTMLElement>('.s-list');
  if (list) { list.innerHTML = searchHTML(); list.scrollTop = 0; }
  if (loaded && isGraph(mode)) {
    graph.setMatch(q.trim() ? hits.filter((h) => h.kind === loaded).map((h) => h.id) : null);
  }
}

function moveActive(delta: number): void {
  if (!hits.length) return;
  active = clamp(active + delta, 0, hits.length - 1);
  ov.querySelectorAll<HTMLElement>('.s-row').forEach((el, i) => el.setAttribute('aria-selected', String(i === active)));
  ov.querySelector<HTMLElement>(`#sr-${active}`)?.scrollIntoView({ block: 'nearest' });
}

function aboutHTML(): string {
  const d = S.get();
  const lessonsDone = C.lessons.filter((l) => d.lessons[l.id]).length;
  const deck = Object.keys(d.cards).length;
  const built = C.challenges.filter((c) => c.pass.length > 0 && (d.checks[c.id]?.length ?? 0) >= c.pass.length).length;
  const chapters = Object.values(d.chapters).reduce((a, b) => a + b.length, 0);
  return `<div class="sheet" role="dialog" aria-modal="true" aria-label="About Engineering Atlas">
    <div class="s-bar"><h2 class="a-title">Engineering Atlas</h2><button class="orb" data-ovclose aria-label="Close">${I.close}</button></div>
    <div class="a-body">
      <p class="a-lead">A map of software design, agentic engineering and game engineering. Terms, lessons, books and practice work are linked, so you can see what to learn next and why.</p>
      <h3>Using the map</h3>
      <ul class="a-keys">
        <li><b>Drag</b>orbit the graph</li>
        <li><b>Scroll or pinch</b>zoom</li>
        <li><b>Click a node</b>open it</li>
        <li><b>Double-click</b>reset the view</li>
        <li><kbd>/</kbd> search and A to Z list</li>
        <li><kbd>C</kbd> track colours</li>
        <li><kbd>T</kbd> dark mode</li>
        <li><kbd>M</kbd> interface sounds</li>
      </ul>
      <label class="a-map-motion"><input type="checkbox" data-map-motion ${d.mapMotionPaused ? '' : 'checked'}>Animate the map</label>
      <h3>Your progress</h3>
      <div class="a-stats">
        <div class="a-stat"><b>${lessonsDone}</b><span>lessons done</span></div>
        <div class="a-stat"><b>${deck}</b><span>flashcards</span></div>
        <div class="a-stat"><b>${built}</b><span>builds passed</span></div>
        <div class="a-stat"><b>${chapters}</b><span>chapters read</span></div>
      </div>
      <p class="a-small">Progress lives in this browser only. Export it to keep a copy or move it to another device.</p>
      <div class="a-row">
        <button class="btn ghost" data-export>Export progress</button>
        <label class="btn ghost" for="imp">Import progress</label>
        <input class="sr-only" type="file" id="imp" accept="application/json,.json" />
        <button class="btn ghost" data-reset>Erase progress</button>
      </div>
      <details class="a-text"><summary>Copy or paste progress as text</summary>
        <textarea id="a-json" rows="4" spellcheck="false" aria-label="Progress as text" placeholder="Choose Copy my progress, or paste exported progress here and choose Load from text"></textarea>
        <div class="a-row"><button class="btn ghost" data-copy>Copy my progress</button><button class="btn ghost" data-load>Load from text</button></div>
      </details>
      <p class="a-small" id="a-msg" role="status"></p>
      <h3>Where the material comes from</h3>
      <p class="a-small">The design track follows the five books Matt Pocock recommends: A Philosophy of Software Design, The Pragmatic Programmer, Working Effectively with Legacy Code, Refactoring and Extreme Programming Explained. The agentic track follows the workflow in his <a href="https://youtu.be/mU8WKII1gpk" target="_blank" rel="noopener noreferrer">conversation with NetworkChuck</a>. Game terms draw on the Godot and Blender manuals, Game Programming Patterns and Martin Fowler's writing. The glossary view takes its cue from <a href="https://www.aicodingdictionary.com/" target="_blank" rel="noopener noreferrer">The AI Coding Dictionary</a>.</p>
      <p class="a-small">Book guides are short summaries in original words, not excerpts. Buy the books. Written against Godot 4.x and Blender 5.x.</p>
    </div></div>`;
}

function openOv(kind: OvKind): void {
  if (ovKind === kind) { ov.querySelector<HTMLInputElement>('input')?.focus(); return; }
  if (!ovKind) ovReturn = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  ovKind = kind;
  if (kind === 'search') {
    query = '';
    hits = computeHits('');
    active = 0;
    ov.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-label="Search">
      <div class="s-bar">${I.search.replace('<svg', '<svg class="mag"')}<input type="search" id="q" placeholder="Search terms and lessons" autocomplete="off" spellcheck="false" aria-controls="s-list" /><button class="orb" data-ovclose aria-label="Close search">${I.close}</button></div>
      <div class="s-list" id="s-list" role="listbox">${searchHTML()}</div></div>`;
  } else {
    ov.innerHTML = aboutHTML();
  }
  ov.classList.add('on');
  ov.setAttribute('aria-hidden', 'false');
  sfx('pick');
  requestAnimationFrame(() => {
    if (kind === 'search') ov.querySelector<HTMLInputElement>('#q')?.focus();
    else ov.querySelector<HTMLElement>('[data-ovclose]')?.focus();
  });
}

function closeOv(): void {
  if (!ovKind) return;
  ovKind = null;
  ov.classList.remove('on');
  ov.setAttribute('aria-hidden', 'true');
  graph.setMatch(null);
  ovReturn?.focus?.({ preventScroll: true });
  ovReturn = null;
}

let armed = 0;
/** Inside a sandboxed preview frame downloads are refused, so progress moves as text instead. */
const embedded = ((): boolean => { try { return window.self !== window.top; } catch { return true; } })();
function copyProgress(): void {
  const txt = S.exportJSON();
  const ta = ov.querySelector<HTMLTextAreaElement>('#a-json');
  const det = ov.querySelector<HTMLDetailsElement>('.a-text');
  const m = ov.querySelector('#a-msg');
  if (det) det.open = true;
  if (ta) ta.value = txt;
  const done = (ok: boolean): void => {
    if (m) m.textContent = ok ? 'Copied to your clipboard.' : 'Select the text in the box and copy it.';
    if (!ok && ta) { ta.focus(); ta.select(); }
  };
  try { void navigator.clipboard.writeText(txt).then(() => done(true), () => done(false)); } catch { done(false); }
}
ov.addEventListener('click', (e) => {
  const t = e.target as HTMLElement;
  if (t === ov || t.closest('[data-ovclose]')) { closeOv(); return; }
  if (t.closest('[data-copy]') || (embedded && t.closest('[data-export]'))) { copyProgress(); return; }
  if (t.closest('[data-load]')) {
    const ok = S.importJSON(ov.querySelector<HTMLTextAreaElement>('#a-json')?.value ?? '');
    ov.innerHTML = aboutHTML();
    const m = ov.querySelector('#a-msg');
    if (m) m.textContent = ok ? 'Progress loaded.' : 'That text is not an Engineering Atlas export.';
    return;
  }
  if (t.closest('[data-export]')) {
    const url = URL.createObjectURL(new Blob([S.exportJSON()], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `engineering-atlas-progress-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    const m = ov.querySelector('#a-msg');
    if (m) m.textContent = 'Progress exported. Check your downloads folder.';
    return;
  }
  const reset = t.closest<HTMLElement>('[data-reset]');
  if (reset) {
    if (Date.now() - armed < 4000) { S.resetAll(); armed = 0; ov.innerHTML = aboutHTML(); const m = ov.querySelector('#a-msg'); if (m) m.textContent = 'Progress erased.'; }
    else { armed = Date.now(); reset.textContent = 'Click again to erase everything'; setTimeout(() => { if (reset.isConnected) reset.textContent = 'Erase progress'; }, 4000); }
  }
});
ov.addEventListener('input', (e) => {
  const t = e.target as HTMLInputElement;
  if (t.id === 'q') runSearch(t.value);
});
ov.addEventListener('change', (e) => {
  const t = e.target as HTMLInputElement;
  if (t.hasAttribute('data-map-motion')) {
    S.set((d) => { d.mapMotionPaused = !t.checked; });
    return;
  }
  if (t.id !== 'imp' || !t.files?.[0]) return;
  void t.files[0].text().then((txt) => {
    const ok = S.importJSON(txt);
    ov.innerHTML = aboutHTML();
    const m = ov.querySelector('#a-msg');
    if (m) m.textContent = ok ? 'Progress imported.' : 'That file is not an Engineering Atlas export.';
  });
});
ov.addEventListener('keydown', (e) => {
  if (ovKind !== 'search') return;
  if (e.key === 'ArrowDown') { e.preventDefault(); moveActive(1); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); moveActive(-1); }
  else if (e.key === 'Enter' && hits[active]) { e.preventDefault(); const h = hits[active]; closeOv(); go(`/${h.kind}/${h.id}`); }
});

/* ------------------------------------------------------------------ wiring */
const toggleColors = (): void => { S.set((d) => { d.colors = !d.colors; }); sfx('toggle'); };
const toggleTheme = (): void => { S.set((d) => { d.theme = d.theme === 'dark' ? 'light' : 'dark'; }); sfx('toggle'); };
const toggleSound = (): void => { S.set((d) => { d.sound = !d.sound; }); sfx('toggle'); };

const hint = document.createElement('div');
hint.className = 'hint';
hint.setAttribute('aria-hidden', 'true');
document.body.appendChild(hint);
let introHint = true;
const endIntro = (): void => { if (introHint) { introHint = false; hint.classList.remove('on', 'intro'); } };

function wire(): void {
  $('b-search').innerHTML = I.search;
  $('b-about').innerHTML = I.info;
  $('b-colors').innerHTML = I.colors;
  $('b-search').onclick = () => openOv('search');
  $('b-about').onclick = () => openOv('about');
  $('b-colors').onclick = toggleColors;
  $('b-theme').onclick = toggleTheme;
  $('b-sound').onclick = toggleSound;

  modesEl.innerHTML = MODES.map((m) => `<button data-go="/${m.id}"><span class="lf">${m.label}</span><span class="ls">${m.short}</span></button>`).join('');

  document.addEventListener('click', (e) => {
    const t = (e.target as HTMLElement).closest<HTMLElement>('[data-go]');
    if (!t || !t.dataset.go) return;
    e.preventDefault();
    if (ovKind) closeOv();
    go(t.dataset.go);
    sfx('pick');
  });

  window.addEventListener('hashchange', route);
  window.addEventListener('keydown', (e) => {
    const t = e.target as HTMLElement;
    const typing = t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement || t instanceof HTMLSelectElement || t.isContentEditable;
    if (e.key === 'Escape') {
      if (ovKind) closeOv();
      else if (openRef) go(`/${mode}`);
      return;
    }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openOv('search'); return; }
    if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === '/') { e.preventDefault(); openOv('search'); }
    else if (e.key === 'c') toggleColors();
    else if (e.key === 't') toggleTheme();
    else if (e.key === 'm') toggleSound();
  });

  canvas.addEventListener('pointerdown', endIntro);
  canvas.addEventListener('dblclick', () => { focusedTrack = -1; syncLegend(); graph.focusTrack(-1); syncFlood(); });

  graph.onPick = (id) => { if (loaded) { go(`/${loaded}/${id}`); sfx('pick'); } };
  graph.onEmptyPick = () => {
    if (openRef) { go(`/${mode}`); sfx('close'); }
  };
  graph.onHover = (id) => {
    if (!id || !loaded) { if (!introHint) hint.classList.remove('on'); return; }
    introHint = false;
    hint.classList.remove('intro');
    const item = loaded === 'terms' ? termBy.get(id) : lessonBy.get(id);
    if (!item) return;
    const text = loaded === 'terms' ? (item as Term).short : ((item as Lesson).summary[0] ?? '');
    hint.innerHTML = `<b class="nm">${esc(item.name)}</b>${esc(text)}`;
    hint.classList.add('on');
    sfx('hover');
  };

  S.subscribe(() => {
    applyTheme();
    if (loaded) graph.setStates(statesFor(loaded));
    updateProg();
    if (openRef) renderPanelContent(true);
  });
}

function buildA11y(): void {
  a11y.innerHTML =
    C.terms.map((t) => `<li><a href="#terms-${t.id}">${esc(t.name)}: ${esc(t.short)}</a></li>`).join('') +
    C.lessons.map((l) => `<li><a href="#course-${l.id}">Lesson: ${esc(l.name)}</a></li>`).join('');
}

async function boot(): Promise<void> {
  try {
    wire();
    buildA11y();
    applyTheme();
    await new Promise<void>((r) => requestAnimationFrame(() => r()));
    const splashMinimum = sleep(2000);
    await sleep(40);
    route();
    const fonts = Promise.race([
      Promise.all([
        document.fonts.load('800 20px Archivo'),
        document.fonts.load('500 16px Newsreader'),
        document.fonts.load('500 10px "JetBrains Mono"'),
      ]).then(() => document.fonts.ready),
      sleep(1800),
    ]);
    await Promise.all([splashMinimum, fonts.catch(() => {})]);
    graph.refreshFonts();
    if (isGraph(mode)) graph.start();
    splash.classList.add('gone');
    setTimeout(() => {
      if (introHint && isGraph(mode)) {
        hint.innerHTML = '<b>Drag</b> to orbit, <b>scroll</b> to zoom, <b>click</b> a node to open it.';
        hint.classList.add('on', 'intro');
      }
    }, 1500);
  } catch (err) {
    const bar = splash.querySelector('.bar');
    const pre = document.createElement('pre');
    pre.textContent = `Something went wrong while starting.\n${err instanceof Error ? err.stack ?? err.message : String(err)}`;
    bar?.replaceWith(pre);
    console.error(err);
  }
}

void boot();
