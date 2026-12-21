/* Deutsch A2 zu zweit — app logic. Chapters live in chapters/kNN.js as window.KAP[n]. */
{
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const KAP = window.KAP || {};
window.EN = Object.assign(window.EN || {}, {"Wortschatz": "Vocabulary", "Grammatik": "Grammar", "Hören": "Listening", "Lesen": "Reading", "Schreiben": "Writing", "Sprechen und Aussprache": "Speaking and pronunciation", "Aussprache": "Pronunciation", "Kapiteltest": "Chapter test", "Notizen": "Notes", "Lerne die Wörter in kleinen Portionen. Die App fragt sie später wieder ab, kurz bevor du sie vergisst.": "Learn the words in small portions. The app asks you again later, just before you would forget them.", "Lies die Regel und die Beispiele laut. Dann mach die Übung. Öffne eine Regel nach der anderen.": "Read the rule and the examples out loud. Then do the exercise. Open one rule after another.", "Lies den Text einmal ganz, ohne Wörterbuch. Dann beantworte die Fragen.": "Read the whole text once without a dictionary. Then answer the questions.", "Schreib einen kurzen Text. Nutze die Sätze rechts als Hilfe und lass ihn danach korrigieren.": "Write a short text. Use the sentences as help and get it corrected afterwards.", "So lernst du dieses Kapitel": "How to study this chapter", "Geh die Schritte der Reihe nach durch. Plane zwei bis drei Sitzungen: zuerst Wörter und Grammatik, dann Hören und Lesen, am Ende Schreiben, Sprechen und den Test.": "Go through the steps in order. Plan two or three sessions: first words and grammar, then listening and reading, finally writing, speaking and the test.", "Landeskunde": "Culture", "Deine Schritte": "Your steps", "Das kannst du nach diesem Kapitel": "What you can do after this chapter", "Hake ab, was du schon sicher kannst. Ehrlich sein lohnt sich.": "Tick what you can already do confidently. Being honest pays off.", "Erst nur hören, dann die Fragen lesen, dann noch einmal hören. Das Transkript erst am Ende öffnen.": "First just listen, then read the questions, then listen again. Open the transcript only at the end.", "Richtig oder falsch? Oder wähle die richtige Antwort.": "True or false? Or choose the right answer.", "Hör den Satz und schreib ihn. Satzzeichen sind egal, Wörter und Umlaute nicht.": "Listen to the sentence and write it. Punctuation doesn't matter, words and umlauts do.", "Sprechen lernt man nur durch Sprechen. Macht die Partner-Aufgaben zusammen, laut, und tauscht danach die Rollen.": "You only learn to speak by speaking. Do the partner tasks together, out loud, then swap roles.", "Hör zu und sprich jeden Satz direkt nach.": "Listen and repeat each sentence straight away.", "Sprich 1 bis 2 Minuten. Stoppe die Zeit mit dem Handy.": "Speak for 1 to 2 minutes. Time yourself with your phone.", "Der Kapiteltest mischt alles: Wörter, Grammatik, Lesen. Ab 70 % ist das Kapitel bestanden. Mach ihn am Ende, ohne Hilfe.": "The chapter test mixes everything: words, grammar, reading. 70 % or more and you pass the chapter. Do it at the end, without help (English help is hidden here).", "„Korrektur-Prompt kopieren“ kopiert Aufgabe und Text. Füge ihn in Claude oder ChatGPT ein und du bekommst eine Korrektur mit Erklärungen.": "\"Copy correction prompt\" copies the task and your text. Paste it into Claude or ChatGPT to get a correction with explanations.", "Antippen fügt den Satz ein.": "Tap to insert the sentence.", "Nützliche Sätze": "Useful sentences", "Mustertext zeigen": "Show model text", "Beispiel-Dialog": "Example dialogue", "Beispiel-Fragen und Antworten": "Example questions and answers", "Beispiel": "Example", "Transkript": "Transcript", "Aufgaben": "Tasks", "Zungenbrecher": "Tongue twister", "Hör genau": "Listen carefully", "Welcher Laut?": "Which sound?", "Diktat": "Dictation", "Übung": "Exercise", "richtig": "true", "falsch": "false", "Wörter-Hilfe:": "Word help:", "Alles, was du im Kurs oder hier lernst. Wird automatisch gespeichert.": "Everything you learn in class or here. Saved automatically.", "Eigene Wörter kommen in deine Wiederholung.": "Your own words go into your review.", "Hör zu und sprich jeden Satz direkt nach. Mit dem Mikro prüft dein Browser, ob er dich versteht.": "Listen and repeat each sentence straight away. With the mic, your browser checks whether it understands you."});
const T = de => { const e = window.EN[de]; return esc(de) + (e && e !== de ? `<span class="tr">${esc(e)}</span>` : ''); };
const enOn = () => localStorage.getItem('a2:en') !== '0';
function applyEN() { document.body.classList.toggle('en', enOn()); document.querySelectorAll('#enBtn,[data-act="en"]').forEach(b => { b.setAttribute('aria-pressed', enOn()); b.title = enOn() ? 'English help on (tap to hide)' : 'English help off (tap to show)'; }); }
const TOC = [
  [1, 'Rund ums Essen', 'All about food'], [2, 'Nach der Schulzeit', 'School years and education'],
  [3, 'Medien im Alltag', 'Media in everyday life'], [4, 'Große und kleine Gefühle', 'Feelings and celebrations'],
  [5, 'Was machen Sie beruflich?', 'Jobs and train travel'], [6, 'Ganz schön mobil', 'Transport and mobility'],
  [7, 'Gelernt ist gelernt!', 'Learning, exams, training'], [8, 'Sportlich, sportlich!', 'Sport and fans'],
  [9, 'Zusammen leben', 'Living together, neighbours'], [10, 'Gute Unterhaltung!', 'Music, art, entertainment'],
  [11, 'Wie die Zeit vergeht!', 'Time and wishes'], [12, 'Typisch, oder?', 'Culture and clichés']
];
const SECS = [['ueberblick', 'Überblick', 'flag'], ['woerter', 'Wortschatz', 'cards'], ['grammatik', 'Grammatik', 'layers'], ['hoeren', 'Hören', 'head'], ['lesen', 'Lesen', 'book'], ['schreiben', 'Schreiben', 'pen'], ['sprechen', 'Sprechen', 'mic'], ['test', 'Test', 'check'], ['notizen', 'Notizen', 'note']];
const LABEL = { woerter: 'Wortschatz', grammatik: 'Grammatik', hoeren: 'Hören', lesen: 'Lesen', schreiben: 'Schreiben', sprechen: 'Sprechen', aussprache: 'Aussprache', test: 'Kapiteltest' };
const STEPINFO = { woerter: 'Learn the new words, then review them', grammatik: 'Read the rule, do the exercise', hoeren: 'Listen to your book tracks, answer, dictation', lesen: 'Read the texts and answer', schreiben: 'Write one short text', sprechen: 'Speak out loud, alone and together', aussprache: 'Hear the sounds and repeat them', test: 'At the end, without help. 70 % to pass' };
const IC = {
  home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>', book: '<path d="M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2z"/><path d="M22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7z"/>',
  cards: '<rect x="3" y="7" width="13" height="14" rx="2"/><path d="M8 3h11a2 2 0 0 1 2 2v11"/>', flag: '<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>', head: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="5" height="7" rx="2"/><rect x="16" y="14" width="5" height="7" rx="2"/>',
  pen: '<path d="M4 20l4-1L19 8l-3-3L5 16z"/><path d="M14 7l3 3"/>', mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3"/>',
  tick: '<path d="M5 13l5 5 9-11"/>', check: '<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>', note: '<path d="M6 3h9l4 4v14H6z"/><path d="M9 12h7M9 16h5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>',
  chev: '<path d="M6 9l6 6 6-6"/>', right: '<path d="M9 6l6 6-6 6"/>', play: '<path d="M7 4l13 8-13 8z"/>', arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', back: '<path d="M19 12H5M11 6l-6 6 6 6"/>', fire: '<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-7 1 1 2 2 3 4 0-3 0-5 0-7z"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>', users: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20a7 7 0 0 1 14 0"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14a5 5 0 0 1 5 5"/>'
};
const applyTheme = () => { let t = ''; try { t = localStorage.getItem('a2:theme') || ''; } catch (e) { } if (t) document.documentElement.dataset.theme = t; else delete document.documentElement.dataset.theme; };
applyTheme();
const CH_COL = Array(13).fill('var(--teal)');
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${IC[n] || ''}</svg>`;
const ART = {
  1: `<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="a1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f5e4f"/><stop offset="1" stop-color="#21463a"/></linearGradient><linearGradient id="w1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9875c"/><stop offset="1" stop-color="#94653f"/></linearGradient></defs>
  <circle cx="330" cy="40" r="90" fill="#fff" opacity=".07"/><rect x="0" y="178" width="400" height="82" fill="url(#w1)"/><rect x="0" y="178" width="400" height="6" fill="#c99a6e"/>
  <ellipse cx="160" cy="214" rx="96" ry="24" fill="#6f4a2c" opacity=".35"/><ellipse cx="160" cy="204" rx="96" ry="26" fill="#f6f2e8"/><ellipse cx="160" cy="202" rx="70" ry="17" fill="#ebe5d6"/>
  <path d="M110 200c0-30 18-50 50-50s50 20 50 50z" fill="#d79a52"/><path d="M118 196c4-22 20-36 42-36s38 14 42 36" fill="none" stroke="#e7b574" stroke-width="5"/><path d="M135 172l10 14M157 164l8 16M180 168l6 15" stroke="#a96d33" stroke-width="5" stroke-linecap="round"/>
  <g transform="translate(-28 0)"><ellipse cx="300" cy="222" rx="58" ry="12" fill="#6f4a2c" opacity=".35"/><path d="M246 168h108l-8 30a46 22 0 0 1-92 0z" fill="#f2c14e"/><ellipse cx="300" cy="168" rx="54" ry="13" fill="#e8b23c"/>
  <circle cx="276" cy="162" r="12" fill="#5c9a5f"/><circle cx="296" cy="156" r="13" fill="#79b86b"/><circle cx="318" cy="161" r="12" fill="#4f8a52"/><circle cx="306" cy="166" r="7" fill="#d9453b"/><circle cx="285" cy="167" r="6" fill="#d9453b"/></g>
  <g transform="translate(36 4)"><path d="M40 150c0-16 26-18 26 0 0 14-26 22-26 30M66 150c0-16-26-18-26 0 0 14 26 22 26 30" fill="none" stroke="#a8692f" stroke-width="9" stroke-linecap="round"/><circle cx="46" cy="160" r="1.8" fill="#fff"/><circle cx="60" cy="156" r="1.8" fill="#fff"/></g>
  </svg>`,
  2: `<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="a2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f5e4f"/><stop offset="1" stop-color="#21463a"/></linearGradient></defs>
  <circle cx="60" cy="230" r="110" fill="#fff" opacity=".06"/><rect x="40" y="26" width="250" height="120" rx="8" fill="#1a3a30" stroke="#b9875c" stroke-width="8"/><path d="M62 62h70M62 84h110M62 106h52" stroke="#f6f2e8" stroke-opacity=".7" stroke-width="4" stroke-linecap="round"/><text x="200" y="98" fill="#f2c14e" font-family="Georgia,serif" font-size="40" font-weight="700">1+</text>
  <rect x="0" y="196" width="400" height="64" fill="#9a6b44"/><rect x="0" y="196" width="400" height="6" fill="#c99a6e"/>
  <rect x="70" y="170" width="150" height="28" rx="4" fill="#c0362c"/><rect x="80" y="146" width="132" height="26" rx="4" fill="#f2c14e"/><rect x="62" y="124" width="140" height="24" rx="4" fill="#f6f2e8"/><path d="M70 180h134M88 156h112M70 134h122" stroke="#000" stroke-opacity=".12" stroke-width="3"/>
  <path d="M290 196c-26 0-34-26-28-44 5-15 18-18 28-12 10-6 23-3 28 12 6 18-2 44-28 44z" fill="#d9453b"/><path d="M290 142c0-10 4-16 10-20" stroke="#6b4423" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M296 128c8-6 18-4 22 0-6 6-16 6-22 0z" fill="#79b86b"/>
  <g transform="translate(-60 6) rotate(-24 350 170)"><rect x="300" y="166" width="96" height="12" rx="2" fill="#f2c14e"/><path d="M396 166l16 6-16 6z" fill="#e8d4b0"/><rect x="300" y="166" width="12" height="12" fill="#e99a9a"/></g></svg>`,
  3: `<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="a3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f5e4f"/><stop offset="1" stop-color="#21463a"/></linearGradient></defs>
  <rect width="400" height="260" fill="url(#a3)"/><circle cx="60" cy="40" r="80" fill="#fff" opacity=".06"/><rect x="0" y="196" width="400" height="64" fill="#1b3a30"/>
  <rect x="86" y="70" width="170" height="108" rx="8" fill="#e9eef0"/><rect x="94" y="78" width="154" height="92" rx="3" fill="#123b4a"/><path d="M70 178h202l-12 14H82z" fill="#c9d2d6"/>
  <path d="M150 104l34 20-34 20z" fill="#f2c14e"/><rect x="104" y="156" width="134" height="4" rx="2" fill="#2fb3a5" opacity=".5"/><rect x="104" y="156" width="70" height="4" rx="2" fill="#2fb3a5"/>
  <rect x="282" y="92" width="52" height="96" rx="9" fill="#151b22"/><rect x="287" y="100" width="42" height="76" rx="3" fill="#f6f2e8"/><rect x="292" y="108" width="24" height="7" rx="3" fill="#2fb3a5"/><rect x="300" y="121" width="24" height="7" rx="3" fill="#d9453b" opacity=".85"/><rect x="292" y="134" width="20" height="7" rx="3" fill="#2fb3a5"/><circle cx="308" cy="182" r="2.5" fill="#566"/>
  <g transform="translate(300 40) rotate(-12)"><rect width="70" height="44" rx="4" fill="#151b22"/><rect y="-12" width="70" height="12" fill="#f6f2e8"/><path d="M8-12l10 12M26-12l10 12M44-12l10 12" stroke="#151b22" stroke-width="6"/><circle cx="35" cy="24" r="9" fill="none" stroke="#f2c14e" stroke-width="3"/></g>
  <path d="M30 120c8-10 22-10 30 0M38 128c4-5 10-5 14 0" fill="none" stroke="#f2c14e" stroke-width="4" stroke-linecap="round"/><circle cx="45" cy="136" r="4" fill="#f2c14e"/></svg>`,
  4: `<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="a4" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f3f5a"/><stop offset="1" stop-color="#2c5a6e"/></linearGradient></defs>
  <rect width="400" height="260" fill="url(#a4)"/><rect x="0" y="200" width="400" height="60" fill="#1b4252"/><path d="M0 206q25-6 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0" fill="none" stroke="#7fc8d1" stroke-width="3" opacity=".5"/>
  <g stroke-linecap="round" stroke-width="3"><g stroke="#f2c14e"><path d="M300 60v-20M300 60v20M300 60h-20M300 60h20M300 60l-14-14M300 60l14 14M300 60l14-14M300 60l-14 14"/></g><g stroke="#e8667a" transform="translate(-60 -14) scale(.8)"><path d="M300 60v-20M300 60v20M300 60h-20M300 60h20M300 60l-14-14M300 60l14 14M300 60l14-14M300 60l-14 14"/></g><g stroke="#7fc8d1" transform="translate(70 4) scale(.7)"><path d="M300 60v-20M300 60v20M300 60h-20M300 60h20M300 60l-14-14M300 60l14 14M300 60l14-14M300 60l-14 14"/></g></g>
  <path d="M268 196l26-80v80z" fill="#f6f2e8"/><path d="M298 196v-70l30 70z" fill="#f2c14e"/><path d="M252 198h86l-12 16h-62z" fill="#d9453b"/><path d="M294 116v82" stroke="#e9eef0" stroke-width="3"/>
  <rect x="70" y="150" width="80" height="58" rx="4" fill="#d9453b"/><rect x="64" y="138" width="92" height="16" rx="3" fill="#e8667a"/><rect x="104" y="138" width="12" height="70" fill="#f2c14e"/><path d="M110 138c-20-22-36-4-18 0M110 138c20-22 36-4 18 0" fill="none" stroke="#f2c14e" stroke-width="6" stroke-linecap="round"/>
  <path d="M190 120q6 40-8 86M214 110q-4 50 4 96" fill="none" stroke="#e9eef0" stroke-width="1.5" opacity=".7"/><ellipse cx="190" cy="98" rx="20" ry="25" fill="#2fb3a5"/><path d="M186 122l4 6 4-6z" fill="#2fb3a5"/><ellipse cx="214" cy="84" rx="20" ry="25" fill="#f2c14e"/><path d="M210 108l4 6 4-6z" fill="#f2c14e"/><ellipse cx="184" cy="92" rx="5" ry="9" fill="#fff" opacity=".35"/><ellipse cx="208" cy="78" rx="5" ry="9" fill="#fff" opacity=".35"/>
  <circle cx="40" cy="40" r="2" fill="#f6f2e8"/><circle cx="120" cy="30" r="1.5" fill="#f6f2e8"/><circle cx="200" cy="24" r="2" fill="#f6f2e8"/><circle cx="370" cy="110" r="1.5" fill="#f6f2e8"/>
  </svg>`,
  5: `<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="a5" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d4a5c"/><stop offset="1" stop-color="#22394a"/></linearGradient></defs>
  <rect width="400" height="260" fill="url(#a5)"/><circle cx="340" cy="50" r="70" fill="#fff" opacity=".06"/><rect x="0" y="206" width="400" height="54" fill="#1a2c38"/><rect x="0" y="210" width="400" height="4" fill="#8a99a3"/><rect x="0" y="222" width="400" height="4" fill="#8a99a3"/>
  <path d="M40 120h200a40 40 0 0 1 40 40v40H40z" fill="#e9eef0"/><path d="M240 120a40 40 0 0 1 40 40h-40z" fill="#2fb3a5"/><rect x="40" y="186" width="240" height="8" fill="#d9453b"/>
  <rect x="56" y="134" width="34" height="26" rx="3" fill="#123b4a"/><rect x="100" y="134" width="34" height="26" rx="3" fill="#123b4a"/><rect x="144" y="134" width="34" height="26" rx="3" fill="#123b4a"/><rect x="188" y="134" width="34" height="26" rx="3" fill="#123b4a"/>
  <circle cx="80" cy="204" r="9" fill="#151b22"/><circle cx="140" cy="204" r="9" fill="#151b22"/><circle cx="220" cy="204" r="9" fill="#151b22"/><circle cx="260" cy="204" r="9" fill="#151b22"/>
  <g transform="translate(300 128)"><rect x="0" y="14" width="72" height="54" rx="6" fill="#9a6b44"/><path d="M24 14v-8h24v8" fill="none" stroke="#6f4a2c" stroke-width="5"/><rect x="0" y="34" width="72" height="5" fill="#6f4a2c"/><rect x="31" y="30" width="10" height="12" rx="2" fill="#f2c14e"/></g>
  <g transform="translate(70 34)"><rect width="110" height="44" rx="6" fill="#151b22"/><text x="12" y="29" font-family="Inter, sans-serif" font-size="17" font-weight="700" fill="#f2c14e">9:37</text><text x="62" y="29" font-family="Inter, sans-serif" font-size="13" fill="#e9eef0">Gl. 5</text></g>
  </svg>`,
  6: `<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="a6" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2e5546"/><stop offset="1" stop-color="#244538"/></linearGradient></defs>
  <rect width="400" height="260" fill="url(#a6)"/><circle cx="330" cy="46" r="26" fill="#f2c14e" opacity=".9"/><path d="M0 170q100-40 200 0t200 0v90H0z" fill="#1f3b30"/>
  <path d="M-10 250C60 200 120 210 170 170S280 110 410 120" fill="none" stroke="#e9eef0" stroke-width="18" stroke-linecap="round" opacity=".9"/><path d="M-10 250C60 200 120 210 170 170S280 110 410 120" fill="none" stroke="#2c5a6e" stroke-width="2" stroke-dasharray="10 10"/>
  <g transform="translate(150 150)"><circle cx="0" cy="40" r="22" fill="none" stroke="#151b22" stroke-width="6"/><circle cx="70" cy="40" r="22" fill="none" stroke="#151b22" stroke-width="6"/><path d="M0 40l22-36h40l8 36M22 4l14 36h34M54 4l-6-12h-12M62 4l8-14" fill="none" stroke="#d9453b" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="36" cy="40" r="5" fill="#151b22"/></g>
  <g transform="translate(40 40)"><rect width="16" height="70" rx="3" fill="#151b22"/><circle cx="8" cy="14" r="6" fill="#d9453b"/><circle cx="8" cy="34" r="6" fill="#f2c14e" opacity=".35"/><circle cx="8" cy="54" r="6" fill="#2fb3a5" opacity=".35"/><rect x="6" y="70" width="4" height="60" fill="#151b22"/></g>
  <g transform="translate(270 54)"><rect width="88" height="40" rx="6" fill="#f6f2e8"/><path d="M12 20h50M50 10l14 10-14 10" fill="none" stroke="#2c5a6e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="40" y="40" width="6" height="40" fill="#e9eef0"/></g>
  </svg>`,
};
const artFor = n => ART[n] || `<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><circle cx="200" cy="130" r="70" fill="none" stroke="#ffd970" stroke-width="12"/><text x="200" y="152" text-anchor="middle" fill="#f6f2e8" font-family="Georgia,serif" font-size="64" font-weight="700">${n}</text></svg>`;
const SECINFO = {
  woerter: ['Wortschatz', 'Small portions. Each word comes back just before you would forget it.'],
  grammatik: ['Grammatik', 'Watch the short video, read the rule, then practise. One topic at a time.'],
  hoeren: ['Hören', 'Real voices: play the track from your book audio, then answer.'],
  lesen: ['Lesen', 'Read once without a dictionary, then answer.'],
  schreiben: ['Schreiben', 'Write one short text, then get it corrected.'],
  sprechen: ['Sprechen', 'Out loud and together. Then swap roles.'],
  test: ['Kapiteltest', 'Everything mixed, no help, no English. 70 % to pass.'],
  notizen: ['Notizen', 'Copy these notes into your notebook by hand, or print them.'],
  ueberblick: ['Überblick', 'What this chapter is about, and a bit of culture.']
};
const secHead = (k, K) => { if (!SECINFO[k]) return ''; const m = K && MINS(K), t = m ? (k === 'sprechen' ? m.sprechen + m.aussprache : m[k]) : 0;
  return `<a class="back" href="#k${K.n}">${ic('back')} Kapitel ${K.n}</a><div class="sechead"><h1>${esc(SECINFO[k][0])}</h1><p class="sub">${t ? `About ${t} min. ` : ''}${esc(SECINFO[k][1])}</p></div>`; };
const optHead = () => `<div class="optdiv"><span class="optb">Extra</span><span>Only if you have time. It doesn't count for your progress.</span></div>`;
const PARTS = ['woerter', 'grammatik', 'hoeren', 'lesen', 'schreiben', 'sprechen', 'aussprache', 'test'];
const pad = n => String(n).padStart(2, '0');
const ymd = (d = new Date()) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const addDays = (s, n) => { const [y, m, d] = s.split('-').map(Number); return ymd(new Date(y, m - 1, d + n)); };
const dayDiff = (a, b) => Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 864e5);
const fmtDate = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }); };

