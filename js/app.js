'use strict';
{
const FIREBASE_VERSION = '13.5.1';
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const toDate = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const plus = (s, n) => { const d = toDate(s); d.setDate(d.getDate() + n); return iso(d); };
const fmt = (s, o = { weekday: 'short', day: 'numeric', month: 'short' }) => toDate(s).toLocaleDateString('en-GB', o);
const today = () => iso(new Date());

const DAYS = ROADMAP.flatMap(p => p.days.map(d => Object.assign(d, { phase: p.n, exam: p.n === 2 })));
// Which area a day belongs to. Each phase has a usual area; single days can differ.
const AREAS = { frontend: 'Frontend', backend: 'Backend', database: 'Database', other: 'Other' };
const PHASE_AREA = { 1: 'backend', 2: 'backend', 3: 'backend', 4: 'frontend', 5: 'frontend', 6: 'database', 7: 'other', 8: 'other' };
const DAY_AREA = {
  frontend: '2027-04-02 2027-04-03 2027-04-04 2027-04-05 2027-04-11 2027-04-13 2027-04-14 2027-04-15',
  backend: '2027-03-22 2027-03-23 2027-03-24 2027-03-31 2027-04-01 2027-04-16',
  database: '2027-01-26 2027-01-27 2027-01-28 2027-02-06 2027-02-07 2027-02-08 2027-02-09 2027-02-10 2027-02-11 2027-02-12 2027-03-30 2027-04-17',
  other: '2027-01-09 2027-01-18 2027-01-30',
};
for (const d of DAYS) d.area = Object.keys(DAY_AREA).find(a => DAY_AREA[a].includes(d.d)) || PHASE_AREA[d.phase];
const BY = Object.fromEntries(DAYS.map(d => [d.d, d]));
const CORE = DAYS.filter(d => !d.exam), EXAM = DAYS.filter(d => d.exam);
const START = DAYS[0].d, END = DAYS.at(-1).d;

/* ---------- progress store ----------
   Each tick or note is one entry { v: value, u: time changed }. When two devices
   disagree about an entry, the most recent change wins.
   Keys: t:DATE:i topic, k:DATE hands-on, r:DATE recall, n:DATE note, w:WEEK:i, f:DATE flashcard */
const KEY = /^(?:t:\d{4}-\d\d-\d\d:\d|[krnf]:\d{4}-\d\d-\d\d|w:\d{4}-\d\d-\d\d:\d)$/;
let owner = 'guest', items = {}, storageOk = true;
try { owner = localStorage.getItem('journey:last') || 'guest'; } catch { storageOk = false; }

function clean(raw) {
  const out = {};
  if (raw && typeof raw === 'object') for (const [k, e] of Object.entries(raw)) {
    if (KEY.test(k) && e && Number.isFinite(e.u) && typeof e.v === (k[0] === 'n' ? 'string' : 'number')) out[k] = { v: e.v, u: e.u };
  }
  return out;
}
const load = who => { try { return clean(JSON.parse(localStorage.getItem('journey:' + who) || '{}')); } catch { return {}; } };
function mergeInto(target, source) {
  let changed = false;
  for (const [k, e] of Object.entries(source)) if (!target[k] || e.u > target[k].u) { target[k] = e; changed = true; }
  return changed;
}
function persist() {
  mergeInto(items, load(owner)); // another tab may have saved meanwhile
  try { localStorage.setItem('journey:' + owner, JSON.stringify(items)); storageOk = true; } catch { storageOk = false; }
}
const val = k => items[k]?.v;
function put(k, v) {
  items[k] = { v, u: Math.max(Date.now(), (items[k]?.u ?? 0) + 1) };
  persist();
  schedulePush();
  if (!storageOk) status('This browser is blocking storage, so ticks will be lost when you close the page.');
}

const keysOf = d => [...d.topics.map((_, i) => `t:${d.d}:${i}`), 'k:' + d.d, 'r:' + d.d];
const ticked = d => keysOf(d).filter(val).length;
const isDone = d => ticked(d) === keysOf(d).length;
const state = d => isDone(d) ? 'done' : ticked(d) ? 'some' : 'none';

/* ---------- overview ---------- */
function nextDay() {
  const t = today(), now = BY[t];
  if (now?.exam) return now; // exam weeks: never push new chapters
  return CORE.find(d => !isDone(d)) || EXAM.find(d => !isDone(d)) || null;
}
function streak() {
  const active = new Set(Object.entries(items).filter(([k, e]) => 'tkrf'.includes(k[0]) && e.v).map(([, e]) => iso(new Date(e.u))));
  let d = today(), n = 0;
  if (!active.has(d)) d = plus(d, -1);
  while (active.has(d)) { n++; d = plus(d, -1); }
  return n;
}
function paceText() {
  const left = CORE.filter(d => !isDone(d)).length, t = today();
  if (!left) return 'Every study day is complete. Go and show someone.';
  let d = t < START ? START : t, n = left;
  if (BY[d] && isDone(BY[d])) d = plus(d, 1);
  for (;;) { if (!BY[d]?.exam) n--; if (n <= 0) break; d = plus(d, 1); }
  const late = CORE.filter(x => x.d < t && !isDone(x)).length;
  const finish = 'At one study day per day you finish on ' + fmt(d, { day: 'numeric', month: 'long', year: 'numeric' }) + '.';
  return late ? `${late} earlier ${late === 1 ? 'day is' : 'days are'} still open. No need to double up. ${finish}` : finish;
}

$('map').innerHTML = ROADMAP.map(p => `<div>
  <button type="button" data-go="${p.days[0].d}" class="mb-1 flex w-full justify-between gap-3 text-left text-[15px] hover:text-blue"><span class="min-w-0"><b>${p.n}</b> ${esc(p.title.split(':')[0])}</span><span class="shrink-0 tabular-nums text-soft" data-count="${p.n}"></span></button>
  <div class="grid grid-cols-[repeat(auto-fill,minmax(28px,1fr))] gap-1">${p.days.map(d => `<button type="button" class="cell" data-go="${d.d}"${d.exam ? ' data-opt' : ''} title="${esc(fmt(d.d) + ': ' + d.title)}">${toDate(d.d).getDate()}</button>`).join('')}</div>
</div>`).join('');

function overview() {
  const done = CORE.filter(isDone).length, next = nextDay();
  $('pct').textContent = (done === CORE.length ? 100 : Math.floor(done / CORE.length * 100)) + '%';
  $('pctNote').textContent = `${done} of ${CORE.length} study days complete`;
  const topics = CORE.flatMap(d => d.topics.map((_, i) => `t:${d.d}:${i}`)), s = streak();
  $('stats').innerHTML = [[topics.filter(val).length + '/' + topics.length, 'topics cleared'], [s, s === 1 ? 'day streak' : 'days streak'], [EXAM.filter(isDone).length + '/' + EXAM.length, 'exam extras']]
    .map(([n, l]) => `<div class="min-w-0"><dd class="text-xl font-semibold tabular-nums">${n}</dd><dt class="text-[14px] text-soft">${l}</dt></div>`).join('');
  $('pace').textContent = paceText();
  for (const b of $('map').querySelectorAll('.cell')) {
    const d = BY[b.dataset.go], st = state(d);
    b.dataset.s = st;
    b.toggleAttribute('data-now', d === next);
    b.setAttribute('aria-label', `${fmt(d.d)}: ${d.title}, ${{ done: 'finished', some: 'started', none: 'not started' }[st]}`);
  }
  for (const c of document.querySelectorAll('[data-count]')) {
    const p = ROADMAP[c.dataset.count - 1];
    c.textContent = p.days.filter(isDone).length + '/' + p.days.length;
  }
  drawAreas();
  if (!next) { $('nextDay').innerHTML = '<h2 class="text-3xl font-semibold">All 117 days are done</h2><p class="mt-3">Plan your next 30 days, and keep the flashcards warm.</p>'; return; }
  const wait = Math.round((toDate(START) - toDate(today())) / 864e5);
  const when = next.d === today() ? 'Today' : wait > 0 && next.d === START ? (wait === 1 ? 'Starts tomorrow' : `Starts in ${wait} days`) : 'Next up';
  $('nextDay').innerHTML = `<p>${when}, ${fmt(next.d, { weekday: 'long', day: 'numeric', month: 'long' })}${next.exam ? '. Optional, 10 to 20 minutes' : ''}</p>
    <h2 class="mt-1 text-3xl leading-tight font-semibold sm:text-4xl">${esc(next.title)}</h2>
    <p class="mt-4 max-w-prose text-lg">${esc(NOTES[next.d].idea)}</p>
    <p class="mt-4 max-w-prose"><b>Hands-on:</b> ${esc(next.task)}</p>
    <button type="button" class="btn mt-5" data-go="${next.d}">Open this day</button>`;
}

/* ---------- roadmap ---------- */
const tick = (key, title, note) => `<label class="tick"><input type="checkbox" data-key="${key}"${val(key) ? ' checked' : ''}><span class="min-w-0"><span class="tick-title font-semibold">${esc(title)}</span>${note ? `<span class="block text-soft">${esc(note)}</span>` : ''}</span></label>`;
const up = s => s[0].toUpperCase() + s.slice(1);

let current = null, area = 'all';
try { const a = localStorage.getItem('journey:area'); if (AREAS[a]) area = a; } catch { /* storage blocked */ }

function drawAreas() {
  const focus = document.activeElement?.dataset?.area;
  $('areas').innerHTML = [['all', 'All'], ...Object.entries(AREAS)].map(([a, name]) => {
    const days = DAYS.filter(d => a === 'all' || d.area === a), n = days.filter(isDone).length;
    return `<button type="button" class="area" data-area="${a}" aria-pressed="${a === area}"><span class="flex justify-between gap-2"><b>${name}</b><span class="tabular-nums">${n}/${days.length}</span></span><span class="mt-1.5 block h-1.5 rounded-sm bg-line"><span class="block h-full rounded-sm area-${a}" style="width:${n / days.length * 100}%"></span></span></button>`;
  }).join('');
  if (focus) $('areas').querySelector(`[data-area="${focus}"]`).focus({ preventScroll: true });
}

$('dates').innerHTML = [...new Set(DAYS.map(d => d.d.slice(0, 7)))].map(m => `<section data-month>
  <h3 class="sticky top-0 border-b border-line bg-wash px-3 py-2 text-[15px] font-semibold">${fmt(m + '-01', { month: 'long', year: 'numeric' })}</h3>
  ${DAYS.filter(d => d.d.startsWith(m)).map(d => `<button type="button" class="date" data-row="${d.d}">
    <span class="w-10 shrink-0 text-center"><span class="block text-2xl leading-none font-semibold tabular-nums">${toDate(d.d).getDate()}</span><span class="text-[13px]">${fmt(d.d, { weekday: 'short' })}</span></span>
    <span class="min-w-0 flex-1"><span class="block leading-snug">${esc(d.title)}</span><span class="flex items-center gap-1.5 text-[13px]"><span class="size-2 shrink-0 rounded-[2px] area-${d.area}"></span>${AREAS[d.area]}${d.exam ? ', optional' : ''}</span></span>
    <span class="shrink-0 text-[14px] tabular-nums" data-mark></span></button>`).join('')}
</section>`).join('');

function body(d) {
  const n = NOTES[d.d], sunday = toDate(d.d).getDay() === 0;
  const i = DAYS.indexOf(d);
  return `<div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[15px] text-soft">
      <p class="min-w-0">${fmt(d.d, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>
      <p class="flex items-center gap-1.5"><span class="size-2.5 rounded-[2px] area-${d.area}"></span>${AREAS[d.area]}</p></div>
    <h3 tabindex="-1" class="mt-1 text-3xl leading-tight font-semibold outline-none">${esc(d.title)}</h3>
    <p class="mt-1 mb-5 text-[15px] text-soft">Phase ${d.phase}: ${esc(ROADMAP[d.phase - 1].title)}${d.added ? ' (day added to the original plan)' : ''}</p>
  <div class="grid gap-6">
    <div class="min-w-0">
      <p class="mb-3 max-w-prose text-lg leading-snug text-blue">${esc(n.idea)}</p>
      ${d.topics.map((t, i) => tick(`t:${d.d}:${i}`, up(t), n.topics[i])).join('')}
      <div class="mt-3 border-t border-line pt-3">
      ${tick('k:' + d.d, 'Hands-on', d.task)}
      ${tick('r:' + d.d, 'Revision', d.recall)}</div>
      <button type="button" class="btn mt-3" data-all="${d.d}"></button>
    </div>
    <div class="min-w-0 grid content-start gap-5">
      ${n.code ? `<pre tabindex="0" class="overflow-x-auto rounded-md bg-wash p-4 font-mono text-[13px] leading-normal">${esc(n.code)}</pre>` : ''}
      <details class="rounded-md border border-line p-4"><summary><b>Check yourself:</b> ${esc(n.quiz[0])} <span class="text-blue underline">Answer</span></summary><p class="mt-2 text-soft">${esc(n.quiz[1])}</p></details>
      <label class="block"><span class="mb-1 block font-semibold">My notes</span><textarea id="note-${d.d}" data-note="${d.d}" maxlength="4000" rows="4" class="field w-full py-2" placeholder="What clicked? What is still foggy?">${esc(val('n:' + d.d) || '')}</textarea></label>
      <p class="text-[15px] text-soft">Time: ${d.exam ? '10 to 20 minutes' : sunday ? 'up to 3 hours' : 'up to 2 hours'}. <a class="text-blue underline" href="${esc(n.link)}" target="_blank" rel="noopener">Read more at ${esc(new URL(n.link).hostname.replace('www.', ''))}</a></p>
    </div></div>
    <div class="mt-8 flex justify-between gap-3 border-t border-line pt-4">
      <button type="button" class="btn"${i ? ` data-go="${DAYS[i - 1].d}"` : ' disabled'}>Previous day</button>
      <button type="button" class="btn"${i < DAYS.length - 1 ? ` data-go="${DAYS[i + 1].d}"` : ' disabled'}>Next day</button></div>`;
}
const rowOf = date => $('dates').querySelector(`[data-row="${date}"]`);
function mark(d) {
  const n = ticked(d), all = keysOf(d).length;
  rowOf(d.d).querySelector('[data-mark]').innerHTML = n === all ? '<b class="text-blue">Done</b>' : `${n}/${all}`;
  if (d === current) $('detail').querySelector('[data-all]').textContent = n === all ? 'Clear this day' : 'Mark whole day done';
}
function select(d) {
  flushNotes();
  if (current) rowOf(current.d).removeAttribute('aria-current');
  current = d;
  const row = rowOf(d.d), list = $('dates');
  row.setAttribute('aria-current', 'date');
  $('detail').innerHTML = `<div id="day-${d.d}">${body(d)}</div>`;
  mark(d);
  // Bring the date into view inside its own list, without moving the page.
  const a = row.getBoundingClientRect(), b = list.getBoundingClientRect();
  if (a.top < b.top + 40 || a.bottom > b.bottom) list.scrollTop += a.top - b.top - 60;
}
function go(date) {
  if (rowOf(date).hidden) { $('q').value = ''; $('show').value = 'all'; setArea('all'); }
  select(BY[date]);
  $('detail').scrollIntoView({ block: 'start' });
  $('detail').querySelector('h3').focus({ preventScroll: true });
}
function setArea(a) {
  area = a;
  try { localStorage.setItem('journey:area', a); } catch { /* storage blocked */ }
  drawAreas(); filter();
}
function filter() {
  const q = $('q').value.trim().toLowerCase(), show = $('show').value, hits = [];
  for (const d of DAYS) {
    const x = NOTES[d.d], note = val('n:' + d.d) || '';
    const text = [d.title, ...d.topics, d.task, d.recall, x.idea, ...x.topics, ...x.quiz, note].join(' ').toLowerCase();
    const ok = (area === 'all' || d.area === area) && (!q || text.includes(q)) && (show === 'all' || (show === 'notes' ? !!note.trim() : isDone(d) === (show === 'done')));
    rowOf(d.d).hidden = !ok;
    if (ok) hits.push(d);
  }
  for (const s of document.querySelectorAll('[data-month]')) s.hidden = !s.querySelector('[data-row]:not([hidden])');
  $('found').textContent = hits.length ? `${hits.length} ${hits.length === 1 ? 'day' : 'days'}` : 'No days match. Try another word or show all days.';
  return hits;
}
// After the person changes a filter, open the first unfinished day that matches it.
function pick() {
  const hits = filter();
  if (hits.length && !hits.includes(current)) select(hits.find(d => !isDone(d)) || hits[0]);
}
$('q').addEventListener('input', pick);
$('show').addEventListener('change', pick);
$('areas').addEventListener('click', e => {
  const b = e.target.closest('[data-area]');
  if (b) { setArea(b.dataset.area); pick(); }
});
$('dates').addEventListener('click', e => {
  const b = e.target.closest('[data-row]');
  if (!b) return;
  select(BY[b.dataset.row]);
  if (matchMedia('(width < 64rem)').matches) $('detail').scrollIntoView({ block: 'start' });
});

document.addEventListener('change', e => {
  const k = e.target.dataset?.key;
  if (!k) return;
  put(k, e.target.checked ? 1 : 0);
  if (k[0] !== 'w') mark(BY[k.split(':')[1]]);
  overview();
});
document.addEventListener('click', e => {
  const b = e.target.closest('[data-go],[data-all]');
  if (!b) return;
  if (b.dataset.go) return go(b.dataset.go);
  const d = BY[b.dataset.all], v = isDone(d) ? 0 : 1;
  for (const k of keysOf(d)) if ((val(k) || 0) !== v) put(k, v);
  for (const c of $('detail').querySelectorAll('[data-key]')) c.checked = !!v;
  mark(d); overview();
});
let noteTimer; const drafts = new Map();
const flushNotes = () => { for (const [d, v] of drafts) put('n:' + d, v); drafts.clear(); };
document.addEventListener('input', e => {
  const d = e.target.dataset?.note;
  if (!d) return;
  drafts.set(d, e.target.value);
  clearTimeout(noteTimer); noteTimer = setTimeout(flushNotes, 500);
});
addEventListener('pagehide', flushNotes);

/* ---------- flashcards ---------- */
let queue = [], open = false;
$('deck').innerHTML = '<option value="done">Days I have started</option><option value="again">Not yet known</option>' + ROADMAP.map(p => `<option value="${p.n}">Phase ${p.n}: ${esc(p.title)}</option>`).join('');
$('deck').value = '1';
function deal() {
  const v = $('deck').value;
  queue = DAYS.filter(d => v === 'done' ? ticked(d) : v === 'again' ? !val('f:' + d.d) : d.phase === +v);
  for (let i = queue.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [queue[i], queue[j]] = [queue[j], queue[i]]; }
  open = false; drawCard();
}
function drawCard() {
  const d = queue[0];
  if (!d) {
    const none = $('deck').value === 'done' && !DAYS.some(ticked);
    $('card').innerHTML = `<p class="text-xl font-semibold">${none ? 'Tick your first topic and its card appears here.' : 'Deck finished. Nice work.'}</p><button type="button" class="btn mt-4" data-c="deal">${none ? 'Check again' : 'Shuffle again'}</button>`;
    return;
  }
  const [q, a] = NOTES[d.d].quiz;
  $('card').innerHTML = `<p class="text-[15px] text-soft">${esc(d.title)}. ${queue.length} left</p><p class="mt-2 text-2xl leading-snug font-semibold">${esc(q)}</p>` + (open
    ? `<p class="mt-4 text-lg" role="status">${esc(a)}</p><div class="mt-5 flex flex-wrap gap-2"><button type="button" class="btn btn-main" data-c="yes">I knew it</button><button type="button" class="btn" data-c="no">Ask me again</button></div>`
    : '<button type="button" class="btn btn-main mt-5" data-c="show">Show answer</button>');
}
$('deck').addEventListener('change', deal);
$('card').addEventListener('click', e => {
  const c = e.target.dataset.c;
  if (!c) return;
  if (c === 'deal') deal();
  else if (c === 'show') { open = true; drawCard(); }
  else {
    const d = queue.shift();
    put('f:' + d.d, c === 'yes' ? 1 : 0);
    if (c === 'no') queue.push(d);
    open = false; drawCard(); overview();
  }
  $('card').querySelector('button')?.focus({ preventScroll: true });
});

/* ---------- weekly review ---------- */
const CHECKS = ['I practised code on at least five days, or adjusted sensibly around exams and work.', 'I revised previous chapters rather than only moving forward.', 'I can explain the week\'s main concepts without reading the notes.', 'I made useful Git commits and kept my repositories clean.', 'I improved the main project or completed a practical exercise.', 'I wrote down my mistakes and the next week\'s priority.'];
const WEEKS = []; for (let w = '2026-12-28'; w <= END; w = plus(w, 7)) WEEKS.push(w);
$('weekSel').innerHTML = WEEKS.map((w, i) => `<option value="${w}">Week ${i + 1}: ${fmt(w, { day: 'numeric', month: 'short' })} to ${fmt(plus(w, 6), { day: 'numeric', month: 'short' })}</option>`).join('');
$('weekSel').value = WEEKS.filter(w => w <= today()).at(-1) || WEEKS[0];
const drawWeek = () => { $('weekList').innerHTML = CHECKS.map((c, i) => tick(`w:${$('weekSel').value}:${i}`, c)).join(''); };
$('weekSel').addEventListener('change', drawWeek);

/* ---------- tools and rules ---------- */
$('toolList').innerHTML = [
  ['Postman', 'https://www.postman.com/', 'Send saved API requests and inspect responses in a few minutes.'],
  ['Excalidraw', 'https://excalidraw.com/', 'Draw request lifecycles, middleware order, architecture and database relationships.'],
  ['Anki', 'https://apps.ankiweb.net/', 'Short flashcards for status codes, Git commands and interview recall. Quizlet works too.'],
  ['SQLBolt', 'https://sqlbolt.com/', 'Small interactive SQL lessons, good for 10-minute sessions.'],
  ['MongoDB Playground', 'https://mongoplayground.net/', 'Try one small filter, projection, sort or aggregation at a time.'],
  ['JSON Crack', 'https://jsoncrack.com/editor', 'Turn nested JSON into a visual tree.'],
  ['Learn Git Branching', 'https://learngitbranching.js.org/', 'Practise commits, branches and merges through visual puzzles.'],
  ['StackBlitz', 'https://stackblitz.com/', 'Try a tiny React or TypeScript example without setup. CodePen works too.'],
].map(([n, u, t]) => `<li><a class="font-semibold text-blue underline" href="${u}" target="_blank" rel="noopener">${n}</a><br>${t}</li>`).join('');
$('rules').innerHTML = [
  'Reading or watching a tutorial alone does not count as completion.',
  'Normal study days: 15 minutes recall, 50 learning, 45 coding, 10 notes and commit.',
  'Sundays: 30 to 45 minutes weekly revision, 90 project or practice, then questions and planning. Three hours at most.',
  'Keep one repository for practice and one for the main project. Never upload confidential office code.',
  'Start applying before you feel 100% ready.',
  'List only the technologies you can explain and demonstrate.',
  'No Python, Django, extra frameworks or extra databases during this roadmap.',
  'A missed day is not failure. Resume with the next unticked chapter.',
].map(r => `<li>${r}</li>`).join('');

/* ---------- study timer ---------- */
let plan, part = 0, left = 0, endAt = 0, clock = null, audio = null;
function resetTimer() {
  clearInterval(clock); clock = null; part = 0;
  plan = BY[today()]?.exam ? [['Quick revision', 15]] : new Date().getDay() === 0 ? [['Weekly revision', 40], ['Project or practice', 90], ['Questions and planning', 50]] : [['Recall', 15], ['Learn', 50], ['Code', 45], ['Notes and commit', 10]];
  left = plan[0][1] * 60; drawTimer();
}
function drawTimer() {
  const finished = part >= plan.length, s = Math.max(0, Math.ceil(left));
  const text = String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  $('tStage').textContent = finished ? 'Session finished. Tick what you cleared.' : `${plan[part][0]}, ${plan[part][1]} minutes`;
  $('tClock').textContent = text;
  $('tGo').textContent = clock ? 'Pause' : finished ? 'Start again' : 'Start';
  $('tSkip').disabled = finished;
  $('tBars').innerHTML = plan.map(([n, m], i) => `<span class="h-3 min-w-0 rounded-sm bg-white/25" style="flex:${m}" title="${n}, ${m} minutes"><span class="block h-full rounded-sm bg-white" style="width:${i < part ? 100 : i > part ? 0 : 100 - left / (m * 60) * 100}%"></span></span>`).join('');
  document.title = clock ? `${text} ${plan[part][0]}` : 'My full-stack journey';
}
function beep() {
  try {
    const o = audio.createOscillator(), g = audio.createGain();
    o.connect(g).connect(audio.destination); g.gain.value = .15; o.frequency.value = 660;
    o.start(); o.stop(audio.currentTime + .5);
  } catch { /* sound is optional */ }
}
function nextPart(over = 0) {
  part++;
  if (part >= plan.length) { clearInterval(clock); clock = null; left = 0; return; }
  left = plan[part][1] * 60 - over;
  if (clock) endAt = Date.now() + left * 1000;
}
function step() {
  left = (endAt - Date.now()) / 1000;
  while (clock && left <= 0) { beep(); nextPart(-left); }
  drawTimer();
}
$('tGo').addEventListener('click', () => {
  if (clock) { step(); clearInterval(clock); clock = null; return drawTimer(); }
  if (part >= plan.length) resetTimer();
  try { audio ??= new AudioContext(); audio.resume(); } catch { /* sound is optional */ }
  endAt = Date.now() + left * 1000; clock = setInterval(step, 500); drawTimer();
});
$('tSkip').addEventListener('click', () => { nextPart(); drawTimer(); });
$('tReset').addEventListener('click', resetTimer);

/* ---------- backup ---------- */
$('exp').addEventListener('click', () => {
  flushNotes();
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify({ app: 'my-journey', items }, null, 1)], { type: 'application/json' }));
  a.download = `my-journey-backup-${today()}.json`; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});
