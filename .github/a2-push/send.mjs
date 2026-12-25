/* The sender on GitHub Actions: looks every 20 seconds between 7:30 and 22:00 (Berlin). See core.mjs.
   Needs one repository secret, FIREBASE_KEY: the service account key (JSON) of the Firebase project. */
import { appendFileSync } from 'node:fs';
import { store, run, push, status, test, berlin, FROM, TO } from './core.mjs';
const sleep = ms => new Promise(r => setTimeout(r, ms));
if (!process.env.FIREBASE_KEY) console.log('Not switched on yet: the secret FIREBASE_KEY is missing.');
else {
  let key; try { key = JSON.parse(process.env.FIREBASE_KEY); } catch { throw new Error('FIREBASE_KEY is not the complete JSON file.'); }
  const end = Date.now() + 5.6 * 36e5; let db, until = 0, bad = 0, said = 0, total = 0;
  for (;;) {
    const { h } = berlin(Date.now()); let c = null;
    try {
      if (Date.now() > until) { db = await store(key); if (!until) { console.log(await status(db)); if (process.env.A2_TEST === 'true') console.log(await test(db, push)); } until = Date.now() + 50 * 6e4; }
      c = await run(db, push); total += c.sent; bad = 0;
    } catch (e) { bad++; until = Math.min(until, 1); console.log('problem', bad, String(e.message || e).slice(0, 60)); if (bad > 20) process.exit(1); }
    if (c && (c.sent || c.gone || c.failed || Date.now() - said > 36e5)) { said = Date.now(); console.log(`sent ${c.sent}, expired ${c.gone}, failed ${c.failed} (in this run ${total})`); }
    if (h >= TO || h < 3) { console.log('Night: nothing to do until the morning.'); break; } /* GitHub's own timer starts the next run */
    if (Date.now() > end) { if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, 'again=1\n'); break; }
    await sleep(bad ? 6e4 : h < FROM ? Math.min((FROM - h) * 36e5 + 5e3, 6e5) : 2e4);
  }
}
