// The migration out of quantum-vulnerable bitcoin addresses, in published counts
// only: every number here is something a named source counted and published,
// never an interpolation. docs/migration.html renders this file.
//
// The watch job (see watch/prompt.md, "Migration tracker") adds a point when a
// new quantification appears (Glassnode, Chainalysis, an exchange's own
// statement) and logs the change. Keep the file valid JavaScript: a broken
// file breaks the page. Read it back after writing.
window.MIGRATION = {
  // The date the newest share point covers, YYYY-MM-DD. The page's "Updated" stamp reads it.
  updated: "2026-12-13",
  // 17 December 2026 check: no new published quantification of the vulnerable
  // share appeared — the "2 million BTC" headlines this day are CryptoQuant
  // founder Ki Young Ju's worst-case commentary (echoing Standard Chartered's
  // 12 December figure), not a new count, and stay out under the tracker's rules.

  // What changed on this page, newest first. d: a date label; t: one or two
  // sentences; u and n: an optional link and the name it reads as.
  log: [
    { d: "18 December 2026", t: "Galaxy Research (Alex Thorn) names and sizes six migrations out of quantum-vulnerable addresses since late October: Coinbase 785,000 BTC, Binance 526,000, Upbit 201,000, River 32,000, Boerse Stuttgart Digital 27,000 and an early miner (\"the OG Miner\", owner unconfirmed) 20,000 — about 7.9% of supply, five confirmed by the businesses themselves. Because every self-transfer resets coin age and cost basis, recorded long-term-holder supply fell 1.48m BTC since 30 November but only 0.70m migration-adjusted — 789,000 BTC of old coins now sit misclassified as short-term supply. Three new movers enter the sweeps list below; the Galaxy counts for Coinbase, Binance and Upbit sit alongside the earlier per-move figures (CryptoQuant's 506,400 BTC across Binance's two tranches, for instance) as estimates over slightly different windows.", u: "https://www.galaxy.com/insights/research/bitcoin-migrations-distort-onchain-metrics/", n: "Galaxy Research" },
    { d: "16 December 2026", t: "BiT Global completes the WBTC reserve migration: more than 115,000 BTC (~$5.59bn) moved into fresh addresses whose public keys have never appeared on-chain, on BitGo's wallet infrastructure with a \"Quantum Risk Score\" tool, backing staying above 100%. The full reserve, after the first 3,132 BTC tranche of 12 December; completion announced in a Business Wire release, with coverage of the move from 14 December.", u: "https://www.tradingview.com/news/cryptobriefing:db2e53a9e094b:0-bit-global-moves-over-115-000-wbtc-reserve-bitcoin-to-new-addresses-using-bitgo-quantum-risk-tools/", n: "Crypto Briefing (BitGo/BiT Global announcement)" },
    { d: "16 December 2026", t: "Galaxy Research quantifies the oldest coins: a record 23,100 BTC dormant fifteen-plus years moved in the 30 days through 14 December — ten times the previous 30-day record — with a record 128,773 BTC dormant five-plus years, none of it to exchanges; 20,250 BTC of it from 2009–10 block rewards, including 19,860 BTC from 397 rewards tied to a single early miner (Kairos had counted ~18,450 from the same miner). Coinbase also confirms the cold-storage rotation promised for 16 December is under way.", u: "https://www.tradingview.com/news/cointelegraph:97be72d90094b:0-bitcoin-dormant-for-15-years-moves-at-record-pace-galaxy/", n: "Cointelegraph (Galaxy Research; also Blockonomi, BeInCrypto)" },
    { d: "16 December 2026", t: "CryptoQuant publishes its own count: exposed supply at 6.35 million BTC, 31.6% of circulating, on 13 December — down 880,000 from end-November — and traces a second Binance tranche of 165,900 BTC on 11–12 December, leaving 506,400 BTC in nine never-spent cold wallets.", u: "https://www.tokenpost.com/news/technology/76289", n: "TokenPost (CryptoQuant insight; also FXStreet)" },
    { d: "15 December 2026", t: "CryptoQuant traces the earliest miners: 20,250 BTC of 2009–10 block rewards moved 3–9 December out of legacy P2PK outputs into key-hiding SegWit addresses, none to exchanges; Kairos Research separately counts about 18,450 BTC from one early miner (single source).", u: "https://cryptobriefing.com/bitcoin-early-miners-move-20250-btc-public-keys/", n: "Crypto Briefing (CryptoQuant data)" },
    { d: "14 December 2026", t: "Glassnode's newest count: exposed supply down about 910,000 BTC to about 6.36 million between 3 and 12 December — 31.6% of supply, below the level of a year earlier. Chainalysis still puts the share at 33% through 10 December by its own method.", u: "https://www.cryptopolitan.com/bitcoin-quantum-exposed-supply-falls/", n: "Cryptopolitan (Glassnode data)" },
    { d: "13 December 2026", t: "BIT Global Trust executes its WBTC reserve plan: about 3,132 BTC moved in two on-chain transfers to fresh reserve addresses — the first published amount for the trust's move.", u: "https://thedefiant.io/news/security/wbtc-starts-moving-bitcoin-reserves-to-cut-quantum-risk", n: "The Defiant" },
    { d: "13 December 2026", t: "The tracker opens, carrying the published counts so far: the share series, Chainalysis's first full week, and the four named custodian moves." },
    { d: "11 December 2026", t: "Chainalysis publishes the story's first full-week count: more than $30bn left vulnerable addresses in 610,000+ transactions, taking the vulnerable share from 35.9% to 33%, and nearly $1bn of long-dormant coins resurfaced.", u: "https://www.chainalysis.com/blog/quantum-vulnerable-bitcoin-addresses-december-2026/", n: "Chainalysis blog" },
    { d: "10 December 2026", t: "Upbit's sweep lands: Glassnode puts the exposed share of supply at about 33%, down from about 36% on 2 December, after the Binance, Coinbase and Upbit moves.", u: "https://cryptobriefing.com/upbit-quantum-exposed-bitcoin-593000-btc-drop/", n: "Glassnode on X, via Crypto Briefing" }
  ],

  // The vulnerable share of the bitcoin supply, one point per published
  // quantification, oldest first. pct: per cent of all bitcoin behind exposed
  // public keys; btc: the absolute count in millions, when the source gives
  // one; who, u and n: the source; note: one clause of context.
  share: [
    { iso: "2026-12-02", pct: 36, btc: null, who: "Glassnode", u: "https://cryptobriefing.com/upbit-quantum-exposed-bitcoin-593000-btc-drop/", n: "Glassnode on X, via Crypto Briefing", note: "the baseline before the exchange sweeps; Glassnode counts 593,000\u2013604,000 BTC leaving these addresses between 2 and 11 December" },
    { iso: "2026-12-04", pct: 35.9, btc: null, who: "Chainalysis", u: "https://www.chainalysis.com/blog/quantum-vulnerable-bitcoin-addresses-december-2026/", n: "Chainalysis blog", note: "the start of the week Chainalysis counts" },
    { iso: "2026-12-06", pct: 35.6, btc: 7.16, who: "Delving Bitcoin analysis", u: null, n: "a Delving Bitcoin analysis, 6 December", note: "about 7.16 million BTC, 35.6% of the UTXO set, behind exposed public keys" },
    { iso: "2026-12-11", pct: 33, btc: 6.84, who: "Glassnode", u: "https://cryptobriefing.com/upbit-quantum-exposed-bitcoin-593000-btc-drop/", n: "Glassnode on X, via Crypto Briefing", note: "about 6.84 million BTC after the Upbit sweep; Chainalysis puts the same week at 35.9% to 33%" },
    { iso: "2026-12-12", pct: 31.6, btc: 6.36, who: "Glassnode", u: "https://www.cryptopolitan.com/bitcoin-quantum-exposed-supply-falls/", n: "Glassnode, via Cryptopolitan", note: "about 910,000 BTC left exposed addresses between 3 and 12 December, from 7.27 million — below the level of a year earlier; Chainalysis puts it at 33% through 10 December by its own method" },
    { iso: "2026-12-13", pct: 31.6, btc: 6.35, who: "CryptoQuant", u: "https://www.tokenpost.com/news/technology/76289", n: "CryptoQuant insight, via TokenPost", note: "published 15 December; matches Glassnode's 31.6% of a day earlier, and counts a 7.27 million BTC (36.1%) peak on 3 December and 7.23 million at end-November" }
  ],

  // Full-week quantifications, oldest first, one row per report. end: the date
  // the counted week ends, YYYY-MM-DD; moved, txs and share: the headline
  // figures as the source states them; t: everything else the report adds.
  weeks: [
    {
      end: "2026-12-11",
      moved: "More than $30bn",
      txs: "610,000+",
      share: "35.9% to 33%",
      t: "Nearly $1bn of long-dormant lost coins resurfaced, 1% of the roughly 2 million BTC of vulnerable lost supply, including a 50-BTC block reward from May 2009 moved after 17 years. Non-custodial wallets moved 7.6x their usual volume and service wallets 4.4x; exchanges and financial institutions rotated client funds. Only 3% of the traced lost-coin bitcoin went straight to exchanges.",
      u: "https://www.chainalysis.com/blog/quantum-vulnerable-bitcoin-addresses-december-2026/",
      n: "Chainalysis blog"
    }
  ],

  // Named custodian moves, oldest first, dated by when the coin moved or the
  // plan was stated. who: the mover; amount: the best public estimate, or null;
  // t: what happened, written to follow the colon after the amount;
  // u and n: the source.
  sweeps: [
    {
      iso: "2026-12-03",
      who: "Satoshi-era early miners (CryptoQuant trace)",
      amount: "20,250 BTC",
      t: "of block rewards earned in 2009–2010 moved between 3 and 9 December out of legacy P2PK outputs, whose public keys sit exposed, into newer SegWit addresses that hide keys — none of it to exchanges or OTC desks, so the holders do not appear to be selling. Kairos Research separately traces about 18,450 BTC moved by a single well-known early miner (single source).",
      u: "https://cryptobriefing.com/bitcoin-early-miners-move-20250-btc-public-keys/",
      n: "Crypto Briefing (CryptoQuant data; also The Crypto Times, TradingView)"
    },
    {
      iso: "2026-12-04",
      who: "Coinbase",
      amount: null,
      t: "begins moving its Bitcoin into single-use, key-hiding wallet structures, with further rotation from 16 December; every Bitcoin holding is to be quantum-resistant by 19 January 2027.",
      u: "https://www.coinbase.com/blog/coinbase-s-product-readiness-for-post-quantum-and-other-cryptography-updates",
      n: "Coinbase blog (details via Coin Edition)"
    },
    {
      iso: "2026-12-06",
      who: "Binance",
      amount: "about 340,526 BTC",
      t: "leave nine old cold-storage addresses for eight fresh SegWit addresses whose public keys had never appeared on-chain, after a 0.1 BTC test on 5 December; planned internal transfers, also part of the security overhaul after October's hack.",
      u: "https://decrypt.co/384764/binance-moves-15-billion-bitcoin-wallets-ai-quantum-security-fears",
      n: "Decrypt (Galaxy Research trace)"
    },
    {
      iso: "2026-12-10",
      who: "Upbit",
      amount: "an estimated 100,000\u2013200,940 BTC",
      t: "moves from legacy P2PKH addresses, whose public keys sit exposed, into fresh SegWit addresses that keep keys hidden until first spend; customer balances unaffected, with a warning about migration scams.",
      u: "https://cryptobriefing.com/upbit-quantum-exposed-bitcoin-593000-btc-drop/",
      n: "Crypto Briefing"
    },
    {
      iso: "2026-12-11",
      who: "Binance",
      amount: "165,900 BTC",
      t: "move on 11–12 December in a second tranche after the ~340,500 BTC of 6 December; CryptoQuant counts 506,400 BTC across nine never-spent cold-wallet addresses, cutting Binance's exposed-reserve share from 91.5% to about 27%.",
      u: "https://www.tokenpost.com/news/technology/76289",
      n: "TokenPost (CryptoQuant insight)"
    },
    {
      iso: "2026-12-12",
      who: "BIT Global Trust",
      amount: "about 3,132 BTC",
      t: "moves in two on-chain transfers to fresh addresses listed as reserves, executing the 11 December plan to cut quantum risk; the project says backing remains 1:1, and the trust's own statement is still unlocated.",
      u: "https://thedefiant.io/news/security/wbtc-starts-moving-bitcoin-reserves-to-cut-quantum-risk",
      n: "The Defiant (also PrimeXBT)"
    },
    {
      iso: "2026-12-16",
      who: "BiT Global (WBTC custodian)",
      amount: "more than 115,000 BTC (~$5.59bn)",
      t: "moved into newly generated reserve addresses whose public keys have never appeared on-chain, completing the 11 December plan, run on BitGo's wallet infrastructure with a \"Quantum Risk Score\" metric; WBTC backing stayed above 100% throughout. Completion announced in a Business Wire release of 16 December (21:15 GMT); press coverage of the move ran from 14 December.",
      u: "https://www.tradingview.com/news/cryptobriefing:db2e53a9e094b:0-bit-global-moves-over-115-000-wbtc-reserve-bitcoin-to-new-addresses-using-bitgo-quantum-risk-tools/",
      n: "Crypto Briefing (BitGo/BiT Global announcement)"
    },
    {
      iso: "2026-12-15",
      who: "Dormant fifteen-plus-year holders (Galaxy Research trace)",
      amount: "23,100 BTC",
      t: "moved on-chain in the 30 days through 14 December — ten times the previous 30-day record — to upgraded address types with no exposed public key, none of it to exchanges; a record 128,773 BTC dormant five-plus years moved in the same window. 20,250 BTC of the 15-plus-year total came from 405 block rewards mined in 2009–2010, of which Galaxy's 11 December report ties 19,860 BTC from 397 rewards to a single early miner (Kairos Research had put that miner's move at about 18,450 BTC). Galaxy also counts at least 604,431 BTC moved by five entities since the 2 December NSA alert and estimates the vulnerable share fell from 36% to 33%. Found in coverage on 15–16 December.",
      u: "https://www.tradingview.com/news/cointelegraph:97be72d90094b:0-bitcoin-dormant-for-15-years-moves-at-record-pace-galaxy/",
      n: "Cointelegraph (Galaxy Research; also Blockonomi, BeInCrypto)"
    },
    {
      iso: "2026-12-18",
      who: "River",
      amount: "32,000 BTC",
      t: "of Bitcoin moved out of quantum-vulnerable addresses since late October, per Galaxy Research's 18 December count — dated by the publication, as River itself has not published its own figure.",
      u: "https://www.galaxy.com/insights/research/bitcoin-migrations-distort-onchain-metrics/",
      n: "Galaxy Research"
    },
    {
      iso: "2026-12-18",
      who: "Boerse Stuttgart Digital",
      amount: "27,000 BTC",
      t: "of Bitcoin moved out of quantum-vulnerable addresses since late October, per Galaxy Research's 18 December count — dated by the publication; the German exchange has not stated its own amount.",
      u: "https://www.galaxy.com/insights/research/bitcoin-migrations-distort-onchain-metrics/",
      n: "Galaxy Research"
    },
    {
      iso: "2026-12-18",
      who: "\"The OG Miner\" (early miner, owner unconfirmed)",
      amount: "20,000 BTC",
      t: "of early-miner bitcoin moved out of quantum-vulnerable addresses since late October, per Galaxy Research's 18 December count — the one mover of the six Galaxy did not confirm with the owner, so the attribution is Galaxy's trace only.",
      u: "https://www.galaxy.com/insights/research/bitcoin-migrations-distort-onchain-metrics/",
      n: "Galaxy Research"
    }
  ]
};
