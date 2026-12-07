// Sentinel: a cheap, model-free poll that decides whether the main watch should run now.
// It keeps no state of its own. "New" means published after the last real check, which is
// the last commit to watch/state.md (the main run rewrites that file every time it checks).
// Usage: node watch/sentinel.mjs            (needs GITHUB_REPOSITORY; GH_TOKEN optional)
//        node watch/sentinel.mjs --selftest
import fs from 'node:fs';
import assert from 'node:assert';

const num = (k, d) => +(process.env[k] || d);
const COOLDOWN_MIN = num('COOLDOWN_MIN', 60);        // never trigger within this long of a main run
const NEWS_MIN_OUTLETS = num('NEWS_MIN_OUTLETS', 6); // distinct outlets with a new on-topic headline
const URGENT_MIN_OUTLETS = num('URGENT_MIN_OUTLETS', 2); // same, for headlines with urgent wording
const HN_MIN_POINTS = num('HN_MIN_POINTS', 100);
const BTC_MOVE_PCT = num('BTC_MOVE_PCT', 4);         // move over about three hours

const TOPIC = /quantum|cryptograph|encryption|elliptic|\bECC\b|P-256|P-384|secp256k1|BN254|\bRSA\b|ML-KEM|ML-DSA/i;
const URGENT = /\bbroken\b|\bbreaks?\b|\bcracked\b|\bexploit|CVE-\d|emergency|zero-day|findings|publish(es|ed)|reveal(s|ed)|\bstolen\b|\bhalts?\b/i;
// ePrint is all cryptography, so only attack-shaped titles on the curves and RSA count there.
const EPRINT = /ECDLP|discrete log|index calculus|P-256|secp256k1|BN254|factori[sz]|elliptic curve.*(attack|break|cryptanaly)|(attack|break|cryptanaly).*elliptic curve/i;

const NEWS = ['encryption warning elliptic curve', 'Anthropic OpenAI cryptography', 'bitcoin quantum secp256k1', 'post-quantum NSA CISA guidance'];
const FEEDS = [
  ['IACR ePrint', 'https://eprint.iacr.org/rss/rss.xml', EPRINT],
  ['NIST', 'https://www.nist.gov/news-events/news/rss.xml', TOPIC],
  ['CISA', 'https://www.cisa.gov/cybersecurity-advisories/all.xml', TOPIC],
  ['Cloudflare', 'https://blog.cloudflare.com/rss/', TOPIC],
  ['Ethereum Foundation', 'https://blog.ethereum.org/feed.xml', TOPIC],
  ['OpenAI', 'https://openai.com/news/rss.xml', TOPIC],
];
const HN = ['quantum', 'elliptic curve', 'cryptography', 'encryption'];

