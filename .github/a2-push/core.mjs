/* Notifications for the learners of deutsch-a2 (Web Push): the daily question and the messages of the duel.
   What to send, how to send it and where it is noted. No packages; runs in Node and in a Cloudflare Worker.
   Logs can be public: only counts, never names, addresses or keys. */
import DAILY from '../../deutsch-a2/daily.js';
const { daily } = DAILY, C = globalThis.crypto, S = C.subtle, te = new TextEncoder();
const TZ = 'Europe/Berlin', SITE = 'https://sushil2656.github.io/deutsch-a2/', DAY = 864e5;
export const FROM = 7.5, TO = 22; /* messages only between 7:30 and 22:00, so they wake nobody; the site says the same */
const NUDGES = [['Los, du schaffst das!', 'Come on, you can do it!'], ['Ich hole dich ein!', 'I’m catching up with you!'], ['Super gemacht!', 'Well done!'], ['Heute gewinne ich!', 'Today I win!'], ['Lernen wir zusammen?', 'Shall we study together?'], ['Danach trinken wir einen Kaffee!', 'After that we’ll have a coffee!']]; /* same order as in app.js */

/* ---- Web Push: RFC 8291 (encryption) and RFC 8292 (VAPID) ---- */
export const b64 = b => btoa(Array.from(new Uint8Array(b), x => String.fromCharCode(x)).join('')).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
export const unb64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const cat = (...a) => { const o = new Uint8Array(a.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of a) { o.set(x, i); i += x.length; } return o; };
const EC = { name: 'ECDH', namedCurve: 'P-256' };
const hkdf = async (salt, ikm, info, len) => new Uint8Array(await S.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt, info }, await S.importKey('raw', ikm, 'HKDF', false, ['deriveBits']), len * 8));
export async function encrypt(text, p256dh, auth) {
  const ua = unb64(p256dh), me = await S.generateKey(EC, true, ['deriveBits']), pub = new Uint8Array(await S.exportKey('raw', me.publicKey)), salt = C.getRandomValues(new Uint8Array(16));
  const shared = new Uint8Array(await S.deriveBits({ name: 'ECDH', public: await S.importKey('raw', ua, EC, false, []) }, me.privateKey, 256));
  const ikm = await hkdf(unb64(auth), shared, cat(te.encode('WebPush: info\0'), ua, pub), 32);
  const key = await S.importKey('raw', await hkdf(salt, ikm, te.encode('Content-Encoding: aes128gcm\0'), 16), 'AES-GCM', false, ['encrypt']), iv = await hkdf(salt, ikm, te.encode('Content-Encoding: nonce\0'), 12);
  return cat(salt, new Uint8Array([0, 0, 16, 0, pub.length]), pub, new Uint8Array(await S.encrypt({ name: 'AES-GCM', iv }, key, cat(te.encode(text), new Uint8Array([2])))));
}
export async function newVapid() {
  const k = await S.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign']), j = await S.exportKey('jwk', k.privateKey);
  return { pub: b64(cat(new Uint8Array([4]), unb64(j.x), unb64(j.y))), priv: j.d };
}
export async function vapidHeader(endpoint, v, now = Date.now()) {
  const p = unb64(v.pub), key = await S.importKey('jwk', { kty: 'EC', crv: 'P-256', x: b64(p.subarray(1, 33)), y: b64(p.subarray(33)), d: v.priv }, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  const h = b64(te.encode(JSON.stringify({ typ: 'JWT', alg: 'ES256' }))) + '.' + b64(te.encode(JSON.stringify({ aud: new URL(endpoint).origin, exp: Math.floor(now / 1000) + 43200, sub: SITE })));
  return `vapid t=${h}.${b64(await S.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, te.encode(h)))}, k=${v.pub}`;
}
/* only the real push services, never another address that somebody could store */
export const okHost = e => { try { const u = new URL(e); return u.protocol === 'https:' && /(^|\.)(push\.apple\.com|googleapis\.com|push\.services\.mozilla\.com|notify\.windows\.com)$/.test(u.hostname); } catch { return false; } };
export async function push(sub, v, msg) {
  if (!okHost(sub.e)) return 410;
  const r = await fetch(sub.e, { method: 'POST', headers: { TTL: '21600', Urgency: 'high', 'Content-Encoding': 'aes128gcm', 'Content-Type': 'application/octet-stream', Authorization: await vapidHeader(sub.e, v) }, body: await encrypt(JSON.stringify(msg), sub.p, sub.a), signal: AbortSignal.timeout(20000) });
  return r.status;
}

/* ---- Firestore over REST ---- */
const dec = v => 'mapValue' in v ? Object.fromEntries(Object.entries(v.mapValue.fields || {}).map(([k, x]) => [k, dec(x)])) : 'arrayValue' in v ? (v.arrayValue.values || []).map(dec) : 'integerValue' in v ? +v.integerValue : 'nullValue' in v ? null : Object.values(v)[0];
const enc = v => v === null || v === undefined ? { nullValue: null } : typeof v === 'string' ? { stringValue: v } : typeof v === 'boolean' ? { booleanValue: v } : typeof v === 'number' ? Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v } : Array.isArray(v) ? { arrayValue: { values: v.map(enc) } } : { mapValue: { fields: Object.fromEntries(Object.entries(v).map(([k, x]) => [k, enc(x)])) } };
export async function store(key) {
  const now = Math.floor(Date.now() / 1000), h = b64(te.encode(JSON.stringify({ alg: 'RS256', typ: 'JWT' }))) + '.' + b64(te.encode(JSON.stringify({ iss: key.client_email, scope: 'https://www.googleapis.com/auth/datastore', aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600 })));
  const rsa = { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, k = await S.importKey('pkcs8', unb64(key.private_key.replace(/-----[^-]+-----|\s/g, '')), rsa, false, ['sign']);
  const t = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: h + '.' + b64(await S.sign(rsa, k, te.encode(h))) }), signal: AbortSignal.timeout(20000) }); if (!t.ok) throw new Error('Google login failed: ' + t.status);
  const H = { Authorization: 'Bearer ' + (await t.json()).access_token }, base = `https://firestore.googleapis.com/v1/projects/${key.project_id}/databases/(default)/documents/`;
  const go = async (p, o) => { const r = await fetch(base + p, { ...o, headers: H, signal: AbortSignal.timeout(20000) }); if (r.status === 404) return null; if (!r.ok) throw new Error('Firestore: ' + r.status); return r.json(); };
  return {
    get: async p => { const d = await go(p); return d && dec({ mapValue: d }); },
    list: async p => (((await go(p + '?pageSize=50')) || {}).documents || []).map(d => ({ id: d.name.split('/').pop(), ...dec({ mapValue: d }) })),
    set: (p, v) => go(p, { method: 'PATCH', body: JSON.stringify({ fields: enc(v).mapValue.fields }) }),
    drop: (p, field) => go(p + '?updateMask.fieldPaths=' + encodeURIComponent(field), { method: 'PATCH', body: JSON.stringify({ fields: {} }) })
  };
}

