# Watch state

Last checked: Saturday 5 December 2026 08:52 UTC

## Story so far

- 24 Nov 2026 (revised 3 Dec): a Zhejiang University preprint (ePrint 2026/3020) claims a deterministic subexponential classical algorithm for discrete logs on prime-order elliptic curves and in prime fields. Unreviewed, conditional on an October 2026 OpenAI construction, asymptotic only. No source links it to the briefing.
- 30 Nov 2026: Anthropic publishes four lattice papers, found by an unreleased Claude model. The main one gives a quantum algorithm for the maths under ML-KEM and ML-DSA. Anthropic and the outside review group (CIRG) call it asymptotic and not practical at standard parameter sets. Cloudflare's cryptography team says the research does not affect deployed cryptosystems. (Earlier entries dated this 1 Dec, the day of most coverage.)
- 2 Dec: NSA, CISA and ONCD tell national security system operators to speed up post-quantum migration. Their assessment: no immediate and widespread threat. The guidance leaves the lattice standards unchanged and names RSA 3072 as a stopgap; the NSA also endorses X25519MLKEM768, reversing earlier advice.
- 2 Dec: Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI and Oracle back the guidance. Cloudflare's CEO Matthew Prince says Cloudflare was briefed on something separate, says to assume RSA and elliptic curve cryptography are affected, and gives no details.
- 2 to 3 Dec: Cloudflare moves its full post-quantum migration target from 2029 to 2027. Coinbase and Binance say there is no immediate threat and that upgrades are under way.
- 3 Dec: Prince says to follow the NSA guidelines. Bitcoin falls to a two-year low near $51,000 (reports give a 24-hour drop of 12% to 15%).
- 3 Dec: Chrome sets 15 March 2027 to stop trusting P-256 CA keys, with no stated technical reason. Mozilla says the discoveries were not disclosed to it but it understands there is a substantial advance in classical cryptanalysis of at least one widely deployed public-key cryptosystem; Firefox will prefer P-384 where hybrid key exchange is unavailable.
- 3 Dec: Bruce Schneier writes that the guidance implies a break to elliptic curve systems (quoting Filippo Valsorda's reading that it implicates P-256 and Ed25519, not RSA), and in a later edit says "I just heard from a reliable source that ECC P-256 was broken" — first independent expert to name P-256; details unknown, claim unverified. Widely circulated 4 to 5 Dec.
- 3 Dec: Germany's BSI urges a rapid shift to quantum-safe cryptography and approves hybrid TLS 1.3 key exchange — the first major non-US agency to follow the US warning.
- 3 to 4 Dec: the Bitcoin Security Consortium (BlackRock, Coinbase, Strategy and others) says no public research shows a practical attack on secp256k1 and urges the US to share its findings under responsible disclosure.
- 3 Dec: nine Bitcoin developers make post-quantum signatures their top priority, with draft proposals due by end of January 2027. Let's Encrypt says it will accelerate ML-DSA work and aims to make Merkle Tree Certificates generally available in early February 2027.
- 4 to 5 Dec: Bitcoin breaks $50,000 (first time since early 2024), then falls to about $41,700 with $3.6 billion in liquidations — more than 30% below the $51,000 low, tied by Bloomberg, CNBC, CoinDesk and the NYT to the encryption story.
- 3 to 4 Dec, seen but not notified (five-item limit): about 2,900 pre-2011 BTC moved in just over 24 hours (Whale Alert, via Cointelegraph); Twenty One Capital says it is moving about 88 BTC to addresses with unrevealed public keys; 4,750 Satoshi-era BTC moved on 4 Dec (Polymarket/X); Ethereum researcher Justin Drake asserts an improved classical attack on elliptic curve discrete log, unverified; Hyperliquid makes post-quantum migration a top priority with a Q1 2027 proposal; Coinbase runs a "Code Red" on post-quantum work; Gemini is reported weighing a move from Cloudflare to Amazon CloudFront.

## Open questions

- Content of the briefing, who gave it, which key sizes or curves it touches. No primary source states it. Chrome's action names P-256 only; Mozilla's wording and Schneier's source point to a classical advance on elliptic curves, likely weakening current parameters rather than exposing operational systems.
- Whether Bitcoin's curve (secp256k1) is affected. The Bitcoin Security Consortium says no public research shows a practical attack; no agency, vendor or Bitcoin developer has said otherwise.
- Whether ePrint 2026/3020 or the OpenAI construction it assumes is related to the briefing, and whether either survives review. Unverified reports also circulate of an "OpenAI P=BQP" claim; no primary source.
- Whether Microsoft (Edge) follows Chrome: a Windows Blog post on Edge post-quantum certificate changes surfaced on 5 Dec but could not be verified this check. Whether other browsers and the CA/Browser Forum follow.
- Date of any technical write-up. Mozilla promises an authentication roadmap "in coming weeks".

## Reported

Newest first. Each entry: date, fact, source.

- 5 Dec 2026: Bitcoin below $50,000 on 4 Dec, then to about $41,700 early 5 Dec; $3.6 billion liquidated; Bloomberg, CNBC, CoinDesk and NYT tie the slide to the encryption story [confirmed]. https://www.cnbc.com/2026/12/04/bitcoin-price-today-quantum-fears.html
- 3 Dec 2026 (edit undated; circulated 4 to 5 Dec): Schneier: guidance implies a break to elliptic curve systems; "I just heard from a reliable source that ECC P-256 was broken"; real and important, details unknown [confirmed as a statement; claim unverified]. https://www.schneier.com/blog/archives/2026/12/nsa-urging-transition-to-post-quantum-cryptography.html
- 3 to 4 Dec 2026: Bitcoin Security Consortium: no public research shows a practical attack on secp256k1; urges the US to share findings under responsible disclosure [confirmed]. https://blockonomi.com/bitcoin-security-consortium-responds-to-nsa-post-quantum-cryptography-guidance/
- 3 Dec 2026: Germany's BSI urges rapid migration to quantum-safe cryptography, approves hybrid TLS 1.3 key exchange; first major non-US agency to follow [confirmed]. https://the-decoder.com/germanys-bsi-joins-us-agencies-in-pushing-post-quantum-encryption-and-approves-hybrid-tls-1-3-key-exchanges/
- 3 Dec 2026: Let's Encrypt (primary): accelerating ML-DSA work; Merkle Tree Certificates generally available early February 2027; recommends P-384 ECDSA and RSA 3072 defaults [confirmed]. https://letsencrypt.org/2026/12/03/crypto-algorithms.html
- 3 Dec 2026: Chrome to stop trusting ECDSA P-256 CA keys on 15 March 2027; Merkle Tree Certificates from CAs "very early next year" [confirmed]. https://blog.google/security/keeping-https-connections-safe-in-chrome/
- 3 Dec 2026: Mozilla: discoveries not disclosed to it; understands a substantial advance in classical cryptanalysis; Firefox to prefer P-384 over X25519 and P-256 without hybrid; evaluating P-256 mitigations in the Web PKI; no dates [confirmed]. https://blog.mozilla.org/en/mozilla/post-quantum-transition/
- 3 Dec 2026: Nine Bitcoin developers (Poinsot, Fields, Sanders, Nick, Corallo, Ford, Murch, Wuille, Ruffing) prioritise post-quantum signatures; draft proposals by end of January 2027; silent on secp256k1 [confirmed]. https://bitcoinmagazine.com/news/bitcoin-developers-post-quantum-signatures
- 24 Nov 2026 (revised 3 Dec): ePrint 2026/3020 preprint claiming subexponential discrete log on elliptic curves and prime fields; unreviewed, conditional [confirmed as published; claim unverified]. https://eprint.iacr.org/2026/3020
- 2 to 3 Dec 2026: Coinbase (Armstrong) says post-quantum upgrades "already well underway"; Binance (Yi He) says no immediate threat to Bitcoin or Ethereum [confirmed]. https://bitcoinmagazine.com/news/coinbase-binance-musk-push-back
- 3 Dec 2026: Bitcoin two-year low near $51,000 [confirmed]. https://www.cbsnews.com/news/nsa-post-quantum-security-ai-quantum-computing/
- 3 Dec 2026: Cloudflare target moved to 2027; first Merkle Tree Certificates planned for early 2027 [confirmed]. https://securitybrief.news/story/cloudflare-brings-forward-post-quantum-target-to-2027
- 2 Dec 2026: NSA, CISA, ONCD joint statement; next fixed date is the 1 January 2027 CNSA 2.0 acquisition requirement [confirmed]. https://therecord.media/cisa-oncd-nsa-cryptography-warnings-quantum-resistance-guidance
- 2 Dec 2026: Eight-company joint statement and Prince's posts [confirmed]. https://www.nbcnews.com/tech/tech-news/tech-giants-statement-upgrade-encryption-ai-advances-anthropic-nsa-rcna612556
- Standing facts, not news: no public CA issues ML-DSA certificates; the CA/Browser Forum ballot is in draft. Windows 11 and Server 2025 support hybrid ML-KEM key exchange since July 2026, off by default. NIST says it remains confident in the security of the post-quantum standards.
