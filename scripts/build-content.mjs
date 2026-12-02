#!/usr/bin/env node
/* Content pipeline: content/**\/*.md  ->  src/generated/content.json
 *
 *   npm run content   build the JSON the site imports
 *   npm run check     validate only (exit 1 on errors, warnings never fail)
 *
 * File grammar (see AGENTS.md):
 *   # kind: terms            file header (before the first record)
 *   # track: design          optional per-file default
 *   @ some-id                starts a record
 *   key: value               value continues on following lines until the next key
 */
import { readFileSync, readdirSync, writeFileSync, mkdirSync, statSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CONTENT = join(ROOT, 'content');
const OUT = join(ROOT, 'src', 'generated', 'content.json');
const CHECK = process.argv.includes('--check');

const errors = [];
const warnings = [];
const err = (where, msg) => errors.push(`${where}: ${msg}`);
const warn = (where, msg) => warnings.push(`${where}: ${msg}`);

const SPEC = {
  tracks: { single: ['name', 'short', 'color', 'dark', 'order'], multi: [] },
  terms: { single: ['name', 'track', 'level', 'short', 'full', 'ai', 'related', 'src', 'eng', 'alias'], multi: [] },
  lessons: { single: ['name', 'track', 'level', 'summary', 'outcomes', 'prereq', 'terms', 'read', 'challenge'], multi: [] },
  book: { single: ['title', 'author', 'year', 'edition', 'pitch', 'why', 'brief', 'sheettitle', 'sheetintro', 'lessons', 'read'], multi: ['idea', 'chapter', 'apply', 'sheet'] },
  challenges: { single: ['name', 'track', 'engine', 'level', 'goal', 'why', 'stretch', 'terms', 'lessons'], multi: ['step', 'pass', 'hint'] },
  quiz: { single: ['track', 'q', 'why', 'terms'], multi: ['opt'] },
};

const rel = (p) => relative(ROOT, p).split('\\').join('/');
const one = (s = '') => s.replace(/\s*\n\s*/g, ' ').trim();
const paras = (s = '') => s.trim().split(/\n\s*\n/).map(one).filter(Boolean);
const list = (s = '') => s.split(/[,\n]/).map((x) => x.trim()).filter(Boolean);
const semi = (s = '') => s.split(/[;\n]/).map((x) => x.trim()).filter(Boolean);
const num = (s, d) => (s === undefined || s === '' || !Number.isFinite(Number(s)) ? d : Number(s));
const ID = /^[a-z0-9][a-z0-9-]*$/;

function walk(dir) {
  let out = [];
  for (const name of readdirSync(dir).sort()) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out = out.concat(walk(p));
    else if (name.endsWith('.md') && !name.startsWith('_')) out.push(p);
  }
  return out;
}