/* ---- what to send ---- */
const add = (d, n) => new Date(Date.parse(d + 'T12:00Z') + n * DAY).toISOString().slice(0, 10), num = x => Math.max(0, Math.round(+x || 0));
export function berlin(ms) { const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(ms).map(x => [x.type, x.value])); return { d: `${p.year}-${p.month}-${p.day}`, h: +p.hour + p.minute / 60 }; }
/* One notification a day at the chosen time: the question, or the score of the duel if the question is already answered.
   Messages of the partner at once, between 7:30 and 22:00. A test when the learner asks for one. */
export function plan(me, mate, conf, sent, ms) {
  const { d, h } = berlin(ms), out = [], at = typeof conf.h === 'number' ? conf.h : 18, o = mate && mate.name;
  if (conf.test > (sent.t || 0) && ms - conf.test < 36e5) out.push({ mark: { t: conf.test }, msg: { t: 'It works!', b: `Messages${o ? ` from ${o}` : ''} and the question of the day arrive like this.`, u: '#duell', g: 'a2-test' } });
  if (mate && h >= FROM && h < TO) for (const n of [...(Array.isArray(mate.nudges) ? mate.nudges : []), mate.nudge].filter((n, i, a) => n && NUDGES[n.i] && a.findIndex(x => x && x.at === n.at) === i && n.at > (sent.n || 0) && ms - n.at < DAY && n.at <= ms + 6e5).sort((a, b) => a.at - b.at).slice(-3))
    out.push({ got: 1, mark: { n: n.at }, msg: { t: `${o}: ${NUDGES[n.i][0]}`, b: NUDGES[n.i][1], u: '#duell', g: 'a2-msg-' + n.at } });
  if (sent.d !== d && h >= at && h < Math.min(at + 8, 23)) {
    const wd = (new Date(d + 'T12:00Z').getUTCDay() + 6) % 7, mon = add(d, -wd), X = b => num(((b && b.wk) || {})[mon]), a = X(me), b = X(mate), act = Array.isArray(me.act) ? me.act : [];
    if (!(me.dq && me.dq.d === d)) {
      const q = daily(d), lines = []; let run = 0; for (let y = add(d, -1); act.includes(y); y = add(y, -1)) run++;
      if (mate && mate.dq && mate.dq.d === d) lines.push(`${o} has already answered.`);
      if (b > a) lines.push(`${o} is ${b - a} XP ahead this week.`); else if (a > b && mate) lines.push(`You lead by ${a - b} XP. Keep it.`);
      if (run > 1 && !act.includes(d)) lines.push(`Your ${run}-day streak is waiting.`);
      out.push({ mark: { d }, msg: { t: q.q, b: q.hook + (lines.length ? '\n' + lines[Math.floor(Date.parse(d) / DAY) % lines.length] : ''), u: '#frage', g: 'a2-day' } });
    } else if (mate && mate.wk) out.push({ mark: { d }, msg: { t: a > b ? `You lead ${o} by ${a - b} XP` : b > a ? `${o} is ${b - a} XP ahead of you` : a ? 'A draw. The next exercise decides!' : 'A fresh week, 0 to 0. Who starts?', b: `This week ${a} to ${b}, in total ${num(me.xp)} to ${num(mate.xp)}. ${wd === 6 ? 'Today is the last day!' : wd === 5 ? '2 days left.' : `${7 - wd} days left.`}`, u: '#duell', g: 'a2-day' } });
  }
  return out;
}
const LEARN = ['Sushil', 'Jenisha'], tries = {};
/* One look at everything. It notes on the shared board (board/push) who has notifications switched on and which message has arrived, so the site can show it. */
export async function run(db, send, ms = Date.now()) {
  let v = await db.get('server/vapid'); if (!v || !v.priv) { v = await newVapid(); await db.set('server/vapid', v); }
  const all = await db.list('board'), pk = all.find(b => b.id === 'push') || {}, people = all.filter(b => LEARN.includes(b.name)), sent = (await db.get('server/sent')) || {}, c = { sent: 0, gone: 0, failed: 0 };
  const on = {}, got = { ...pk.got };
  for (const me of people) {
    const conf = await db.get(`users/${me.id}/data/push`), subs = Object.entries((conf && conf.subs) || {}); on[me.id] = subs.length; if (!subs.length) continue;
    for (const p of plan(me, people.find(x => x.name !== me.name), conf, sent[me.id] || {}, ms)) {
      let ok = 0; const id0 = me.id + JSON.stringify(p.mark); if (tries[id0] >= 4) continue; /* refused four times: leave it */
      for (const [id, s] of subs) {
        let st = 0; try { st = await send(s, v, p.msg); } catch { }
        if (st >= 200 && st < 300) { ok++; c.sent++; } else if (st === 404 || st === 410) { c.gone++; on[me.id]--; if (/^d[a-z0-9]+$/.test(id)) await db.drop(`users/${me.id}/data/push`, `subs.${id}`); } else { c.failed++; console.log('push service answered', st); }
      }
      if (ok) { sent[me.id] = { ...sent[me.id], ...p.mark }; await db.set('server/sent', sent); if (p.got) got[me.id] = { n: p.mark.n, t: ms }; } else tries[id0] = (tries[id0] || 0) + 1;
    }
  }
  const nb = { key: v.pub, on, got }, same = (a, b) => JSON.stringify(Object.entries(a || {}).sort()) === JSON.stringify(Object.entries(b || {}).sort());
  if (pk.key !== nb.key || !same(pk.on, on) || !Object.keys(got).every(k => (pk.got || {})[k] && pk.got[k].n === got[k].n)) await db.set('board/push', nb);
  return c;
}
/* for a check by hand: how many learners have switched it on, over which push services? */
export async function status(db) {
  const people = (await db.list('board')).filter(b => LEARN.includes(b.name)), host = {}; let on = 0;
  for (const me of people) { const subs = Object.values(((await db.get(`users/${me.id}/data/push`)) || {}).subs || {}); if (subs.length) on++; for (const s of subs) { const h = okHost(s.e) ? new URL(s.e).hostname : 'other'; host[h] = (host[h] || 0) + 1; } }
  return `learners ${people.length}, switched on ${on}, devices: ${Object.entries(host).map(x => x.join(' ')).join(', ') || 'none'}`;
}
/* started by hand with "test": one real notification to the devices of the owner; returns the answers of the push service */
export async function test(db, send) {
  const v = await db.get('server/vapid'), all = await db.list('board'), me = all.find(b => b.name === LEARN[0]), subs = me ? Object.values(((await db.get(`users/${me.id}/data/push`)) || {}).subs || {}) : [], out = [];
  for (const s of subs) out.push(await send(s, v, { t: 'It works!', b: `Messages from ${LEARN[1]} and the question of the day arrive like this.`, u: '#duell', g: 'a2-test' }).catch(() => 0));
  return `test: ${subs.length} devices, answers ${out.join(' ')}`;
}
