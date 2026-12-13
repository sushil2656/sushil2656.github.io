/* Deutsch A2 zu zweit — app logic. Chapters live in chapters/kNN.js as window.KAP[n]. */
{
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const KAP = window.KAP || {};
window.EN = Object.assign(window.EN || {}, {"Das kannst du nach diesem Kapitel": "What you can do after this chapter", "Hake ab, was du schon sicher kannst. Ehrlich sein lohnt sich.": "Tick what you can already do confidently. Being honest pays off.", "Erst nur hören, dann die Fragen lesen, dann noch einmal hören. Das Transkript erst am Ende öffnen.": "First just listen, then read the questions, then listen again. Open the transcript only at the end.", "Richtig oder falsch? Oder wähle die richtige Antwort.": "True or false? Or choose the right answer.", "Hör den Satz und schreib ihn. Satzzeichen sind egal, Wörter und Umlaute nicht.": "Listen to the sentence and write it. Punctuation doesn't matter, words and umlauts do.", "Sprechen lernt man nur durch Sprechen. Macht die Partner-Aufgaben zusammen, laut, und tauscht danach die Rollen.": "You only learn to speak by speaking. Do the partner tasks together, out loud, then swap roles.", "Hör zu und sprich jeden Satz direkt nach.": "Listen and repeat each sentence straight away.", "Sprich 1 bis 2 Minuten. Stoppe die Zeit mit dem Handy.": "Speak for 1 to 2 minutes. Time yourself with your phone.", "Der Kapiteltest mischt alles: Wörter, Grammatik, Lesen. Ab 70 % ist das Kapitel bestanden. Mach ihn am Ende, ohne Hilfe.": "The chapter test mixes everything: words, grammar, reading. 70 % or more and you pass the chapter. Do it at the end, without help (English help is hidden here).", "„Korrektur-Prompt kopieren“ kopiert Aufgabe und Text. Füge ihn in Claude oder ChatGPT ein und du bekommst eine Korrektur mit Erklärungen.": "\"Copy correction prompt\" copies the task and your text. Paste it into Claude or ChatGPT to get a correction with explanations.", "Antippen fügt den Satz ein.": "Tap to insert the sentence.", "Nützliche Sätze": "Useful sentences", "Mustertext zeigen": "Show model text", "Beispiel-Dialog": "Example dialogue", "Beispiel-Fragen und Antworten": "Example questions and answers", "Beispiel": "Example", "Transkript": "Transcript", "Aufgaben": "Tasks", "Zungenbrecher": "Tongue twister", "Hör genau": "Listen carefully", "Welcher Laut?": "Which sound?", "Diktat": "Dictation", "richtig": "true", "falsch": "false", "Wörter-Hilfe:": "Word help:", "Alles, was du im Kurs oder hier lernst. Wird automatisch gespeichert.": "Everything you learn in class or here. Saved automatically.", "Eigene Wörter kommen in deine Wiederholung.": "Your own words go into your review.", "Hör zu und sprich jeden Satz direkt nach. Mit dem Mikro prüft dein Browser, ob er dich versteht.": "Listen and repeat each sentence straight away. With the mic, your browser checks whether it understands you."});
const T = de => { const e = window.EN[de]; return esc(de) + (e ? `<span class="tr">${esc(e)}</span>` : ''); };
const enOn = () => localStorage.getItem('a2:en') !== '0';
function applyEN() { document.body.classList.toggle('en', enOn()); const b = document.getElementById('enBtn'); if (b) { b.setAttribute('aria-pressed', enOn()); b.title = enOn() ? 'English help on (tap to hide)' : 'English help off (tap to show)'; } }
const TOC = [
  [1, 'Rund ums Essen', 'All about food'], [2, 'Nach der Schulzeit', 'School years and education'],
  [3, 'Medien im Alltag', 'Media in everyday life'], [4, 'Große und kleine Gefühle', 'Feelings and celebrations'],
  [5, 'Was machen Sie beruflich?', 'Jobs and train travel'], [6, 'Ganz schön mobil', 'Transport and mobility'],
  [7, 'Gelernt ist gelernt!', 'Learning, exams, training'], [8, 'Sportlich, sportlich!', 'Sport and fans'],
  [9, 'Zusammen leben', 'Living together, neighbours'], [10, 'Gute Unterhaltung!', 'Music, art, entertainment'],
  [11, 'Wie die Zeit vergeht!', 'Time and wishes'], [12, 'Typisch, oder?', 'Culture and clichés']
];
const SECS = [['ueberblick', 'Überblick'], ['woerter', 'Wortschatz'], ['grammatik', 'Grammatik'], ['hoeren', 'Hören'], ['lesen', 'Lesen'], ['schreiben', 'Schreiben'], ['sprechen', 'Sprechen'], ['aussprache', 'Aussprache'], ['notizen', 'Notizen'], ['test', 'Test']];
const PARTS = ['woerter', 'grammatik', 'hoeren', 'lesen', 'schreiben', 'sprechen', 'aussprache', 'test'];
const pad = n => String(n).padStart(2, '0');
const ymd = (d = new Date()) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const addDays = (s, n) => { const [y, m, d] = s.split('-').map(Number); return ymd(new Date(y, m - 1, d + n)); };
const dayDiff = (a, b) => Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 864e5);
const fmtDate = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' }); };

/* ---------------- storage: Firebase (synced) or this browser (local) ---------------- */
const A = { mode: 'local', fb: null, fs: null, uid: null, name: '', cache: {}, pend: {}, unsure: {}, tm: {}, busy: {}, again: {}, dirty: {}, board: [], sets: {} };
const CFG = window.FIREBASE_CONFIG && window.FIREBASE_CONFIG.apiKey ? window.FIREBASE_CONFIG : null;
const PEOPLE = (window.A2_PEOPLE || ['Sushil', 'Jenisha']);

function dref(n) { return A.fs.doc('users/' + A.uid + '/data/' + n); }
function lsKey(n) { return 'a2:' + A.uid + ':' + n; }
function getDoc(n) {
  if (A.cache[n]) return Promise.resolve(A.cache[n]);
  if (A.pend[n]) return A.pend[n];
  return A.pend[n] = (async () => {
    let v = {};
    if (A.mode === 'cloud') {
      let ok = false;
      for (let i = 0; i < 3 && !ok; i++) {
        try { const s = await dref(n).get(); if (s.exists) v = JSON.parse(JSON.stringify(s.data())); ok = true; }
        catch (e) { await sleep(700 * (i + 1)); }
      }
      if (!ok) A.unsure[n] = true;
    } else { try { v = JSON.parse(localStorage.getItem(lsKey(n)) || '{}') || {}; } catch (e) { v = {}; } }
    A.cache[n] = v; delete A.pend[n]; return v;
  })();
}
function save(n, delay = 800) {
  const v = A.cache[n]; if (!v) return;
  if (A.mode !== 'cloud') { try { localStorage.setItem(lsKey(n), JSON.stringify(v)); } catch (e) { } return; }
  if (A.unsure[n]) { setSync('Nicht gespeichert (keine Verbindung beim Laden)', true); return; }
  A.dirty[n] = 1; clearTimeout(A.tm[n]); A.tm[n] = setTimeout(() => flush(n), delay);
}
async function flush(n) {
  clearTimeout(A.tm[n]); if (!A.dirty[n]) return;
  if (A.busy[n]) { A.again[n] = 1; return; }
  A.busy[n] = 1; A.dirty[n] = 0; setSync('speichert…');
  try { await dref(n).set(JSON.parse(JSON.stringify(A.cache[n]))); setSync('synchronisiert'); }
  catch (e) { A.dirty[n] = 1; setSync('offline, versuche erneut…', true); setTimeout(() => flush(n), 4000 + Math.random() * 3000); }
  A.busy[n] = 0; if (A.again[n]) { A.again[n] = 0; flush(n); }
}
function flushAll() { if (A.mode === 'cloud') for (const n in A.dirty) if (A.dirty[n]) flush(n); }
function setSync(t, bad) { const s = $('#sync'); s.textContent = t; s.classList.toggle('err', !!bad); }
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') { flushAll(); pushBoard(true); } });
addEventListener('pagehide', flushAll);

/* shared board: everyone signed in sees each other's summary */
let boardLast = '', boardTm;
async function boardData() {
  const st = await getDoc('stats'), day = await dayRec(), sk = await streak();
  const ch = {}; for (const n of Object.keys(KAP)) ch[n] = Math.round((await chProg(+n)).pct * 100);
  return { name: A.name, streak: sk.n, todayMin: Math.floor((day.s || 0) / 60), date: ymd(), totalMin: Math.floor((st.sec || 0) / 60), xp: st.xp || 0, ch };
}
function pushBoard(now) {
  clearTimeout(boardTm);
  boardTm = setTimeout(async () => {
    const b = await boardData(); const s = JSON.stringify(b);
    if (s === boardLast) return; boardLast = s;
    if (A.mode === 'cloud') { try { await A.fs.doc('board/' + A.uid).set(b); } catch (e) { boardLast = ''; } }
    else { try { localStorage.setItem('a2:board:' + A.uid, s); } catch (e) { } A.board = localBoard(); }
  }, now ? 0 : 4000);
}
function localBoard() { const out = []; for (const p of PEOPLE) { try { const v = JSON.parse(localStorage.getItem('a2:board:' + p.toLowerCase()) || 'null'); if (v) out.push({ id: p.toLowerCase(), ...v }); } catch (e) { } } return out; }

