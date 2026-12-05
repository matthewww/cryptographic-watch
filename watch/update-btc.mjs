// Appends new daily points to docs/btc.js. Source stamps each value at 00:00 UTC.
import fs from 'node:fs';
const file = 'docs/btc.js';
const src = fs.readFileSync(file, 'utf8');
const BTC = JSON.parse(src.slice(src.indexOf('[['), src.lastIndexOf(']') + 1));
const res = await fetch('https://api.blockchain.info/charts/market-price?timespan=60days&format=json&sampled=false');
if (!res.ok) throw new Error('price fetch failed: ' + res.status);
const last = BTC.at(-1)[0];
const fresh = (await res.json()).values
  .map(v => [v.x * 1000, Math.round(v.y)])
  .filter(([t, y]) => t > last && y > 0);
if (!fresh.length) console.log('btc.js already current');
else {
  BTC.push(...fresh);
  const day = new Date(BTC.at(-1)[0]).toISOString().slice(0, 10);
  fs.writeFileSync(file, `// Daily BTC/USD market price from api.blockchain.info/charts/market-price, to ${day}. Each value is stamped 00:00 UTC. [ms, USD]
window.BTC = ${JSON.stringify(BTC)};
`);
  console.log(`added ${fresh.length} point(s), now to ${day}`);
}