$('impBtn').addEventListener('click', () => $('imp').click());
$('imp').addEventListener('change', async e => {
  const file = e.target.files[0]; e.target.value = '';
  if (!file) return;
  let got = {};
  try { got = clean(JSON.parse(await file.text()).items); } catch { /* reported below */ }
  const n = Object.keys(got).length;
  if (!n) return status('That file has no progress in it. Choose a backup downloaded from this page.');
  flushNotes();
  mergeInto(items, got); persist(); refresh(); schedulePush();
  status(`Backup loaded: ${n} entries. Newer changes on this device were kept.`);
});

/* ---------- redraw after outside changes ---------- */
function refresh() {
  if (current) {
    for (const c of $('detail').querySelectorAll('[data-key]')) c.checked = !!val(c.dataset.key);
    const t = $('detail').querySelector('[data-note]');
    if (!drafts.has(current.d) && t !== document.activeElement) t.value = val('n:' + current.d) || '';
  }
  DAYS.forEach(mark);
  overview(); drawWeek(); filter();
}
addEventListener('storage', e => {
  if (e.key === 'journey:' + owner && mergeInto(items, load(owner))) refresh();
});

/* ---------- Google sign-in and sync ---------- */
const status = text => { $('sync').textContent = text; };
let fb = null, user = null, remote = null, unsub = null, pushTimer = null;

