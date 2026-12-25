/* Sends the daily question (Web Push) to the learners of deutsch-a2.
   Runs on GitHub Actions, no packages needed. The log of this public repo is public: never print names, addresses or keys.
   Needs one repository secret, FIREBASE_KEY: the service account key (JSON) of the Firebase project. */
import crypto from 'node:crypto';
import { createRequire } from 'node:module';
import { appendFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
const { daily } = createRequire(import.meta.url)('../../deutsch-a2/daily.js');

const b64 = b => Buffer.from(b).toString('base64url');
const TZ = 'Europe/Berlin', SITE = 'https://sushil2656.github.io/deutsch-a2/';
const NUDGES = ['Los, du schaffst das!', 'Ich hole dich ein!', 'Super gemacht!', 'Heute gewinne ich!', 'Lernen wir zusammen?', 'Danach trinken wir einen Kaffee!']; /* same order as in app.js */

/* ---- Web Push: RFC 8291 (encryption) and RFC 8292 (VAPID) ---- */
const hkdf = (salt, ikm, info, len) => Buffer.from(crypto.hkdfSync('sha256', ikm, salt, info, len));
export function encrypt(text, p256dh, auth) {
  const ua = Buffer.from(p256dh, 'base64url'), ec = crypto.createECDH('prime256v1'), me = ec.generateKeys(), salt = crypto.randomBytes(16);
  const ikm = hkdf(Buffer.from(auth, 'base64url'), ec.computeSecret(ua), Buffer.concat([Buffer.from('WebPush: info\0'), ua, me]), 32);
  const c = crypto.createCipheriv('aes-128-gcm', hkdf(salt, ikm, 'Content-Encoding: aes128gcm\0', 16), hkdf(salt, ikm, 'Content-Encoding: nonce\0', 12));
  const head = Buffer.alloc(5); head.writeUInt32BE(4096); head[4] = me.length;
  return Buffer.concat([salt, head, me, c.update(Buffer.concat([Buffer.from(text), Buffer.from([2])])), c.final(), c.getAuthTag()]);
}
export function newVapid() { const e = crypto.createECDH('prime256v1'); e.generateKeys(); return { pub: b64(e.getPublicKey()), priv: b64(Buffer.concat([Buffer.alloc(32), e.getPrivateKey()]).subarray(-32)) }; }
export function vapidHeader(endpoint, v, now = Date.now()) {
  const pub = Buffer.from(v.pub, 'base64url'), key = crypto.createPrivateKey({ format: 'jwk', key: { kty: 'EC', crv: 'P-256', x: b64(pub.subarray(1, 33)), y: b64(pub.subarray(33)), d: v.priv } });
  const h = b64(JSON.stringify({ typ: 'JWT', alg: 'ES256' })) + '.' + b64(JSON.stringify({ aud: new URL(endpoint).origin, exp: Math.floor(now / 1000) + 43200, sub: SITE }));
  return `vapid t=${h}.${b64(crypto.sign('sha256', Buffer.from(h), { key, dsaEncoding: 'ieee-p1363' }))}, k=${v.pub}`;
}
/* only the real push services, never another address that somebody could store */
export const okHost = e => { try { const u = new URL(e); return u.protocol === 'https:' && /(^|\.)(push\.apple\.com|googleapis\.com|push\.services\.mozilla\.com|notify\.windows\.com)$/.test(u.hostname); } catch { return false; } };
async function push(sub, v, msg) {
  if (!okHost(sub.e)) return 410;
  const r = await fetch(sub.e, { method: 'POST', headers: { TTL: '21600', Urgency: 'normal', 'Content-Encoding': 'aes128gcm', 'Content-Type': 'application/octet-stream', Authorization: vapidHeader(sub.e, v) }, body: encrypt(JSON.stringify(msg), sub.p, sub.a), signal: AbortSignal.timeout(20000) });
  return r.status;
}

/* ---- Firestore over REST ---- */
const dec = v => 'mapValue' in v ? Object.fromEntries(Object.entries(v.mapValue.fields || {}).map(([k, x]) => [k, dec(x)])) : 'arrayValue' in v ? (v.arrayValue.values || []).map(dec) : 'integerValue' in v ? +v.integerValue : 'nullValue' in v ? null : Object.values(v)[0];
const enc = v => v === null || v === undefined ? { nullValue: null } : typeof v === 'string' ? { stringValue: v } : typeof v === 'boolean' ? { booleanValue: v } : typeof v === 'number' ? Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v } : Array.isArray(v) ? { arrayValue: { values: v.map(enc) } } : { mapValue: { fields: Object.fromEntries(Object.entries(v).map(([k, x]) => [k, enc(x)])) } };
async function store(key) {
  const now = Math.floor(Date.now() / 1000), h = b64(JSON.stringify({ alg: 'RS256', typ: 'JWT' })) + '.' + b64(JSON.stringify({ iss: key.client_email, scope: 'https://www.googleapis.com/auth/datastore', aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600 }));
  const jwt = h + '.' + b64(crypto.sign('sha256', Buffer.from(h), key.private_key));
  const t = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: jwt }) }); if (!t.ok) throw new Error('Google login failed: ' + t.status);
  const H = { Authorization: 'Bearer ' + (await t.json()).access_token }, base = `https://firestore.googleapis.com/v1/projects/${key.project_id}/databases/(default)/documents/`;
  const go = async (p, o) => { const r = await fetch(base + p, { ...o, headers: H }); if (r.status === 404) return null; if (!r.ok) throw new Error('Firestore: ' + r.status); return r.json(); };
  return {
    get: async p => { const d = await go(p); return d && dec({ mapValue: d }); },
    list: async p => (((await go(p + '?pageSize=50')) || {}).documents || []).map(d => ({ id: d.name.split('/').pop(), ...dec({ mapValue: d }) })),
    set: (p, v) => go(p, { method: 'PATCH', body: JSON.stringify({ fields: enc(v).mapValue.fields }) }),
    drop: (p, field) => go(p + '?updateMask.fieldPaths=' + encodeURIComponent(field), { method: 'PATCH', body: JSON.stringify({ fields: {} }) })
  };
}