function parseFile(path) {
  const header = {};
  const recs = [];
  let cur = null;
  let key = null;
  let spec = null;
  readFileSync(path, 'utf8').split(/\r?\n/).forEach((raw, i) => {
    const line = raw.replace(/\s+$/, '');
    let m;
    if (!cur && (m = line.match(/^#\s*([a-z]+)\s*:\s*(.+)$/))) {
      header[m[1]] = m[2].trim();
      if (m[1] === 'kind') spec = SPEC[m[2].trim()] ?? null;
      return;
    }
    if ((m = line.match(/^@\s*(\S+)\s*$/))) {
      cur = { id: m[1], f: {}, line: i + 1 };
      recs.push(cur);
      key = null;
      return;
    }
    if (!cur) return;
    if (!spec) return;
    m = line.match(/^([a-z]+):(?:\s(.*))?$/);
    if (m && (spec.single.includes(m[1]) || spec.multi.includes(m[1]))) {
      key = m[1];
      const val = m[2] ?? '';
      if (spec.multi.includes(key)) (cur.f[key] ??= []).push(val);
      else {
        if (key in cur.f) err(`${rel(path)}@${cur.id}`, `duplicate key "${key}"`);
        cur.f[key] = val;
      }
      return;
    }
    if (key) {
      if (Array.isArray(cur.f[key])) cur.f[key][cur.f[key].length - 1] += '\n' + line;
      else cur.f[key] += '\n' + line;
    }
  });
  if (!header.kind) err(rel(path), 'missing "# kind:" header');
  else if (!spec) err(rel(path), `unknown kind "${header.kind}"`);
  return { header, recs, file: path };
}

// ---------- sources ----------
const BOOKS = {
  aposd: 'A Philosophy of Software Design',
  pragprog: 'The Pragmatic Programmer',
  legacy: 'Working Effectively with Legacy Code',
  refactoring: 'Refactoring',
  xp: 'Extreme Programming Explained',
  tdd: 'Test-Driven Development: By Example',
  gpp: 'Game Programming Patterns',
  gamefeel: 'Game Feel',
  rtr: 'Real-Time Rendering',
  aig: 'Artificial Intelligence for Games',
  ddd: 'Domain-Driven Design',
  survival: "The Animator's Survival Kit",
};
const nice = (s) => decodeURIComponent(s).replace(/[_-]+/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2').replace(/^./, (c) => c.toUpperCase());
const lastSeg = (s) => s.split('/').pop();
const KINDS = {
  wiki: (s) => ({ label: 'Wikipedia', title: nice(s), url: `https://en.wikipedia.org/wiki/${s}` }),
  godot: (s) => ({ label: 'Godot docs', title: nice(lastSeg(s)), url: `https://docs.godotengine.org/en/stable/${s}.html` }),
  blender: (s) => ({ label: 'Blender manual', title: nice(lastSeg(s)), url: `https://docs.blender.org/manual/en/latest/${s}.html` }),
  gpp: (s) => ({ label: 'Game Programming Patterns', title: nice(s), url: `https://gameprogrammingpatterns.com/${s}.html` }),
  fowler: (s) => ({ label: 'Martin Fowler', title: nice(s), url: `https://martinfowler.com/bliki/${s}.html` }),
  refactor: (s) => ({ label: 'Refactoring catalog', title: nice(s), url: `https://refactoring.com/catalog/${s}.html` }),
  book: (s) => ({ label: 'Book', title: BOOKS[s] ?? s, url: '' }),
};

function parseSrc(text, where) {
  return semi(text)
    .map((item) => {
      let m;
      if ((m = item.match(/^url:(.+?)=(https?:\/\/\S+)$/))) return { label: 'Link', title: m[1].trim(), url: m[2] };
      if ((m = item.match(/^([a-z]+):(\S.*)$/))) {
        const make = KINDS[m[1]];
        if (!make) { err(where, `unknown source kind "${m[1]}"`); return null; }
        const [slug, custom] = m[2].split('|').map((x) => x.trim());
        if (m[1] === 'book' && !BOOKS[slug]) err(where, `unknown book "${slug}"`);
        const s = make(slug);
        if (custom) s.title = custom;
        return s;
      }
      err(where, `bad source "${item}"`);
      return null;
    })
    .filter(Boolean);
}

function parseKV(text) {
  if (!text) return undefined;
  const o = {};
  for (const part of semi(text)) {
    const i = part.indexOf('=');
    if (i > 0) o[part.slice(0, i).trim()] = part.slice(i + 1).trim();
  }
  return Object.keys(o).length ? o : undefined;
}

// ---------- load ----------
const buckets = { tracks: [], terms: [], lessons: [], book: [], challenges: [], quiz: [] };
let seq = 0;
for (const file of walk(CONTENT)) {
  const { header, recs } = parseFile(file);
  const kind = header.kind;
  if (!buckets[kind]) continue;
  for (const rec of recs) buckets[kind].push({ rec, header, file, seq: seq++ });
}

// ---------- tracks ----------
const tracks = buckets.tracks.map(({ rec, file }) => {
  const where = `${rel(file)}@${rec.id}`;
  const f = rec.f;
  if (!ID.test(rec.id)) err(where, 'id must be kebab-case');
  return { id: rec.id, name: one(f.name), short: one(f.short), color: one(f.color), dark: one(f.dark || f.color), order: num(f.order, 99) };
}).sort((a, b) => a.order - b.order);
const trackOrder = new Map(tracks.map((t, i) => [t.id, i]));
if (!tracks.length) err('content/tracks.md', 'no tracks defined');

const seen = { terms: new Set(), lessons: new Set(), challenges: new Set(), books: new Set(), questions: new Set() };
const dupe = (set, id, where, kind) => { if (set.has(id)) err(where, `duplicate ${kind} id "${id}"`); set.add(id); };

// ---------- terms ----------
let terms = buckets.terms.map(({ rec, header, file, seq }) => {
  const where = `${rel(file)}@${rec.id}`;
  const f = rec.f;
  if (!ID.test(rec.id)) err(where, 'id must be kebab-case');
  dupe(seen.terms, rec.id, where, 'term');
  return {
    id: rec.id, name: one(f.name), track: one(f.track ?? header.track ?? ''), level: num(f.level ?? header.level, 2),
    short: one(f.short), full: paras(f.full), ai: f.ai ? one(f.ai) : undefined, related: list(f.related),
    src: parseSrc(f.src, where), eng: parseKV(f.eng), alias: list(f.alias), lessons: [], index: 0, _where: where, _seq: seq,
  };
});
const termById = new Map(terms.map((t) => [t.id, t]));
for (const t of terms) {
  const w = t._where;
  if (!t.name) err(w, 'missing name');
  if (!trackOrder.has(t.track)) err(w, `unknown track "${t.track}"`);
  if (![1, 2, 3, 4].includes(t.level)) err(w, 'level must be 1-4');
  if (!t.short) err(w, 'missing short');
  else if (t.short.length > 175) warn(w, `short is ${t.short.length} chars (aim for under 175)`);
  if (!t.full.length) err(w, 'missing full');
  else if (t.full.join(' ').length < 120 && !t.id.startsWith('demo-')) warn(w, 'full definition is very short');
  if (t.ai && t.ai.length > 260) warn(w, 'ai note is long');
  for (const r of t.related) {
    if (r === t.id) err(w, 'related contains itself');
    else if (!termById.has(r)) err(w, `related "${r}" does not exist`);
  }
  if (t.related.length < 2 && !t.id.startsWith('demo-')) warn(w, 'fewer than 2 related terms');
}
// related links are symmetric: author one direction, the build adds the other
for (const t of terms) for (const r of t.related) {
  const o = termById.get(r);
  if (o && !o.related.includes(t.id)) o.related.push(t.id);
}
terms.sort((a, b) => (trackOrder.get(a.track) ?? 99) - (trackOrder.get(b.track) ?? 99) || a._seq - b._seq);
const perTrack = {};
for (const t of terms) { t.index = perTrack[t.track] = (perTrack[t.track] ?? -1) + 1; }

// ---------- lessons ----------
const lessons = buckets.lessons.map(({ rec, header, file }) => {
  const where = `${rel(file)}@${rec.id}`;
  const f = rec.f;
  if (!ID.test(rec.id)) err(where, 'id must be kebab-case');
  dupe(seen.lessons, rec.id, where, 'lesson');
  return {
    id: rec.id, name: one(f.name), track: one(f.track ?? header.track ?? ''), level: num(f.level ?? header.level, 1),
    summary: paras(f.summary), outcomes: semi(f.outcomes), prereq: list(f.prereq), terms: list(f.terms),
    read: parseSrc(f.read, where), challenge: f.challenge ? one(f.challenge) : undefined, unlocks: [], _where: where,
  };
});
const lessonById = new Map(lessons.map((l) => [l.id, l]));
for (const l of lessons) {
  const w = l._where;
  if (!l.name) err(w, 'missing name');
  if (!trackOrder.has(l.track)) err(w, `unknown track "${l.track}"`);
  if (!l.summary.length) err(w, 'missing summary');
  if (l.outcomes.length < 2) warn(w, 'fewer than 2 outcomes');
  if (l.terms.length < 3) warn(w, 'fewer than 3 terms');
  for (const p of l.prereq) {
    if (!lessonById.has(p)) err(w, `prereq "${p}" does not exist`);
    else lessonById.get(p).unlocks.push(l.id);
  }
  for (const t of l.terms) {
    if (!termById.has(t)) err(w, `term "${t}" does not exist`);
    else termById.get(t).lessons.push(l.id);
  }
}
{
  const state = new Map();
  const visit = (id, stack) => {
    if (state.get(id) === 2) return;
    if (state.get(id) === 1) { err('lessons', `prerequisite cycle: ${[...stack, id].join(' -> ')}`); return; }
    state.set(id, 1);
    for (const p of lessonById.get(id)?.prereq ?? []) visit(p, [...stack, id]);
    state.set(id, 2);
  };
  lessons.forEach((l) => visit(l.id, []));
}
lessons.sort((a, b) => (trackOrder.get(a.track) ?? 99) - (trackOrder.get(b.track) ?? 99));

// ---------- challenges ----------
const ENGINES = ['godot', 'blender', 'both', 'any'];
const challenges = buckets.challenges.map(({ rec, header, file }) => {
  const where = `${rel(file)}@${rec.id}`;
  const f = rec.f;
  dupe(seen.challenges, rec.id, where, 'challenge');
  const c = {
    id: rec.id, name: one(f.name), track: one(f.track ?? header.track ?? ''), engine: one(f.engine ?? 'any'), level: num(f.level, 2),
    goal: paras(f.goal), why: paras(f.why), steps: (f.step ?? []).map(one), pass: (f.pass ?? []).map(one),
    stretch: f.stretch ? one(f.stretch) : undefined, hints: (f.hint ?? []).map(one), terms: list(f.terms), lessons: list(f.lessons),
  };
  if (!trackOrder.has(c.track)) err(where, `unknown track "${c.track}"`);
  if (!ENGINES.includes(c.engine)) err(where, `engine must be one of ${ENGINES.join(', ')}`);
  if (c.pass.length < 3) err(where, 'needs at least 3 pass criteria');
  if (c.steps.length < 3) warn(where, 'fewer than 3 steps');
  for (const t of c.terms) if (!termById.has(t)) err(where, `term "${t}" does not exist`);
  for (const l of c.lessons) if (!lessonById.has(l)) err(where, `lesson "${l}" does not exist`);
  return c;
});
// list them track by track, like terms and lessons (the sort is stable, so the order inside a track is the order you wrote)
challenges.sort((a, b) => (trackOrder.get(a.track) ?? 99) - (trackOrder.get(b.track) ?? 99));
const challengeById = new Map(challenges.map((c) => [c.id, c]));
for (const l of lessons) if (l.challenge && !challengeById.has(l.challenge)) err(l._where, `challenge "${l.challenge}" does not exist`);
for (const l of lessons) delete l._where;

// ---------- books ----------
const books = buckets.book.map(({ rec, file }) => {
  const where = `${rel(file)}@${rec.id}`;
  const f = rec.f;
  dupe(seen.books, rec.id, where, 'book');
  const b = {
    id: rec.id, title: one(f.title), author: one(f.author), year: one(f.year), edition: f.edition ? one(f.edition) : undefined,
    pitch: paras(f.pitch), why: paras(f.why), brief: paras(f.brief),
    ideas: (f.idea ?? []).map((s) => { const [title, body, t] = s.split(/\s::\s/).map((x) => x.trim()); return { title, body: one(body ?? ''), terms: list(t ?? '') }; }),
    chapters: (f.chapter ?? []).map((s) => {
      // first line: "n | title | take"; following "- " lines are the key notes (wrapped lines are joined)
      const [head, ...rest] = s.split('\n');
      const [n, title, take] = head.split(/\s\|\s/).map((x) => x.trim());
      const notes = [];
      for (const line of rest) {
        const t = line.trim();
        if (!t) continue;
        if (t.startsWith('- ')) notes.push(t.slice(2).trim());
        else if (notes.length) notes[notes.length - 1] += ' ' + t;
        else err(where, `chapter "${n}": text after the first line must be "- " notes`);
      }
      return { n, title, take: one(take ?? ''), notes };
    }),
    apply: (f.apply ?? []).map((s) => { const [title, body] = s.split(/\s::\s/).map((x) => x.trim()); return { title, body: one(body ?? '') }; }),
    sheet: (f.sheet ?? []).length ? {
      title: one(f.sheettitle ?? 'Cheat sheet'), intro: one(f.sheetintro ?? ''),
      items: (f.sheet ?? []).map((s) => { const [name, text] = s.split(/\s::\s/).map((x) => x.trim()); return { name, text: one(text ?? '') }; }),
    } : undefined,
    lessons: list(f.lessons), read: parseSrc(f.read, where),
  };
  if (!b.title) err(where, 'missing title');
  if (!b.brief.length) warn(where, 'no "brief" summary');
  if (b.chapters.some((c) => !c.notes.length)) warn(where, `chapters without notes: ${b.chapters.filter((c) => !c.notes.length).map((c) => c.n).join(', ')}`);
  for (const it of b.sheet?.items ?? []) if (!it.name || !it.text) err(where, 'sheet entries must be "Name :: text"');
  if (b.ideas.length < 4) warn(where, 'fewer than 4 ideas');
  for (const i of b.ideas) for (const t of i.terms) if (!termById.has(t)) err(where, `idea term "${t}" does not exist`);
  for (const l of b.lessons) if (!lessonById.has(l)) err(where, `lesson "${l}" does not exist`);
  return b;
});

// ---------- questions ----------
const questions = buckets.quiz.map(({ rec, header, file }) => {
  const where = `${rel(file)}@${rec.id}`;
  const f = rec.f;
  dupe(seen.questions, rec.id, where, 'question');
  const raw = (f.opt ?? []).map(one);
  const answer = raw.findIndex((o) => o.startsWith('*'));
  const q = { id: rec.id, track: one(f.track ?? header.track ?? ''), q: one(f.q), opts: raw.map((o) => o.replace(/^\*\s*/, '')), answer, why: one(f.why), terms: list(f.terms) };
  if (!trackOrder.has(q.track)) err(where, `unknown track "${q.track}"`);
  if (q.opts.length < 3 || q.opts.length > 5) err(where, 'needs 3-5 options');
  if (raw.filter((o) => o.startsWith('*')).length !== 1) err(where, 'mark exactly one option with a leading *');
  for (const t of q.terms) if (!termById.has(t)) err(where, `term "${t}" does not exist`);
  return q;
});

// ---------- report ----------
for (const t of terms) { delete t._where; delete t._seq; }
const uncovered = terms.filter((t) => !t.lessons.length && !t.id.startsWith('demo-')).length;
const counts = Object.fromEntries(tracks.map((t) => [t.id, [terms.filter((x) => x.track === t.id).length, lessons.filter((x) => x.track === t.id).length]]));
console.log(`content: ${terms.length} terms, ${lessons.length} lessons, ${books.length} books, ${challenges.length} challenges, ${questions.length} questions`);
for (const t of tracks) console.log(`  ${t.id.padEnd(14)} ${String(counts[t.id][0]).padStart(3)} terms  ${String(counts[t.id][1]).padStart(3)} lessons`);
if (lessons.length) console.log(`  terms not used in any lesson: ${uncovered}`);
if (warnings.length) {
  console.log(`\n${warnings.length} warning(s):`);
  warnings.slice(0, 25).forEach((w) => console.log('  warn  ' + w));
  if (warnings.length > 25) console.log(`  ...and ${warnings.length - 25} more`);
}
if (errors.length) {
  console.error(`\n${errors.length} error(s):`);
  errors.slice(0, 60).forEach((e) => console.error('  ERROR ' + e));
  process.exit(1);
}
if (!CHECK) {
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, JSON.stringify({ tracks, terms, lessons, books, challenges, questions }));
  console.log(`\nwrote ${rel(OUT)}`);
} else console.log('\ncheck passed');