function schedulePush() {
  if (!user || !remote) return;
  clearTimeout(pushTimer); pushTimer = setTimeout(push, 800);
}
async function push() {
  if (!user || !remote) return;
  const uid = user.uid, base = remote;
  const diff = Object.fromEntries(Object.entries(items).filter(([k, e]) => !base[k] || e.u > base[k].u));
  if (!Object.keys(diff).length) return status('Saved to your Google account.');
  status(navigator.onLine ? 'Saving...' : 'Offline. Saved here, and will sync when you reconnect.');
  try {
    await fb.setDoc(fb.doc(fb.db, 'progress', uid), { items: diff }, { merge: true });
    mergeInto(base, diff);
    if (user?.uid === uid) status('Saved to your Google account.');
  } catch (err) { if (user?.uid === uid) syncError(err); }
}
function syncError(err) {
  console.error(err);
  status(err.code === 'permission-denied' ? 'This Google account is not allowed to save here. Sign in with your journey account, or check the Firestore rules.' : 'Could not sync. Your progress is safe in this browser.');
}
function useStore(who) {
  flushNotes();
  owner = who; items = load(who);
  document.activeElement?.blur?.();
}
function onUser(u) {
  unsub?.(); unsub = null; remote = null; clearTimeout(pushTimer);
  user = u;
  $('account').textContent = u ? 'Sign out' : 'Sign in with Google';
  $('account').title = u?.email || '';
  if (!u) {
    if (owner !== 'guest') { useStore('guest'); try { localStorage.removeItem('journey:last'); } catch { /* nothing stored */ } refresh(); }
    return status('Progress is saved in this browser. Sign in to keep it on every device.');
  }
  if (owner !== u.uid) {
    flushNotes();
    const guest = owner === 'guest' ? items : {};
    useStore(u.uid);
    mergeInto(items, guest); persist();
    try { localStorage.setItem('journey:last', u.uid); if (storageOk) localStorage.removeItem('journey:guest'); } catch { /* storage blocked */ }
    refresh();
  }
  status('Loading your saved progress...');
  unsub = fb.onSnapshot(fb.doc(fb.db, 'progress', u.uid), { includeMetadataChanges: true }, snap => {
    if (snap.metadata.fromCache) return status('Waiting for a connection. Ticks are saved here meanwhile.');
    if (snap.metadata.hasPendingWrites) return;
    remote = clean(snap.data()?.items);
    if (mergeInto(items, remote)) { persist(); refresh(); }
    push();
  }, syncError);
}
$('account').addEventListener('click', async () => {
  if (!fb) return status(FIREBASE_CONFIG.apiKey ? 'Google sign-in could not load. Check your connection and reload the page.' : 'Google sign-in needs a one-time setup. Follow "Turn on Google sign-in" in README.md. Until then, progress is saved in this browser.');
  try {
    if (user) { flushNotes(); await push(); await fb.signOut(fb.auth); }
    else await fb.signInWithPopup(fb.auth, new fb.GoogleAuthProvider());
  } catch (err) {
    if (['auth/popup-closed-by-user', 'auth/cancelled-popup-request'].includes(err.code)) return;
    console.error(err);
    status(({ 'auth/popup-blocked': 'Your browser blocked the sign-in window. Allow pop-ups for this page and try again.', 'auth/unauthorized-domain': 'Add this website\'s domain in Firebase under Authentication, Settings, Authorised domains.' })[err.code] || 'Sign-in did not work. Please try again.');
  }
});
async function startSync() {
  if (!FIREBASE_CONFIG.apiKey) return status('Progress is saved in this browser. Google sign-in is not set up yet.');
  try {
    const base = `https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}/firebase-`;
    const [app, auth, store] = await Promise.all(['app', 'auth', 'firestore'].map(m => import(base + m + '.js')));
    const a = app.initializeApp(FIREBASE_CONFIG);
    fb = { auth: auth.getAuth(a), db: store.getFirestore(a), GoogleAuthProvider: auth.GoogleAuthProvider, signInWithPopup: auth.signInWithPopup, signOut: auth.signOut, doc: store.doc, setDoc: store.setDoc, onSnapshot: store.onSnapshot };
    auth.onAuthStateChanged(fb.auth, onUser);
  } catch (err) { console.error(err); status('Google sign-in could not load. Progress is saved in this browser.'); }
}

/* ---------- go ---------- */
items = load(owner);
refresh();
select(nextDay() || DAYS[0]);
if (rowOf(current.d).hidden) pick();
deal(); resetTimer(); startSync();
if (/^#day-/.test(location.hash) && BY[location.hash.slice(5)]) go(location.hash.slice(5));
let shownDay = today();
document.addEventListener('visibilitychange', () => {
  if (document.hidden) return flushNotes();
  if (shownDay !== today()) { shownDay = today(); overview(); if (!clock) resetTimer(); }
});
}
