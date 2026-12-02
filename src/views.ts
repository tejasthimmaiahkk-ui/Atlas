// Page views: Books, Review (flashcards + quiz) and Build (challenges).
import * as S from './store';
import type { Content, Term } from './types';
import { esc, srcList, srcInline } from './ui';

export interface Ctx {
  C: Content;
  go: (path: string) => void;
  el: HTMLElement;
  dot: (trackId: string) => string; // inline style vars for a track colour dot
  trackName: (trackId: string) => string;
}

const shuffle = <T,>(a: T[]): T[] => {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};
const termChip = (ctx: Ctx, t: Term) => `<button class="chip" data-go="/terms/${t.id}"><i class="dot" style="${ctx.dot(t.track)}"></i>${esc(t.name)}</button>`;
const termChips = (ctx: Ctx, ids: string[]) =>
  ids.map((id) => ctx.C.terms.find((t) => t.id === id)).filter((t): t is Term => !!t).map((t) => termChip(ctx, t)).join('');
const lessonChips = (ctx: Ctx, ids: string[]) =>
  ids.map((id) => ctx.C.lessons.find((l) => l.id === id)).filter((l) => !!l)
    .map((l) => `<button class="chip" data-go="/course/${l!.id}"><i class="dot" style="${ctx.dot(l!.track)}"></i>${esc(l!.name)}</button>`).join('');
const paras = (a: string[]) => a.map((p) => `<p>${esc(p)}</p>`).join('');

/* ====================== BOOKS ====================== */
const SPINES = ['#2f4ec9', '#b8480d', '#1d7a3a', '#7a2ea0', '#a36a00'];
const HEIGHTS = [330, 380, 300, 350, 320];