const decode = s => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'");
const tag = (s, t) => decode(((s.match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`)) || [])[1] || '').replace(/<!\[CDATA\[|\]\]>/g, '').trim());
// RSS <item> and Atom <entry> alike: title, publish time, and the outlet when the feed names one.
const items = xml => (xml.match(/<(item|entry)[\s>][\s\S]*?<\/\1>/g) || []).map(x => ({
  title: tag(x, 'title'), source: tag(x, 'source'),
  t: Date.parse(tag(x, 'pubDate') || tag(x, 'published') || tag(x, 'updated') || tag(x, 'dc:date')),
}));

async function get(url, json) {
  const gh = url.startsWith('https://api.github.com/') && process.env.GH_TOKEN;
  const r = await fetch(url, { signal: AbortSignal.timeout(20000),
    headers: { 'User-Agent': 'sentinel', ...(gh ? { Authorization: `Bearer ${process.env.GH_TOKEN}` } : {}) } });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return json ? r.json() : r.text();
}

// Each signal returns a list of reasons to run; an empty list means quiet.
async function news(since) {
  const all = (await Promise.all(NEWS.map(q =>
    get(`https://news.google.com/rss/search?q=${encodeURIComponent(q + ' when:1d')}&hl=en-US&gl=US&ceid=US:en`).then(items).catch(() => []))))
    .flat().filter(i => i.t > since && TOPIC.test(i.title));
  const outlets = l => new Set(l.map(i => i.source || i.title)).size;
  const urgent = all.filter(i => URGENT.test(i.title));
  const out = [];
  if (outlets(all) >= NEWS_MIN_OUTLETS) out.push(`news: ${outlets(all)} outlets with new headlines`);
  if (outlets(urgent) >= URGENT_MIN_OUTLETS) out.push(`urgent news: ${outlets(urgent)} outlets, e.g. "${urgent[0].title}"`);
  return out;
}
async function feeds(since) {
  const out = [];
  await Promise.all(FEEDS.map(async ([name, url, re]) => {
    try { for (const i of items(await get(url))) if (i.t > since && re.test(i.title)) out.push(`${name}: "${i.title}"`); }
    catch (e) { console.log(`  (feed skipped: ${name}: ${e.message})`); }
  }));
  return out;
}
async function hn(since) {
  const seen = new Set(), out = [];
  for (const q of HN) {
    const r = await get(`https://hn.algolia.com/api/v1/search_by_date?query=${encodeURIComponent(q)}&tags=story&numericFilters=created_at_i>${Math.floor(since / 1000)},points>${HN_MIN_POINTS}`, true);
    for (const h of r.hits) if (TOPIC.test(h.title) && !seen.has(h.objectID)) { seen.add(h.objectID); out.push(`Hacker News (${h.points} points): "${h.title}"`); }
  }
  return out;
}
async function btc() {
  const c = Object.values((await get('https://api.kraken.com/0/public/OHLC?pair=XBTUSD&interval=60', true)).result)[0];
  const now = +c.at(-1)[4], then = +c.at(-4)[4], pct = (now / then - 1) * 100;
  return Math.abs(pct) >= BTC_MOVE_PCT ? [`BTC ${pct > 0 ? '+' : ''}${pct.toFixed(1)}% in three hours, now $${Math.round(now)}`] : [];
}

async function main() {
  const repo = process.env.GITHUB_REPOSITORY, api = `https://api.github.com/repos/${repo}`;
  const lastCheck = Date.parse((await get(`${api}/commits?path=watch/state.md&per_page=1`, true))[0].commit.committer.date);
  const lastRun = Date.parse((await get(`${api}/actions/workflows/situation-watch.yml/runs?per_page=1`, true)).workflow_runs[0]?.created_at) || 0;
  const mins = t => Math.round((Date.now() - t) / 60e3);
  console.log(`last real check ${mins(lastCheck)} min ago, last main run started ${mins(lastRun)} min ago`);
  if (mins(Math.max(lastCheck, lastRun)) < COOLDOWN_MIN) return console.log(`inside the ${COOLDOWN_MIN} min cooldown: no trigger`);

  const since = lastCheck - 10 * 60e3;   // the main run reads its sources a few minutes before it commits
  const reasons = (await Promise.all([news, feeds, hn, btc].map(f => f(since).catch(e => (console.log(`  (signal skipped: ${f.name}: ${e.message})`), [])))))
    .flat();
  if (!reasons.length) return console.log('quiet: no trigger');
  console.log('TRIGGER\n- ' + reasons.join('\n- '));
  if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, 'trigger=true\n');
  if (process.env.REASONS_FILE) fs.writeFileSync(process.env.REASONS_FILE, reasons.join('\n'));   // handed to the main run
}

if (process.argv.includes('--selftest')) {
  const x = items(`<rss><item><title><![CDATA[P-256 &amp; friends]]></title><pubDate>Mon, 07 Dec 2026 10:00:00 GMT</pubDate><source url="x">Wire</source></item>
    <entry><title>Atom one</title><updated>2026-12-07T11:00:00Z</updated></entry></rss>`);
  assert.deepStrictEqual(x.map(i => [i.title, i.source, i.t]), [['P-256 & friends', 'Wire', Date.UTC(2026, 11, 7, 10)], ['Atom one', '', Date.UTC(2026, 11, 7, 11)]]);
  assert(TOPIC.test(x[0].title) && !TOPIC.test('Local sports roundup') && URGENT.test('Curve broken') && EPRINT.test('A faster attack on elliptic curve logs'));
  console.log('selftest ok');
} else await main();