/* ---------------- days, xp, streak, time ---------------- */
async function dayRec(d = ymd()) { const m = await getDoc('days-' + d.slice(0, 7)); m.d = m.d || {}; return m.d[String(+d.slice(8))] = m.d[String(+d.slice(8))] || {}; }
async function peekDay(d) { const m = await getDoc('days-' + d.slice(0, 7)); return (m.d || {})[String(+d.slice(8))] || {}; }
const STREAK_SEC = 600;
async function streak() {
  const t = ymd(); const todayOk = ((await peekDay(t)).s || 0) >= STREAK_SEC;
  let d = todayOk ? t : addDays(t, -1), n = 0;
  for (let i = 0; i < 400; i++) { if (((await peekDay(d)).s || 0) >= STREAK_SEC) { n++; d = addDays(d, -1); } else break; }
  return { n, todayOk };
}
async function addXP(x, kind) {
  if (!A.uid) return;
  const day = await dayRec(), st = await getDoc('stats');
  day.xp = (day.xp || 0) + x; st.xp = (st.xp || 0) + x;
  if (kind) day[kind] = (day[kind] || 0) + 1;
  save('days-' + ymd().slice(0, 7), 20000); save('stats', 20000); pushBoard();
}
let lastAct = Date.now();
for (const ev of ['pointerdown', 'keydown', 'scroll', 'input', 'touchstart']) addEventListener(ev, () => { lastAct = Date.now(); }, { passive: true, capture: true });
setInterval(async () => {
  if (!A.uid || document.visibilityState !== 'visible') return;
  if (Date.now() - lastAct > 120000 && !TTS.busy) return;
  const day = await dayRec(), st = await getDoc('stats');
  day.s = (day.s || 0) + 15; st.sec = (st.sec || 0) + 15;
  save('days-' + ymd().slice(0, 7), 30000); save('stats', 30000);
  if (day.s % 60 === 0) { pushBoard(); updateToday(); }
}, 15000);

/* ---------------- speech ---------------- */
const TTS = { voices: [], busy: false, run: 0, rate: 1 };
function loadVoices() {
  if (!('speechSynthesis' in window)) return;
  const all = speechSynthesis.getVoices().filter(v => /^de(-|_|$)/i.test(v.lang));
  const pref = v => (/de-DE/i.test(v.lang) ? 0 : 1) + (/google|premium|enhanced|natural|neural/i.test(v.name) ? -0.5 : 0);
  TTS.voices = all.sort((a, b) => pref(a) - pref(b));
}
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
function speakOne(text, v = 0, rate = 1) {
  return new Promise(res => {
    if (!('speechSynthesis' in window)) { toast('Dein Browser hat keine Sprachausgabe.'); return res(); }
    const u = new SpeechSynthesisUtterance(text); u.lang = 'de-DE';
    const vs = TTS.voices; if (vs.length) u.voice = vs[v % vs.length];
    if (vs.length < 2 && v % 2) u.pitch = 0.75;
    u.rate = Math.max(0.5, Math.min(1.4, rate * TTS.rate * 0.95));
    let done = false; const fin = () => { if (!done) { done = true; res(); } };
    u.onend = fin; u.onerror = fin; setTimeout(fin, 2000 + text.length * 160 / u.rate);
    speechSynthesis.speak(u);
  });
}
function stopSpeak() { TTS.run++; TTS.busy = false; if ('speechSynthesis' in window) speechSynthesis.cancel(); $$('.say.playing').forEach(b => b.classList.remove('playing')); }
async function playLines(lines, btn, gap = 350) {
  stopSpeak(); const run = TTS.run; TTS.busy = true; btn && btn.classList.add('playing');
  const voiceOf = {}; let nv = 0;
  for (const l of lines) {
    if (run !== TTS.run) break;
    const who = l.s || '_'; if (!(who in voiceOf)) voiceOf[who] = l.v ?? nv++;
    await speakOne(l.t, voiceOf[who], l.r || 1);
    await sleep(l.pause ?? gap);
  }
  if (run === TTS.run) { TTS.busy = false; btn && btn.classList.remove('playing'); }
}
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
function listen() {
  return new Promise((res, rej) => {
    if (!SR) return rej('none');
    const r = new SR(); r.lang = 'de-DE'; r.interimResults = false; r.maxAlternatives = 3;
    r.onresult = e => res([...e.results[0]].map(a => a.transcript));
    r.onerror = e => rej(e.error); r.onend = () => res([]);
    try { r.start(); } catch (e) { rej(e); }
  });
}