/* ---- what to send ---- */
const add = (d, n) => new Date(Date.parse(d + 'T12:00Z') + n * 864e5).toISOString().slice(0, 10);
export function berlin(ms) { const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(ms).map(x => [x.type, x.value])); return { d: `${p.year}-${p.month}-${p.day}`, h: +p.hour + p.minute / 60 }; }
export function plan(me, mate, conf, sent, ms) {
  const { d, h } = berlin(ms), out = [], at = typeof conf.h === 'number' ? conf.h : 18, first = me.name, o = mate && mate.name;
  const n = mate && mate.nudge;
  if (n && NUDGES[n.i] && n.at > (sent.n || 0) && ms - n.at < 864e5 && n.at <= ms + 6e5 && h >= 7.5 && h < 22) out.push({ kind: 'n', mark: { n: n.at }, msg: { t: `${o}: „${NUDGES[n.i]}“`, b: 'Tap to see the duel.', u: '#duell', g: 'a2-msg' } });
  if (sent.d !== d && h >= at && h < Math.min(at + 8, 23) && !(me.dq && me.dq.d === d)) {
    const q = daily(d), mon = add(d, -((new Date(d + 'T12:00Z').getUTCDay() + 6) % 7)), X = b => +((b && b.wk) || {})[mon] || 0, gap = X(mate) - X(me), act = Array.isArray(me.act) ? me.act : [];
    let run = 0; for (let y = add(d, -1); act.includes(y); y = add(y, -1)) run++;
    const lines = []; if (mate && mate.dq && mate.dq.d === d) lines.push(`${o} has already answered.`);
    if (gap > 0) lines.push(`${o} is ${gap} XP ahead this week.`); else if (gap < 0 && mate) lines.push(`You lead by ${-gap} XP. Keep it.`);
    if (run > 1 && !act.includes(d)) lines.push(`Your ${run}-day streak is waiting.`);
    out.push({ kind: 'd', mark: { d }, msg: { t: q.q, b: q.hook + (lines.length ? '\n' + lines[Math.floor(Date.parse(d) / 864e5) % lines.length] : ''), u: '#frage', g: 'a2-day' } });
  }
  return out;
}
export async function run(db, send, ms = Date.now()) {
  let v = await db.get('server/vapid'); if (!v || !v.priv) { v = newVapid(); await db.set('server/vapid', v); }
  const all = await db.list('board'), pk = all.find(b => b.id === 'push'); if (!pk || pk.key !== v.pub) await db.set('board/push', { key: v.pub });
  const people = all.filter(b => b.id !== 'push' && (b.name === 'Sushil' || b.name === 'Jenisha')), sent = (await db.get('server/sent')) || {}, c = { sent: 0, gone: 0, failed: 0 };
  for (const me of people) {
    const conf = await db.get(`users/${me.id}/data/push`), subs = Object.entries((conf && conf.subs) || {}); if (!subs.length) continue;
    for (const p of plan(me, people.find(x => x.name !== me.name), conf, sent[me.id] || {}, ms)) {
      let ok = 0;
      for (const [id, s] of subs) {
        let st = 0; try { st = await send(s, v, p.msg); } catch { }
        if (st >= 200 && st < 300) { ok++; c.sent++; } else if (st === 404 || st === 410) { c.gone++; if (/^d[a-z0-9]+$/.test(id)) await db.drop(`users/${me.id}/data/push`, `subs.${id}`); } else { c.failed++; console.log('push service answered', st); }
      }
      if (ok) { sent[me.id] = { ...sent[me.id], ...p.mark }; await db.set('server/sent', sent); }
    }
  }
  return c;
}
/* for the log: only counts, no names. How many learners have switched it on, over which push services, and is a message still waiting? */
export async function status(db, ms = Date.now()) {
  const people = (await db.list('board')).filter(b => b.name === 'Sushil' || b.name === 'Jenisha'), sent = (await db.get('server/sent')) || {}, host = {}; let on = 0, wait = 0;
  for (const me of people) {
    const subs = Object.values(((await db.get(`users/${me.id}/data/push`)) || {}).subs || {}), mate = people.find(x => x.name !== me.name), n = mate && mate.nudge; if (subs.length) on++;
    for (const s of subs) { const h = okHost(s.e) ? new URL(s.e).hostname : 'other'; host[h] = (host[h] || 0) + 1; }
    if (n && NUDGES[n.i] && n.at > ((sent[me.id] || {}).n || 0) && ms - n.at < 864e5) wait++;
  }
  return `learners ${people.length}, switched on ${on}, devices ${JSON.stringify(host)}, messages waiting ${wait}`;
}
/* started by hand with "test": one real notification to the devices of the owner */
export async function test(db, send) {
  const v = await db.get('server/vapid'), me = (await db.list('board')).find(b => b.name === 'Sushil'), subs = Object.values(((me && await db.get(`users/${me.id}/data/push`)) || {}).subs || {}), out = [];
  for (const s of subs) { let st = 0; try { st = await send(s, v, { t: 'Test: your notifications work', b: 'This one came the real way, from the sender to your phone.', u: '#duell', g: 'a2-test' }); } catch { } out.push(st); }
  return `test: ${subs.length} devices, answers ${out.join(' ')}`;
}
/* GitHub starts scheduled jobs hours late or skips them. So the first run of a day stays until every message of that day is out. */
export async function waiting(db, ms = Date.now()) {
  const { d, h } = berlin(ms), sent = (await db.get('server/sent')) || {}; let last = 0;
  for (const me of (await db.list('board')).filter(b => b.name === 'Sushil' || b.name === 'Jenisha')) {
    const conf = await db.get(`users/${me.id}/data/push`); if (!conf || !Object.keys(conf.subs || {}).length) continue;
    const at = typeof conf.h === 'number' ? conf.h : 18; if (h < at && (sent[me.id] || {}).d !== d && !(me.dq && me.dq.d === d)) last = Math.max(last, at);
  }
  return last ? (last - h) * 36e5 : 0; // time until the last message of today, 0 = nothing left
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (!process.env.FIREBASE_KEY) console.log('Not switched on yet: the secret FIREBASE_KEY is missing.');
  else {
    let key; try { key = JSON.parse(process.env.FIREBASE_KEY); } catch { throw new Error('FIREBASE_KEY is not the complete JSON file.'); }
    const end = Date.now() + 5.5 * 36e5; { const db = await store(key); console.log(await status(db)); if (process.env.A2_TEST === 'true') console.log(await test(db, push)); }
    for (;;) {
      const db = await store(key), c = await run(db, push), w = await waiting(db); console.log(`sent ${c.sent}, expired ${c.gone}, failed ${c.failed}, ${w ? 'next in ' + Math.ceil(w / 6e4) + ' min or less' : 'nothing left today'}`);
      if (!w) break;
      if (Date.now() > end) { if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, 'again=1\n'); break; }
      await new Promise(r => setTimeout(r, Math.min(w + 3e4, 10 * 6e4)));
    }
  }
}