/* ---------------- storage: Firebase (synced) or this browser (local) ---------------- */
const A = { mode: 'local', fb: null, fs: null, uid: null, name: '', cache: {}, pend: {}, unsure: {}, tm: {}, at: {}, busy: {}, again: {}, dirty: {}, board: [], sets: {} };
const CFG = window.FIREBASE_CONFIG && window.FIREBASE_CONFIG.apiKey ? window.FIREBASE_CONFIG : null;
const PEOPLE = (window.A2_PEOPLE || ['Sushil', 'Jenisha']);
const GUESTS = (window.A2_GUESTS || ['Teacher']);
const isGuest = () => GUESTS.includes(A.name);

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
    A.cache[n] = v; delete A.pend[n]; if (A.mode === 'cloud') watchDoc(n); return v;
  })();
}
/* another tab or phone saved something: take it over, unless this device has unsaved changes */
function watchDoc(n) {
  try { dref(n).onSnapshot(s => { if (!s.exists || s.metadata.hasPendingWrites || s.metadata.fromCache || A.dirty[n] || A.busy[n]) return;
    const v = A.cache[n], d = JSON.parse(JSON.stringify(s.data())); for (const k in v) if (!(k in d)) delete v[k]; Object.assign(v, d); delete A.unsure[n]; }, () => { }); } catch (e) { }
}
function save(n, delay = 800) {
  const v = A.cache[n]; if (!v) return;
  if (A.mode !== 'cloud') { try { localStorage.setItem(lsKey(n), JSON.stringify(v)); } catch (e) { } return; }
  if (A.unsure[n]) { setSync('Not saved (no connection when loading)', true); return; }
  A.dirty[n] = 1; const at = Date.now() + delay; if (A.tm[n] && A.at[n] <= at && A.at[n] > Date.now()) return; /* a save is already coming sooner */
  clearTimeout(A.tm[n]); A.at[n] = at; A.tm[n] = setTimeout(() => flush(n), delay);
}
async function flush(n) {
  clearTimeout(A.tm[n]); A.tm[n] = 0; if (!A.dirty[n]) return;
  if (A.busy[n]) { A.again[n] = 1; return; }
  A.busy[n] = 1; A.dirty[n] = 0; setSync('saving…');
  try { await dref(n).set(JSON.parse(JSON.stringify(A.cache[n]))); setSync('synced'); }
  catch (e) { A.dirty[n] = 1; setSync('offline, retrying…', true); setTimeout(() => flush(n), 4000 + Math.random() * 3000); }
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
  if (isGuest()) return;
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
const lvlOf = xp => { let n = 1; while (xp >= 50 * n * (n + 1)) n++; return n; };
const lvlStart = n => 50 * n * (n - 1);
function confetti(n = 60) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const box = document.createElement('div'); box.className = 'confetti'; const cols = ['#ffc53d', '#2f6fd6', '#79a9ff', '#e8673a', '#2bb3a3', '#ffffff'];
  for (let i = 0; i < n; i++) { const c = document.createElement('i'); c.style.left = Math.random() * 100 + 'vw'; c.style.background = cols[i % cols.length]; c.style.animationDelay = Math.random() * .4 + 's'; c.style.setProperty('--dx', (Math.random() * 160 - 80) + 'px'); c.style.setProperty('--r', (Math.random() * 720 - 360) + 'deg'); box.appendChild(c); }
  document.body.appendChild(box); setTimeout(() => box.remove(), 2600);
}
async function addXP(x, kind) {
  if (!A.uid) return;
  const day = await dayRec(), st = await getDoc('stats');
  const before = lvlOf(st.xp || 0);
  day.xp = (day.xp || 0) + x; st.xp = (st.xp || 0) + x;
  if (lvlOf(st.xp) > before) { confetti(90); setTimeout(() => toast(`Level up! You are now level ${lvlOf(st.xp)}.`), 300); }
  updateLevel();
  if (kind) day[kind] = (day[kind] || 0) + 1;
  save('days-' + ymd().slice(0, 7), 20000); save('stats', 20000); pushBoard();
}
async function updateLevel() {
  const el = $('#lvl'); if (!el || !A.uid) return; const st = await getDoc('stats'), xp = st.xp || 0, n = lvlOf(xp);
  el.textContent = `Level ${n} · ${xp} XP`;
}
let lastAct = Date.now();
for (const ev of ['pointerdown', 'keydown', 'scroll', 'input', 'touchstart']) addEventListener(ev, () => { lastAct = Date.now(); }, { passive: true, capture: true });
setInterval(async () => {
  if (!A.uid || document.visibilityState !== 'visible') return;
  if (Date.now() - lastAct > 120000 && !TTS.busy && Date.now() > (A.until || 0)) return;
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
  const pref = v => (/de-DE/i.test(v.lang) ? 0 : 1) - (/premium|neural|natural|online/i.test(v.name) ? 3 : /enhanced|erweitert|google/i.test(v.name) ? 2 : /anna|helena|petra|markus|yannick|katja|conrad/i.test(v.name) ? 1 : 0) + (/eloquence|compact|espeak|grandpa|grandma|rocko|shelley|flo|reed|sandy/i.test(v.name) ? 2 : 0);
  TTS.voices = all.sort((a, b) => pref(a) - pref(b));
  const want = localStorage.getItem('a2:voice'), i = TTS.voices.findIndex(v => v.name === want);
  if (i > 0) TTS.voices.unshift(TTS.voices.splice(i, 1)[0]);
}
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
function speakOne(text, v = 0, rate = 1) {
  return new Promise(res => {
    if (!('speechSynthesis' in window)) { toast('Your browser has no speech output.'); return res(); }
    const u = new SpeechSynthesisUtterance(text); u.lang = 'de-DE';
    const vs = TTS.voices; if (vs.length) u.voice = vs[v % vs.length];
    if (vs.length < 2 && v % 2) u.pitch = 0.75;
    u.rate = Math.max(0.5, Math.min(1.4, rate * TTS.rate * 0.95));
    let done = false; const fin = () => { if (!done) { done = true; res(); } };
    u.onend = fin; u.onerror = fin; setTimeout(fin, 2000 + text.length * 160 / u.rate);
    speechSynthesis.speak(u);
  });
}
/* real human word recordings (Wikimedia Commons), see audio.js */
const AUD = window.AUDIO || {};
const wordKey = de => String(de).replace(/^(der|die|das)\s+/, '').replace(/\s*\(.*?\)\s*/g, ' ').trim();
const hasRec = de => !!AUD[wordKey(de)];
const recUrl = de => { const p = AUD[wordKey(de)][0]; return 'https://upload.wikimedia.org/wikipedia/commons/transcoded/' + p + '/' + p.split('/').pop() + '.mp3'; };
let curAudio = null;
function playRec(de) {
  return new Promise(res => {
    const a = curAudio = new Audio(recUrl(de)); let done = false; const fin = ok => { if (!done) { done = true; res(ok); } };
    a.onended = () => fin(true); a.onerror = () => fin(false); setTimeout(() => fin(!a.paused || a.ended), 6000);
    a.play().catch(() => fin(false));
  });
}
async function sayWord(de, ex) {
  stopSpeak(); const run = TTS.run; TTS.busy = true;
  let ok = false; if (hasRec(de)) ok = await playRec(de);
  if (run !== TTS.run) return;
  if (!ok) await speakOne(de);
  if (ex && run === TTS.run) { await sleep(350); await speakOne(ex); }
  if (run === TTS.run) TTS.busy = false;
}
const sayW = (de, ex, label = 'Anhören') => `<button class="say${hasRec(de) ? ' real' : ''}" data-act="sayw" data-w="${esc(de)}"${ex ? ` data-x="${esc(ex)}"` : ''} aria-label="${esc(label)}" title="${hasRec(de) ? 'Real voice recording' : 'Computer voice'}"></button>`;
function stopSpeak() { if (curAudio) { curAudio.pause(); curAudio = null; } TTS.run++; TTS.busy = false; if ('speechSynthesis' in window) speechSynthesis.cancel(); $$('.say.playing').forEach(b => b.classList.remove('playing')); }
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
/* vocabulary answers: brackets, slashes and dots in the headword are optional */
const deForms = de => {
  const strip = x => x.replace(/\([^)]*\)/g, ' ').replace(/\+\s*(Akk|Dat)\.?/g, ' ').replace(/…/g, ' ').replace(/\s+/g, ' ').trim();
  const open = x => x.replace(/\+\s*(Akk|Dat)\.?/g, ' ').replace(/[()…]/g, ' ').replace(/\s+/g, ' ').trim();
  return [...new Set([de, ...String(de).split(' / ')].flatMap(x => [x, strip(x), open(x)]).filter(Boolean))];
};
const glossKeys = en => String(en).replace(/\([^)]*\)/g, ' ').split(/[,;:]/).map(x => x.trim().toLowerCase().replace(/^(to|a|an|the)\s+/, '')).filter(x => x.length > 1);
const lev = (a, b) => { const d = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { let p = d[0]; d[0] = i; for (let j = 1; j <= b.length; j++) { const t = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = t; } } return d[b.length]; };
/* r: 2 right, 1 right but check spelling, 0 wrong. alt: another correct German word for the same English. */
function gradeWord(given, v) {
  const forms = deForms(v.de).join('|'), r = judge(given, forms); if (r) return { r, msg: r === 1 ? 'Check capitals and umlauts.' : '' };
  const g = norm(given); if (!g) return { r: 0, msg: '' };
  const keys = glossKeys(v.en);
  const alt = allVocab().find(x => x.de !== v.de && judge(g, deForms(x.de).join('|')) && glossKeys(x.en).some(k => keys.includes(k)));
  if (alt) return { r: 0, alt };
  const m = /^(der|die|das)\s+(.*)$/.exec(v.de);
  if (m) { const gm = /^(?:(der|die|das)\s+)?(.*)$/i.exec(g);
    if (deForms(v.de).some(f => { const x = /^(der|die|das)\s+(.*)$/.exec(f); return x && fold(x[2]) === fold(gm[2]); })) return { r: 0, msg: gm[1] ? `The word is right, but the article is ${m[1]}, not ${gm[1].toLowerCase()}.` : `The word is right. Learn it with its article: ${m[1]}.` }; }
  if (g.length > 4 && deForms(v.de).some(f => lev(fold(g), fold(f)) <= 2)) return { r: 0, msg: 'Very close. Compare the spelling.' };
  return { r: 0, msg: '' };
}
const synHint = (alt, v) => `„${alt.de}“ is right too. I am looking for another word: it starts with „${v.de.replace(/^(der|die|das|sich)\s+/, '').replace(/^\(sich\)\s*/, '')[0]}“.`;
/* the example sentence with the word blanked out, as a hint */
function clozeOf(v) {
  if (!v.ex) return ''; const bare = x => String(x || '').replace(/^(der|die|das|sich)\s+/, '');
  for (const f of [...deForms(v.de).map(bare), bare(v.pl)]) { if (f.length < 3) continue; const i = v.ex.toLowerCase().indexOf(f.toLowerCase()); if (i < 0) continue;
    const a = v.ex[i - 1], z = v.ex[i + f.length]; if ((a && /[a-zäöüß]/i.test(a)) || (z && /[a-zäöüß]/i.test(z))) continue; return v.ex.slice(0, i) + '_____' + v.ex.slice(i + f.length); }
  return '';
}
const words = s => fold(String(s)).replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
function wordScore(said, target) { const t = words(target), s = new Set(words(said)); return t.length ? t.filter(w => s.has(w)).length / t.length : 0; }
function artClass(de) { const m = /^(der|die|das)\s/.exec(de); return m ? 'art-' + m[1] : ''; }
function deHTML(de) { const m = /^(der|die|das)\s(.*)$/.exec(de); return m ? `<span class="art-${m[1]}">${m[1]}</span> ${esc(m[2])}` : esc(de); }
const toast = (t) => {
  const q = toast.q = toast.q || []; if (q.includes(t)) return; q.push(t); if (q.length > 3) q.splice(1, 1); if (toast.busy) return;
  const next = () => { const m = q.shift(); const el = $('#toast'); if (!m) { toast.busy = 0; el.classList.remove('on'); return; } toast.busy = 1; el.textContent = m; el.classList.add('on'); setTimeout(next, q.length ? 1700 : 2200); };
  next();
};
toast.clear = () => { toast.q = []; $('#toast').classList.remove('on'); };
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
  const t = ymd(), out = [], seen = {};
  for (const n of Object.keys(KAP)) { const { s, cards } = await cardPool(+n); for (const c of cards) { const st = s.c[c.id]; if (!st || st.d > t) continue;
    const k = fold(c.de); if (seen[k]) { seen[k].twins.push({ n: +n, id: c.id }); continue; } out.push(seen[k] = { n: +n, c, twins: [] }); } }
  return out;
}
const isCore = (K, v) => !K.core || K.core.includes(v.id);
const req = a => a.filter(x => !x.opt);
const optOf = a => a.filter(x => x.opt);
/* time estimates for the core path (minutes) */
function MINS(K) {
  const sp = { shadow: 6, role: 10, cards: 8, talk: 8 };
  const m = {
    woerter: Math.round(coreOf(K).length * 0.7),
    grammatik: K.grammar.reduce((a, g) => a + (g.vid ? g.vid.min : 5) + Math.round(g.items.length * 0.6), 0),
    hoeren: req(K.hoeren).length * 9 + 5,
    lesen: req(K.lesen).length * 9,
    schreiben: req(K.schreiben).length * 15,
    sprechen: req(K.sprechen).reduce((a, x) => a + (sp[x.t] || 8), 0),
    aussprache: 6,
    test: Math.round(K.test.items.length * 0.5)
  };
  m.total = PARTS.reduce((a, k) => a + m[k], 0) + 5;
  return m;
}
const fmtH = m => { const q = Math.round(m / 15) / 4, h = Math.floor(q), f = q - h; return (h ? h : '') + (f === .25 ? '¼' : f === .5 ? '½' : f === .75 ? '¾' : '') + ' h'; };
const coreOf = K => K.vocab.filter(v => isCore(K, v));
async function chProg(n) {
  const K = KAP[n]; const p = await getDoc('prog-k' + n), s = await getDoc('srs-k' + n);
  const ex = p.ex || {}, c = s.c || {};
  const sc = ids => ids.length ? ids.reduce((a, id) => a + ((ex[id] || 0) >= 0.7 ? 1 : (ex[id] || 0)), 0) / ids.length : 1;
  const parts = {
    woerter: Math.min(1, coreOf(K).filter(v => c[v.id]).length / coreOf(K).length),
    grammatik: sc(K.grammar.map(g => g.id)),
    hoeren: sc([...req(K.hoeren).map(h => h.id), K.diktat.id]),
    lesen: sc(req(K.lesen).map(x => x.id)),
    schreiben: req(K.schreiben).filter(w => (p.w || {})[w.id]).length / req(K.schreiben).length,
    sprechen: req(K.sprechen).filter(x => (p.s || {})[x.id]).length / req(K.sprechen).length,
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
    const parts = it.q.split('___'); h = parts.map((p, k) => esc(p) + (k < parts.length - 1 ? `<input class="gap" data-g="${k}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Gap ${k + 1}" style="width:${Math.max(4, (String(it.a[k]).split('|')[0].length + 2))}ch">` : '')).join('');
  } else if (it.t === 'mc' || it.t === 'tf') {
    const o = it.t === 'tf' ? ['richtig', 'falsch'] : it.o, mixO = it.t === 'mc' && !o.includes('Nein') && (set.free || /-(g\d+(-x)?|test)$/.test(set.id)), ord = o.map((_, k) => k);
    const qh = T(it.q); h = `<div class="q">${qh}${set.quiet && qh.includes('class="tr"') ? '<button class="qen" data-act="qen" aria-label="Show English for this question">EN</button>' : ''}</div><div class="opts">${(mixO ? shuffle(ord) : ord).map(k => `<label class="opt"><input type="radio" name="${esc(nm)}" value="${k}"><span>${esc(o[k])}</span></label>`).join('')}</div>`;
  } else if (it.t === 'order') {
    const toks = it.w.split(' ');
    h = `${it.pre ? `<div>${esc(it.pre)}</div>` : ''}<div class="order"><div class="ans" aria-label="Your answer"></div><div class="pool">${shuffle(toks).map(w => `<button class="tile" data-act="tile">${esc(w)}</button>`).join('')}</div></div>`;
  } else if (it.t === 'dik') {
    h = `<div class="row">${sayBtn(it.s, 'Play sentence')}<button class="btn sm ghost" data-act="say" data-t="${esc(it.s)}" data-r="0.7">slow</button></div><input class="gap" style="width:100%;text-align:left;margin-top:6px" autocomplete="off" spellcheck="false" aria-label="What do you hear?">`;
  } else if (it.t === 'write') {
    h = `<div>${T(it.q)}</div><input class="gap" style="width:100%;text-align:left;margin-top:6px" autocomplete="off" spellcheck="false" aria-label="Answer">`;
  }
  const tp = it._src ? topicOf(it, it._src) : null;
  return `<li data-i="${i}">${tp ? `<p class="from">Kapitel ${tp.n} · ${esc(tp.title)}</p>` : ''}${h}<div class="fb"></div></li>`;
}
function exHTML(set, opts = {}) {
  A.sets[set.id] = set; const n = set.items.length;
  return `<section class="ex${set.noen ? ' noen' : ''}${set.quiet ? ' quiet' : ''}" data-set="${esc(set.id)}" data-q="0">${set.title ? `<h3>${T(set.title)}</h3>` : ''}${set.instr ? `<p class="instr">${T(set.instr)}</p>` : ''}
  <div class="qhead"><span class="qn">Question 1 of ${n}</span><span class="best" data-best="${esc(set.id)}"></span></div>
  <div class="dots">${set.items.map((_, i) => `<button data-act="qgo" data-i="${i}" aria-label="Question ${i + 1}"></button>`).join('')}</div>
  <ol class="items">${set.items.map((it, i) => itemHTML(set, it, i)).join('')}</ol>
  <div class="exbar"><button class="btn" data-act="qcheck">Check</button><button class="btn" data-act="qnext" hidden>Next</button><button class="btn teal" data-act="check" hidden>See result</button></div>
  <div class="result" hidden><div class="ring"><b class="score"></b></div><h4 class="rhead"></h4><p class="rnote"></p><div class="skills"></div><div class="row"><button class="btn teal" data-act="fixbad">Fix my mistakes</button><button class="btn ghost" data-act="showall">See all answers</button><button class="btn ghost" data-act="reset">Start again</button></div></div></section>`;
}
/* one question at a time */
const isDone = li => li.classList.contains('ok') || li.classList.contains('bad');
function nextUndone(lis, i) { for (let k = 1; k <= lis.length; k++) { const j = (i + k) % lis.length; if (!isDone(lis[j])) return j; } return -1; }
function markItem(sec, li, i, ok) { const d = $$('.dots>button', sec)[i]; if (d) { d.classList.toggle('ok', ok); d.classList.toggle('bad', !ok); } $$('input,.tile', li).forEach(x => x.disabled = true); }
function setQ(sec, i, focus) {
  const lis = $$('.items>li', sec), n = lis.length; if (!n) return; i = Math.max(0, Math.min(n - 1, i)); sec.dataset.q = i;
  lis.forEach((li, k) => li.classList.toggle('cur', k === i));
  $$('.dots>button', sec).forEach((d, k) => d.classList.toggle('cur', k === i));
  $('.qn', sec).textContent = `Question ${i + 1} of ${n}`;
  const done = isDone(lis[i]), nx = nextUndone(lis, i);
  const cb = $('[data-act=qcheck]', sec); cb.hidden = done; cb.textContent = 'Check'; delete cb.dataset.sure;
  $('[data-act=qnext]', sec).hidden = !done || nx < 0;
  $('[data-act=check]', sec).hidden = !(done && nx < 0);
  if (focus) { const f = done ? $('.exbar .btn:not([hidden])', sec) : $('input:not([type=radio]),.tile', lis[i]); if (f) f.focus({ preventScroll: true }); }
}
const isEmpty = li => $('input[type=radio]', li) ? !$('input:checked', li) : $('.order', li) ? !$('.ans .tile', li) : $$('input', li).every(x => !x.value.trim());
function qCheck(sec, key) {
  const set = A.sets[sec.dataset.set], i = +sec.dataset.q, li = $$('.items>li', sec)[i]; if (!li || isDone(li)) return;
  if (isEmpty(li)) { const b = $('[data-act=qcheck]', sec); if (key || !b.dataset.sure) { if (!key) { b.dataset.sure = 1; b.textContent = 'I don\'t know, show me'; } const f = $('input:not([type=radio])', li); if (f) f.focus(); return; } }
  const it = set.items[i], ok = checkItem(li, it, set); markItem(sec, li, i, ok); saveDraft(sec); setQ(sec, i, true);
  li.classList.add(ok ? 'pulse' : 'shake'); $('.exbar', sec).scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  noteMistake(it._src || set.id, it, ok, set.id === 'fehler');
}
function qNext(sec) { const lis = $$('.items>li', sec), nx = nextUndone(lis, +sec.dataset.q); if (nx >= 0) setQ(sec, nx, true); if (sec.getBoundingClientRect().top < 0) sec.scrollIntoView({ block: 'start', behavior: 'smooth' }); }
const topicOf = (it, id) => { const src = (it && it._src) || id, m = /^k(\d+)-(?:g(\d+)|test)/.exec(src || ''); if (!m) return null; const n = +m[1], g = m[2] || (/^g(\d)/.exec(it.s || '') || [])[1]; return g && KAP[n] && KAP[n].grammar[g - 1] ? { n, g: +g, title: KAP[n].grammar[g - 1].title, href: `#k${n}-grammatik/${g}` } : null; };
const SKN = { w: 'Wortschatz', a: 'Aussprache', l: 'Landeskunde' };
function showResult(sec, ok, n) {
  const set = A.sets[sec.dataset.set], pc = Math.round(ok / n * 100);
  sec.classList.add('fin'); sec.classList.remove('all'); $('.result', sec).hidden = false; $('.exbar', sec).hidden = true;
  $('.score', sec).textContent = `${ok}/${n}`; $('.ring', sec).style.setProperty('--p', pc);
  const free = set && set.free, test = set && /-test$/.test(set.id), first = sec.dataset.fixed;
  $('.rhead', sec).textContent = first && test ? 'Mistakes fixed' : free && ok < n ? 'Weiter so!' : ok === n ? 'Perfekt!' : pc >= 70 ? 'Gut gemacht!' : 'Fast geschafft';
  $('.rnote', sec).textContent = first && test ? `Your test score stays ${first}/${n}. Start again when you want a new score.` : free && ok < n ? `${n - ok} will come back tomorrow.` : ok === n ? 'Everything right.' : pc >= 70 ? 'Passed. Fix the red ones now, while you still remember why.' : test ? 'You need 70 %. Fix your mistakes first, then start again.' : 'You need 70 %. Fix your mistakes, then you are there.';
  $('[data-act=fixbad]', sec).hidden = ok === n; $('[data-act=fixbad]', sec).textContent = `Fix my ${n - ok} mistake${n - ok === 1 ? '' : 's'}`;
  if (test && !first) {
    const K = KAP[+set.id.match(/^k(\d+)/)[1]], by = {};
    $$('.items>li', sec).forEach((li, i) => { const s = set.items[i].s || 'w'; (by[s] = by[s] || [0, 0])[1]++; if (li.classList.contains('ok')) by[s][0]++; });
    $('.skills', sec).innerHTML = Object.keys(by).map(s => { const g = /^g(\d)/.exec(s), [a, b] = by[s], t = g ? K.grammar[g[1] - 1].title : SKN[s], href = g ? `#k${K.n}-grammatik/${g[1]}` : s === 'w' ? `#k${K.n}-woerter` : s === 'a' ? `#k${K.n}-aussprache` : `#k${K.n}-ueberblick`;
      return `<a class="sk${a === b ? ' full' : ''}" href="${href}"><span>${esc(t)}</span><span class="bar"><i style="width:${a / b * 100}%"></i></span><b>${a}/${b}</b></a>`; }).join('');
  }
}
/* reopen only the wrong questions */
function fixBad(sec) {
  const set = A.sets[sec.dataset.set], lis = $$('.items>li', sec); let first = -1;
  lis.forEach((li, i) => { if (!li.classList.contains('bad')) return; if (first < 0) first = i;
    const tmp = document.createElement('ol'); tmp.innerHTML = itemHTML(set, set.items[i], i); li.replaceWith(tmp.firstElementChild); const d = $$('.dots>button', sec)[i]; d.classList.remove('bad', 'ok'); });
  if (!sec.dataset.fixed) sec.dataset.fixed = lis.filter(li => li.classList.contains('ok')).length || '0';
  sec.classList.remove('fin', 'all'); $('.result', sec).hidden = true; $('.exbar', sec).hidden = false; saveDraft(sec, 0); setQ(sec, first, true); sec.scrollIntoView({ block: 'start', behavior: 'smooth' });
}
function initEx(sec) {
  const set = A.sets[sec.dataset.set]; if (!set) return;
  let d = null; try { d = A.uid ? JSON.parse(localStorage.getItem(draftKey(set.id)) || 'null') : null; } catch (e) { }
  if (d && d.h ? d.h !== setHash(set) : d && d.v && d.v.length !== set.items.length) d = null; /* the questions have changed since */
  if (d && d.f) { sec.dataset.fixed = d.f; sec.dataset.xp = 1; }
  if (d && d.v) $$('.items>li', sec).forEach((li, i) => { const it = set.items[i], x = d.v[i]; if (x == null || !it) return;
    if (it.t === 'mc' || it.t === 'tf') { const r = $(`input[value="${x}"]`, li); if (r) r.checked = true; }
    else if (it.t === 'order') { for (const w of x) { const t = $$('.pool .tile', li).find(b => b.textContent === w); if (t) $('.ans', li).appendChild(t); } }
    else $$('input', li).forEach((inp, k) => { inp.value = x[k] || ''; }); });
  const lis = $$('.items>li', sec);
  if (d && d.c) { let ok = 0; lis.forEach((li, i) => { const r = checkItem(li, set.items[i], set); markItem(sec, li, i, r); if (r) ok++; }); sec.dataset.xp = 1; setQ(sec, 0); showResult(sec, ok, lis.length); return; }
  for (const i of (d && d.k) || []) if (lis[i]) markItem(sec, lis[i], i, checkItem(lis[i], set.items[i], set));
  const first = lis.findIndex(li => !isDone(li)); setQ(sec, first < 0 ? 0 : first);
}
/* drafts: typed answers survive leaving the page (saved on this device) */
const setHash = set => { let h = 7; for (const c of set.items.map(it => it.t === 'dik' ? it.s : itemKey(it)).join('~')) h = (h * 31 + c.charCodeAt(0)) | 0; return h; };
const draftKey = id => 'a2:' + A.uid + ':draft:' + id;
function saveDraft(sec, checked) {
  if (!sec || !A.uid) return; const set = A.sets[sec.dataset.set]; if (!set) return;
  const lis = $$('.items>li', sec);
  const v = lis.map((li, i) => { const it = set.items[i];
    if (it.t === 'mc' || it.t === 'tf') { const c = $('input:checked', li); return c ? +c.value : null; }
    if (it.t === 'order') return $$('.ans .tile', li).map(b => b.textContent);
    return $$('input', li).map(x => x.value); });
  const k = lis.map((li, i) => isDone(li) ? i : -1).filter(i => i >= 0);
  let old = {}; try { old = JSON.parse(localStorage.getItem(draftKey(set.id)) || '{}') || {}; } catch (e) { }
  try { localStorage.setItem(draftKey(set.id), JSON.stringify({ v, k, c: checked ?? old.c ?? 0, h: setHash(set), f: sec.dataset.fixed || undefined })); } catch (e) { }
}
function restoreDrafts(root = document) { for (const sec of $$('section.ex', root)) initEx(sec); }
document.addEventListener('input', e => { const sec = e.target.closest && e.target.closest('section.ex'); if (sec) saveDraft(sec); });
let tapped = 0; /* a tap or number key answers at once, arrow keys only move */
document.addEventListener('pointerdown', e => { if (e.target.closest && e.target.closest('.opt')) tapped = Date.now(); }, true);
document.addEventListener('change', e => { const sec = e.target.closest && e.target.closest('section.ex'); if (!sec) return; saveDraft(sec);
  if (e.target.type === 'radio' && Date.now() - tapped < 1500) { const li = e.target.closest('li'); if (li && li.classList.contains('cur') && !isDone(li)) qCheck(sec); } });