export function renderBooks(ctx: Ctx, id: string | null): void {
  const { C, el } = ctx;
  const b = id ? C.books.find((x) => x.id === id) : undefined;
  el.scrollTop = 0;
  if (!b) {
    el.innerHTML = `<div class="wrap">
      <h1 class="hero md">The reading list</h1>
      <p class="deck">Five books sit under this course. Each guide has a one-screen summary, key notes for every chapter that you can tick off as you read, a cheat sheet and exercises that tie the book to your own code.</p>
      <div class="shelf">${C.books.map((x, i) => `<button class="spine" style="--h:${HEIGHTS[i % 5]}px;--b:${SPINES[i % 5]}" data-go="/books/${x.id}" aria-label="${esc(x.title)} by ${esc(x.author)}"><span>${esc(x.title)}</span><small>${esc(x.author)}</small></button>`).join('')}</div>
      ${C.books.length ? '' : '<p class="note">No book guides have been added yet.</p>'}
    </div>`;
    el.onchange = null;
    return;
  }
  const read = S.get().chapters[b.id] ?? [];
  el.innerHTML = `<div class="wrap guide">
    <button class="back" data-go="/books">All books</button>
    <p class="kick">${esc(b.author)}, ${esc(b.year)}${b.edition ? `, ${esc(b.edition)}` : ''}</p>
    <h1 class="hero sm">${esc(b.title)}</h1>
    <div class="lead">${paras(b.pitch)}</div>
    <h2>Why it matters now</h2><div class="prose">${paras(b.why)}</div>
    ${b.brief.length ? `<h2>The book in brief</h2><div class="prose brief">${paras(b.brief)}</div>` : ''}
    <h2>Core ideas</h2>
    <ul class="ideas">${b.ideas.map((i) => `<li><h3>${esc(i.title)}</h3><p>${esc(i.body)}</p>${i.terms.length ? `<div class="chips">${termChips(ctx, i.terms)}</div>` : ''}</li>`).join('')}</ul>
    ${b.chapters.length ? `<h2>Notes by chapter</h2>
    <div class="ch-tools"><p class="note" id="ch-count">${read.length} of ${b.chapters.length} chapters marked as read</p><button class="pill" type="button" data-notes="open">Open all</button></div>
    <ol class="chapters">${b.chapters.map((c, i) => `<li><details class="cn" ${c.notes.length ? '' : 'data-empty'}>
      <summary><input type="checkbox" data-book="${b.id}" data-i="${i}" aria-label="Mark chapter ${esc(c.n)} as read" ${read.includes(i) ? 'checked' : ''}><span class="n">${esc(c.n)}</span><span class="ct"><b>${esc(c.title)}</b><em>${esc(c.take)}</em></span><i class="chev" aria-hidden="true"></i></summary>
      ${c.notes.length ? `<ul class="notes">${c.notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>` : ''}
    </details></li>`).join('')}</ol>` : ''}
    ${b.sheet ? `<h2>${esc(b.sheet.title)}</h2>${b.sheet.intro ? `<p class="note cheat-intro">${esc(b.sheet.intro)}</p>` : ''}
    <dl class="cheat">${b.sheet.items.map((x) => `<div><dt>${esc(x.name)}</dt><dd>${esc(x.text)}</dd></div>`).join('')}</dl>` : ''}
    ${b.apply.length ? `<h2>Apply it to your code</h2><ul class="ideas">${b.apply.map((a) => `<li><h3>${esc(a.title)}</h3><p>${esc(a.body)}</p></li>`).join('')}</ul>` : ''}
    ${b.lessons.length ? `<h2>Lessons built on this book</h2><div class="chips">${lessonChips(ctx, b.lessons)}</div>` : ''}
    ${b.read.length ? `<p class="source-note">These notes are original summaries, not extracts from the book. Official pages: ${srcInline(b.read)}.</p>` : ''}
  </div>`;
  el.onclick = (e) => {
    const t = (e.target as HTMLElement).closest<HTMLElement>('[data-notes]');
    if (!t) return;
    const all = el.querySelectorAll<HTMLDetailsElement>('details.cn:not([data-empty])');
    const open = t.dataset.notes === 'open';
    all.forEach((d) => { d.open = open; });
    t.dataset.notes = open ? 'close' : 'open';
    t.textContent = open ? 'Close all' : 'Open all';
  };
  el.onchange = (e) => {
    const t = e.target as HTMLInputElement;
    if (!t.dataset.book) return;
    const i = Number(t.dataset.i);
    S.set((d) => {
      const cur = new Set(d.chapters[t.dataset.book!] ?? []);
      if (t.checked) cur.add(i); else cur.delete(i);
      d.chapters[t.dataset.book!] = [...cur].sort((x, y) => x - y);
    });
    const n = (S.get().chapters[b.id] ?? []).length;
    const note = el.querySelector('#ch-count');
    if (note) note.textContent = `${n} of ${b.chapters.length} chapters marked as read`;
  };
}

/* ====================== REVIEW ====================== */
const DAY = 86400000;
const BOX_DAYS = [0, 0, 1, 3, 7, 16, 35];
interface QQ { q: string; opts: string[]; answer: number; why: string; terms: string[] }
const rv = {
  deck: 'all', view: 'home' as 'home' | 'cards' | 'quiz' | 'result',
  queue: [] as string[], flipped: false, done: 0, size: 0,
  quiz: [] as QQ[], qi: 0, picked: -1, score: 0, missed: [] as string[], note: '',
};

function pool(ctx: Ctx): Term[] { return ctx.C.terms.filter((t) => rv.deck === 'all' || t.track === rv.deck); }

function deckStats(ctx: Ctx) {
  const cards = S.get().cards, now = Date.now();
  let due = 0, fresh = 0, learned = 0;
  for (const t of pool(ctx)) {
    const c = cards[t.id];
    if (!c) fresh++;
    else { if (c.d <= now) due++; if (c.b >= 4) learned++; }
  }
  return { due, fresh, learned, total: pool(ctx).length };
}

function rate(id: string, q: 0 | 1 | 2 | 3): void {
  S.set((d) => {
    const c = d.cards[id] ?? { b: 0, d: 0, n: 0 };
    const fresh = c.b === 0;
    c.n++;
    c.b = q === 0 ? 1 : q === 1 ? Math.max(1, c.b) : fresh ? (q === 2 ? 2 : 3) : Math.min(6, c.b + (q === 2 ? 1 : 2));
    c.d = Date.now() + (q === 0 ? 0 : Math.max(BOX_DAYS[c.b], 0.25) * DAY);
    d.cards[id] = c;
  });
}

const mask = (text: string, name: string) => text.replace(new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), '_____');

