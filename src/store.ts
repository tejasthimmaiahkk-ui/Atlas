export type Mode = 'terms' | 'course' | 'books' | 'review' | 'build';

export interface Saved {
  v: 1;
  lessons: Record<string, number>; // lesson id -> completed at (ms)
  cards: Record<string, { b: number; d: number; n: number }>; // term id -> Leitner box, due (ms), reviews
  checks: Record<string, number[]>; // challenge id -> checked pass-criteria indexes
  chapters: Record<string, number[]>; // book id -> chapter indexes marked read
  quiz: { n: number; ok: number };
  theme: 'light' | 'dark';
  colors: boolean;
  sound: boolean;
  mapMotionPaused: boolean;
}

const KEY = 'engineering-atlas.v1';
const fresh = (): Saved => ({ v: 1, lessons: {}, cards: {}, checks: {}, chapters: {}, quiz: { n: 0, ok: 0 }, theme: 'light', colors: false, sound: false, mapMotionPaused: false });

function load(): Saved {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { ...fresh(), ...JSON.parse(raw) };
  } catch {
    /* storage unavailable: keep in memory only */
  }
  return fresh();
}

let data: Saved = load();
const subs = new Set<() => void>();
const persist = () => {
  try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* ignore */ }
};

export const get = (): Saved => data;
export function set(fn: (d: Saved) => void): void {
  fn(data);
  persist();
  subs.forEach((f) => f());
}
export const subscribe = (f: () => void): (() => void) => {
  subs.add(f);
  return () => subs.delete(f);
};
export const exportJSON = (): string => JSON.stringify(data, null, 2);
export function importJSON(text: string): boolean {
  try {
    const o = JSON.parse(text);
    if (o && o.v === 1) {
      data = { ...fresh(), ...o };
      persist();
      subs.forEach((f) => f());
      return true;
    }
  } catch {
    /* fall through */
  }
  return false;
}
export function resetAll(): void {
  data = fresh();
  persist();
  subs.forEach((f) => f());
}