/* ---------------- text helpers ---------------- */
const fold = s => s.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
const norm = s => String(s ?? '').trim().replace(/[„“”"]/g, '').replace(/\s+/g, ' ').replace(/[.!?,;:]+$/, '').trim();
function judge(given, ans) {
  const g = norm(given); if (!g) return 0;
  for (const a of String(ans).split('|')) {
    const n = norm(a);
    if (g === n) return 2;
    if (g.toLowerCase() === n.toLowerCase() || fold(g) === fold(n)) return 1;
  }
  return 0;
}
const words = s => fold(String(s)).replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
function wordScore(said, target) { const t = words(target), s = new Set(words(said)); return t.length ? t.filter(w => s.has(w)).length / t.length : 0; }
function artClass(de) { const m = /^(der|die|das)\s/.exec(de); return m ? 'art-' + m[1] : ''; }
function deHTML(de) { const m = /^(der|die|das)\s(.*)$/.exec(de); return m ? `<span class="art-${m[1]}">${m[1]}</span> ${esc(m[2])}` : esc(de); }
const toast = (t) => { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('on'), 2200); };
const sayBtn = (t, label = 'Anhören') => `<button class="say" data-act="say" data-t="${esc(t)}" aria-label="${esc(label)}"></button>`;

/* ---------------- SRS (simplified SM-2) ---------------- */
function schedule(c, q) {
  c = Object.assign({ e: 2.5, i: 0, r: 0, l: 0 }, c || {});
  const t = ymd();
  if (q === 0) { c.r = 0; c.l++; c.i = 0; c.e = Math.max(1.3, c.e - 0.2); c.d = t; return c; }
  if (c.r === 0) c.i = q === 3 ? 3 : 1;
  else if (c.r === 1) c.i = q === 1 ? 2 : q === 2 ? 3 : 6;
  else c.i = Math.max(c.i + 1, Math.round(c.i * (q === 1 ? 1.2 : q === 2 ? c.e : c.e * 1.3)));
  c.e = Math.max(1.3, c.e + (q === 1 ? -0.15 : q === 3 ? 0.15 : 0));
  c.r++; c.d = addDays(t, c.i); return c;
}
function allCards(n) { const K = KAP[n]; return K ? K.vocab : []; }
async function cardPool(n) { const s = await getDoc('srs-k' + n); s.c = s.c || {}; s.custom = s.custom || []; return { s, cards: [...allCards(n), ...s.custom] }; }
async function dueCards() {
  const t = ymd(), out = [];
  for (const n of Object.keys(KAP)) { const { s, cards } = await cardPool(+n); for (const c of cards) { const st = s.c[c.id]; if (st && st.d <= t) out.push({ n: +n, c }); } }
  return out;
}
async function chProg(n) {
  const K = KAP[n]; const p = await getDoc('prog-k' + n), s = await getDoc('srs-k' + n);
  const ex = p.ex || {}, c = s.c || {};
  const sc = ids => ids.length ? ids.reduce((a, id) => a + Math.min(1, (ex[id] || 0) / 0.7), 0) / ids.length : 1;
  const parts = {
    woerter: Math.min(1, K.vocab.filter(v => c[v.id]).length / (K.vocab.length * 0.8)),
    grammatik: sc(K.grammar.map(g => g.id)),
    hoeren: sc([...K.hoeren.map(h => h.id), K.diktat.id]),
    lesen: sc(K.lesen.map(x => x.id)),
    schreiben: K.schreiben.filter(w => (p.w || {})[w.id]).length / K.schreiben.length,
    sprechen: K.sprechen.filter(x => (p.s || {})[x.id]).length / K.sprechen.length,
    aussprache: sc([K.aussprache.id]),
    test: sc([K.test.id])
  };
  return { parts, pct: PARTS.reduce((a, k) => a + parts[k], 0) / PARTS.length };
}

/* ---------------- exercises ---------------- */
function itemHTML(set, it, i) {
  const nm = set.id + '-' + i;
  let h = '';
  if (it.t === 'gap') {
    const parts = it.q.split('___'); h = parts.map((p, k) => esc(p) + (k < parts.length - 1 ? `<input class="gap" data-g="${k}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Lücke ${k + 1}" style="width:${Math.max(4, (String(it.a[k]).split('|')[0].length + 2))}ch">` : '')).join('');
  } else if (it.t === 'mc' || it.t === 'tf') {
    const o = it.t === 'tf' ? ['richtig', 'falsch'] : it.o;
    h = `<div>${T(it.q)}</div><div class="opts">${o.map((x, k) => `<label class="opt"><input type="radio" name="${esc(nm)}" value="${k}"><span>${T(x)}</span></label>`).join('')}</div>`;
  } else if (it.t === 'order') {
    const toks = it.w.split(' ');
    h = `${it.pre ? `<div>${esc(it.pre)}</div>` : ''}<div class="order"><div class="ans" aria-label="Deine Antwort"></div><div class="pool">${shuffle(toks).map(w => `<button class="tile" data-act="tile">${esc(w)}</button>`).join('')}</div></div>`;
  } else if (it.t === 'dik') {
    h = `<div class="row">${sayBtn(it.s, 'Satz anhören')}<button class="btn sm ghost" data-act="say" data-t="${esc(it.s)}" data-r="0.7">langsam</button></div><input class="gap" style="width:100%;text-align:left;margin-top:6px" autocomplete="off" spellcheck="false" aria-label="Was hörst du?">`;
  } else if (it.t === 'write') {
    h = `<div>${T(it.q)}</div><input class="gap" style="width:100%;text-align:left;margin-top:6px" autocomplete="off" spellcheck="false" aria-label="Antwort">`;
  }
  return `<li data-i="${i}">${h}<div class="fb"></div></li>`;
}
function exHTML(set, opts = {}) {
  A.sets[set.id] = set;
  return `<section class="ex${set.noen ? ' noen' : ''}" data-set="${esc(set.id)}">${set.title ? `<h3>${T(set.title)}</h3>` : ''}${set.instr ? `<p class="instr">${T(set.instr)}</p>` : ''}
  <ol class="items">${set.items.map((it, i) => itemHTML(set, it, i)).join('')}</ol>
  <div class="exbar"><button class="btn" data-act="check">Prüfen</button><button class="btn ghost" data-act="reset">Nochmal</button><span class="score"></span><span class="best" data-best="${esc(set.id)}"></span></div></section>`;
}
async function fillBests(root = document) {
  for (const el of $$('[data-best]', root)) {
    const id = el.dataset.best, n = +id.match(/^k(\d+)/)[1]; const p = await getDoc('prog-k' + n);
    const b = (p.ex || {})[id]; el.textContent = b != null ? `Bestes Ergebnis: ${Math.round(b * 100)} %` : '';
  }
}
function checkItem(li, it) {
  let ok = 0, show = '';
  if (it.t === 'gap') {
    const ins = $$('input', li); let all = 2;
    ins.forEach((inp, k) => { const r = judge(inp.value, it.a[k]); all = Math.min(all, r); });
    ok = all > 0; show = it.a.map(a => String(a).split('|')[0]).join(' … ');
    if (all === 1) show += ' (Achte auf Groß-/Kleinschreibung oder Umlaute)';
  } else if (it.t === 'mc') {
    const c = $('input:checked', li); ok = c && +c.value === it.a; show = it.o[it.a];
  } else if (it.t === 'tf') {
    const c = $('input:checked', li); ok = c && (+c.value === 0) === it.a; show = it.a ? 'richtig' : 'falsch';
  } else if (it.t === 'order') {
    const got = $$('.ans .tile', li).map(b => b.textContent).join(' ');
    ok = [it.w, ...(it.alt || [])].some(w => norm(w) === norm(got)); show = it.w;
  } else if (it.t === 'dik') {
    const v = $('input', li).value; const r = judge(v, it.s); ok = r > 0 || wordScore(v, it.s) === 1 && words(v).length === words(it.s).length; show = it.s;
  } else if (it.t === 'write') {
    const v = $('input', li).value; ok = judge(v, it.a) > 0; show = String(it.a).split('|')[0];
  }
  li.classList.toggle('ok', !!ok); li.classList.toggle('bad', !ok);
  $('.fb', li).innerHTML = (ok ? '<b>Richtig.</b> ' : `<b>Lösung:</b> ${esc(show)}. `) + (it.e ? esc(it.e) : '') + (ok && it.t === 'gap' && show.includes('Achte') ? ' ' + esc(show) : '');
  return !!ok;
}
async function checkSet(sec) {
  const set = A.sets[sec.dataset.set]; let ok = 0;
  $$('.items>li', sec).forEach((li, i) => { if (checkItem(li, set.items[i])) ok++; });
  const sc = ok / set.items.length; $('.score', sec).textContent = `${ok} / ${set.items.length} richtig`;
  const n = +set.id.match(/^k(\d+)/)[1]; const p = await getDoc('prog-k' + n); p.ex = p.ex || {};
  if (!sec.dataset.xp) { sec.dataset.xp = 1; addXP(ok * 2); }
  if (sc > (p.ex[set.id] || 0)) { p.ex[set.id] = Math.round(sc * 100) / 100; save('prog-k' + n); pushBoard(); }
  fillBests(sec); refreshTabs();
  if (sc === 1) toast('Perfekt! Alles richtig.'); else if (sc >= 0.7) toast('Gut gemacht!');
}
function resetSet(sec) { const set = A.sets[sec.dataset.set]; const tmp = document.createElement('div'); tmp.innerHTML = exHTML(set); sec.replaceWith(tmp.firstElementChild); fillBests(); }

/* ---------------- views ---------------- */
const main = () => $('#main');
function chapterLink(n, sec) { return '#k' + n + (sec && sec !== 'ueberblick' ? '-' + sec : ''); }

async function showHome() {
  setNav('');
  const st = await getDoc('stats'), set = await getDoc('settings'), day = await dayRec(), sk = await streak();
  const goal = set.goal || 60, due = (await dueCards()).length;
  const pcts = {}; for (const n of Object.keys(KAP)) pcts[n] = Math.round((await chProg(+n)).pct * 100);
  const totalH = (st.sec || 0) / 3600, target = set.targetH || 150;
  const pace = await pace7();
  const left = Math.max(0, target - totalH);
  const eta = pace > 0.01 ? addDays(ymd(), Math.ceil(left / pace)) : null;
  const next = Object.keys(KAP).map(Number).find(n => pcts[n] < 100) || 1;
  main().innerHTML = `
  <section class="hero"><div class="wrap">
    <h1>Hallo ${esc(A.name)}!</h1>
    <p class="sub">Netzwerk A2, Kapitel 1 bis 12. Jede Station ist ein Kapitel. Rot zeigt, wie weit du bist.</p>
    <ol class="line">${TOC.map(([n, t]) => KAP[n]
      ? `<li><a class="stn" href="#k${n}" style="--p:${pcts[n]}" aria-label="Kapitel ${n}: ${esc(t)}, ${pcts[n]} Prozent"><span>${n}</span></a><span class="lbl">${esc(t)}</span></li>`
      : `<li><span class="stn off" style="--p:0"><span>${n}</span></span><span class="lbl soon">${esc(t)}<br>bald</span></li>`).join('')}</ol>
    <div class="row" style="margin-top:26px"><a class="btn" href="#k${next}">Weiter mit Kapitel ${next}</a><a class="btn gold" href="#wiederholen">Wörter wiederholen (${due})</a></div>
  </div></section>
  <div class="wrap">
    <div class="stats">
      <div class="card kpi"><div class="row" style="flex-wrap:nowrap"><div class="ring" id="todayRing" style="--p:${Math.min(100, Math.round((day.s || 0) / 60 / goal * 100))}"><b id="todayMin">${Math.floor((day.s || 0) / 60)}</b></div>
        <div><h3>Heute</h3><small>${Math.floor((day.s || 0) / 60)} von ${goal} Minuten · ${day.xp || 0} XP</small><small>Serie: <b>${sk.n} ${sk.n === 1 ? 'Tag' : 'Tage'}</b>${sk.todayOk ? '' : ' · noch ' + Math.max(0, 10 - Math.floor((day.s || 0) / 60)) + ' Min. für heute'}</small></div></div></div>
      <div class="card kpi"><h3>Wiederholen</h3><div class="big">${due}</div><small>Wörter sind heute fällig. Kurz und oft ist besser als lang und selten.</small></div>
      <div class="card kpi"><h3>Weg zu A2</h3><div class="big">${totalH.toFixed(1)} h</div><div class="bar gold"><i style="width:${Math.min(100, totalH / target * 100)}%"></i></div>
        <small>Ziel ${target} Stunden. ${pace > 0.01 ? `Bei deinem Tempo (${(pace * 60).toFixed(0)} Min./Tag, letzte 7 Tage) bist du am ${fmtDate(eta)} fertig.` : 'Lerne ein paar Tage, dann siehst du hier dein Ziel-Datum.'}</small></div>
    </div>
    <h2>Wir zwei</h2>
    <div class="pair" id="board"></div>
    <p class="note">Die Zeit zählt nur, wenn du aktiv lernst (die Seite ist offen und du klickst oder tippst). Eine Serie braucht mindestens 10 Minuten pro Tag.</p>
  </div>`;
  renderBoard();
}
async function pace7() {
  let s = 0; for (let i = 0; i < 7; i++) s += (await peekDay(addDays(ymd(), -i))).s || 0;
  return s / 3600 / 7;
}
function renderBoard() {
  const el = $('#board'); if (!el) return;
  const list = A.board.slice().sort((a, b) => (a.name || '').localeCompare(b.name || ''));
  if (!list.length) { el.innerHTML = '<p class="note">Noch keine Daten. Sobald ihr beide lernt, erscheint hier euer Fortschritt.</p>'; return; }
  el.innerHTML = list.map(b => {
    const today = b.date === ymd() ? b.todayMin : 0;
    const ch = b.ch && typeof b.ch === 'object' ? b.ch : {};
    return `<div class="card mate"><h3><span>${esc(b.name || 'Jemand')}</span><span>${esc(+b.streak || 0)} Tage Serie</span></h3>
      <div class="note">Heute ${esc(+today || 0)} Min. · gesamt ${esc(((+b.totalMin || 0) / 60).toFixed(1))} h · ${esc(+b.xp || 0)} XP</div>
      <div class="chips">${Object.keys(ch).map(n => `<span class="${+ch[n] >= 100 ? 'on' : ''}">K${esc(n)}: ${esc(+ch[n] || 0)} %</span>`).join('')}</div></div>`;
  }).join('');
}
async function updateToday() {
  const r = $('#todayRing'); if (!r) return; const day = await dayRec(), set = await getDoc('settings');
  r.style.setProperty('--p', Math.min(100, Math.round((day.s || 0) / 60 / (set.goal || 60) * 100))); $('#todayMin').textContent = Math.floor((day.s || 0) / 60);
}
function setNav(h) { $$('.topnav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + h)); updateDueBadge(); }
async function updateDueBadge() { const n = (await dueCards()).length; $('#navReview').innerHTML = 'Wiederholen' + (n ? `<span class="n">${n}</span>` : ''); }

/* ---- chapter ---- */
let CUR = { n: 0, sec: '' };
async function showChapter(n, sec) {
  const K = KAP[n]; CUR = { n, sec }; setNav('');
  const p = await getDoc('prog-k' + n); if (p.last !== sec) { p.last = sec; save('prog-k' + n, 5000); }
  const pr = await chProg(n);
  main().innerHTML = `<section class="chead"><div class="wrap">
    <div class="t"><div class="num">${n}</div><div><p style="margin:0;font-weight:600">Kapitel ${n} · ${esc(K.en)}</p><h1>${esc(K.title)}</h1></div></div>
    <div class="bar"><i style="width:${Math.round(pr.pct * 100)}%"></i></div><small>${Math.round(pr.pct * 100)} % geschafft</small>
    <nav class="tabs" id="tabs">${SECS.map(([k, l]) => `<a href="${chapterLink(n, k)}" class="${k === sec ? 'on' : ''}">${l}${PARTS.includes(k) ? `<i class="d ${pr.parts[k] >= 1 ? 'full' : ''}"></i>` : ''}</a>`).join('')}</nav>
  </div></section><div class="wrap sec" id="sec"></div>`;
  const on = $('#tabs a.on'); on && on.scrollIntoView({ block: 'nearest', inline: 'center' });
  await (VIEWS[sec] || VIEWS.ueberblick)(K, $('#sec'));
  fillBests();
}
async function refreshTabs() {
  if (!CUR.n || !$('#tabs')) return; const pr = await chProg(CUR.n);
  $$('#tabs a').forEach((a, i) => { const d = $('.d', a); if (d) d.classList.toggle('full', pr.parts[SECS[i][0]] >= 1); });
  const b = $('.chead .bar i'); if (b) { b.style.width = Math.round(pr.pct * 100) + '%'; b.parentElement.nextElementSibling.textContent = Math.round(pr.pct * 100) + ' % geschafft'; }
}

const VIEWS = {
  async ueberblick(K, el) {
    const p = await getDoc('prog-k' + K.n), pr = await chProg(K.n), can = p.can || {};
    el.innerHTML = `<div class="cols"><div>
      <p class="lead">${T(K.intro)}</p>
      <h2>${T('Das kannst du nach diesem Kapitel')}</h2><p class="note">${T('Hake ab, was du schon sicher kannst. Ehrlich sein lohnt sich.')}</p>
      <div class="can">${K.goals.map((g, i) => `<label><input type="checkbox" data-act="can" data-i="${i}" ${can[i] ? 'checked' : ''}><span>${esc(g[0])}<br><small class="note">${esc(g[1])}</small></span></label>`).join('')}</div>
      <h2>${T(K.culture.title)}</h2><div class="text">${K.culture.html}${(window.EN_CULTURE || {})[K.n] ? `<details class="tr trbox"><summary>English translation</summary>${window.EN_CULTURE[K.n]}</details>` : ''}</div>
    </div><div>
      <div class="card"><h3>Dein Plan für dieses Kapitel</h3><p class="note">Empfohlene Reihenfolge, etwa ${K.hours || 8} Stunden insgesamt.</p>
      <div class="parts">${PARTS.map(k => `<a href="${chapterLink(K.n, k)}"><span>${SECS.find(s => s[0] === k)[1]}</span><span class="bar"><i style="width:${Math.round(pr.parts[k] * 100)}%"></i></span><span>${Math.round(pr.parts[k] * 100)}%</span></a>`).join('')}</div></div>
      <div class="card" style="margin-top:16px"><h3>Grammatik im Kapitel</h3><ul>${K.grammar.map(g => `<li>${esc(g.title)}</li>`).join('')}</ul><h3>Aussprache</h3><p>${esc(K.aussprache.title)}</p></div>
    </div></div>`;
  },

  async woerter(K, el) {
    const { s } = await cardPool(K.n); const t = ymd();
    const fresh = K.vocab.filter(v => !s.c[v.id]).length; const due = K.vocab.filter(v => s.c[v.id] && s.c[v.id].d <= t).length;
    const groups = [...new Set(K.vocab.map(v => v.g))];
    el.innerHTML = `<div class="row"><button class="btn" data-act="learn" ${fresh ? '' : 'disabled'}>Neue Wörter lernen (${fresh} übrig)</button><a class="btn gold" href="#wiederholen">Wiederholen (${due} fällig)</a><button class="btn ghost" data-act="artikel">Artikel-Training</button></div>
    <div id="trainer"></div>
    <div class="vtools"><input id="vsearch" type="search" placeholder="Suche: Deutsch oder Englisch" aria-label="Wörter suchen"><span class="note">${K.vocab.length} Wörter · <span class="art-der">der</span> blau, <span class="art-die">die</span> rot, <span class="art-das">das</span> grün</span></div>
    <div id="vlist">${groups.map(g => `<div class="vgroup"><h3>${esc(g)}</h3><div class="vlist">${K.vocab.filter(v => v.g === g).map(v => vItem(v, s.c[v.id])).join('')}</div></div>`).join('')}</div>`;
    $('#vsearch').addEventListener('input', e => { const q = fold(e.target.value.trim()); $$('.vi', el).forEach(x => { x.hidden = q && !fold(x.dataset.k).includes(q); }); $$('.vgroup', el).forEach(g => { g.hidden = !$$('.vi', g).some(x => !x.hidden); }); });
  },

  async grammatik(K, el) {
    el.innerHTML = K.grammar.map(g => `<article class="gram" id="${esc(g.id)}"><h2>${esc(g.title)}</h2>${g.html}</article>${exHTML({ id: g.id, title: 'Übung: ' + g.title, instr: g.instr, items: g.items })}`).join('');
  },

  async hoeren(K, el) {
    el.innerHTML = `<p class="lead">${T('Erst nur hören, dann die Fragen lesen, dann noch einmal hören. Das Transkript erst am Ende öffnen.')}</p>` +
      K.hoeren.map(h => `<h2>${T(h.title)}</h2><p class="note">${T(h.sit)}</p>
      <div class="track"><button class="btn" data-act="play" data-h="${esc(h.id)}">Abspielen</button><button class="btn ghost" data-act="stop">Stopp</button>
      <label class="note">Tempo <select data-act="rate"><option value="0.75">langsam</option><option value="0.9">mittel</option><option value="1" selected>normal</option></select></label></div>
      ${exHTML({ id: h.id, title: 'Aufgaben', instr: h.instr || 'Richtig oder falsch? Oder wähle die richtige Antwort.', items: h.items })}
      <details><summary>${T('Transkript')}</summary><div class="script">${h.lines.map(l => `<p><b>${esc(l.s)}:</b> ${T(l.t)}</p>`).join('')}</div></details>`).join('') +
      `<h2>${T('Diktat')}</h2><p class="note">${T('Hör den Satz und schreib ihn. Satzzeichen sind egal, Wörter und Umlaute nicht.')}</p>${exHTML({ id: K.diktat.id, title: 'Diktat', items: K.diktat.s.map(s => ({ t: 'dik', s })) })}`;
  },

  async lesen(K, el) {
    el.innerHTML = K.lesen.map(x => `<h2>${T(x.title)}</h2><div class="cols"><div class="text"><div class="meta">${T(x.kind)}</div>${x.text.split('\n\n').map(p => `<p>${T(p)}</p>`).join('')}
      ${x.gloss ? `<div class="gloss"><b>${T('Wörter-Hilfe:')}</b> ${x.gloss.map(g => `${esc(g[0])} = ${esc(g[1])}`).join(' · ')}</div>` : ''}<div style="margin-top:10px">${sayBtn(x.text.replace(/\n\n/g, ' '), 'Text vorlesen')} <span class="note">vorlesen lassen</span></div></div>
      <div>${exHTML({ id: x.id, title: 'Aufgaben', instr: x.instr, items: x.items })}</div></div>`).join('');
  },

  async schreiben(K, el) {
    const w = await getDoc('write-k' + K.n), p = await getDoc('prog-k' + K.n); w.t = w.t || {};
    el.innerHTML = K.schreiben.map(x => `<h2>${T(x.title)}</h2><div class="cols"><div>
      <p class="lead">${T(x.task)}</p><ul>${x.points.map(pt => `<li>${T(pt)}</li>`).join('')}</ul>
      <textarea data-w="${esc(x.id)}" aria-label="Dein Text" placeholder="Schreib hier (mindestens ${x.min} Wörter)…">${esc(w.t[x.id] || '')}</textarea>
      <div class="row"><span class="note" data-wc="${esc(x.id)}"></span>
      <button class="btn" data-act="wdone" data-id="${esc(x.id)}">Fertig</button>
      <button class="btn ghost" data-act="wcopy" data-id="${esc(x.id)}">Korrektur-Prompt kopieren</button>
      ${(p.w || {})[x.id] ? '<span class="donebadge">erledigt</span>' : ''}</div>
      <p class="note">${T('„Korrektur-Prompt kopieren“ kopiert Aufgabe und Text. Füge ihn in Claude oder ChatGPT ein und du bekommst eine Korrektur mit Erklärungen.')}</p>
    </div><div class="card"><h3>${T('Nützliche Sätze')}</h3><p class="note">${T('Antippen fügt den Satz ein.')}</p><div class="chipz">${x.phrases.map(f => `<button data-act="ins" data-id="${esc(x.id)}" data-t="${esc(f)}">${T(f)}</button>`).join('')}</div>
      <details><summary>${T('Mustertext zeigen')}</summary><div class="script">${x.model.split('\n').map(l => `<p>${T(l)}</p>`).join('')}</div></details></div></div>`).join('');
    $$('textarea[data-w]', el).forEach(ta => { const upd = () => { const n = ta.value.trim().split(/\s+/).filter(Boolean).length; $(`[data-wc="${ta.dataset.w}"]`, el).textContent = n + ' Wörter'; }; upd();
      ta.addEventListener('input', () => { upd(); w.t[ta.dataset.w] = ta.value; save('write-k' + K.n, 1500); }); });
  },

  async sprechen(K, el) {
    const p = await getDoc('prog-k' + K.n); const done = p.s || {};
    el.innerHTML = `<p class="lead">${T('Sprechen lernt man nur durch Sprechen. Macht die Partner-Aufgaben zusammen, laut, und tauscht danach die Rollen.')}</p>` + K.sprechen.map(x => {
      let body = '';
      if (x.t === 'shadow') body = `<p class="note">${T(SR ? 'Hör zu und sprich jeden Satz direkt nach. Mit dem Mikro prüft dein Browser, ob er dich versteht.' : 'Hör zu und sprich jeden Satz direkt nach.')}</p><ol class="shadow">${x.lines.map(l => `<li>${sayBtn(l)}<span>${T(l)}</span>${SR ? `<button class="btn sm ghost mic" data-act="mic" data-t="${esc(l)}">Mikro</button><span class="note" data-res></span>` : ''}</li>`).join('')}</ol>`;
      if (x.t === 'role') body = `<p>${T(x.sit)}</p><div class="roles"><div class="role"><h4>Rolle A: ${T(x.a.who)}</h4><ul>${x.a.tasks.map(t => `<li>${T(t)}</li>`).join('')}</ul></div><div class="role"><h4>Rolle B: ${T(x.b.who)}</h4><ul>${x.b.tasks.map(t => `<li>${T(t)}</li>`).join('')}</ul></div></div>
        <div class="chipz">${x.phrases.map(f => `<button data-act="say" data-t="${esc(f)}">${T(f)}</button>`).join('')}</div>
        <details><summary>${T('Beispiel-Dialog')}</summary><div class="row"><button class="btn sm" data-act="playx" data-x="${esc(x.id)}">Abspielen</button></div><div class="script">${x.model.map(l => `<p><b>${esc(l.s)}:</b> ${T(l.t)}</p>`).join('')}</div></details>`;
      if (x.t === 'cards') body = `<p>${T(x.sit)}</p><div class="kcard" id="kc-${esc(x.id)}"><span class="th">${T(x.theme)}</span><span class="wd">?</span></div><div class="row"><button class="btn gold" data-act="draw" data-x="${esc(x.id)}">Karte ziehen</button></div>
        <details><summary>${T('Beispiel-Fragen und Antworten')}</summary><div class="script">${x.model.map(q => `<p><b>${T(q[0])}</b><br>${T(q[1])}</p>`).join('')}</div></details>`;
      if (x.t === 'talk') body = `<p>${T(x.sit)}</p><ul>${x.points.map(t => `<li>${T(t)}</li>`).join('')}</ul><p class="note">${T('Sprich 1 bis 2 Minuten. Stoppe die Zeit mit dem Handy.')}</p>
        <details><summary>${T('Beispiel')}</summary><div class="row"><button class="btn sm" data-act="playx" data-x="${esc(x.id)}">Abspielen</button></div><div class="script"><p>${T(x.model)}</p></div></details>`;
      return `<h2>${T(x.title)}</h2>${body}<div class="row" style="margin-top:10px"><button class="btn" data-act="sdone" data-id="${esc(x.id)}">${done[x.id] ? 'Nochmal gemacht' : 'Gemacht'}</button>${done[x.id] ? '<span class="donebadge">erledigt</span>' : ''}</div>`;
    }).join('');
  },

  async aussprache(K, el) {
    const X = K.aussprache;
    el.innerHTML = `<article class="gram"><h2>${T(X.title)}</h2>${X.html}</article>
      <div class="pair">${X.groups.map(g => `<div class="card"><h3>${esc(g.label)}</h3><div class="row" style="margin-bottom:8px"><button class="btn sm" data-act="sayall" data-t="${esc(g.words.join('. '))}">Alle anhören</button></div>${g.words.map(w => `<div class="row" style="padding:3px 0">${sayBtn(w)}<span>${esc(w)}</span></div>`).join('')}</div>`).join('')}</div>
      ${X.tongue ? `<h2>${T('Zungenbrecher')}</h2><div class="row">${sayBtn(X.tongue)}<b>${T(X.tongue)}</b></div>` : ''}
      <h2>${T('Hör genau')}</h2>${exHTML({ id: X.id, title: 'Welcher Laut?', instr: X.instr, items: X.items })}`;
  },

  async notizen(K, el) {
    const nt = await getDoc('notes-k' + K.n), { s } = await cardPool(K.n);
    el.innerHTML = `<div class="cols"><div><h2>Meine Notizen</h2><p class="note">${T('Alles, was du im Kurs oder hier lernst. Wird automatisch gespeichert.')}</p>
      <textarea id="notes" style="min-height:340px" aria-label="Notizen">${esc(nt.text || '')}</textarea></div>
      <div><h2>Meine Wörter</h2><p class="note">${T('Eigene Wörter kommen in deine Wiederholung.')}</p>
      <form id="addw" class="card" style="display:grid;gap:8px"><input id="nwde" placeholder="Deutsch, z.B. der Kochlöffel" required aria-label="Deutsch" style="min-height:44px;border:2px solid var(--line);border-radius:12px;padding:6px 10px;background:var(--bg)">
      <input id="nwen" placeholder="Englisch, z.B. wooden spoon" required aria-label="Englisch" style="min-height:44px;border:2px solid var(--line);border-radius:12px;padding:6px 10px;background:var(--bg)"><button class="btn">Hinzufügen</button></form>
      <div class="vlist" style="margin-top:12px" id="mywords">${s.custom.map(v => vItem(v, s.c[v.id], true)).join('') || '<p class="note">Noch keine eigenen Wörter.</p>'}</div></div></div>`;
    $('#notes').addEventListener('input', e => { nt.text = e.target.value; nt.at = Date.now(); save('notes-k' + K.n, 1500); });
    $('#addw').addEventListener('submit', e => { e.preventDefault(); const de = $('#nwde').value.trim(), en = $('#nwen').value.trim(); if (!de || !en) return;
      const v = { id: 'k' + K.n + '-u' + Date.now().toString(36), de, en, g: 'Meine Wörter' }; s.custom.push(v); s.c[v.id] = schedule(null, 2); s.c[v.id].d = ymd(); save('srs-k' + K.n);
      toast('Gespeichert. Heute schon in der Wiederholung.'); VIEWS.notizen(K, el); });
  },

  async test(K, el) {
    el.innerHTML = `<p class="lead">${T('Der Kapiteltest mischt alles: Wörter, Grammatik, Lesen. Ab 70 % ist das Kapitel bestanden. Mach ihn am Ende, ohne Hilfe.')}</p>${exHTML({ id: K.test.id, title: 'Kapiteltest ' + K.n, items: K.test.items, noen: true })}`;
  }
};
function vItem(v, st, own) {
  const lvl = !st ? 'neu' : st.i >= 21 ? 'sicher' : st.i >= 7 ? 'gut' : 'lernt';
  return `<div class="vi" data-k="${esc(v.de + ' ' + v.en)}">${sayBtn(v.de + (v.ex ? '. ' + v.ex : ''))}<div><div class="w">${deHTML(v.de)}${v.pl ? ` <span class="note">(${esc(v.pl)})</span>` : ''}</div><div class="e">${esc(v.en)}</div>${v.ex ? `<div class="x">${T(v.ex)}</div>` : ''}</div><span class="st ${st && st.i >= 7 ? 'k' : ''}">${lvl}</span></div>`;
}

/* ---- learning new words ---- */
async function startLearn(K) {
  const { s } = await cardPool(K.n); const set = await getDoc('settings'); const day = await dayRec();
  const left = Math.max(5, (set.newPer || 15) - (day.n || 0));
  const batch = K.vocab.filter(v => !s.c[v.id]).slice(0, left);
  if (!batch.length) return toast('Alle Wörter dieses Kapitels sind schon gestartet.');
  const box = $('#trainer'); let i = 0; const quiz = [];
  const showCard = () => {
    const v = batch[i];
    box.innerHTML = `<div class="fc"><div class="prog">Neues Wort ${i + 1} von ${batch.length}</div><div class="face"><div class="de">${deHTML(v.de)}</div>${v.pl ? `<div class="note">Plural: ${esc(v.pl)}</div>` : ''}<div class="en">${esc(v.en)}</div>${v.ex ? `<div class="ex">${esc(v.ex)}</div>` : ''}${sayBtn(v.de + (v.ex ? '. ' + v.ex : ''))}</div>
      <div class="row" style="justify-content:center;margin-top:12px"><button class="btn" id="lnext">Weiter</button></div></div>`;
    speakOne(v.de);
    $('#lnext').onclick = () => { quiz.push(v); i++; if (quiz.length === 5 || i === batch.length) runQuiz(); else showCard(); };
    $('#lnext').focus();
  };
  const runQuiz = () => {
    const q = shuffle(quiz.splice(0)); let j = 0;
    const ask = () => {
      if (j >= q.length) { if (i < batch.length) showCard(); else { box.innerHTML = `<div class="fc"><div class="face"><div class="de">Super!</div><p>${batch.length} neue Wörter gelernt. Morgen kommen sie in die Wiederholung.</p></div></div>`; VIEWS.woerter(K, $('#sec')).then(() => {}); } return; }
      const v = q[j];
      box.innerHTML = `<div class="fc"><div class="prog">Kurztest: Wie heißt das auf Deutsch?${/^(der|die|das)\s/.test(v.de) ? ' Mit Artikel!' : ''}</div><div class="face"><div class="en">${esc(v.en)}</div><input id="lin" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Deutsch"><div id="lres"></div></div>
        <div class="row" style="justify-content:center;margin-top:12px"><button class="btn" id="lchk">Prüfen</button></div></div>`;
      const inp = $('#lin'); inp.focus();
      const chk = async () => {
        const r = judge(inp.value, v.de);
        if (r) { $('#lres').innerHTML = `<div class="verdict ok">Richtig${r === 1 ? ' (fast: ' + esc(v.de) + ')' : ''}</div>`; s.c[v.id] = schedule(null, 2); save('srs-k' + K.n); day.n = (day.n || 0) + 1; addXP(2, 'c'); j++; }
        else { $('#lres').innerHTML = `<div class="verdict bad">${esc(v.de)}</div>`; q.push(v); j++; }
        speakOne(v.de); $('#lchk').textContent = 'Weiter'; $('#lchk').onclick = ask; inp.onkeydown = e => { if (e.key === 'Enter') ask(); };
      };
      $('#lchk').onclick = chk; inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); chk(); } };
    };
    ask();
  };
  showCard(); box.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function startArtikel(K) {
  const nouns = shuffle(K.vocab.filter(v => /^(der|die|das)\s/.test(v.de))).slice(0, 20);
  const box = $('#trainer'); let i = 0, ok = 0;
  const ask = () => {
    if (i >= nouns.length) { box.innerHTML = `<div class="fc"><div class="face"><div class="de">${ok} / ${nouns.length}</div><p>Artikel richtig. ${ok >= 16 ? 'Stark!' : 'Nochmal? Artikel brauchen Wiederholung.'}</p><button class="btn" data-act="artikel">Nochmal</button></div></div>`; addXP(ok); return; }
    const v = nouns[i], [art, ...rest] = v.de.split(' ');
    box.innerHTML = `<div class="fc"><div class="prog">${i + 1} / ${nouns.length} · ${ok} richtig</div><div class="face"><div class="de">${esc(rest.join(' '))}</div><div class="note">${esc(v.en)}</div>
      <div class="row" style="justify-content:center">${['der', 'die', 'das'].map(a => `<button class="btn ghost art-${a}" data-a="${a}" style="min-width:90px;font-size:20px">${a}</button>`).join('')}</div><div id="ares"></div></div></div>`;
    $$('[data-a]', box).forEach(b => b.onclick = () => {
      const good = b.dataset.a === art; if (good) ok++;
      $('#ares').innerHTML = `<div class="verdict ${good ? 'ok' : 'bad'}">${good ? 'Richtig' : 'Nein'}: ${deHTML(v.de)}</div>`;
      $$('[data-a]', box).forEach(x => x.disabled = true); speakOne(v.de); setTimeout(() => { i++; ask(); }, good ? 900 : 1800);
    });
  };
  ask(); box.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ---- review ---- */
async function showReview() {
  setNav('wiederholen'); stopSpeak();
  const set = await getDoc('settings'); const mode = set.rmode || 'tippen';
  const q = shuffle(await dueCards()); const total = q.length; let done = 0, okc = 0;
  main().innerHTML = `<section class="chead"><div class="wrap" style="padding-bottom:22px"><h1>Wiederholen</h1><p style="margin:6px 0 0">${total} Wörter sind fällig. Spaced Repetition: was du gut kannst, kommt seltener.</p>
    <div class="row" style="margin-top:12px"><span>Modus:</span><button class="btn sm ${mode === 'tippen' ? '' : 'ghost'}" data-act="rmode" data-m="tippen">Schreiben</button><button class="btn sm ${mode === 'erkennen' ? '' : 'ghost'}" data-act="rmode" data-m="erkennen">Erkennen</button></div></div></section>
    <div class="wrap sec"><div id="rv"></div></div>`;
  const box = $('#rv');
  const finish = () => { box.innerHTML = `<div class="fc"><div class="face"><div class="de">${total ? 'Fertig für heute!' : 'Nichts fällig.'}</div><p>${total ? `${okc} von ${done} beim ersten Versuch gewusst.` : 'Lerne neue Wörter in einem Kapitel unter „Wortschatz“.'}</p><a class="btn" href="#">Zur Übersicht</a></div></div>`; updateDueBadge(); };
  const rate = async (item, qv) => {
    const { s } = await cardPool(item.n); s.c[item.c.id] = schedule(s.c[item.c.id], qv); save('srs-k' + item.n);
    addXP(1, 'c'); if (qv === 0) q.push(item); else { done++; } next();
  };
  const next = () => {
    if (!q.length) return finish();
    const item = q.shift(), v = item.c;
    const head = `<div class="prog">Noch ${q.length + 1} · Kapitel ${item.n}</div>`;
    if (mode === 'erkennen') {
      box.innerHTML = `<div class="fc">${head}<div class="face"><div class="de">${deHTML(v.de)}</div>${sayBtn(v.de)}<div id="back" hidden><div class="en">${esc(v.en)}</div>${v.ex ? `<div class="ex">${esc(v.ex)}</div>` : ''}</div></div>
        <div id="rb" class="row" style="justify-content:center;margin-top:12px"><button class="btn" id="show">Antwort zeigen</button></div></div>`;
      speakOne(v.de);
      $('#show').onclick = () => { $('#back').hidden = false; $('#rb').outerHTML = rateRow(); bindRate(item); }; $('#show').focus();
    } else {
      box.innerHTML = `<div class="fc">${head}<div class="face"><div class="en">${esc(v.en)}</div>${/^(der|die|das)\s/.test(v.de) ? '<div class="note">mit Artikel</div>' : ''}<input id="rin" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Deutsch"><div id="rres"></div></div>
        <div id="rb" class="row" style="justify-content:center;margin-top:12px"><button class="btn" id="rchk">Prüfen</button><button class="btn ghost" id="rno">Weiß nicht</button></div></div>`;
      const inp = $('#rin'); inp.focus();
      const chk = (skip) => {
        const r = skip ? 0 : judge(inp.value, v.de); inp.disabled = true; speakOne(v.de);
        $('#rres').innerHTML = `<div class="verdict ${r ? 'ok' : 'bad'}">${r ? 'Richtig' : 'Lösung'}: ${deHTML(v.de)}</div>${v.ex ? `<div class="ex">${esc(v.ex)}</div>` : ''}`;
        if (r) { $('#rb').outerHTML = rateRow(true); bindRate(item); }
        else { $('#rb').innerHTML = '<button class="btn" id="again">Weiter</button>'; $('#again').onclick = () => rate(item, 0); $('#again').focus(); }
      };
      $('#rchk').onclick = () => chk(false); $('#rno').onclick = () => chk(true);
      inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); chk(false); } };
    }
  };
  const rateRow = (known) => `<div class="rate" id="rb">${known ? '' : '<button class="btn red" data-q="0">Nochmal<small>gleich</small></button>'}<button class="btn ghost" data-q="1">Schwer<small>bald</small></button><button class="btn" data-q="2">Gut<small>später</small></button><button class="btn gold" data-q="3">Leicht<small>viel später</small></button></div>`;
  const bindRate = (item) => { $$('#rb [data-q]').forEach(b => b.onclick = () => { if (!item.firstDone) { item.firstDone = 1; if (+b.dataset.q > 0) okc++; } rate(item, +b.dataset.q); }); const g = $('#rb [data-q="2"]'); g && g.focus(); };
  next();
}