function genQuiz(ctx: Ctx, n: number, only?: string[]): QQ[] {
  const { C } = ctx;
  const out: QQ[] = [];
  const scen = shuffle(C.questions.filter((q) => (rv.deck === 'all' || q.track === rv.deck) && (!only || q.terms.some((t) => only.includes(t))))).slice(0, Math.floor(n / 2));
  for (const q of scen) out.push({ q: q.q, opts: q.opts, answer: q.answer, why: q.why, terms: q.terms });
  const base = only ? C.terms.filter((t) => only.includes(t.id)) : pool(ctx);
  shuffle(base).slice(0, Math.max(0, n - out.length)).forEach((t, k) => {
    const same = shuffle(C.terms.filter((x) => x.id !== t.id && x.track === t.track));
    const others = same.length >= 3 ? same.slice(0, 3) : shuffle(C.terms.filter((x) => x.id !== t.id)).slice(0, 3);
    const all = shuffle([t, ...others]);
    if (k % 2 === 0) out.push({ q: `Which term fits this definition?\n${mask(t.short, t.name)}`, opts: all.map((x) => x.name), answer: all.indexOf(t), why: `${t.name}: ${t.short}`, terms: [t.id] });
    else out.push({ q: `What does “${t.name}” mean?`, opts: all.map((x) => x.short), answer: all.indexOf(t), why: t.full[0] ?? t.short, terms: [t.id] });
  });
  return shuffle(out);
}

export function startQuizFor(termIds: string[]): void { rv.deck = 'all'; rv.view = 'quiz'; rv.note = ''; pendingOnly = termIds; }
let pendingOnly: string[] | undefined;