document.addEventListener('keydown', e => { if (!/^[1-4]$/.test(e.key) || FC || e.metaKey || e.ctrlKey || e.altKey || e.target.matches('input:not([type=radio]),textarea,select')) return;
  const sec = $$('section.ex:not(.fin)').find(x => { const r = x.getBoundingClientRect(); return r.bottom > 120 && r.top < innerHeight - 120; }), li = sec && $('li.cur', sec); if (!li || isDone(li)) return; const o = $$('.opt input', li)[+e.key - 1]; if (o) { e.preventDefault(); tapped = Date.now(); o.click(); } });
document.addEventListener('keydown', e => { if (e.key !== 'Enter' || !e.target.matches || !e.target.matches('section.ex input')) return; e.preventDefault(); const sec = e.target.closest('section.ex'); const b = $('.exbar .btn:not([hidden])', sec); if (b) b.dataset.act === 'qcheck' ? qCheck(sec, true) : b.click(); });
async function checkSet(sec) {
  const set = A.sets[sec.dataset.set]; let ok = 0;
  $$('.items>li', sec).forEach((li, i) => { const r = checkItem(li, set.items[i], set); markItem(sec, li, i, r); if (r) ok++; });
  saveDraft(sec, 1);
  const sc = ok / set.items.length; showResult(sec, ok, set.items.length);
  if (set.free) { if (!sec.dataset.xp) { sec.dataset.xp = 1; addXP(ok * 2); } if (sc === 1) confetti(50); updateDueBadge(); return; }
  const n = +set.id.match(/^k(\d+)/)[1]; const p = await getDoc('prog-k' + n); p.ex = p.ex || {};
  if (!sec.dataset.xp) { sec.dataset.xp = 1; addXP(ok * 2); $('.rnote', sec).insertAdjacentHTML('beforebegin', `<span class="xpb">+${ok * 2} XP</span>`); }
  if (sec.dataset.fixed && set.id === KAP[n].test.id) { /* only the first try counts in a test */ }
  else if (sc > (p.ex[set.id] || 0)) { p.ex[set.id] = Math.round(sc * 100) / 100; save('prog-k' + n); pushBoard(); }
  fillBests(sec); refreshTabs();
  if (sc === 1) confetti(50);
}
function resetSet(sec) { const set = A.sets[sec.dataset.set]; try { localStorage.setItem(draftKey(set.id), 'null'); } catch (e) { } const tmp = document.createElement('div'); tmp.innerHTML = exHTML(set); const nw = tmp.firstElementChild; sec.replaceWith(nw); initEx(nw); fillBests(); setQ(nw, 0, true); }
async function fillBests(root = document) {
  for (const el of $$('[data-best]', root)) {
    const id = el.dataset.best, nm = id.match(/^k(\d+)/); if (!nm) continue; const n = +nm[1]; const p = await getDoc('prog-k' + n);
    const b = (p.ex || {})[id]; el.textContent = b != null ? `Best: ${Math.round(b * 100)} %` : '';
  }
}
/* word by word: what differs from the right sentence */
function diffHTML(given, want) {
  const cl = x => x.replace(/[.,!?;:„“"]/g, ''), g = norm(given).split(' ').map(cl), left = g.slice();
  return want.split(' ').map(w => { const i = left.indexOf(cl(w)); if (i >= 0) { left.splice(i, 1); return esc(w); } return `<mark>${esc(w)}</mark>`; }).join(' ');
}
const dot = t => /[.!?…]$/.test(t) ? '' : '.';
function checkItem(li, it, set) {
  let ok = 0, sol = '', given = '', almost = 0;
  if (it.t === 'gap') {
    const ins = $$('input', li); let all = 2;
    ins.forEach((inp, k) => { const r = judge(inp.value, it.a[k]); all = Math.min(all, r); inp.classList.toggle('no', !r); });
    ok = all > 0; almost = all === 1; given = ins.map(x => x.value.trim()).join(' … ');
    const parts = it.q.replace(/\s*\([^()]*\)\s*$/, '').split('___'); sol = parts.map((p, k) => esc(p) + (k < parts.length - 1 ? `<mark>${esc(String(it.a[k]).split('|')[0])}</mark>` : '')).join('');
  } else if (it.t === 'mc' || it.t === 'tf') {
    const c = $('input:checked', li), right = it.t === 'mc' ? it.a : it.a ? 0 : 1, o = it.t === 'tf' ? ['richtig', 'falsch'] : it.o;
    ok = c && +c.value === right; given = c ? o[+c.value] : ''; sol = `<mark>${esc(o[right])}</mark>`;
    $$('.opt', li).forEach(x => x.classList.toggle('right', +$('input', x).value === right));
  } else if (it.t === 'order') {
    const got = $$('.ans .tile', li).map(b => b.textContent).join(' ');
    ok = [it.w, ...(it.alt || [])].some(w => norm(w) === norm(got)); sol = (it.pre ? esc(it.pre) + ' ' : '') + `<mark>${esc(it.w)}</mark>${dot(it.w)}`;
  } else if (it.t === 'dik') {
    const v = $('input', li).value; const r = judge(v, it.s); ok = r > 0 || wordScore(v, it.s) === 1 && words(v).length === words(it.s).length; almost = ok && r < 2; sol = diffHTML(v, it.s);
  } else if (it.t === 'write') {
    const v = $('input', li).value; ok = judge(v, it.a) > 0; sol = `<mark>${esc(String(it.a).split('|')[0])}</mark>`;
  }
  li.classList.toggle('ok', !!ok); li.classList.toggle('bad', !ok);
  const why = !ok && it.why && it.why[given.toLowerCase()], tp = !ok && topicOf(it, set && set.id), here = set && /-g\d+(-x)?$/.test(set.id);
  $('.fb', li).innerHTML = `<b>${ok ? almost ? 'Right, but check capitals and umlauts' : 'Richtig!' : 'Not quite'}</b>${ok && !almost ? '' : `<p class="sol">${sol}</p>`}${why || it.e ? `<p class="why">${esc(why || it.e).replace(/(^|[\s(+>])-(?=[a-zäöü]{1,4}\b)/g, '$1\u2011')}</p>` : ''}${tp && !here ? `<a class="rl" href="${tp.href}">See the rule: ${esc(tp.title)} ${ic('right')}</a>` : ''}`;
  return !!ok;
}

/* ---------------- mistakes come back: 1, 3, then 7 days ---------------- */
const itemKey = it => (it.pre || '') + (it.q || it.w || '') + (it.t === 'mc' ? '|' + it.o.join('/') : '');
function findItem(src, key) {
  const m = /^k(\d+)-/.exec(src), K = m && KAP[+m[1]]; if (!K) return null;
  const sets = [...K.grammar.flatMap(g => [[g.id, g.items], [g.id + '-x', g.more || []]]), [K.test.id, K.test.items], [K.aussprache.id, K.aussprache.items]];
  const l = (sets.find(x => x[0] === src) || [])[1]; return l ? l.find(it => itemKey(it) === key) || null : null;
}
async function noteMistake(src, it, ok, practising) {
  if (!A.uid || !findItem(src, itemKey(it))) return;
  const d = await getDoc('mist'); d.l = d.l || []; const q = itemKey(it), x = d.l.find(x => x.s === src && x.q === q);
  if (!ok) { if (x) { x.d = addDays(ymd(), 1); x.r = 0; } else d.l.push({ s: src, q, d: addDays(ymd(), 1), r: 0 }); if (d.l.length > 200) d.l.shift(); }
  else if (x && practising && x.d <= ymd()) { x.r = (x.r || 0) + 1; if (x.r > 2) d.l.splice(d.l.indexOf(x), 1); else x.d = addDays(ymd(), x.r === 1 ? 3 : 7); }
  else return;
  save('mist'); updateDueBadge();
}
async function dueMistakes() {
  const d = await getDoc('mist'), t = ymd(); if (d.l) d.l = d.l.filter(x => findItem(x.s, x.q));
  return (d.l || []).filter(x => x.d <= t).map(x => ({ x, it: findItem(x.s, x.q) })).filter(x => x.it).map(({ x, it }) => ({ ...it, _src: x.s }));
}
/* questions from grammar the learner has already practised, all topics mixed */
async function mixedItems(n = 10) {
  const pools = [];
  for (const k of Object.keys(KAP)) { const p = await getDoc('prog-k' + k); for (const g of KAP[k].grammar) if ((p.ex || {})[g.id] != null) pools.push(shuffle([...g.items.map(it => ({ ...it, _src: g.id })), ...(g.more || []).map(it => ({ ...it, _src: g.id + '-x' }))])); }
  if (!pools.length) return []; const out = []; for (let i = 0; out.length < n && i < 40; i++) for (const p of shuffle(pools)) { if (out.length >= n) break; if (p[i]) out.push(p[i]); }
  return shuffle(out);
}

/* ---------------- views ---------------- */
const main = () => $('#main');
function chapterLink(n, sec) { return '#k' + n + (sec ? '-' + sec : ''); }
const STEPS = ['woerter', 'grammatik', 'hoeren', 'lesen', 'schreiben', 'sprechen', 'test'];
const stepVal = (pr, k) => k === 'sprechen' ? (pr.parts.sprechen + pr.parts.aussprache) / 2 : pr.parts[k];
const stepMin = (K, k) => { const m = MINS(K); return k === 'sprechen' ? m.sprechen + m.aussprache : m[k]; };
function stepSub(K, k) {
  const r = a => req(a).length;
  const d = { woerter: `${coreOf(K).length} words`, grammatik: `${K.grammar.length} topics`, hoeren: `${r(K.hoeren)} tracks + Diktat`, lesen: `${r(K.lesen)} texts`,
    schreiben: `${r(K.schreiben)} ${r(K.schreiben) > 1 ? 'texts' : 'text'}`, sprechen: 'with your partner + Aussprache', test: `${K.test.items.length} questions` }[k];
  return `${d} · ${stepMin(K, k)} min`;
}
const nextStep = pr => STEPS.find(k => stepVal(pr, k) < 1);
const dayDE = () => new Date().toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' });

async function curChapter(prs) {
  const ns = Object.keys(KAP).map(Number), st = await getDoc('stats'), open = n => prs[n].pct < 1;
  if (st.cur && KAP[st.cur]) { if (open(st.cur)) return st.cur; const nx = ns.find(n => n > st.cur && open(n)); if (nx) return nx; }
  const begun = ns.filter(n => prs[n].pct > 0 && open(n)).sort((a, b) => prs[b].pct - prs[a].pct)[0];
  return begun || ns.find(open) || 1;
}
const STEPIC = { woerter: 'cards', grammatik: 'layers', hoeren: 'head', lesen: 'book', schreiben: 'pen', sprechen: 'mic', test: 'check' };
async function showHome() {
  setNav(''); main().classList.add('wide');
  const set = await getDoc('settings'), day = await dayRec(), sk = await streak();
  const goal = set.goal || 60, due = (await dueCards()).length, mist = (await dueMistakes()).length;
  const prs = {}; for (const n of Object.keys(KAP)) prs[n] = await chProg(+n);
  const cur = await curChapter(prs), pr = prs[cur], K = KAP[cur], ns = nextStep(pr);
  const mins = Math.floor((day.s || 0) / 60), pc = Math.round(pr.pct * 100);
  const hr = new Date().getHours(), greet = hr < 11 ? 'Guten Morgen' : hr < 18 ? 'Hallo' : 'Guten Abend';
  const soon = TOC.filter(([n]) => !KAP[n]);
  const plan = [due ? ['#wiederholen', 'cards', `Review ${due} word${due > 1 ? 's' : ''}`, Math.max(1, Math.round(due / 5)), 'review'] : 0, mist ? ['#fehler', 'target', `Fix ${mist} mistake${mist > 1 ? 's' : ''}`, Math.max(1, Math.round(mist / 3))] : 0].filter(Boolean);
  main().innerHTML = `
  <div class="hello"><div><p class="kick">${esc(dayDE())}</p><h1>${greet}, ${esc(A.name)}</h1></div>
    <a class="today" href="#fortschritt" style="--p:${Math.min(100, Math.round(mins / goal * 100))}" aria-label="${mins} of ${goal} minutes today"><span><b id="todayMin">${mins}</b><small>min</small></span></a></div>
  <div class="cols"><div class="colA">
  <a class="cont" href="${chapterLink(cur, ns || '')}">
    <div class="cart">${artFor(cur)}</div>
    <div class="cbody"><p class="k">Kapitel ${cur}${pc ? ` · ${pc} %` : ''}</p><h2>${esc(K.title)}</h2>
    <div class="rr"><span class="go">${pc ? 'Weiter' : 'Los geht’s'}${ns ? ': ' + LABEL[ns] : ''} ${ic('arrow')}</span>${ns ? `<small>${stepMin(K, ns)} min</small>` : ''}</div></div></a>
  ${plan.length ? `<div class="plan"><p class="kick">First, a quick warm-up</p>${plan.map(([h, i, t, m]) => `<a class="prow" href="${h}"><span class="tile2">${ic(i)}</span><b>${t}</b><small>${m} min</small>${ic('right')}</a>`).join('')}</div>` : ''}
  <p class="streak">${ic('fire')}<span>${sk.n ? `<b>${sk.n} day${sk.n > 1 ? 's' : ''}</b> in a row${sk.todayOk ? '. Today is done.' : '. Study 10 minutes to keep it.'}` : sk.todayOk ? 'Your streak starts today.' : 'Study 10 minutes today to start a streak.'}</span></p>
  </div><div class="colB">
  <div class="h2row"><h2>Kapitel</h2><a href="#fortschritt">Your progress</a></div>
  <div class="list chl">${TOC.filter(([n]) => KAP[n]).map(([n, t]) => { const p = prs[n], pc = Math.round(p.pct * 100);
    return `<a class="lrow${pc >= 100 ? ' done' : ''}${n === cur ? ' cur' : ''}" href="#k${n}"><span class="thumb">${artFor(n)}</span><span class="t"><small>Kapitel ${n}</small><b>${esc(t)}</b>${pc ? `<span class="bar"><i style="width:${pc}%"></i></span>` : ''}</span><span class="pc">${pc >= 100 ? '✓' : pc ? pc + ' %' : fmtH(MINS(KAP[n]).total)}</span></a>`; }).join('')}</div>
  ${soon.length ? `<details class="fold soonbox"><summary>A2.2: ${soon.length} more chapters are coming</summary><p class="note">${soon.map(([n, t]) => `${n} ${esc(t)}`).join(' · ')}</p></details>` : ''}
  </div></div>`;
}

async function showProgress() {
  setNav('fortschritt');
  const st = await getDoc('stats'), set = await getDoc('settings'), day = await dayRec(), sk = await streak();
  const pcts = {}; for (const n of Object.keys(KAP)) pcts[n] = Math.round((await chProg(+n)).pct * 100);
  const totalH = (st.sec || 0) / 3600, target = set.targetH || 150, pace = await pace7();
  const left = Math.max(0, target - totalH), eta = pace > 0.01 ? addDays(ymd(), Math.ceil(left / pace)) : null;
  const prs = {}; for (const n of Object.keys(KAP)) prs[n] = await chProg(+n);
  const next = await curChapter(prs);
  A.myCh = pcts;
  const sk6 = ['woerter', 'grammatik', 'hoeren', 'lesen', 'schreiben', 'sprechen'].map(k => [k, Math.round(Object.values(prs).reduce((a, p) => a + stepVal(p, k), 0) / Object.keys(prs).length * 100)]);
  const xp = st.xp || 0, lv = lvlOf(xp), lp = Math.round((xp - lvlStart(lv)) / (lvlStart(lv + 1) - lvlStart(lv)) * 100);
  let words = 0, tracks = 0, chDone = 0, perfect = 0;
  for (const n of Object.keys(KAP)) { const { s } = await cardPool(+n); words += Object.keys(s.c).length; const p = await getDoc('prog-k' + n); tracks += Object.values(p.bd || {}).filter(Boolean).length; if (pcts[n] >= 100) chDone++; if ((p.ex || {})[KAP[n].test.id] >= 1) perfect++; }
  const BADGES = [['Erste Wörter', '10 words learned', words >= 10, 'cards'], ['Wortschatz 100', '100 words learned', words >= 100, 'cards'], ['Ohrwurm', '5 book tracks listened', tracks >= 5, 'head'], ['Drei Tage', '3-day streak', sk.n >= 3, 'fire'],
    ['Eine Woche', '7-day streak', sk.n >= 7, 'fire'], ['Fleißig', '10 hours studied', totalH >= 10, 'clock'], ['Kapitel geschafft', 'a chapter at 100 %', chDone >= 1, 'flag'], ['Perfekt', '100 % in a chapter test', perfect >= 1, 'check']];
  main().innerHTML = `<div class="sechead"><h1>Progress</h1><p class="sub">Today ${Math.floor((day.s || 0) / 60)} min · ${day.xp || 0} XP</p></div>
  <div class="card"><div class="lvl"><b>Level ${lv}</b><span class="mute">${xp} XP</span></div><div class="bar"><i style="width:${lp}%"></i></div><p class="note" style="margin:0">${lvlStart(lv + 1) - xp} XP to level ${lv + 1}. Every exercise, word and finished step gives XP.</p></div>
  <div class="pills" style="margin-top:10px">
    <div class="pill"><b>${totalH < 1 ? Math.round(totalH * 60) + ' min' : totalH.toFixed(1) + ' h'}</b><small>of ${target} h to A2</small></div>
    <div class="pill"><b>${sk.n}</b><small>day streak (10 min a day)</small></div>
    <div class="pill"><b>${words}</b><small>words learned</small></div>
  </div>
  <p class="note">${pace > 0.01 ? `At your pace (${(pace * 60).toFixed(0)} min a day) you reach A2 around ${fmtDate(eta)}.` : 'Study a few days and your finish date appears here.'} Time only counts while you actively study.</p>
  <h2>Your skills in A2.1</h2><div class="skills">${sk6.map(([k, v]) => `<div class="sk"><span class="tile2">${ic(STEPIC[k])}</span><span>${LABEL[k]}</span><span class="bar"><i style="width:${v}%"></i></span><b>${v} %</b></div>`).join('')}</div>
  <p class="note">The Goethe A2 exam tests Hören, Lesen, Schreiben and Sprechen equally. Keep the four bars close together.</p>
  <h2>Your route</h2>
  <ol class="line">${TOC.map(([n, t]) => KAP[n]
    ? `<li class="${pcts[n] >= 100 ? 'done' : ''}"><a class="stn${pcts[n] >= 100 ? ' fin' : ''} ${n === next ? 'cur' : ''}" href="#k${n}" style="--p:${pcts[n]}" aria-label="Chapter ${n}: ${esc(t)}, ${pcts[n]} percent"><span>${n}</span></a><span class="lbl" lang="de">${esc(t)}</span></li>`
    : `<li><span class="stn off"><span>${n}</span></span><span class="lbl soon" lang="de">${esc(t)}</span></li>`).join('')}</ol>
  <h2>Abzeichen</h2><p class="note">${BADGES.filter(b => b[2]).length} of ${BADGES.length} badges unlocked.</p>
  <div class="bgrid">${BADGES.map(([t, d, ok, i]) => `<div class="bdg ${ok ? 'on' : ''}"><span class="bi">${ic(i)}</span><b>${t}</b><small>${d}</small></div>`).join('')}</div>
  ${isGuest() ? '' : '<h2>Wir zwei</h2><div class="pair" id="board"></div>'}`;
  if (A.mode !== 'cloud') A.board = localBoard(); renderBoard();
}
async function pace7() {
  let s = 0; for (let i = 0; i < 7; i++) s += (await peekDay(addDays(ymd(), -i))).s || 0;
  return s / 3600 / 7;
}
function renderBoard() {
  const el = $('#board'); if (!el) return;
  const me = A.board.find(b => b.id === A.uid), st = A.cache.stats, dc = (A.cache['days-' + ymd().slice(0, 7)] || {}).d || {}; if (me && st) Object.assign(me, { ch: A.myCh || me.ch, xp: st.xp || 0, totalMin: Math.floor((st.sec || 0) / 60), date: ymd(), todayMin: Math.floor(((dc[String(+ymd().slice(8))] || {}).s || 0) / 60) });
  const list = A.board.slice().sort((a, b) => (a.name || '').localeCompare(b.name || ''));
  if (!list.length) { el.innerHTML = '<p class="note">No data yet. As soon as you both study, your progress appears here.</p>'; return; }
  el.innerHTML = list.map(b => {
    const today = b.date === ymd() ? b.todayMin : 0;
    const ch = b.ch && typeof b.ch === 'object' ? b.ch : {};
    return `<div class="mate"><div class="hd"><span class="av">${esc((b.name || '?')[0])}</span><h3>${esc(b.name || 'Someone')}</h3><span class="sk">${+b.streak ? esc(+b.streak) + '-day streak' : ''}</span></div>
      <div class="note">Today ${esc(+today || 0)} min · total ${+b.totalMin < 60 ? esc(+b.totalMin || 0) + ' min' : esc((+b.totalMin / 60).toFixed(1)) + ' h'} · ${esc(+b.xp || 0)} XP</div>
      <div class="chips">${Object.keys(ch).map(n => `<span class="${+ch[n] >= 100 ? 'on' : ''}">K${esc(n)}: ${esc(+ch[n] || 0)} %</span>`).join('')}</div></div>`;
  }).join('');
}
async function updateToday() {
  const m = $('#todayMin'); if (!m) return; const day = await dayRec(); m.textContent = Math.floor((day.s || 0) / 60);
}
function setNav(h) { $$('[data-nav]').forEach(a => a.classList.toggle('on', a.dataset.nav === h)); updateDueBadge(); }
async function updateDueBadge() { const n = (await dueCards()).length + (await dueMistakes()).length; $$('[data-due]').forEach(b => { b.hidden = !n; b.textContent = n; }); }

/* ---- chapter ---- */
let CUR = { n: 0, sec: '' };
async function chapterHome(K) {
  const pr = await chProg(K.n), pc = Math.round(pr.pct * 100), cur = nextStep(pr);
  const left = STEPS.reduce((a, k) => a + stepMin(K, k) * (1 - Math.min(1, stepVal(pr, k))), 0);
  return `<a class="back" href="#">${ic('back')} Start</a>
  <div class="cols"><div class="colA"><div class="chero">${artFor(K.n)}</div>
  <p class="kick">Kapitel ${K.n} · ${K.n <= 6 ? 'A2.1' : 'A2.2'}</p><h1>${esc(K.title)}</h1>
  <div class="bar"><i style="width:${pc}%"></i></div><p class="note" id="pct">${pc} % · ${pc >= 100 ? 'finished' : 'about ' + fmtH(left) + ' left'}</p>
  <div class="links"><a class="chip" href="${chapterLink(K.n, 'ueberblick')}">About</a><a class="chip" href="${chapterLink(K.n, 'notizen')}">${ic('note')} Notes</a><a class="chip" href="${chapterLink(K.n, 'buch')}">${ic('head')} Book audio</a></div></div>
  <div class="colB"><div class="steps">${STEPS.map(k => { const v = stepVal(pr, k), done = v >= 1;
    return `<a class="srow${done ? ' done' : ''}${k === cur ? ' cur' : ''}" href="${chapterLink(K.n, k)}"><span class="tile2">${ic(done ? 'tick' : STEPIC[k])}</span><span class="t"><b>${LABEL[k]}</b><small>${stepSub(K, k)}${!done && v > 0 ? ' · ' + Math.round(v * 100) + ' %' : ''}</small></span>${ic('right')}</a>`; }).join('')}</div></div></div>`;
}
async function showChapter(n, sec, sub) {
  const K = KAP[n]; CUR = { n, sec }; setNav('');
  main().classList.toggle('wide', !sec || sec === 'lesen' || (sec === 'grammatik' && !!sub));
  const p = await getDoc('prog-k' + n); if (sec && p.last !== sec) { p.last = sec; save('prog-k' + n, 5000); }
  if (sec) { const st = await getDoc('stats'); if (st.cur !== n) { st.cur = n; save('stats', 5000); } }
  if (!sec) { main().innerHTML = await chapterHome(K); return; }
  const tabSec = sec === 'aussprache' ? 'sprechen' : sec === 'buch' ? 'hoeren' : sec;
  const at = STEPS.indexOf(tabSec);
  let nx = at >= 0 && at < STEPS.length - 1 ? { href: chapterLink(n, STEPS[at + 1]), label: 'Next: ' + LABEL[STEPS[at + 1]] } : { href: '#k' + n, label: 'Back to Kapitel ' + n };
  main().innerHTML = `<div id="sec" class="s-${tabSec}"></div><div class="nextbar"><a class="btn full" id="nextbtn" href="${nx.href}">${esc(nx.label)} ${ic('arrow')}</a></div>`;
  const r = await (VIEWS[tabSec] || VIEWS.ueberblick)(K, $('#sec'), sub);
  if (r && r.href) { const b = $('#nextbtn'); b.href = r.href; b.innerHTML = `<span>${esc(r.label)}${r.sub ? `<small>${esc(r.sub)}</small>` : ''}</span> ` + ic('arrow'); }
  restoreDrafts($('#sec')); fillBests();
  if (sec === 'buch') { const d = $('#buchd'); if (d) d.open = true; }
}
async function celebrate(n, pr) {
  const p = await getDoc('prog-k' + n); p.stx = p.stx || {}; let changed = 0;
  for (const k of PARTS.filter(k => pr.parts[k] >= 1)) if (!p.stx[k]) { p.stx[k] = 1; changed = 1; addXP(20); toast(`${LABEL[k]} geschafft! +20 XP`); confetti(30); }
  if (pr.pct >= 1 && !p.fin) { p.fin = ymd(); changed = 1; addXP(100); setTimeout(() => finishModal(n), 900); }
  if (changed) save('prog-k' + n);
}
function finishModal(n) {
  const K = KAP[n], nx = KAP[n + 1]; confetti(140);
  const d = document.createElement('div'); d.className = 'finmodal'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Chapter finished');
  d.innerHTML = `<div class="fincard"><div class="stamp"><span>Kapitel</span><b>${pad(n)}</b><span>geschafft</span></div>
    <h2>Kapitel ${n} geschafft!</h2><p>${esc(K.title)} is done. You get <b>+100 XP</b> and a stamp on your route.</p>
    <p class="note">Keep reviewing the words for a few days, and tick the "After this chapter you can" list honestly.</p>
    <div class="row">${nx ? `<a class="btn teal" href="#k${n + 1}" data-act="finclose">Start Kapitel ${n + 1} ${ic('arrow')}</a>` : ''}<button class="btn ghost" data-act="finclose">Close</button></div></div>`;
  document.body.appendChild(d);
}
async function refreshTabs() {
  if (!CUR.n) return; const pr = await chProg(CUR.n); celebrate(CUR.n, pr);
}
const VCH = 'Learn German';
async function watchHTML(K, g, lead = 'Watch this first', chan = VCH) {
  const p = await getDoc('prog-k' + K.n), seen = (p.vw || {})[g.id];
  return `<div class="watch${seen ? ' seen' : ''}"><button class="vthumb" data-act="vplay" data-id="${esc(g.vid.id)}" data-g="${esc(g.id)}" aria-label="Play video: ${esc(g.vid.t)}" style="background-image:url('https://i.ytimg.com/vi/${esc(g.vid.id)}/hqdefault.jpg')"><span class="pbtn">${ic('play')}</span><span class="vdur">${g.vid.min} min</span></button>
    <div class="wmeta"><b>${seen ? 'Watched ✓' : esc(lead)}</b><small>${esc(g.vid.t)} · ${esc(chan)} on YouTube</small></div></div>`;
}
const REC = !!(navigator.mediaDevices && window.MediaRecorder);
const blockStart = (x, list) => x.opt && x === optOf(list)[0] ? optHead() : '';

/* typical A2 mistakes the page can find on its own; quiet when unsure */
const SUBJ = '(ich|du|er|sie|es|wir|ihr|man)', FIN = '(habe|hast|hat|haben|bin|bist|ist|sind|war|waren|hatte|hatten|muss|musst|müssen|kann|kannst|können|möchte|möchten|will|wollte|musste|konnte|gehe|gehen|komme|kommt|arbeite|arbeitet|lerne|wohne|mag|spreche|trinke|esse)';
const HINTS = [
  [t => { const m = [...t.matchAll(/([A-Za-zÄÖÜäöüß]+) (weil|dass|wenn|ob) /g)].find(m => !/^(und|oder|aber|auch|immer|nur|als|besonders|vor|außer|so)$/i.test(m[1])); return m && m[0].trim(); }, 'Put a comma before weil, dass, wenn and ob.'],
  [new RegExp(`(?:^|[.!?\\n]\\s*)Wenn [^.,!?\\n]+, ${SUBJ} [a-zäöüß]+`), 'After a Wenn-clause the verb comes first: Wenn ich Zeit habe, komme ich.'],
  [t => { const m = new RegExp(`\\b(weil|dass|wenn|ob) ${SUBJ} ${FIN} (?!und |oder |aber )[^.,!?\\n]+`).exec(t); return m && !/ (muss|musst|müssen|musste|mussten|kann|kannst|können|konnte|konnten|will|willst|wollen|wollte|wollten|möchte|möchtest|möchten|soll|sollen|sollte|darf|dürfen|durfte|wird|werden)$/.test(m[0].trim()) ? m[0] : null; }, 'In a weil / dass / wenn / ob clause the verb goes to the end: …, weil ich keine Zeit habe.'],
  [new RegExp(`\\b(glaube|denke|finde|hoffe|weiß|sagt|meine|schade|wichtig|toll|schön), das ${SUBJ.replace('(', '(die|der|')} `, 'i'), 'After a comma like this you need dass with ss: Ich glaube, dass …'],
  [/\b([Mm]it|[Bb]ei|[Vv]on|[Aa]us|[Zz]u) (das|die|meine|deine|seine|ihre|unsere|eine|mein|dein|sein|unser) [A-ZÄÖÜa-zäöü]+/, 'mit, bei, von, aus and zu take the Dativ: mit dem Bus, mit meiner Freundin, mit den Kollegen.'],
  [/\b([Oo]hne|[Ff]ür|[Dd]urch) (dem|einem|einer|meinem|meiner|deinem|deiner|seinem|seiner|ihrem|ihrer) [A-ZÄÖÜa-zäöü]+/, 'ohne, für and durch take the Akkusativ: ohne meinen Laptop, für meine Familie.'],
  [/\b(habe|hast|hat|haben|habt)\b[^.,!?\n]*\b(gegangen|gekommen|geblieben|geworden|gewesen|aufgestanden|angekommen|gereist|eingeschlafen)\b/, 'Movement and change take sein in the Perfekt: ich bin gefahren, ich bin aufgestanden.'],
  [t => { const m = /\b(habe|hast|hat|haben|habt)\b([^.,!?\n]*)\b(gefahren|geflogen)\b/.exec(t); return m && !/\b(ein|eine|einen|den|das|die|(mein|dein|sein|ihr|unser)\w*) /.test(m[2]) ? m[0] : null; }, 'Going somewhere takes sein in the Perfekt: ich bin gefahren.'],
  [new RegExp(`(?:^|[.!?\\n]\\s*)(Dann|Danach|Heute|Morgen|Gestern|Jetzt|Leider|Zuerst|Manchmal|Deshalb|Trotzdem|Vielleicht|(Am|Im) [A-ZÄÖÜ][a-zäöüß]+|Jede[ns]? [A-ZÄÖÜ][a-zäöüß]+|Um [a-z0-9]+ Uhr) ${SUBJ} [a-zäöüß]+`), 'The verb is always in second place: Am Samstag habe ich Zeit. Dann gehe ich …'],
  [/\b(denke|glaube|hoffe) das (ist|sind|ich|du|er|sie|es|wir|man|die|der)\b/, 'Comma, then dass with ss, and the verb at the end: Ich denke, dass das gut ist.'],
  [/\b(ist|sind|war|waren) (viel )?(gut|billig|schnell|groß|alt|teuer|klein|schön|wichtig|praktisch) als\b/, 'Before als you need the comparative: besser als, billiger als.'],
  [/\b(warte|wartest|wartet|warten|freue mich|freuen uns) auf (dem|der|einem|einer|meinem|meiner)\b/, 'warten auf and sich freuen auf take the Akkusativ: Ich warte auf den Bus.'],
  [/\b[Ii]ch (interessiere|ärgere|wundere|bewerbe) (für|über|um)\b/, 'This verb needs mich: Ich interessiere mich für …'],
  [/\bmehr (gut|billig|schnell|groß|alt|teuer|schön|klein|wichtig|interessant|gern)\b/, 'German has no „mehr gut“. Add -er: besser, billiger, schneller.'],
  [/\b(besser|größer|schneller|billiger|teurer|älter|jünger|mehr|lieber|kleiner|schöner|wichtiger|praktischer) wie\b/, 'After a comparative use als: besser als …'],
  [/\b(gratuliere|danke|helfe|antworte|gefällt|schmeckt|gehört) (dich|mich|ihn)\b/, 'This verb takes the Dativ: Ich danke dir. Es gefällt mir.'],
  [/\bfreue (?!mich)(auf|über|sehr)\b/, 'sich freuen needs mich: Ich freue mich auf …'],
  [/(?:^|\n)(?:Liebe|Lieber|Hallo|Sehr geehrte)[^\n]*,\s*\n+\s*(Ich|Vielen|Danke|Wir|Es|Leider|Heute|Am|Das|Mein|Meine)\b/, 'After the greeting and a comma, go on with a small letter: Liebe Lena, vielen Dank …'],
  [/(Grüße|Grüßen|Gruß),/, 'No comma after Viele Grüße or Mit freundlichen Grüßen.'],
  [t => { const m = /[a-zäöüß]{3,}[.!?] ([a-zäöü]+)/.exec(t); return m && m[0]; }, 'Start a new sentence with a capital letter.'],
  [t => { if (!/Sehr geehrte|Mit freundlichen Grüßen/.test(t)) return null; const m = /\b(du|dir|dich|dein|deine|deinen|deiner)\b/.exec(t); return m && m[0]; }, 'A formal mail uses Sie, Ihnen and Ihr, not du.'],
  [t => /^Hallo\b/.test(t.trim()) && /Mit freundlichen Grüßen/.test(t) ? 'Hallo … Mit freundlichen Grüßen' : null, 'Formal closing with a casual greeting. Use Sehr geehrte Frau … or Viele Grüße.']
];
const findHints = t => HINTS.map(([f, msg]) => { const m = typeof f === 'function' ? f(t) : (f.exec(t) || [])[0]; return m ? [m.replace(/^[^A-Za-zÄÖÜäöü]+/, '').trim(), msg] : null; }).filter(Boolean);
window.A2_findHints = findHints;

const VIEWS = {
  async ueberblick(K, el) {
    const p = await getDoc('prog-k' + K.n), can = p.can || {};
    el.innerHTML = secHead('ueberblick', K) + `<div class="chart">${artFor(K.n)}</div>
    <p class="lead">${T(K.intro)}</p>
    <h2>After this chapter you can</h2><p class="note">Tick what you can already do confidently.</p>
    <div class="can">${K.goals.map((g, i) => `<label><input type="checkbox" data-act="can" data-i="${i}" ${can[i] ? 'checked' : ''}><span>${esc(g[0])}<br><small class="note">${esc(g[1])}</small></span></label>`).join('')}</div>
    <h2>${T(K.culture.title)}</h2><div class="culture">${K.culture.html}</div>${(window.EN_CULTURE || {})[K.n] ? `<details class="fold tr"><summary>English translation</summary>${window.EN_CULTURE[K.n]}</details>` : ''}`;
    return { href: '#k' + K.n, label: 'Back to Kapitel ' + K.n };
  },

  async woerter(K, el) {
    const { s } = await cardPool(K.n); const t = ymd(); const seg = A.vseg === 'extra' ? 'extra' : 'core';
    const core = coreOf(K), extra = K.vocab.filter(v => !isCore(K, v));
    const learnedC = core.filter(v => s.c[v.id]).length;
    const due = K.vocab.filter(v => s.c[v.id] && s.c[v.id].d <= t).length;
    const set = await getDoc('settings'), day = await dayRec();
    const arr = seg === 'extra' ? extra : core, fresh = arr.filter(v => !s.c[v.id]).length;
    const batch = Math.min(fresh, Math.max(5, (set.newPer || 15) - (day.n || 0)));
    el.innerHTML = secHead('woerter', K) + `
    <div class="bar"><i style="width:${Math.round(learnedC / core.length * 100)}%"></i></div><p class="note">${learnedC} of ${core.length} core words learned${due ? ` · ${due} to review` : ''}</p>
    ${extra.length ? `<div class="seg" role="tablist"><button data-act="vseg" data-v="core" class="${seg === 'core' ? 'on' : ''}">Core ${core.length}</button><button data-act="vseg" data-v="extra" class="${seg === 'extra' ? 'on' : ''}">Extra ${extra.length}</button></div>` : ''}
    <button class="btn full" data-act="learn" ${fresh ? '' : 'disabled'}>${fresh ? `Learn ${batch} new words` : seg === 'core' ? 'All core words started' : 'All extra words started'}</button>
    <div class="chips"><a class="chip" href="#wiederholen">${ic('cards')} Review${due ? ' · ' + due : ''}</a><button class="chip" data-act="artikel">der, die, das</button><button class="chip" data-act="forms">Plural and Perfekt</button></div>
    ${seg === 'extra' ? '<p class="note">Optional words. Many are A1 words you may already know.</p>' : ''}
    <input class="vsearch" id="vsearch" type="search" placeholder="Search German or English" aria-label="Search words">
    <div class="vlist" id="vlist">${K.vocab.map(v => vItem(v, s.c[v.id], false, isCore(K, v) ? '' : 'xw')).join('')}</div>
    <p class="note legend"><span class="art-der">der</span> blue · <span class="art-die">die</span> pink · <span class="art-das">das</span> green · tap a word for an example</p>`;
    const filt = () => { const q = fold($('#vsearch').value.trim()); $$('.vi', el).forEach(x => { x.hidden = q ? !fold(x.dataset.k).includes(q) : x.classList.contains('xw') !== (seg === 'extra'); }); };
    $('#vsearch').addEventListener('input', filt); filt();
  },

  async grammatik(K, el, sub) {
    const i = sub ? +sub - 1 : -1, g = K.grammar[i];
    if (!g) {
      el.innerHTML = secHead('grammatik', K) + `<div class="list">${K.grammar.map((g, i) => `<a class="lrow" href="#k${K.n}-grammatik/${i + 1}"><span class="num">${i + 1}</span><span class="t"><b>${esc(g.title)}</b><small>${g.vid ? `${g.vid.min} min video · ` : ''}${g.items.length} questions<span class="best" data-best="${esc(g.id)}"></span></small></span>${ic('right')}</a>`).join('')}</div>`;
      return { href: `#k${K.n}-grammatik/1`, label: 'Start with topic 1' };
    }
    const tmp = document.createElement('div'); tmp.innerHTML = g.html; const tabs = $$('table', tmp).map(t => t.outerHTML).join('');
    el.innerHTML = `<a class="back" href="#k${K.n}-grammatik">${ic('back')} Grammatik · ${i + 1} of ${K.grammar.length}</a>
    <h1>${esc(g.title)}</h1><div class="two"><div>
    ${g.vid ? await watchHTML(K, g) : ''}
    ${g.easy ? `<p class="kick" style="margin-top:22px">${g.vid ? 'Then, simply put' : 'Simply put'}</p><p class="simple" style="margin-top:0">${g.easy}</p>` : ''}
    ${tabs ? `<div class="gram gt">${tabs}</div>` : ''}
    <div class="chips"><button class="chip" data-act="tog" data-t="rule">Full rule</button>${g.a1 ? '<button class="chip" data-act="tog" data-t="a1">A1 refresher</button>' : ''}${g.vids ? `<button class="chip" data-act="tog" data-t="vid">${ic('play')} ${g.vid ? 'More videos' : 'Video'}</button>` : ''}</div>
    <div class="tog" data-tog="rule" hidden><div class="gram">${g.html}</div></div>
    ${g.a1 ? `<div class="tog" data-tog="a1" hidden><p class="kick">A1 Wiederholung: ${esc(g.a1t)}</p><div class="gram">${g.a1}</div></div>` : ''}
    ${g.vids ? `<div class="tog" data-tog="vid" hidden><div class="vids">${g.vids.map(v => `<a class="vid" href="https://www.youtube.com/watch?v=${esc(v.id)}" target="_blank" rel="noopener"><span class="yt">▶</span><span><b>${esc(v.t)}</b><small>${esc(v.c)} · YouTube</small></span></a>`).join('')}<a class="vid more" href="https://www.youtube.com/results?search_query=${encodeURIComponent(g.title + ' Deutsch A2')}" target="_blank" rel="noopener"><span class="yt">⌕</span><span><b>More videos on this topic</b><small>YouTube search</small></span></a></div></div>` : ''}
    </div><div class="stick">${exHTML({ id: g.id, title: 'Übung', instr: g.instr, items: g.items })}
    ${g.more && g.more.length ? `<details class="more"><summary><span class="optb">Extra</span> Mehr Übung · ${g.more.length} more</summary>${exHTML({ id: g.id + '-x', title: '', instr: g.instr, items: g.more })}</details>` : ''}</div></div>`;
    return i < K.grammar.length - 1 ? { href: `#k${K.n}-grammatik/${i + 2}`, label: 'Next topic', sub: K.grammar[i + 1].title } : { href: chapterLink(K.n, 'hoeren'), label: 'Next: Hören' };
  },

  async hoeren(K, el) {
    const BK = { KB: 'Kursbuch', AB: 'Arbeitsbuch' };
    const src = async h => h.buch ? `<div class="trk"><span class="bico">${ic('head')}</span><span class="t"><b>${BK[h.buch.b] || h.buch.b} · Track ${esc(h.buch.t)}</b><small>${esc(h.buch.note || '')}</small></span></div>
        <p class="note">Play this track from your book audio (CD or the free Klett MP3s). Round 1: who is talking, about what? Round 2: answer the questions.</p>`
      : h.yt ? await watchHTML(K, { id: h.id, vid: h.yt }, 'Watch, then answer', h.yt.c || 'DW Deutsch lernen')
      : h.lines ? `<div class="script dlg">${h.lines.map(l => `<p><b>${esc(l.s)}:</b> ${T(l.t)}</p>`).join('')}</div>` : '';
    const one = async h => `${blockStart(h, K.hoeren)}<div class="block"><h2>${T(h.title)}</h2><p class="sit">${T(h.sit)}</p>${await src(h)}
      ${exHTML({ id: h.id, title: '', instr: h.instr || 'Richtig oder falsch? Oder wähle die richtige Antwort.', items: h.items, quiet: true })}</div>`;
    const all = async list => (await Promise.all(list.map(one))).join('');
    el.innerHTML = secHead('hoeren', K) + `<details class="buchd" id="buchd"><summary><span class="bico">${ic('head')}</span><span class="t"><b>Buch-Audio: all tracks</b><small id="buchsum">Tracks from your Netzwerk book audio</small></span></summary><div id="buch"></div></details>` +
      await all(req(K.hoeren)) +
      `<div class="block"><h2>Diktat</h2><p class="sit">Listen and write the sentence. Punctuation doesn't matter, words and umlauts do. (Computer voice: only used here, for single sentences.)</p>${exHTML({ id: K.diktat.id, title: '', items: K.diktat.s.map(s => ({ t: 'dik', s })) })}</div>` +
      (K.dw && K.dw.length ? `<div class="block"><h2>Echte Stimmen: Nicos Weg</h2><p class="sit">Extra, free: short DW episodes with real actors, about 2 minutes each. Watch once without subtitles, then once with German subtitles (CC button). DW also has free exercises and the transcript.</p>` +
        (await Promise.all(K.dw.map(async (d, i) => `${await watchHTML(K, { id: 'k' + K.n + '-dw' + i, vid: { id: d.id, t: d.t, min: 2 } }, 'Watch', 'DW Deutsch lernen')}<p class="dwl"><a href="${esc(d.l)}" target="_blank" rel="noopener">DW exercises and transcript for this episode ${ic('right')}</a></p>`))).join('') + '</div>' : '') +
      await all(optOf(K.hoeren));
    await VIEWS.buch(K);
  },

  async buch(K) {
    const box = $('#buch'); if (!box) return; const p = await getDoc('prog-k' + K.n); p.ba = p.ba || []; p.bd = p.bd || {};
    const list = [...(K.buch || []).map((x, i) => ({ ...x, id: 'k' + K.n + '-b' + i, fixed: 1 })), ...p.ba];
    const done = list.filter(x => p.bd[x.id]).length;
    const sm = $('#buchsum'); if (sm) sm.textContent = list.length ? `${done} of ${list.length} tracks · +15 XP each` : 'Add the tracks from your book';
    box.innerHTML = `<div class="buch"><p>Real voices from your Kursbuch (KB) and Arbeitsbuch (AB). Tick each track after listening. Not counted in the chapter time (about 25 min).</p>
      <p class="note">No CD player? Klett gives book owners all tracks as free MP3s: <a href="https://www.klett-sprachen.de/netzwerk/r-1/187#reiter=mediathek&niveau=A2" target="_blank" rel="noopener">Klett downloads</a> → "Audios zum Kursbuch" / "Audios zum Arbeitsbuch", with the code on page 2 of your book.</p>
      ${list.length ? ['KB', 'AB'].filter(bk => list.some(x => x.b === bk)).map(bk => `<p class="bgrp">${bk === 'KB' ? 'Kursbuch' : 'Arbeitsbuch'} · ${list.filter(x => x.b === bk && p.bd[x.id]).length} of ${list.filter(x => x.b === bk).length}</p><ul class="blist">${list.filter(x => x.b === bk).map(x => `<li class="${p.bd[x.id] ? 'done' : ''}"><label><input type="checkbox" data-act="bdone" data-id="${esc(x.id)}" ${p.bd[x.id] ? 'checked' : ''}><span class="bk">${esc(x.b)}</span><span class="bt"><b>Track ${esc(x.t)}</b>${x.note ? `<small>${esc(x.note)}</small>` : ''}</span></label>${x.fixed ? '' : `<button class="bx" data-act="bdel" data-id="${esc(x.id)}" aria-label="Remove">×</button>`}</li>`).join('')}</ul>`).join('') + (K.buch ? '<p class="note">Track numbers come from Klett\'s official transcript list for Netzwerk A2. If your CD counts differently, add your own below.</p>' : '')
        : `<p class="empty">No tracks yet. Add the tracks of Kapitel ${K.n} from your books: look for the headphone icon next to the exercises.</p>`}
      <form class="badd" id="badd"><select id="bb" aria-label="Book"><option value="KB">Kursbuch</option><option value="AB">Arbeitsbuch</option></select><input id="bt" placeholder="Track, e.g. 1.5" aria-label="Track" required><input id="bn" placeholder="Page / exercise" aria-label="Page or exercise"><button class="btn sm">Add</button></form>
      <details><summary>How to listen (3 rounds)</summary><ol class="how"><li><b>Book closed:</b> what is it about? Who is talking, where?</li><li><b>Read the task,</b> listen again and answer it in the book.</li><li><b>Read along</b> with the transcript, then pause and repeat sentences out loud.</li></ol></details></div>`;
    $('#badd').addEventListener('submit', e => { e.preventDefault(); const t = $('#bt').value.trim(); if (!t) return; p.ba.push({ id: 'k' + K.n + '-u' + Date.now().toString(36), b: $('#bb').value, t, note: $('#bn').value.trim() }); save('prog-k' + K.n); VIEWS.buch(K); });
  },

  async lesen(K, el) {
    el.innerHTML = secHead('lesen', K) + [...req(K.lesen), ...optOf(K.lesen)].map(x => { const paras = x.text.split('\n\n'), en = window.EN || {};
      return `${blockStart(x, K.lesen)}<div class="block"><h2>${T(x.title)}</h2><div class="two"><div><div class="text"><div class="meta">${T(x.kind)}</div>${paras.map(p => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`).join('')}</div>
      ${x.gloss ? `<details class="fold"><summary>Word help</summary><p class="gloss">${x.gloss.map(g => `<b>${esc(g[0])}</b> = ${esc(g[1])}`).join(' · ')}</p></details>` : ''}
      ${paras.some(p => en[p]) ? `<details class="fold tr"><summary>English translation (only after reading)</summary>${paras.map(p => `<p>${esc(en[p] || '').replace(/\n/g, '<br>')}</p>`).join('')}</details>` : ''}
      </div><div class="stick">${exHTML({ id: x.id, title: '', instr: x.instr, items: x.items, quiet: true })}</div></div></div>`; }).join('');
  },

  async schreiben(K, el) {
    const w = await getDoc('write-k' + K.n), p = await getDoc('prog-k' + K.n); w.t = w.t || {};
    el.innerHTML = secHead('schreiben', K) + [...req(K.schreiben), ...optOf(K.schreiben)].map(x => `${blockStart(x, K.schreiben)}<div class="block"><h2>${T(x.title)}</h2>
      <p class="task">${T(x.task)}</p><ul class="points">${x.points.map(pt => `<li>${T(pt)}</li>`).join('')}</ul>
      <textarea data-w="${esc(x.id)}" aria-label="Your text" placeholder="Write here (at least ${x.min} words)…">${esc(w.t[x.id] || '')}</textarea>
      ${x.chk ? `<p class="kick wk">In your text</p><ul class="wchk" data-chk="${esc(x.id)}">${x.chk.map(c => `<li>${esc(c[3])}</li>`).join('')}</ul>` : ''}
      <div class="whint" data-hint="${esc(x.id)}" role="status"></div>
      <div class="wrow"><span class="note" data-wc="${esc(x.id)}"></span>${(p.w || {})[x.id] ? '<span class="donebadge">done</span>' : ''}<button class="btn ghost sm" data-act="wcopy" data-id="${esc(x.id)}">Copy for correction</button><button class="btn sm" data-act="wdone" data-id="${esc(x.id)}">Done</button></div>
      <details class="fold"><summary>Useful phrases</summary><p class="note">Tap one to insert it.</p><div class="chipz">${x.phrases.map(f => `<button data-act="ins" data-id="${esc(x.id)}" data-t="${esc(f)}">${T(f)}</button>`).join('')}</div></details>
      <details class="fold"><summary>Model text</summary><div class="script">${x.model.split('\n').map(l => `<p>${T(l)}</p>`).join('')}</div></details>
      <details class="fold"><summary>How to get it corrected</summary><p class="note">The ticks only show that you covered the task, and the hints find typical mistakes, not all of them. "Copy for correction" copies the task and your text: paste it into Claude or ChatGPT to get every mistake explained.</p></details></div>`).join('');
    $$('textarea[data-w]', el).forEach(ta => { const upd = () => { const n = ta.value.trim().split(/\s+/).filter(Boolean).length; const x = K.schreiben.find(x => x.id === ta.dataset.w); $(`[data-wc="${ta.dataset.w}"]`, el).textContent = `${n} / ${x ? x.min : ''} words`;
        const ul = $(`[data-chk="${ta.dataset.w}"]`, el);
        if (x && x.chk && ul) x.chk.forEach((c, i) => { const f = c[1].includes('g') ? c[1] : c[1] + 'g'; const hits = (ta.value.match(new RegExp(c[0], f)) || []).length; ul.children[i].classList.toggle('ok', hits >= c[2]); });
        const hs = findHints(ta.value.replace(/\S*$/, m => document.activeElement === ta ? '' : m)), hb = $(`[data-hint="${ta.dataset.w}"]`, el); hb.innerHTML = hs.map(([m, msg]) => `<p>${ic('bulb')}<span><q>${esc(m.length > 60 ? m.slice(0, 58) + '…' : m)}</q>${esc(msg)}</span></p>`).join(''); }; upd(); ta.addEventListener('blur', upd);
      ta.addEventListener('input', () => { upd(); w.t[ta.dataset.w] = ta.value; save('write-k' + K.n, 1500); }); });
  },

  async sprechen(K, el) {
    const p = await getDoc('prog-k' + K.n); const done = p.s || {};
    el.innerHTML = secHead('sprechen', K) + [...req(K.sprechen), ...optOf(K.sprechen)].map(x => {
      let body = '';
      if (x.t === 'shadow') body = `<p class="sit">Listen and repeat each sentence straight away.${SR ? ' Tap Mic to check if your browser understands you.' : ''}</p><ol class="shadow">${x.lines.map(l => `<li>${sayBtn(l)}<span>${T(l)}</span>${SR ? `<button class="btn sm ghost mic" data-act="mic" data-t="${esc(l)}">Mic</button><span class="note" data-res></span>` : ''}${!SR && REC ? `<button class="btn sm ghost" data-act="rec" data-max="12">Record</button><span class="recout"></span>` : ''}</li>`).join('')}</ol>`;
      if (x.t === 'role') body = `<p class="sit">${T(x.sit)}</p><div class="roles"><div class="role"><h4>A: ${T(x.a.who)}</h4><ul>${x.a.tasks.map(t => `<li>${T(t)}</li>`).join('')}</ul></div><div class="role"><h4>B: ${T(x.b.who)}</h4><ul>${x.b.tasks.map(t => `<li>${T(t)}</li>`).join('')}</ul></div></div>
        <details class="fold"><summary>Useful phrases</summary><div class="chipz">${x.phrases.map(f => `<button data-act="say" data-t="${esc(f)}">${T(f)}</button>`).join('')}</div></details>
        <button class="btn teal" data-act="solo" data-x="${esc(x.id)}">${ic('mic')} Practise alone</button>
        <details class="fold"><summary>Example dialogue</summary><div class="row" style="margin-bottom:8px"><button class="btn sm" data-act="playx" data-x="${esc(x.id)}">${ic('play')} Play</button></div><div class="script">${x.model.map(l => `<p><b>${esc(l.s)}:</b> ${T(l.t)}</p>`).join('')}</div></details>`;
      if (x.t === 'cards') body = `<p class="sit">${T(x.sit)}</p><div class="kcard" id="kc-${esc(x.id)}"><span class="th">${T(x.theme)}</span><span class="wd">?</span></div><button class="btn teal" data-act="draw" data-x="${esc(x.id)}">Draw a card</button>
        <details class="fold"><summary>Example questions and answers</summary><div class="script">${x.model.map(q => `<p><b>${T(q[0])}</b><br>${T(q[1])}</p>`).join('')}</div></details>`;
      if (x.t === 'talk') body = `<p class="sit">${T(x.sit)}</p><ul class="points">${x.points.map(t => `<li>${T(t)}</li>`).join('')}</ul>${REC ? `<div class="recrow"><button class="btn teal" data-act="rec" data-max="90">${ic('mic')} Record 90 seconds</button><span class="recout"></span></div>` : '<p class="note">Speak for 1 to 2 minutes.</p>'}
        <details class="fold"><summary>Example</summary><div class="row" style="margin-bottom:8px"><button class="btn sm" data-act="playx" data-x="${esc(x.id)}">${ic('play')} Play</button></div><div class="script"><p>${T(x.model)}</p></div></details>`;
      return `${x.opt && x === optOf(K.sprechen)[0] ? '<div id="auss"></div>' + optHead() : ''}<div class="block"><h2>${T(x.title)}</h2>${body}<div class="row" style="margin-top:14px"><button class="btn${done[x.id] ? ' ghost' : ''}" data-act="sdone" data-id="${esc(x.id)}">${done[x.id] ? 'Done again' : 'Mark as done'}</button>${done[x.id] ? '<span class="donebadge">done</span>' : ''}</div></div>`;
    }).join('') + (optOf(K.sprechen).length ? '' : '<div id="auss"></div>');
    await VIEWS.aussprache(K, $('#auss'));
  },

  async aussprache(K, el) {
    const X = K.aussprache;
    el.innerHTML = `<div class="block"><p class="kick">Aussprache</p><h2 style="margin-top:0">${T(X.title)}</h2><div class="gram">${X.html}</div>
      <div class="agrid">${X.groups.map(g => `<div class="card"><h3>${esc(g.label)}</h3><button class="btn sm ghost" data-act="sayall" data-t="${esc(g.words.join('. '))}" style="margin:4px 0 8px;background:var(--bg)">Play all</button>${g.words.map(w => `<div class="aw">${sayW(w)}<span>${esc(w)}</span></div>`).join('')}</div>`).join('')}</div>
      ${X.tongue ? `<h3 style="margin-top:20px">Zungenbrecher</h3><div class="row" style="flex-wrap:nowrap">${sayBtn(X.tongue)}<b>${T(X.tongue)}</b></div>` : ''}
      ${exHTML({ id: X.id, title: 'Übung', instr: X.instr, items: X.items })}</div>`;
  },

  async notizen(K, el) {
    const nt = await getDoc('notes-k' + K.n), { s } = await cardPool(K.n);
    el.innerHTML = `<div class="noprint">${secHead('notizen', K)}</div>` + sheetHTML(K) + `<div class="noprint"><h2>Meine Notizen</h2><p class="note">Everything you learn in class or here. Saved automatically.</p>
      <textarea id="notes" style="min-height:300px" aria-label="Notes">${esc(nt.text || '')}</textarea>
      <h2>Meine Wörter</h2><p class="note">Your own words go into your review.</p>
      <form id="addw" class="settings" style="margin-top:0;gap:8px"><input id="nwde" placeholder="German, e.g. der Kochlöffel" required aria-label="German">
      <input id="nwen" placeholder="English, e.g. wooden spoon" required aria-label="English"><button class="btn">Add word</button></form>
      <div class="vlist" style="margin-top:12px" id="mywords">${s.custom.map(v => vItem(v, s.c[v.id], true)).join('') || '<p class="note">No words of your own yet.</p>'}</div></div>`;
    $('#notes').addEventListener('input', e => { nt.text = e.target.value; nt.at = Date.now(); save('notes-k' + K.n, 1500); });
    $('#addw').addEventListener('submit', e => { e.preventDefault(); const de = $('#nwde').value.trim(), en = $('#nwen').value.trim(); if (!de || !en) return;
      const v = { id: 'k' + K.n + '-u' + Date.now().toString(36), de, en, g: 'Meine Wörter' }; s.custom.push(v); s.c[v.id] = schedule(null, 2); s.c[v.id].d = ymd(); save('srs-k' + K.n);
      toast('Saved. It is in your review from today.'); VIEWS.notizen(K, el); });
    return { href: '#k' + K.n, label: 'Back to Kapitel ' + K.n };
  },

  async test(K, el) {
    el.innerHTML = `${secHead('test', K)}${exHTML({ id: K.test.id, title: '', items: K.test.items, noen: true })}`;
  }
};
function sheetHTML(K) {
  const core = coreOf(K), extra = K.vocab.filter(v => !isCore(K, v)), groups = [...new Set(core.map(v => v.g))];
  const ph = [...new Set([...K.schreiben.flatMap(x => x.phrases), ...K.sprechen.flatMap(x => x.phrases || [])])];
  const en = t => (window.EN || {})[t] || '';
  return `<article class="sheet" id="sheet">
    <header class="shead"><div><p class="kick">Kapitel ${pad(K.n)} · Heft-Notizen</p><h2>${esc(K.title)}</h2><p class="note">${esc(K.en)} · Netzwerk A2</p></div>
      <div class="row noprint"><button class="btn" data-act="print">${ic('note')} Print or save as PDF</button></div></header>
    <p class="note noprint">Tip: copy this by hand into your notebook. Writing it yourself helps you remember much better than reading. Colours: <span class="art-der">der</span> blue, <span class="art-die">die</span> pink, <span class="art-das">das</span> green.</p>
    <section><h3><span class="sn">1</span> Kernwortschatz</h3>
      <div class="vcols">${groups.map(g => `<div class="vg"><h4>${esc(g)}</h4><table class="vt">${core.filter(v => v.g === g).map(v => `<tr><td class="de">${deHTML(v.de)}${v.pl ? `<span class="pl">, ${esc(v.pl.replace(/^die\s+/, ''))}</span>` : ''}${v.f ? `<span class="pl"> – ${esc(v.f)}</span>` : ''}</td><td class="en">${esc(v.en)}</td></tr>`).join('')}</table></div>`).join('')}</div>
    </section>
    ${extra.length ? `<section class="xw"><h4>Extra-Wörter (optional)</h4><p>${extra.map(v => `${deHTML(v.de)} <span class="note">${esc(v.en)}</span>`).join(' · ')}</p></section>` : ''}
    <section><h3><span class="sn">2</span> Grammatik</h3>
      ${K.grammar.map((g, i) => `<div class="gn"><h4>${i + 1}. ${esc(g.title)}</h4>${g.easy ? `<p class="easyp"><b>Simply put:</b> ${g.easy}</p>` : ''}${g.a1 ? `<div class="a1print"><p class="kick">A1-Wiederholung: ${esc(g.a1t)}</p><div class="gram">${g.a1}</div></div>` : ''}<div class="gram">${g.html}</div></div>`).join('')}
    </section>
    <section><h3><span class="sn">3</span> Wichtige Sätze</h3>
      <table class="vt ph">${ph.map(t => `<tr><td class="de">${esc(t)}</td><td class="en">${esc(en(t))}</td></tr>`).join('')}</table>
    </section>
    <section><h3><span class="sn">4</span> Aussprache: ${esc(K.aussprache.title)}</h3><div class="gram">${K.aussprache.html}</div></section>
  </article>`;
}
function vItem(v, st, own, cls = '') {
  const lvl = !st ? 'new' : st.i >= 21 ? 'known' : st.i >= 7 ? 'good' : 'learning';
  const more = [v.pl ? `Plural: ${esc(v.pl)}` : '', v.f ? esc(v.f) : '', v.ex ? `<i>${T(v.ex)}</i>` : ''].filter(Boolean).join('<br>');
  return `<div class="vi ${cls}" data-k="${esc(v.de + ' ' + v.en)}" data-act="vopen">${sayW(v.de, v.ex)}<div class="w">${deHTML(v.de)}</div><span class="e">${esc(v.en)}</span><span class="st ${lvl}" title="${lvl}"></span>${more ? `<div class="x">${more}</div>` : ''}</div>`;
}

/* ---- speaking alone: record yourself, or let the page play your partner ---- */
let recOn = null;
async function recordInto(b) {
  if (recOn) { if (recOn.stop) recOn.stop(); return; } recOn = {};
  const out = b.nextElementSibling, label = b.innerHTML; stopSpeak(); let st;
  try { st = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { recOn = null; toast('Allow the microphone to record yourself.'); return; }
  const mr = new MediaRecorder(st), parts = []; let left = +b.dataset.max; recOn = mr;
  const show = () => { b.innerHTML = `Stop · ${left} s`; }; show(); b.classList.add('live');
  const tm = setInterval(() => { if (--left <= 0 || !b.isConnected) mr.stop(); else show(); lastAct = Date.now(); }, 1000);
  mr.ondataavailable = e => parts.push(e.data);
  mr.onstop = () => { clearInterval(tm); recOn = null; st.getTracks().forEach(t => t.stop()); b.innerHTML = label; b.classList.remove('live'); const au = document.createElement('audio'); au.controls = true; au.src = URL.createObjectURL(new Blob(parts, { type: mr.mimeType })); out.replaceChildren(au); if (+b.dataset.max > 60) toast('Listen to yourself. What would you say better?'); };
  mr.start();
}
function startSolo(K, id) {
  const x = K.sprechen.find(x => x.id === id), who = [...new Set(x.model.map(l => l.s))]; let me = '', i = 0;
  const F = openFocus('Practise alone');
  const pick = () => { F.prog(0, 1, ' '); F.step(`<div class="prog">${T(x.sit)}</div><div class="face"><div class="en">Who are you?</div><p class="note">The computer plays the other person.</p></div>`, who.map(w => `<button class="btn full" data-w="${esc(w)}">${esc(w)}${w === 'A' || w === 'B' ? ': ' + esc(x[w.toLowerCase()].who) : ''}</button>`).join('')); $$('[data-w]', FC.el).forEach(b => b.onclick = () => { me = b.dataset.w; i = 0; turn(); }); };
  const turn = async () => {
    if (!FC) return; const l = x.model[i]; F.prog(i, x.model.length);
    if (!l) { addXP(5); F.prog(1, 1, ' '); F.step(doneCard('Gut gesprochen!', 'Now swap roles, and try it without looking at the example.', 5), '<button class="btn full" id="sw">Swap roles</button><button class="btn ghost" data-act="fclose">Done</button>'); $('#sw').onclick = () => { me = who.find(w => w !== me) || me; i = 0; turn(); }; return; }
    if (l.s !== me) { F.step(`<div class="prog">${esc(l.s)} says</div><div class="face"><div class="line2">${esc(l.t)}</div>${sayBtn(l.t)}</div>`, '<button class="btn full" id="go">My turn</button>'); $('#go').onclick = () => { i++; turn(); }; $('#go').focus(); speakOne(l.t, 1); return; }
    F.step(`<div class="prog">Your turn, ${esc(me)}. Say it out loud</div><div class="face me"><div class="en" lang="en">${esc((window.EN || {})[l.t] || 'Answer in your own words.')}</div><div id="ex2" hidden><div class="line2">${esc(l.t)}</div>${sayBtn(l.t)}</div></div>`, '<button class="btn full" id="go">Show an example</button>');
    $('#go').onclick = () => { $('#ex2').hidden = false; $('#go').textContent = 'Continue'; $('#go').onclick = () => { i++; turn(); }; }; $('#go').focus();
  };
  pick();
}

/* ---- focus mode: practice takes the whole screen, nothing else to look at ---- */
let FC = null;
function openFocus(label, onClose) {
  closeFocus(true); stopSpeak();
  const d = document.createElement('div'); d.className = 'focus'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', label);
  d.innerHTML = `<div class="fhead"><button class="fx" data-act="fclose" aria-label="Close practice">×</button><div class="bar"><i style="width:0"></i></div><span class="fcount"></span></div><div class="fbody"></div><div class="ffoot"></div>`;
  document.body.appendChild(d); document.body.classList.add('focusing'); $('#umlauts').hidden = true;
  const fit = () => { const v = window.visualViewport; if (v) { d.style.height = v.height + 'px'; d.style.top = v.offsetTop + 'px'; } };
  if (window.visualViewport) { visualViewport.addEventListener('resize', fit); visualViewport.addEventListener('scroll', fit); fit(); }
  FC = { el: d, onClose, off: () => { if (window.visualViewport) { visualViewport.removeEventListener('resize', fit); visualViewport.removeEventListener('scroll', fit); } } };
  return {
    prog(a, b, t) { $('.bar i', d).style.width = Math.round(a / Math.max(1, b) * 100) + '%'; $('.fcount', d).textContent = t || `${Math.min(a + 1, b)}/${b}`; },
    step(body, foot) { const f = $('.ffoot', d); f.className = 'ffoot'; f.innerHTML = foot || ''; const x = $('.fbody', d); x.innerHTML = `<div class="fc">${body}</div>`; x.scrollTop = 0; },
    say(ok, html, foot) { const f = $('.ffoot', d); f.className = 'ffoot ' + (ok ? 'ok' : 'bad'); f.innerHTML = `<div class="fmsg">${html}</div>${foot}`; }
  };
}
function closeFocus(silent) { if (!FC) return; const f = FC; FC = null; f.off(); f.el.remove(); document.body.classList.remove('focusing'); stopSpeak(); if (!silent && f.onClose) f.onClose(); }
document.addEventListener('keydown', e => { if (e.key === 'Escape' && FC && $('#helpbox').hidden) closeFocus(); });
const UML = '<div class="uml">' + ['ä', 'ö', 'ü', 'ß'].map(c => `<button type="button" data-ch="${c}" tabindex="-1">${c}</button>`).join('') + '</div>';
const doneCard = (big, text, xp) => `<div class="face done"><div class="tick">${ic('check')}</div><div class="de">${big}</div><p>${text}</p>${xp ? `<span class="xpb">+${xp} XP</span>` : ''}</div>`;
/* one typed question: shows the field, grades it, explains, then goes on */
function askTyped(F, o) {
  F.step(`<div class="prog">${o.top}</div><div class="face"><div class="en">${o.ask}</div>${o.sub ? `<div class="note">${o.sub}</div>` : ''}<input id="fin" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="German">${UML}<div id="fhint" class="note" role="status"></div></div>`,
    `<button class="btn full" id="fchk">Check</button>${o.skip === false ? '' : '<button class="btn ghost" id="fno">I don\'t know</button>'}`);
  const inp = $('#fin'); inp.focus(); let closed = false;
  const check = skip => {
    if (closed) return; if (!skip && !inp.value.trim()) { inp.focus(); return; }
    const g = skip ? { r: 0, msg: '' } : o.grade(inp.value);
    if (g.alt) { $('#fhint').textContent = synHint(g.alt, o.v); inp.select(); return; }
    closed = true; inp.disabled = true; inp.classList.add(g.r ? 'good' : 'no', g.r ? 'pulse' : 'shake'); $('.uml', FC.el).hidden = true; $('#fhint').textContent = '';
    if (o.speak) speakOne(o.speak);
    F.say(g.r, `<b>${g.r === 2 ? 'Richtig!' : g.r ? 'Right' : skip ? 'Here it is' : 'Not quite'}</b> <span class="big">${o.answer}</span>${g.msg ? `<p>${esc(g.msg)}</p>` : ''}${o.more ? `<p>${o.more}</p>` : ''}`,
      `<button class="btn full" id="fgo">Continue</button>${!g.r && !skip ? '<button class="btn ghost" id="fover">I was right</button>' : g.r === 2 && o.easy ? '<button class="btn ghost" id="feasy">Too easy</button>' : ''}`);
    $('#fgo').onclick = () => o.done(g.r); $('#fgo').focus();
    if ($('#fover')) $('#fover').onclick = () => o.done(2);
    if ($('#feasy')) $('#feasy').onclick = () => o.done(3);
  };
  $('#fchk').onclick = () => check(false); if ($('#fno')) $('#fno').onclick = () => check(true);
  inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); check(false); } };
}

/* ---- learning new words ---- */
async function startLearn(K) {
  const { s } = await cardPool(K.n); const set = await getDoc('settings'); const day = await dayRec();
  const left = Math.max(5, (set.newPer || 15) - (day.n || 0));
  const pool = A.vseg === 'extra' ? K.vocab.filter(v => !isCore(K, v)) : coreOf(K);
  const batch = pool.filter(v => !s.c[v.id]).slice(0, left);
  if (!batch.length) return toast('All words of this chapter are already started.');
  const F = openFocus('Learn new words', () => VIEWS.woerter(K, $('#sec')).then(refreshTabs)); let i = 0, right = 0; const quiz = [];
  const prog = () => F.prog(right, batch.length, `${right}/${batch.length}`);
  const showCard = () => {
    const v = batch[i]; prog();
    F.step(`<div class="prog">New word ${i + 1} of ${batch.length}</div><div class="face"><div class="de">${deHTML(v.de)}</div>${v.pl ? `<div class="note">Plural: ${esc(v.pl)}</div>` : ''}${v.f ? `<div class="note">${esc(v.f)}</div>` : ''}<div class="en">${esc(v.en)}</div>${v.ex ? `<div class="ex">${esc(v.ex)}</div>` : ''}${sayW(v.de, v.ex)}</div>`, '<button class="btn full" id="lnext">Next</button>');
    sayWord(v.de);
    $('#lnext').onclick = () => { quiz.push(v); i++; if (quiz.length === 5 || i === batch.length) runQuiz(); else showCard(); };
    $('#lnext').focus();
  };
  const finish = () => {
    F.prog(1, 1, `${batch.length}/${batch.length}`); confetti(50); const more = pool.some(v => !s.c[v.id]);
    F.step(doneCard('Super!', `${batch.length} new words learned. They come back tomorrow, just before you would forget them.`, batch.length * 2),
      `<a class="btn full" href="${chapterLink(K.n, 'grammatik')}">Next: Grammatik ${ic('arrow')}</a><button class="btn ghost" id="lmore">${more ? 'Learn more words' : 'Back to the words'}</button>`);
    $('#lmore').onclick = () => { closeFocus(); if (more) startLearn(K); };
  };
  const runQuiz = () => {
    const q = shuffle(quiz.splice(0)); let j = 0;
    const ask = () => {
      prog();
      if (j >= q.length) { if (i < batch.length) showCard(); else finish(); return; }
      const v = q[j++];
      askTyped(F, { v, top: 'Say it in German' + (/^(der|die|das)\s/.test(v.de) ? ', with the article' : ''), ask: esc(v.en), sub: esc(clozeOf(v)), answer: deHTML(v.de), speak: v.de, grade: x => gradeWord(x, v),
        done: r => { if (r) { right++; s.c[v.id] = schedule(null, 2); save('srs-k' + K.n); day.n = (day.n || 0) + 1; addXP(2, 'c'); } else q.push(v); ask(); } });
    };
    ask();
  };
  showCard();
}
function startArtikel(K) {
  const nouns = shuffle(K.vocab.filter(v => /^(der|die|das)\s/.test(v.de))).slice(0, 20), miss = [];
  const F = openFocus('der, die, das', () => VIEWS.woerter(K, $('#sec'))); let i = 0, ok = 0;
  const ask = async () => {
    if (i >= nouns.length) {
      addXP(ok); if (ok === nouns.length) confetti(50); F.prog(1, 1, `${nouns.length}/${nouns.length}`);
      const { s } = await cardPool(K.n); let back = 0; for (const v of miss) if (s.c[v.id]) { s.c[v.id].d = ymd(); back++; } if (back) save('srs-k' + K.n);
      F.step(doneCard(`${ok}/${nouns.length}`, miss.length ? `Look at these again: ${miss.map(v => deHTML(v.de.split(' / ')[0])).join(', ')}.` : 'Every article right. Stark!', ok), '<button class="btn full" data-act="artikel">Again</button><button class="btn ghost" data-act="fclose">Done</button>'); return;
    }
    const v = nouns[i], [art, ...rest] = v.de.split(' / ')[0].split(' ');
    F.prog(i, nouns.length);
    F.step(`<div class="prog">Which article?</div><div class="face"><div class="de">${esc(rest.join(' '))}</div><div class="note">${esc(v.en)}</div></div>
      <div class="arts">${['der', 'die', 'das'].map(a => `<button class="art-${a}" data-a="${a}">${a}</button>`).join('')}</div>`, '');
    $$('[data-a]', FC.el).forEach(b => b.onclick = () => {
      const good = b.dataset.a === art; if (good) ok++; else miss.push(v);
      $$('[data-a]', FC.el).forEach(x => { x.disabled = true; x.classList.toggle('good', x.dataset.a === art); }); if (!good) b.classList.add('no', 'shake'); else b.classList.add('pulse');
      sayWord(v.de.split(' / ')[0]); i++;
      F.say(good, `<b>${good ? 'Richtig!' : 'Not quite'}</b> <span class="big">${deHTML(v.de)}</span>${v.pl ? `<p>Plural: ${esc(v.pl)}</p>` : ''}`, '<button class="btn full" id="fgo">Continue</button>'); $('#fgo').onclick = ask; $('#fgo').focus();
    });
  };
  ask();
}
/* plurals and Perfekt forms: what the exam really asks for */
function startForms(K) {
  const q = shuffle(K.vocab.flatMap(v => { const pf = /(hat|ist) ([^,;]+)$/.exec(v.f || ''); return pf ? [{ v, k: 'Perfekt', a: pf[1] + ' ' + pf[2], aux: pf[1] }] : v.pl && /^die /.test(v.pl) ? [{ v, k: 'Plural', a: v.pl }] : []; })
    .sort(() => Math.random() - .5)).slice(0, 12);
  if (!q.length) return toast('No forms to practise here.');
  const F = openFocus('Plural and Perfekt', () => VIEWS.woerter(K, $('#sec'))); let i = 0, ok = 0; const n = q.length, seen = new Set();
  const ask = () => {
    if (i >= q.length) { addXP(ok); if (ok === n) confetti(50); F.prog(1, 1, `${n}/${n}`); F.step(doneCard(`${ok}/${n}`, 'right on the first try. A few minutes of this every day makes the forms automatic.', ok), '<button class="btn full" data-act="forms">Again</button><button class="btn ghost" data-act="fclose">Done</button>'); return; }
    const x = q[i++]; F.prog(Math.min(i - 1, n), n);
    askTyped(F, { v: x.v, top: x.k === 'Plural' ? 'Plural, with die' : 'Perfekt, with hat or ist', ask: esc(x.v.de), sub: esc(x.v.en), answer: esc(x.a), speak: x.a, more: x.v.ex ? `<i>${esc(x.v.ex)}</i>` : '',
      grade: g => { const r = judge(g, x.a); if (r) return { r, msg: r === 1 ? 'Check capitals and umlauts.' : '' }; const bare = x.a.replace(/^\S+ /, '');
        return { r: 0, msg: fold(norm(g)) === fold(bare) ? (x.k === 'Plural' ? 'Right word. Add the article: die.' : `Right form, but say it with ${x.aux}.`) : x.aux && fold(norm(g)) === fold((x.aux === 'hat' ? 'ist ' : 'hat ') + bare) ? `Right form, but this verb takes ${x.aux}.` : '' }; },
      done: r => { if (r && !seen.has(x)) ok++; if (!r) { seen.add(x); q.push(x); } ask(); } });
  };
  ask();
}

/* ---- review ---- */
async function showReview() {
  setNav('wiederholen'); stopSpeak(); CUR = { n: 0, sec: '' };
  const set = await getDoc('settings'), mode = set.rmode || 'tippen', due = await dueCards(), mist = await dueMistakes(), md = await getDoc('mist'), mix = await mixedItems(1);
  const later = (md.l || []).length - mist.length;
  const card = (href, act, icon, t, sub, n) => `<${href ? `a href="${href}"` : `button data-act="${act}"`} class="rcard${n ? '' : ' zero'}"><span class="tile2">${ic(icon)}</span><span class="t"><b>${t}</b><small>${sub}</small></span>${n ? `<span class="cnt">${n}</span>` : ''}${ic('right')}</${href ? 'a' : 'button'}>`;
  main().innerHTML = `<div class="sechead"><h1>Review</h1><p class="sub">A few minutes here every day is what makes it stick.</p></div>
    <div class="rcards">
    ${card('', 'review', 'cards', 'Words', due.length ? `${due.length} due · about ${Math.max(1, Math.round(due.length / 5))} min` : 'Nothing due right now', due.length)}
    ${card(mist.length ? '#fehler' : '#wiederholen', '', 'target', 'My mistakes', mist.length ? 'The questions you got wrong, asked again' : later > 0 ? `${later} waiting, they come back from tomorrow` : 'Wrong answers land here automatically', mist.length)}
    ${card(mix.length ? '#mix' : '#wiederholen', '', 'layers', 'Mixed grammar', mix.length ? '10 questions from everything you have practised' : 'Opens after your first grammar exercise', '')}
    </div>
    <div class="rmode"><span class="note">Words:</span><div class="modes"><button class="btn sm ${mode === 'tippen' ? 'on' : ''}" data-act="rmode" data-m="tippen">Type the word</button><button class="btn sm ${mode === 'erkennen' ? 'on' : ''}" data-act="rmode" data-m="erkennen">Just recognise</button></div></div>`;
}
async function startReview() {
  const mode = (await getDoc('settings')).rmode || 'tippen', q = shuffle(await dueCards()), total = q.length; let done = 0, okc = 0;
  if (!total) return toast('Nothing due. Learn new words in a chapter first.');
  const F = openFocus('Review words', () => { showReview(); updateDueBadge(); });
  const rate = async (item, r) => {
    for (const t of [{ n: item.n, id: item.c.id }, ...item.twins]) { const { s } = await cardPool(t.n); s.c[t.id] = schedule(s.c[t.id], r); save('srs-k' + t.n); }
    addXP(1, 'c'); if (r === 0) q.push(item); else { done++; if (!item.miss) okc++; } if (r === 0) item.miss = 1; next();
  };
  const next = () => {
    F.prog(done, total, `${done}/${total}`);
    if (!q.length) { if (okc === total) confetti(60); F.step(doneCard('Fertig!', `${okc} of ${total} right on the first try.`, total), '<button class="btn full" data-act="fclose">Done</button>'); updateDueBadge(); return; }
    const item = q.shift(), v = item.c;
    if (mode === 'erkennen') {
      F.step(`<div class="prog">Do you know it? · Kapitel ${item.n}</div><div class="face"><div class="de">${deHTML(v.de)}</div>${sayW(v.de)}<div id="back" hidden>${v.f ? `<div class="note">${esc(v.f)}</div>` : ''}<div class="en">${esc(v.en)}</div>${v.ex ? `<div class="ex">${esc(v.ex)}</div>` : ''}</div></div>`, '<button class="btn full" id="show">Show answer</button>');
      sayWord(v.de);
      $('#show').onclick = () => { $('#back').hidden = false; $('.ffoot', FC.el).innerHTML = `<div class="rate"><button class="btn ghost" data-q="0">Forgot<small>again now</small></button><button class="btn ghost" data-q="1">Hard<small>soon</small></button><button class="btn" data-q="2">Good<small>later</small></button><button class="btn ghost" data-q="3">Easy<small>much later</small></button></div>`; $$('[data-q]', FC.el).forEach(b => b.onclick = () => rate(item, +b.dataset.q)); $('[data-q="2"]', FC.el).focus(); }; $('#show').focus();
    } else askTyped(F, { v, top: `Kapitel ${item.n}${/^(der|die|das)\s/.test(v.de) ? ' · with the article' : ''}`, ask: esc(v.en), sub: esc(clozeOf(v)), answer: deHTML(v.de), speak: v.de, easy: true, more: v.ex ? `<i>${esc(v.ex)}</i>` : '', grade: x => gradeWord(x, v), done: r => rate(item, r === 1 ? 1 : r) });
  };
  next();
}
async function showPractice(kind, fresh) {
  setNav('wiederholen'); CUR = { n: 0, sec: '' };
  const mist = kind === 'fehler', key = 'a2:' + A.uid + ':free:' + kind; let items = null;
  try { const o = JSON.parse(localStorage.getItem(key) || 'null'), d = JSON.parse(localStorage.getItem(draftKey(kind)) || 'null'); /* go on with a set that is only half done */
    if (o && !fresh && o.d === ymd() && d && !d.c && (d.k || []).length) { items = o.l.map(x => ({ ...findItem(x.s, x.q), _src: x.s })); if (items.some(x => !x.t)) items = null; } } catch (e) { }
  if (!items) { items = mist ? shuffle(await dueMistakes()).slice(0, 15) : await mixedItems(10); try { localStorage.setItem(key, JSON.stringify({ d: ymd(), l: items.map(x => ({ s: x._src, q: itemKey(x) })) })); localStorage.removeItem(draftKey(kind)); } catch (e) { } }
  main().innerHTML = `<a class="back" href="#wiederholen">${ic('back')} Review</a><div class="sechead"><h1>${mist ? 'My mistakes' : 'Mixed grammar'}</h1><p class="sub">${mist ? 'Get a question right three times over about ten days and it leaves the list.' : 'All topics mixed, like in the exam. First decide which rule you need.'}</p></div>${items.length ? exHTML({ id: kind, free: true, items }) : `<p class="empty">${mist ? 'Nothing due today. Good sign!' : 'Do your first grammar exercise, then this opens.'}</p>`}`;
  restoreDrafts();
}

/* ---- settings ---- */
async function showSettings() {
  setNav('einstellungen'); const s = await getDoc('settings');
  main().innerHTML = `<div class="sechead"><h1>Settings</h1></div><div class="settings"><div class="card"><h2>Studying</h2>
    <label>Daily goal in minutes<select id="sGoal">${[20, 30, 45, 60, 90, 120, 150].map(v => `<option ${v === (s.goal || 60) ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
    <label>New words per day<select id="sNew">${[5, 10, 15, 20, 30].map(v => `<option ${v === (s.newPer || 15) ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
    <label>Hours goal to reach A2 (usually 150 to 200 if you already know A1)<input id="sTarget" type="number" min="20" max="400" value="${s.targetH || 150}"></label>
    <label>Computer voice (for sentences and dialogues)<select id="sVoice">${TTS.voices.length ? TTS.voices.map((v, i) => `<option value="${esc(v.name)}" ${i === 0 ? 'selected' : ''}>${esc(v.name)}${i === 0 && !localStorage.getItem('a2:voice') ? ' (best found)' : ''}</option>`).join('') : '<option>none found</option>'}</select></label>
    <label>Voice speed<select id="sRate">${[['0.8', 'slow'], ['0.9', 'a bit slower'], ['1', 'normal']].map(([v, l]) => `<option value="${v}" ${String(s.rate || 1) === v ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
        <div class="row"><button class="btn ghost" data-act="say" data-t="Hallo! Ich bin deine Stimme für Deutsch. Klingt das gut?">Test the voice</button></div>
    <details class="vtip"><summary>Make the computer voice sound more natural</summary><ul>
      <li><b>iPhone / iPad:</b> Settings › Accessibility › Spoken Content › Voices › German › download <b>Anna (Premium)</b> or <b>(Enhanced)</b>. Then pick it above.</li>
      <li><b>Mac:</b> System Settings › Accessibility › Spoken Content › System voice › Manage Voices › German › Anna (Premium).</li>
      <li><b>Android:</b> Settings › Google speech services (Text-to-speech) › Install voice data › Deutsch, and choose a high-quality voice.</li>
      <li><b>Windows / Edge:</b> Microsoft Edge has natural online German voices (Katja, Conrad, “Online (Natural)”). Open the site in Edge.</li></ul></details>
    <p class="note"><b>Vocabulary words</b> play real human recordings where available (button with a small dot). These are free recordings by Wikimedia Commons contributors (mostly Jeuwre, Kampy, joni, Gbeckmann and others), licensed CC BY-SA / CC BY. <a href="https://commons.wikimedia.org/wiki/Category:German_pronunciation" target="_blank" rel="noopener">Source</a>. Grammar videos are by the free YouTube course "Learn German" (A1 to B1), played from YouTube.</p></div>
    <div class="card"><h2>Look</h2><p class="note">Light, dark, or follow your phone's setting.</p><div class="modes">${[['', 'Auto'], ['light', 'Light'], ['dark', 'Dark']].map(([v, l]) => `<button class="btn sm ${(localStorage.getItem('a2:theme') || '') === v ? 'on' : ''}" data-act="theme" data-v="${v}">${l}</button>`).join('')}</div></div>
    <div class="card"><h2>English help</h2><p class="note">Shows English translations under the German lesson texts. The chapter test always stays German.</p><button class="enbtn" data-act="en" aria-pressed="${enOn()}" style="padding-left:0"><span class="sw"><i></i></span><span>Show English translations</span></button></div>
    <div class="card"><h2>Account</h2><p>Signed in as <b>${esc(A.name)}</b> ${A.mode === 'cloud' ? '(synced across all devices)' : '(saved in this browser only)'}. <span class="note">Status: ${esc($('#sync').textContent)}</span></p>
    <div class="row"><button class="btn ghost" data-act="logout">Log out</button><button class="btn ghost" data-act="export">Copy my data (backup)</button></div></div></div>`;
  const upd = () => { s.goal = +$('#sGoal').value; s.newPer = +$('#sNew').value; s.targetH = Math.max(20, +$('#sTarget').value || 150); s.rate = +$('#sRate').value; TTS.rate = s.rate; const vs = $('#sVoice'); if (vs && TTS.voices.length && vs.value !== TTS.voices[0].name) { localStorage.setItem('a2:voice', vs.value); loadVoices(); } save('settings'); toast('Saved'); };
  $$('.settings select, .settings input').forEach(x => x.addEventListener('change', upd));
}

/* ---------------- quick help (free: local word list + hand-off to ChatGPT / Claude / dictionary) ---------------- */
const allVocab = () => Object.keys(KAP).flatMap(n => KAP[n].vocab.map(v => ({ ...v, n: +n })));
const fold2 = x => fold(String(x)).replace(/^(der|die|das|to|sich)\s+/, '').trim();
function helpSearch(q) {
  const box = $('#hres'); const f = fold2(q); if (f.length < 2) { box.innerHTML = ''; return; }
  const hits = allVocab().map(v => { const de = fold2(v.de), en = fold(v.en); const sc = de === f ? 0 : de.startsWith(f) ? 1 : en.split(/[,;()\/ ]+/).includes(f) ? 1 : de.includes(f) ? 2 : en.includes(f) ? 3 : 9; return [sc, v]; })
    .filter(x => x[0] < 9).sort((a, b) => a[0] - b[0]).slice(0, 5).map(x => x[1]);
  box.innerHTML = hits.length ? hits.map(v => `<div class="hhit">${sayW(v.de, v.ex)}<div><div class="w">${deHTML(v.de)}${v.pl ? ` <span class="note">(${esc(v.pl)})</span>` : ''}${v.f ? ` <span class="note">${esc(v.f)}</span>` : ''}</div><div class="e">${esc(v.en)}</div>${v.ex ? `<div class="x">${esc(v.ex)}<span class="note"> · Kapitel ${v.n}</span></div>` : ''}</div></div>`).join('')
    : '<p class="note">Not in your chapter words yet.</p>';
}
function openHelp() {
  const sel = String(getSelection ? getSelection() : '').trim().slice(0, 200);
  const b = $('#helpbox'); b.hidden = false; const q = $('#hq'); if (sel) q.value = sel; helpSearch(q.value); q.focus(); q.select();
}
function askOut(to) {
  const q = $('#hq').value.trim(); if (!q) { toast('Type a word or question first.'); $('#hq').focus(); return; }
  if (to === 'dict') return open('https://www.dict.cc/?s=' + encodeURIComponent(q), '_blank', 'noopener');
  const where = CUR.n ? `, Netzwerk A2 Kapitel ${CUR.n}` : '';
  const prompt = `I am learning German at A2 level${where}. Answer briefly and simply in English, with 2 short German example sentences. My question: ${q}`;
  open((to === 'claude' ? 'https://claude.ai/new?q=' : 'https://chatgpt.com/?q=') + encodeURIComponent(prompt), '_blank', 'noopener');
}
document.addEventListener('input', e => { if (e.target.id === 'hq') helpSearch(e.target.value); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#helpbox').hidden) $('#helpbox').hidden = true; });

/* ---------------- events ---------------- */
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const act = b.dataset.act, K = KAP[CUR.n];
  if (act === 'sayw') { e.preventDefault(); $$('.say.playing').forEach(x => x.classList.remove('playing')); b.classList.add('playing'); const run0 = TTS.run + 1; await sayWord(b.dataset.w, b.dataset.x); if (TTS.run === run0) b.classList.remove('playing'); }
  else if (act === 'say') { e.preventDefault(); stopSpeak(); b.classList.add('playing'); TTS.busy = true; const run = TTS.run; await speakOne(b.dataset.t, 0, +b.dataset.r || 1); if (run === TTS.run) { b.classList.remove('playing'); TTS.busy = false; } }
  else if (act === 'sayall') { stopSpeak(); const run = TTS.run; b.classList.add('playing'); for (const w of b.dataset.t.split('. ')) { if (run !== TTS.run) break; let ok = hasRec(w) && await playRec(w); if (run !== TTS.run) break; if (!ok) await speakOne(w); await sleep(450); } b.classList.remove('playing'); }
  else if (act === 'play') { const h = K.hoeren.find(x => x.id === b.dataset.h); const sel = b.parentElement.querySelector('select'); playLines(h.lines.map(l => ({ ...l, r: +sel.value })), b); }
  else if (act === 'playx') { const x = K.sprechen.find(x => x.id === b.dataset.x); playLines(x.t === 'talk' ? [{ s: 'A', t: x.model }] : x.model, b); }
  else if (act === 'stop') stopSpeak();
  else if (act === 'en') toggleEN();
  else if (act === 'theme') { try { if (b.dataset.v) localStorage.setItem('a2:theme', b.dataset.v); else localStorage.removeItem('a2:theme'); } catch (err) { } applyTheme(); showSettings(); }
  else if (act === 'print') window.print();
  else if (act === 'bdone') { const p = await getDoc('prog-k' + CUR.n); p.bd = p.bd || {}; p.bx = p.bx || {}; p.bd[b.dataset.id] = b.checked; if (b.checked && !p.bx[b.dataset.id]) { p.bx[b.dataset.id] = 1; addXP(15, 'b'); confetti(40); toast('+15 XP. Gut gehört!'); } save('prog-k' + CUR.n); pushBoard(); VIEWS.buch(KAP[CUR.n]); }
  else if (act === 'bdel') { const p = await getDoc('prog-k' + CUR.n); p.ba = (p.ba || []).filter(x => x.id !== b.dataset.id); save('prog-k' + CUR.n); VIEWS.buch(KAP[CUR.n]); }
  else if (act === 'check') checkSet(b.closest('.ex'));
  else if (act === 'qcheck') qCheck(b.closest('.ex'));
  else if (act === 'qnext') qNext(b.closest('.ex'));
  else if (act === 'qgo') { const sec = b.closest('.ex'); if (!sec.classList.contains('fin')) setQ(sec, +b.dataset.i, true); }
  else if (act === 'showall') { const sec = b.closest('.ex'); sec.classList.toggle('all'); b.textContent = sec.classList.contains('all') ? 'Hide answers' : 'See all answers'; }
  else if (act === 'vplay') {
    const w = b.closest('.watch'); const fr = document.createElement('iframe');
    fr.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(b.dataset.id)}?autoplay=1&rel=0&playsinline=1`;
    fr.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; fr.allowFullscreen = true; fr.title = 'Video'; fr.className = 'vframe';
    b.replaceWith(fr);
    const mins = parseInt(($('.vdur', b) || {}).textContent) || 5; A.until = Date.now() + mins * 66000;
    const p = await getDoc('prog-k' + CUR.n); p.vw = p.vw || {};
    if (!p.vw[b.dataset.g]) { p.vw[b.dataset.g] = 1; save('prog-k' + CUR.n); addXP(5); toast('+5 XP for watching. Then do the questions below!'); }
    w.classList.add('seen'); $('.wmeta b', w).textContent = 'Watched ✓';
  }
  else if (act === 'tog') { const t = $(`[data-tog="${b.dataset.t}"]`); if (t) { t.hidden = !t.hidden; b.classList.toggle('on', !t.hidden); } }
  else if (act === 'vseg') { A.vseg = b.dataset.v; VIEWS.woerter(K, $('#sec')); }
  else if (act === 'vopen') { if (!e.target.closest('.say')) b.classList.toggle('open'); }
  else if (act === 'fixbad') fixBad(b.closest('.ex'));
  else if (act === 'reset') { const sec = b.closest('.ex'); if (sec.dataset.set === 'mix') showPractice('mix', true); else resetSet(sec); }
  else if (act === 'finclose') { const m = $('.finmodal'); if (m) m.remove(); }
  else if (act === 'help') { $('#helpbox').hidden ? openHelp() : ($('#helpbox').hidden = true); }
  else if (act === 'helpx') $('#helpbox').hidden = true;
  else if (act === 'ask') askOut(b.dataset.to);
  else if (act === 'qen') { b.closest('li').classList.toggle('showtr'); b.classList.toggle('on'); }
  else if (act === 'tile') { const ord = b.closest('.order'); const inAns = b.parentElement.classList.contains('ans'); (inAns ? $('.pool', ord) : $('.ans', ord)).appendChild(b); saveDraft(b.closest('section.ex')); }
  else if (act === 'can') { const p = await getDoc('prog-k' + CUR.n); p.can = p.can || {}; p.can[b.dataset.i] = b.checked; save('prog-k' + CUR.n); }
  else if (act === 'learn') startLearn(K);
  else if (act === 'artikel') startArtikel(K);
  else if (act === 'forms') startForms(K);
  else if (act === 'review') startReview();
  else if (act === 'fclose') closeFocus();
  else if (act === 'solo') startSolo(K, b.dataset.x);
  else if (act === 'rec') recordInto(b);
  else if (act === 'rmode') { const s = await getDoc('settings'); s.rmode = b.dataset.m; save('settings'); showReview(); }
  else if (act === 'ins') { const ta = $(`textarea[data-w="${b.dataset.id}"]`); ta.focus(); ta.setRangeText((ta.value && !/\s$/.test(ta.value.slice(0, ta.selectionStart)) ? ' ' : '') + b.dataset.t, ta.selectionStart, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input')); }
  else if (act === 'wdone') {
    const ta = $(`textarea[data-w="${b.dataset.id}"]`); const x = K.schreiben.find(x => x.id === b.dataset.id); const n = ta.value.trim().split(/\s+/).filter(Boolean).length;
    if (n < x.min) return toast(`${x.min - n} more words to go.`);
    const p = await getDoc('prog-k' + CUR.n); p.w = p.w || {}; if (!p.w[x.id]) { p.w[x.id] = true; addXP(15); } save('prog-k' + CUR.n); toast('Great, saved!'); refreshTabs(); pushBoard();
  }
  else if (act === 'wcopy') {
    const ta = $(`textarea[data-w="${b.dataset.id}"]`); const x = K.schreiben.find(x => x.id === b.dataset.id);
    const txt = `Du bist meine Deutschlehrerin. Ich lerne Deutsch auf Niveau A2. Korrigiere meinen Text bitte.\n1) Zeig den korrigierten Text.\n2) Liste jeden Fehler: falsch → richtig, mit einer kurzen Erklärung auf Englisch.\n3) Sag, ob ich alle Punkte der Aufgabe erfüllt habe.\n4) Gib mir 2 Sätze auf A2-Niveau, die meinen Text besser machen.\n\nAufgabe: ${x.task}\nPunkte: ${x.points.join('; ')}\n\nMein Text:\n${ta.value}`;
    try { await navigator.clipboard.writeText(txt); toast('Copied. Now paste it into Claude or ChatGPT.'); } catch (err) { ta.select(); toast('Copy failed. The text is selected.'); }
  }
  else if (act === 'sdone') { const p = await getDoc('prog-k' + CUR.n); p.s = p.s || {}; if (!p.s[b.dataset.id]) addXP(10); p.s[b.dataset.id] = true; save('prog-k' + CUR.n); toast('Great, keep going!'); refreshTabs(); pushBoard(); if (!b.nextElementSibling) b.insertAdjacentHTML('afterend', '<span class="donebadge">done</span>'); }
  else if (act === 'draw') { const x = K.sprechen.find(x => x.id === b.dataset.x); const kc = $('#kc-' + x.id + ' .wd'); let w; do { w = x.words[Math.floor(Math.random() * x.words.length)]; } while (x.words.length > 1 && w === kc.dataset.w); kc.dataset.w = w; kc.innerHTML = T(w); }
  else if (act === 'mic') {
    const res = b.nextElementSibling; res.textContent = 'Speak now…'; b.disabled = true;
    try { const alts = await listen(); const best = Math.max(0, ...alts.map(a => wordScore(a, b.dataset.t))); res.textContent = alts.length ? `${Math.round(best * 100)} % recognised: „${alts[0]}“` : 'Heard nothing. Try again?'; if (best >= 0.8) addXP(1); }
    catch (err) { res.textContent = err === 'not-allowed' ? 'Microphone is not allowed.' : 'That did not work. Try again?'; }
    b.disabled = false;
  }
  else if (act === 'logout') { flushAll(); if (A.mode === 'cloud') { try { await A.fb.auth().signOut(); } catch (err) { } } else { try { localStorage.removeItem('a2:who'); } catch (err) { } } location.hash = ''; location.reload(); }
  else if (act === 'export') {
    const out = {}; for (const k of Object.keys(A.cache)) out[k] = A.cache[k];
    try { await navigator.clipboard.writeText(JSON.stringify(out)); toast('Backup copied'); } catch (err) { toast('Copy failed'); }
  }
});
document.addEventListener('change', e => { if (e.target.matches('[data-act="rate"]')) { /* applied on next play */ } });

/* umlaut bar */
let lastField = null;
document.addEventListener('focusin', e => { const t = e.target; if (t.matches('input[type=text],input:not([type]),input[type=search],textarea') && !t.closest('.login')) { lastField = t; $('#umlauts').hidden = !!t.closest('.focus'); document.body.classList.add('typing'); const x = t.closest('.ex'); if (x) setTimeout(() => $('.exbar', x).scrollIntoView({ block: 'nearest' }), 350); } });
document.addEventListener('focusout', () => setTimeout(() => { const a = document.activeElement; if (!a || !a.matches('input:not([type=radio]):not([type=checkbox]),textarea')) { $('#umlauts').hidden = true; document.body.classList.remove('typing'); } }, 150));
document.addEventListener('pointerdown', e => { const b = e.target.closest('[data-ch]'); if (!b || !lastField) return; e.preventDefault(); lastField.setRangeText(b.dataset.ch, lastField.selectionStart, lastField.selectionEnd, 'end'); lastField.dispatchEvent(new Event('input', { bubbles: true })); lastField.focus(); });

/* ---------------- routing ---------------- */
async function route() {
  if (!A.uid) return;
  stopSpeak(); toast.clear(); closeFocus(true); A.until = 0; $('#umlauts').hidden = true; main().className = '';
  const h = decodeURIComponent(location.hash.slice(1));
  const m = /^k(\d+)(?:-([a-z]+))?(?:\/(\d+))?$/.exec(h);
  if (m && KAP[+m[1]]) await showChapter(+m[1], SECS.some(s => s[0] === m[2]) || m[2] === 'buch' || m[2] === 'aussprache' ? m[2] : '', m[3]);
  else if (h === 'fortschritt') { CUR = { n: 0, sec: '' }; await showProgress(); }
  else if (h === 'wiederholen') await showReview();
  else if (h === 'einstellungen') await showSettings();
  else if (h === 'fehler' || h === 'mix') { CUR = { n: 0, sec: '' }; }
  else { CUR = { n: 0, sec: '' }; await showHome(); }
  if (h === 'fehler' || h === 'mix') await showPractice(h);
  const jump = m && m[2] === 'aussprache' ? $('#auss') : m && m[2] === 'buch' ? $('#buchd') : null;
  if (m && ['hoeren', 'buch', 'lesen'].includes(m[2])) A.until = Date.now() + (m[2] === 'lesen' ? 5 : 12) * 60000;
  if (jump) jump.scrollIntoView(); else scrollTo(0, 0);
}
addEventListener('hashchange', route);

/* ---------------- login ---------------- */
async function afterLogin() {
  document.body.classList.remove('out');
  const s = await getDoc('settings'); TTS.rate = s.rate || 1;
  if (A.mode === 'cloud') {
    if (isGuest()) { }
    else if (!PEOPLE.includes(A.name) && s.name) A.name = s.name;
    else if (!PEOPLE.includes(A.name)) {
      main().innerHTML = `<div class="login local"><div class="band"><h1>Who are you?</h1><p>Only needed once.</p></div><div class="who2">${PEOPLE.map(p => `<button data-p="${esc(p)}">${esc(p)}</button>`).join('')}</div></div>`;
      await new Promise(r => $$('[data-p]').forEach(b => b.onclick = () => { A.name = b.dataset.p; r(); }));
      s.name = A.name; save('settings', 0);
    } else { s.name = A.name; save('settings', 0); }
  }
  updateLevel();
  if (A.mode === 'cloud') {
    setSync('synced');
    if (!isGuest()) A.fs.collection('board').onSnapshot(snap => { A.board = snap.docs.map(d => ({ id: d.id, ...d.data() })); renderBoard(); }, () => { });
  } else { setSync('this device only'); A.board = localBoard(); }
  pushBoard(true);
  await route();
}
function loginLocal() {
  document.body.classList.add('out');
  main().innerHTML = `<div class="login local"><div class="band"><h1>Who is studying?</h1><p>Progress is saved in this browser.</p></div>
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
  document.body.classList.add('out');
  main().innerHTML = `<div class="login"><div class="band"><span class="logo">A2</span><h1>A2 zu zweit</h1><p>Two learners, twelve chapters. Log in and pick up where you left off.</p></div>
    <form id="lf" novalidate><label>Username<input id="lu" autocomplete="username" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="e.g. sushil1" required></label>
    <label>Password<input id="lp" type="password" autocomplete="current-password" placeholder="••••••" required></label>
    <p class="err" id="lerr" role="alert"></p><button class="btn teal">Log in</button><p class="hint">Your progress syncs across all your devices.</p></form></div>`;
  $('#lf').addEventListener('submit', async e => {
    e.preventDefault(); $('#lerr').textContent = '';
    const u = $('#lu').value.trim().toLowerCase(), pw = $('#lp').value;
    if (!USERS[u]) { $('#lerr').textContent = 'This username does not exist.'; return; }
    const auth = A.fb.auth();
    try { await auth.signInWithEmailAndPassword(mailOf(u), pw); }
    catch (err) {
      const c = err && err.code || '';
      if (/user-not-found|invalid-credential|invalid-login/.test(c)) {
        try { await auth.createUserWithEmailAndPassword(mailOf(u), pw); return; }
        catch (e2) { $('#lerr').textContent = /email-already-in-use/.test(e2.code || '') ? 'Wrong password.' : /weak-password/.test(e2.code || '') ? 'The password needs at least 6 characters.' : 'Login failed (' + (e2.code || 'error') + ').'; return; }
      }
      $('#lerr').textContent = /wrong-password/.test(c) ? 'Wrong password.' : /too-many/.test(c) ? 'Too many attempts. Please wait a moment.' : 'Login failed (' + (c || 'error') + ').';
    }
  });
}
applyEN();
const toggleEN = () => { try { localStorage.setItem('a2:en', enOn() ? '0' : '1'); } catch (e) { } applyEN(); toast(enOn() ? 'English help on' : 'German only'); };
$('#enBtn').addEventListener('click', toggleEN);
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => { }));
window.addEventListener('online', () => { setSync('online'); flushAll(); });
window.addEventListener('offline', () => setSync('offline: will sync later'));
(async () => {
  if (CFG) { try { await bootCloud(); return; } catch (e) { setSync('sync unavailable, local', true); A.mode = 'local'; } }
  let who = null; try { who = localStorage.getItem('a2:who'); } catch (e) { }
  if (who && PEOPLE.includes(who)) { A.uid = who.toLowerCase(); A.name = who; afterLogin(); } else loginLocal();
})();
}