/* ---- settings ---- */
async function showSettings() {
  setNav('einstellungen'); const s = await getDoc('settings');
  main().innerHTML = `<section class="chead"><div class="wrap" style="padding-bottom:22px"><h1>Einstellungen</h1></div></section><div class="wrap sec settings">
    <label>Tagesziel in Minuten<select id="sGoal">${[20, 30, 45, 60, 90, 120, 150].map(v => `<option ${v === (s.goal || 60) ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
    <label>Neue Wörter pro Tag<select id="sNew">${[5, 10, 15, 20, 30].map(v => `<option ${v === (s.newPer || 15) ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
    <label>Stunden-Ziel bis A2 (typisch 150 bis 200, wenn du A1 schon kannst)<input id="sTarget" type="number" min="20" max="400" value="${s.targetH || 150}"></label>
    <label>Sprechtempo der Stimme<select id="sRate">${[['0.8', 'langsam'], ['0.9', 'etwas langsamer'], ['1', 'normal']].map(([v, l]) => `<option value="${v}" ${String(s.rate || 1) === v ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
    <p class="note">Stimmen auf diesem Gerät: ${TTS.voices.length ? esc(TTS.voices.map(v => v.name).slice(0, 4).join(', ')) : 'keine deutsche Stimme gefunden. Auf dem iPhone: Einstellungen › Bedienungshilfen › Gesprochene Inhalte › Stimmen › Deutsch. Am Mac: Systemeinstellungen › Bedienungshilfen › Gesprochene Inhalte.'}</p>
    <div class="row"><button class="btn" data-act="say" data-t="Hallo! Ich bin deine Stimme für Deutsch. Klingt das gut?">Stimme testen</button></div>
    <h2>Konto</h2><p>Angemeldet als <b>${esc(A.name)}</b> ${A.mode === 'cloud' ? '(synchronisiert über alle Geräte)' : '(nur in diesem Browser gespeichert)'}.</p>
    <div class="row"><button class="btn ghost" data-act="logout">Abmelden</button><button class="btn ghost" data-act="export">Daten kopieren (Backup)</button></div></div>`;
  const upd = () => { s.goal = +$('#sGoal').value; s.newPer = +$('#sNew').value; s.targetH = Math.max(20, +$('#sTarget').value || 150); s.rate = +$('#sRate').value; TTS.rate = s.rate; save('settings'); toast('Gespeichert'); };
  $$('.settings select, .settings input').forEach(x => x.addEventListener('change', upd));
}

/* ---------------- events ---------------- */
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const act = b.dataset.act, K = KAP[CUR.n];
  if (act === 'say') { e.preventDefault(); stopSpeak(); b.classList.add('playing'); TTS.busy = true; const run = TTS.run; await speakOne(b.dataset.t, 0, +b.dataset.r || 1); if (run === TTS.run) { b.classList.remove('playing'); TTS.busy = false; } }
  else if (act === 'sayall') { playLines(b.dataset.t.split('. ').map(t => ({ t, s: 'x' })), b, 500); }
  else if (act === 'play') { const h = K.hoeren.find(x => x.id === b.dataset.h); const sel = b.parentElement.querySelector('select'); playLines(h.lines.map(l => ({ ...l, r: +sel.value })), b); }
  else if (act === 'playx') { const x = K.sprechen.find(x => x.id === b.dataset.x); playLines(x.t === 'talk' ? [{ s: 'A', t: x.model }] : x.model, b); }
  else if (act === 'stop') stopSpeak();
  else if (act === 'check') checkSet(b.closest('.ex'));
  else if (act === 'reset') resetSet(b.closest('.ex'));
  else if (act === 'tile') { const ord = b.closest('.order'); const inAns = b.parentElement.classList.contains('ans'); (inAns ? $('.pool', ord) : $('.ans', ord)).appendChild(b); }
  else if (act === 'can') { const p = await getDoc('prog-k' + CUR.n); p.can = p.can || {}; p.can[b.dataset.i] = b.checked; save('prog-k' + CUR.n); }
  else if (act === 'learn') startLearn(K);
  else if (act === 'artikel') startArtikel(K);
  else if (act === 'rmode') { const s = await getDoc('settings'); s.rmode = b.dataset.m; save('settings'); showReview(); }
  else if (act === 'ins') { const ta = $(`textarea[data-w="${b.dataset.id}"]`); ta.focus(); ta.setRangeText((ta.value && !/\s$/.test(ta.value.slice(0, ta.selectionStart)) ? ' ' : '') + b.dataset.t, ta.selectionStart, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input')); }
  else if (act === 'wdone') {
    const ta = $(`textarea[data-w="${b.dataset.id}"]`); const x = K.schreiben.find(x => x.id === b.dataset.id); const n = ta.value.trim().split(/\s+/).filter(Boolean).length;
    if (n < x.min) return toast(`Noch ${x.min - n} Wörter, dann ist es fertig.`);
    const p = await getDoc('prog-k' + CUR.n); p.w = p.w || {}; if (!p.w[x.id]) { p.w[x.id] = true; addXP(15); } save('prog-k' + CUR.n); toast('Super, gespeichert!'); refreshTabs(); pushBoard();
  }
  else if (act === 'wcopy') {
    const ta = $(`textarea[data-w="${b.dataset.id}"]`); const x = K.schreiben.find(x => x.id === b.dataset.id);
    const txt = `Du bist meine Deutschlehrerin. Ich lerne Deutsch auf Niveau A2. Korrigiere meinen Text bitte.\n1) Zeig den korrigierten Text.\n2) Liste jeden Fehler: falsch → richtig, mit einer kurzen Erklärung auf Englisch.\n3) Sag, ob ich alle Punkte der Aufgabe erfüllt habe.\n4) Gib mir 2 Sätze auf A2-Niveau, die meinen Text besser machen.\n\nAufgabe: ${x.task}\nPunkte: ${x.points.join('; ')}\n\nMein Text:\n${ta.value}`;
    try { await navigator.clipboard.writeText(txt); toast('Kopiert. Jetzt in Claude oder ChatGPT einfügen.'); } catch (err) { ta.select(); toast('Kopieren ging nicht. Text ist markiert.'); }
  }
  else if (act === 'sdone') { const p = await getDoc('prog-k' + CUR.n); p.s = p.s || {}; if (!p.s[b.dataset.id]) addXP(10); p.s[b.dataset.id] = true; save('prog-k' + CUR.n); toast('Toll! Weiter so.'); refreshTabs(); pushBoard(); if (!b.nextElementSibling) b.insertAdjacentHTML('afterend', '<span class="donebadge">erledigt</span>'); }
  else if (act === 'draw') { const x = K.sprechen.find(x => x.id === b.dataset.x); const kc = $('#kc-' + x.id + ' .wd'); let w; do { w = x.words[Math.floor(Math.random() * x.words.length)]; } while (x.words.length > 1 && w === kc.dataset.w); kc.dataset.w = w; kc.innerHTML = T(w); }
  else if (act === 'mic') {
    const res = b.nextElementSibling; res.textContent = 'Sprich jetzt…'; b.disabled = true;
    try { const alts = await listen(); const best = Math.max(0, ...alts.map(a => wordScore(a, b.dataset.t))); res.textContent = alts.length ? `${Math.round(best * 100)} % erkannt: „${alts[0]}“` : 'Nichts gehört. Nochmal?'; if (best >= 0.8) addXP(1); }
    catch (err) { res.textContent = err === 'not-allowed' ? 'Mikrofon ist nicht erlaubt.' : 'Ging nicht. Nochmal?'; }
    b.disabled = false;
  }
  else if (act === 'logout') { flushAll(); if (A.mode === 'cloud') { try { await A.fb.auth().signOut(); } catch (err) { } } else { try { localStorage.removeItem('a2:who'); } catch (err) { } } location.hash = ''; location.reload(); }
  else if (act === 'export') {
    const out = {}; for (const k of Object.keys(A.cache)) out[k] = A.cache[k];
    try { await navigator.clipboard.writeText(JSON.stringify(out)); toast('Backup kopiert'); } catch (err) { toast('Kopieren ging nicht'); }
  }
});
document.addEventListener('change', e => { if (e.target.matches('[data-act="rate"]')) { /* applied on next play */ } });

/* umlaut bar */
let lastField = null;
document.addEventListener('focusin', e => { const t = e.target; if (t.matches('input[type=text],input:not([type]),input[type=search],textarea')) { lastField = t; $('#umlauts').hidden = false; } });
document.addEventListener('focusout', () => setTimeout(() => { const a = document.activeElement; if (!a || !a.matches('input,textarea')) $('#umlauts').hidden = true; }, 150));
$('#umlauts').addEventListener('pointerdown', e => { const b = e.target.closest('[data-ch]'); if (!b || !lastField) return; e.preventDefault(); lastField.setRangeText(b.dataset.ch, lastField.selectionStart, lastField.selectionEnd, 'end'); lastField.dispatchEvent(new Event('input', { bubbles: true })); lastField.focus(); });

/* ---------------- routing ---------------- */
async function route() {
  if (!A.uid) return;
  stopSpeak(); $('#umlauts').hidden = true;
  const h = decodeURIComponent(location.hash.slice(1));
  const m = /^k(\d+)(?:-([a-z]+))?$/.exec(h);
  if (m && KAP[+m[1]]) await showChapter(+m[1], SECS.some(s => s[0] === m[2]) ? m[2] : 'ueberblick');
  else if (h === 'wiederholen') await showReview();
  else if (h === 'einstellungen') await showSettings();
  else { CUR = { n: 0, sec: '' }; await showHome(); }
  scrollTo(0, 0);
}
addEventListener('hashchange', route);

/* ---------------- login ---------------- */
async function afterLogin() {
  const s = await getDoc('settings'); TTS.rate = s.rate || 1;
  if (A.mode === 'cloud') {
    if (!PEOPLE.includes(A.name) && s.name) A.name = s.name;
    else if (!PEOPLE.includes(A.name)) {
      main().innerHTML = `<div class="login"><h1>Wer bist du?</h1><p class="note" style="margin:10px 0 18px">Nur einmal nötig.</p><div class="who2">${PEOPLE.map(p => `<button data-p="${esc(p)}">${esc(p)}</button>`).join('')}</div></div>`;
      await new Promise(r => $$('[data-p]').forEach(b => b.onclick = () => { A.name = b.dataset.p; r(); }));
      s.name = A.name; save('settings', 0);
    } else { s.name = A.name; save('settings', 0); }
  }
  $('#who').hidden = false; $('#who').textContent = A.name;
  if (A.mode === 'cloud') {
    setSync('synchronisiert');
    A.fs.collection('board').onSnapshot(snap => { A.board = snap.docs.map(d => ({ id: d.id, ...d.data() })); renderBoard(); }, () => { });
  } else { setSync('nur dieses Gerät'); A.board = localBoard(); }
  pushBoard(true);
  await route();
}
function loginLocal() {
  main().innerHTML = `<div class="login"><h1>Wer lernt?</h1><p class="note" style="margin:10px 0 18px">Fortschritt wird in diesem Browser gespeichert. Für Synchronisation über Handy und Laptop braucht die Seite einmal eine kleine Einrichtung (siehe Anleitung).</p>
    <div class="who2">${PEOPLE.map(p => `<button data-p="${esc(p)}">${esc(p)}</button>`).join('')}</div></div>`;
  $$('[data-p]').forEach(b => b.onclick = () => { A.uid = b.dataset.p.toLowerCase(); A.name = b.dataset.p; try { localStorage.setItem('a2:who', A.name); } catch (e) { } afterLogin(); });
}
function loadScript(src) { return new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
async function bootCloud() {
  const v = '10.14.1', base = `https://www.gstatic.com/firebasejs/${v}/`;
  await loadScript(base + 'firebase-app-compat.js'); await loadScript(base + 'firebase-auth-compat.js'); await loadScript(base + 'firebase-firestore-compat.js');
  A.fb = firebase; firebase.initializeApp(CFG); A.fs = firebase.firestore(); A.mode = 'cloud';
  try { A.fs.enablePersistence({ synchronizeTabs: true }).catch(() => { }); } catch (e) { }
  firebase.auth().onAuthStateChanged(async u => {
    if (u) {
      A.uid = u.uid;
      const email = (u.email || '').toLowerCase(), un = email.split('@')[0];
      A.name = (window.A2_USERS || { sushil1: 'Sushil', jenisha1: 'Jenisha' })[un] || u.displayName || un;
      afterLogin();
    } else showCloudLogin();
  });
}
const USERS = window.A2_USERS || { sushil1: 'Sushil', jenisha1: 'Jenisha' };
const mailOf = u => u + '@deutsch-a2.app';
function showCloudLogin() {
  main().innerHTML = `<div class="login"><h1>Anmelden</h1><form class="card" id="lf" style="margin-top:16px">
    <label>Benutzername<input id="lu" autocomplete="username" autocapitalize="off" spellcheck="false" required></label>
    <label>Passwort<input id="lp" type="password" autocomplete="current-password" required></label>
    <button class="btn">Anmelden</button><p class="err" id="lerr"></p></form></div>`;
  $('#lf').addEventListener('submit', async e => {
    e.preventDefault(); $('#lerr').textContent = '';
    const u = $('#lu').value.trim().toLowerCase(), pw = $('#lp').value;
    if (!USERS[u]) { $('#lerr').textContent = 'Diesen Benutzernamen gibt es nicht.'; return; }
    const auth = A.fb.auth();
    try { await auth.signInWithEmailAndPassword(mailOf(u), pw); }
    catch (err) {
      const c = err && err.code || '';
      if (/user-not-found|invalid-credential|invalid-login/.test(c)) {
        try { await auth.createUserWithEmailAndPassword(mailOf(u), pw); return; }
        catch (e2) { $('#lerr').textContent = /email-already-in-use/.test(e2.code || '') ? 'Falsches Passwort.' : /weak-password/.test(e2.code || '') ? 'Das Passwort braucht mindestens 6 Zeichen.' : 'Anmeldung fehlgeschlagen (' + (e2.code || 'Fehler') + ').'; return; }
      }
      $('#lerr').textContent = /wrong-password/.test(c) ? 'Falsches Passwort.' : /too-many/.test(c) ? 'Zu viele Versuche. Bitte kurz warten.' : 'Anmeldung fehlgeschlagen (' + (c || 'Fehler') + ').';
    }
  });
}
applyEN();
$('#enBtn').addEventListener('click', () => { try { localStorage.setItem('a2:en', enOn() ? '0' : '1'); } catch (e) { } applyEN(); toast(enOn() ? 'English help on' : 'Nur Deutsch'); });
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => { }));
window.addEventListener('online', () => { setSync('Online'); flushAll(); });
window.addEventListener('offline', () => setSync('Offline: wird später synchronisiert'));
(async () => {
  if (CFG) { try { await bootCloud(); return; } catch (e) { setSync('Sync nicht erreichbar, lokal', true); A.mode = 'local'; } }
  let who = null; try { who = localStorage.getItem('a2:who'); } catch (e) { }
  if (who && PEOPLE.includes(who)) { A.uid = who.toLowerCase(); A.name = who; afterLogin(); } else loginLocal();
})();
}