export function renderReview(ctx: Ctx): void {
  const { C, el } = ctx;
  el.scrollTop = 0;
  if (pendingOnly) {
    rv.quiz = genQuiz(ctx, Math.min(8, pendingOnly.length + 4), pendingOnly);
    rv.qi = 0; rv.picked = -1; rv.score = 0; rv.missed = []; rv.view = rv.quiz.length ? 'quiz' : 'home';
    pendingOnly = undefined;
  }
  const paint = () => {
    if (rv.view === 'home') {
      const st = deckStats(ctx), all = S.get().quiz;
      el.innerHTML = `<div class="wrap">
        <h1 class="hero">Review</h1>
        <p class="deck">${st.due ? `${st.due} cards are due` : 'Nothing is due'}, ${st.fresh} are new, and ${st.learned} of ${st.total} are in the long-term boxes${all.n ? `. Quiz accuracy so far: ${Math.round((all.ok / all.n) * 100)}% over ${all.n} questions` : ''}.</p>
        <div class="deckpick" role="group" aria-label="Deck">
          <button class="pill" aria-pressed="${rv.deck === 'all'}" data-deck="all">Everything</button>
          ${C.tracks.map((t) => `<button class="pill" aria-pressed="${rv.deck === t.id}" data-deck="${t.id}"><i class="dot" style="${ctx.dot(t.id)}"></i>${esc(t.name)}</button>`).join('')}
        </div>
        <div class="actions">
          <button class="btn big" data-act="cards" ${st.due + Math.min(10, st.fresh) ? '' : 'disabled'}>Start flashcards</button>
          <button class="btn big ghost" data-act="quiz" ${st.total >= 4 ? '' : 'disabled'}>Take a 10-question quiz</button>
        </div>
        <p class="note">${rv.note || 'Flashcards use five spaced boxes: right answers move a card to a longer interval, a miss sends it back to the first box. Each session adds up to ten new cards.'}</p>
      </div>`;
    } else if (rv.view === 'cards') {
      const id = rv.queue[0];
      const t = C.terms.find((x) => x.id === id)!;
      el.innerHTML = `<div class="wrap narrow">
        <button class="back" data-act="home">Review</button>
        <p class="kick">${rv.done} of ${rv.size} done</p>
        <div class="flash" data-act="flip" tabindex="0" role="button" aria-label="Flip card">
          <p class="f-track"><i class="dot" style="${ctx.dot(t.track)}"></i>${esc(ctx.trackName(t.track))}</p>
          <h2 class="f-term">${esc(t.name)}</h2>
          ${rv.flipped ? `<p class="f-short">${esc(t.short)}</p><p class="f-full">${esc(t.full[0] ?? '')}</p>${t.ai ? `<p class="f-ai"><b>Where AI goes wrong.</b> ${esc(t.ai)}</p>` : ''}` : '<p class="f-hint">Say the definition out loud, then reveal it.</p>'}
        </div>
        ${rv.flipped
          ? `<div class="rate"><button class="btn ghost" data-rate="0">Missed it <kbd>1</kbd></button><button class="btn ghost" data-rate="1">Hard <kbd>2</kbd></button><button class="btn ghost" data-rate="2">Good <kbd>3</kbd></button><button class="btn" data-rate="3">Easy <kbd>4</kbd></button></div><p class="note"><button class="link" data-go="/terms/${t.id}">Open in the glossary</button></p>`
          : '<div class="actions"><button class="btn big" data-act="flip">Show definition <kbd>Space</kbd></button></div>'}
      </div>`;
    } else if (rv.view === 'quiz') {
      const q = rv.quiz[rv.qi];
      const answered = rv.picked >= 0;
      el.innerHTML = `<div class="wrap narrow">
        <button class="back" data-act="home">Review</button>
        <p class="kick">Question ${rv.qi + 1} of ${rv.quiz.length}</p>
        <div class="q">${q.q.split('\n').map((l, i) => (i === 0 ? `<h2>${esc(l)}</h2>` : `<p class="q-def">${esc(l)}</p>`)).join('')}</div>
        <div class="opts">${q.opts.map((o, i) => `<button class="opt ${answered ? (i === q.answer ? 'right' : i === rv.picked ? 'wrong' : '') : ''}" data-opt="${i}" ${answered ? 'disabled' : ''}><kbd>${i + 1}</kbd>${esc(o)}</button>`).join('')}</div>
        ${answered ? `<p class="why"><b>${rv.picked === q.answer ? 'Correct.' : 'Not quite.'}</b> ${esc(q.why)}</p><div class="actions"><button class="btn big" data-act="next">${rv.qi + 1 < rv.quiz.length ? 'Next question' : 'See result'}</button></div>` : ''}
      </div>`;
    } else {
      const total = rv.quiz.length;
      el.innerHTML = `<div class="wrap narrow">
        <p class="kick">Quiz finished</p>
        <h1 class="hero sm">${rv.score} of ${total}</h1>
        <p class="deck">${rv.missed.length ? 'These are worth another look:' : 'A clean sheet. Try a different deck or come back tomorrow.'}</p>
        ${rv.missed.length ? `<div class="chips">${termChips(ctx, rv.missed)}</div>` : ''}
        <div class="actions">
          ${rv.missed.length ? '<button class="btn big" data-act="addmissed">Add missed terms to my deck</button>' : ''}
          <button class="btn big ghost" data-act="quiz">Another quiz</button>
          <button class="btn big ghost" data-act="home">Back to review</button>
        </div>
      </div>`;
    }
  };
  // the page element must hold focus so Space and the number keys work after a redraw
  const draw = () => {
    paint();
    if (rv.view === 'cards' || rv.view === 'quiz') { el.tabIndex = -1; el.focus({ preventScroll: true }); }
  };
  const startCards = () => {
    const cards = S.get().cards, now = Date.now();
    const due = pool(ctx).filter((t) => cards[t.id] && cards[t.id].d <= now).sort((a, b) => cards[a.id].d - cards[b.id].d).map((t) => t.id);
    const fresh = pool(ctx).filter((t) => !cards[t.id]).sort((a, b) => a.level - b.level || a.index - b.index).slice(0, 10).map((t) => t.id);
    rv.queue = [...due, ...fresh]; rv.size = rv.queue.length; rv.done = 0; rv.flipped = false; rv.view = rv.queue.length ? 'cards' : 'home';
  };
  const startQuiz = () => {
    rv.quiz = genQuiz(ctx, 10); rv.qi = 0; rv.picked = -1; rv.score = 0; rv.missed = [];
    rv.view = rv.quiz.length ? 'quiz' : 'home';
  };
  const finishCard = (q: 0 | 1 | 2 | 3) => {
    const id = rv.queue.shift()!;
    rate(id, q);
    if (q === 0) rv.queue.push(id); else rv.done++;
    rv.flipped = false;
    if (!rv.queue.length) { rv.view = 'home'; rv.note = `Session complete: ${rv.size} cards reviewed.`; }
  };
  el.onclick = (e) => {
    const t = (e.target as HTMLElement).closest<HTMLElement>('[data-act],[data-deck],[data-rate],[data-opt]');
    if (!t) return;
    if (t.dataset.deck) rv.deck = t.dataset.deck;
    else if (t.dataset.rate) finishCard(Number(t.dataset.rate) as 0 | 1 | 2 | 3);
    else if (t.dataset.opt) {
      const q = rv.quiz[rv.qi];
      rv.picked = Number(t.dataset.opt);
      const ok = rv.picked === q.answer;
      if (ok) rv.score++; else rv.missed.push(...q.terms.filter((x) => !rv.missed.includes(x)));
      S.set((d) => { d.quiz.n++; if (ok) d.quiz.ok++; });
    } else if (t.dataset.act === 'flip') rv.flipped = !rv.flipped;
    else if (t.dataset.act === 'cards') startCards();
    else if (t.dataset.act === 'quiz') startQuiz();
    else if (t.dataset.act === 'home') { rv.view = 'home'; rv.note = ''; }
    else if (t.dataset.act === 'next') { if (rv.qi + 1 < rv.quiz.length) { rv.qi++; rv.picked = -1; } else rv.view = 'result'; }
    else if (t.dataset.act === 'addmissed') {
      S.set((d) => { for (const id of rv.missed) if (!d.cards[id]) d.cards[id] = { b: 1, d: Date.now(), n: 0 }; });
      rv.view = 'home'; rv.note = `${rv.missed.length} terms added. They are due now.`;
    }
    draw();
  };
  el.onkeydown = (e) => {
    const onButton = (e.target as HTMLElement).tagName === 'BUTTON';
    if (rv.view === 'cards') {
      if (e.key === ' ' || e.key === 'Enter') { if (!onButton) { e.preventDefault(); rv.flipped = !rv.flipped; draw(); } }
      else if (rv.flipped && '1234'.includes(e.key) && e.key.length === 1) { finishCard((Number(e.key) - 1) as 0 | 1 | 2 | 3); draw(); }
    } else if (rv.view === 'quiz') {
      const q = rv.quiz[rv.qi];
      if (rv.picked < 0 && e.key.length === 1 && '12345'.includes(e.key) && Number(e.key) <= q.opts.length) {
        el.querySelector<HTMLElement>(`[data-opt="${Number(e.key) - 1}"]`)?.click();
      } else if (rv.picked >= 0 && (e.key === 'Enter' || e.key === ' ') && !onButton) {
        e.preventDefault();
        el.querySelector<HTMLElement>('[data-act="next"]')?.click();
      }
    }
  };
  el.onchange = null;
  draw();
}

/* ====================== BUILD ====================== */
const bf = { engine: 'all', track: 'all' };
const ENGINE_LABEL: Record<string, string> = { godot: 'Godot', blender: 'Blender', both: 'Blender and Godot', any: 'Any tool' };

export function renderBuild(ctx: Ctx, id: string | null): void {
  const { C, el } = ctx;
  const checks = () => S.get().checks;
  const list = () => C.challenges.filter((c) => (bf.engine === 'all' || c.engine === bf.engine || (bf.engine === 'godot' && c.engine === 'both') || (bf.engine === 'blender' && c.engine === 'both')) && (bf.track === 'all' || c.track === bf.track));
  const card = (c: Content['challenges'][number]) => {
    const done = (checks()[c.id] ?? []).length;
    return `<details class="ch" id="ch-${c.id}" ${id === c.id ? 'open' : ''}>
      <summary><i class="dot" style="${ctx.dot(c.track)}"></i><span class="ch-name">${esc(c.name)}</span><span class="ch-meta">${esc(ENGINE_LABEL[c.engine] ?? c.engine)}</span><span class="ch-prog" data-prog="${c.id}">${done} of ${c.pass.length}</span></summary>
      <div class="ch-body">
        <div class="prose">${paras(c.goal)}</div>
        ${c.why.length ? `<h4>Why it matters</h4><div class="prose">${paras(c.why)}</div>` : ''}
        <h4>Steps</h4><ol class="steps">${c.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
        <h4>Pass criteria</h4>
        <ul class="pass">${c.pass.map((p, i) => `<li><label><input type="checkbox" data-ch="${c.id}" data-i="${i}" ${(checks()[c.id] ?? []).includes(i) ? 'checked' : ''}><span>${esc(p)}</span></label></li>`).join('')}</ul>
        ${c.stretch ? `<h4>Stretch</h4><p>${esc(c.stretch)}</p>` : ''}
        ${c.hints.length ? `<details class="hints"><summary>Hints</summary><ul>${c.hints.map((h) => `<li>${esc(h)}</li>`).join('')}</ul></details>` : ''}
        ${c.terms.length ? `<h4>Terms</h4><div class="chips">${termChips(ctx, c.terms)}</div>` : ''}
        ${c.lessons.length ? `<h4>Lessons</h4><div class="chips">${lessonChips(ctx, c.lessons)}</div>` : ''}
      </div></details>`;
  };
  const draw = () => {
    el.innerHTML = `<div class="wrap">
      <h1 class="hero">Build</h1>
      <p class="deck">Practice work for your own project, each with pass criteria you can check. Do the work first, then ask your agent to review it against the same list.</p>
      <div class="deckpick" role="group" aria-label="Filter by tool">
        ${['all', 'godot', 'blender', 'any'].map((k) => `<button class="pill" aria-pressed="${bf.engine === k}" data-engine="${k}">${k === 'all' ? 'Any tool' : k === 'any' ? 'Engine-neutral' : k[0].toUpperCase() + k.slice(1)}</button>`).join('')}
      </div>
      <div class="deckpick" role="group" aria-label="Filter by track">
        <button class="pill" aria-pressed="${bf.track === 'all'}" data-track="all">All tracks</button>
        ${C.tracks.map((t) => `<button class="pill" aria-pressed="${bf.track === t.id}" data-track="${t.id}"><i class="dot" style="${ctx.dot(t.id)}"></i>${esc(t.name)}</button>`).join('')}
      </div>
      <div class="chlist">${list().map(card).join('') || '<p class="note">No challenges match these filters.</p>'}</div>
    </div>`;
    if (id) el.querySelector(`#ch-${id}`)?.scrollIntoView({ block: 'start' });
  };
  el.scrollTop = 0;
  el.onclick = (e) => {
    const t = (e.target as HTMLElement).closest<HTMLElement>('[data-engine],[data-track]');
    if (!t) return;
    if (t.dataset.engine) bf.engine = t.dataset.engine;
    if (t.dataset.track) bf.track = t.dataset.track;
    id = null;
    draw();
  };
  el.onchange = (e) => {
    const t = e.target as HTMLInputElement;
    if (!t.dataset.ch) return;
    const i = Number(t.dataset.i), cid = t.dataset.ch;
    S.set((d) => {
      const cur = new Set(d.checks[cid] ?? []);
      if (t.checked) cur.add(i); else cur.delete(i);
      d.checks[cid] = [...cur].sort((a, b) => a - b);
    });
    const p = el.querySelector(`[data-prog="${cid}"]`);
    const ch = C.challenges.find((c) => c.id === cid)!;
    if (p) p.textContent = `${(S.get().checks[cid] ?? []).length} of ${ch.pass.length}`;
  };
  el.onkeydown = null;
  draw();
}
