# Post-quantum and AI-era cryptography: audit guidance

Updated: 18 December 2026

A distilled, machine-readable summary for auditing code and configuration. It follows the public record tracked at https://matthewww.github.io/cryptographic-watch/ (timeline, [analysis and algorithm map](https://matthewww.github.io/cryptographic-watch/analysis.html)). It is a reading of public statements and library commits, not security advice and not a confirmed vulnerability report.

## Current reading

- On 5 December 2026 Anthropic and OpenAI said researchers at both labs separately found weaknesses in "some of the cryptography that protects the internet" while testing unreleased models. They have not named the algorithm or published a method. NIST post-quantum standards are not affected. Reuters reports the labs paused this research at the NSA's request, Anthropic since October, so the finding is at least two months old.
- Agencies, browsers and library maintainers all act as if the target is **256-bit elliptic curves** (P-256 first, very likely X25519 and Ed25519), weakened by a **classical** (non-quantum) advance. Cloudflare (11 December 2026) says the weaknesses "can be exploited without a quantum computer" but names no algorithm. Confidence: high, by inference.
- The fixes are on deadlines, not emergency revocation: it reads as a cut in security margin that forces migration, not a push-button break today. The UK NCSC repeated on 16 December 2026 that the findings are not "a widespread or immediate threat". Confidence: medium-high.
- A Tsinghua preprint (15 December 2026) claims a subexponential attack on elliptic-curve discrete logs in general. It is AI-generated and unreviewed, and its claimed cost for 256-bit curves stays above known attacks. A second AI-generated preprint (16 December) claims a smaller constant but says hidden constants keep it impractical for P-256 and secp256k1. Neither changes any status below.
- RSA is probably not the target. Agencies keep RSA-3072 as a stopgap, and a Financial Times report (cited by Al Jazeera) says the flaws do not relate to RSA. Confidence: medium-high.
- The one curve a primary source has named insecure is **BN254**, a pairing curve used by SNARK systems (Ethereum Foundation, 6 December 2026), "including against classical, non-quantum attackers".
- The method is likely rediscoverable by other frontier models, so assume the window before it is public or reproduced is months, not years.

What would change this guidance: credible word that RSA is the real target, a published method, or a statement that secp256k1 is affected.

## Algorithm status

| Algorithm (aliases) | Status | Confidence | Action |
|---|---|---|---|
| BN254 (alt_bn128, bn256) | Named insecure | Confirmed by primary source | Replace now; follow the proving system's migration guidance |
| P-256 (secp256r1, prime256v1, nistp256, ES256) | Most likely target | High | Move to P-384 now; plan post-quantum |
| X25519 (Curve25519 ECDH) | Likely, same security level | High (inferred) | Use hybrid X25519MLKEM768 for key exchange; P-384 where hybrid is unavailable |
| Ed25519 (EdDSA) | Likely, same security level | High (inferred) | Move signing keys to P-384 (ES384) or RSA-3072; plan ML-DSA |
| secp256k1 (Bitcoin, Ethereum accounts) | Open question, named by nobody | Unconfirmed | Avoid public-key and address reuse; track chain migration proposals |
| BLS12-381 | Same family as BN254; Vitalik Buterin calls it "no longer comfortably safe" (hedged, 6 December 2026) | Unconfirmed | Inventory; follow your protocol's post-quantum plan (Ethereum is accelerating its) |
| P-384, P-521, Ed448 | Interim stopgap | Standard | Preferred classical choice now; still breakable by a large quantum computer |
| RSA-2048 | Quantum-only threat | Medium-high | Fine for existing short-lived use; use 3072+ for new long-lived keys. Some regulators now retire it with P-256 as a key-size move (India's CCA, 1 January 2027) |
| RSA-3072 and larger | Interim stopgap | Standard | Acceptable classical refuge |
| Finite-field DH, DSA | Quantum-only threat | Standard | DSA is deprecated anyway; prefer ECDHE P-384 or hybrid |
| ML-KEM (Kyber, FIPS 203) | Post-quantum target | Standard | Adopt in hybrid key exchange now |
| ML-DSA (Dilithium, FIPS 204), SLH-DSA (SPHINCS+), Falcon | Post-quantum target | Standard | Adopt where supported; hybrid with a classical signature for now |
| AES-256, ChaCha20-Poly1305, SHA-256/384/512, SHA-3 | Unaffected (Grover only halves strength) | Standard | No change |
| AES-128 | Weakened to a 64-bit margin by quantum search | Standard | Fine short-term; AES-256 for data that must stay secret for years |
| SHA-1, MD5, RSA-1024, DES/3DES, RC4 | Broken classically, unrelated to this story | Standard | Remove regardless |

## Deadlines

- **1 January 2027**: India's Controller of Certifying Authorities stops issuance of RSA-2048 and P-256 digital signature certificates; CAs move to RSA-4096 or P-384 and new certificates last one year at most (per Indian press; the order is unlocated). Applies to the Indian DSC ecosystem.
- **15 January 2027**: Indian press reports that UIDAI requires post-quantum security (ML-KEM, TLS 1.3) for Aadhaar authentication; the circular is unlocated.
- **15 January 2027**: Apple bars CAs in its root program from signing subscriber certificates or precertificates with a P-256 key (Apple Root Program Policy 2.1). Cloudflare finishes moving every certificate it manages for customers onto P-384 chains, leaf keys included. Customers who upload their own certificates must replace P-256 chains by 23 February 2027.
- **23 February 2027**: Windows removes trust in ECDSA P-256 root certificates (Microsoft Trusted Root Program, announced 4 December 2026). This is the earliest P-256 cutoff: it reaches every Windows application that relies on the system trust store, not only browsers.
- **15 March 2027**: New York's Public Service Commission requires 10 major utilities to move critical systems onto post-quantum cryptography (emergency order, announced 14 December 2026).
- **March 2027**: AWS targets post-quantum key exchange on every public TLS endpoint (AWS Security Blog, 17 December 2026).
- **15 March 2027**: Chrome, Edge and Apple stop trusting CA keys on P-256 (Apple blocks every P-256 CA certificate for every trust purpose). Replacements: P-384 or RSA-3072. Affects any certificate chain with a P-256 root or intermediate, including private PKI that Chrome must trust.
- **1 January 2027**: NSA CNSA 2.0 post-quantum requirements start applying to new national security system purchases.
- **2 December 2026**: NSA, CISA and ONCD told national security system operators to speed up post-quantum migration and flagged every elliptic curve except P-384 and P-521.

## Preventatives, in priority order

1. **Hybrid post-quantum key exchange on every TLS and SSH endpoint.** X25519MLKEM768 protects recorded traffic against later decryption for as long as the ML-KEM half holds, which covers both a weakened X25519 and a future quantum computer. OpenSSL 3.5+ offers it by default; Go and current browsers negotiate it by default; Windows SChannel (Windows 11, Server 2025) supports it but ships it switched off; OpenSSH 10+ uses `mlkem768x25519-sha256` by default. Let's Encrypt offers hybrid key exchange on its ACME staging API, production planned for early January 2027.
2. **Get P-256 out of certificate chains before 23 February 2027** (Windows), and no later than 15 March 2027 (browsers). Reissue CA, intermediate and leaf keys on P-384 or RSA-3072. Check private PKI, cert-manager issuers, cloud certificate services and code-signing certificates.
3. **Move long-lived signing keys off 256-bit curves.** JWT and OIDC issuer keys (ES256 to ES384, or PS256/RS256 on RSA-3072), code signing, SSH host and user keys (`ecdsa-sha2-nistp384`), package and artifact signing, webhook signing. Plan ML-DSA once your stack supports it; no public CA issues post-quantum certificates yet.
4. **Prioritise by confidentiality lifetime.** Data that must stay secret for years (personal data, credentials, financial and health records, backups) is exposed to harvest-now-decrypt-later. Fix the channels and at-rest key wrapping for that data first.
5. **Make algorithms configuration, not code.** Centralise curve, key size and algorithm choices so the next change is a config push. Avoid hardcoded `nistP256`, `ES256` and similar literals scattered through the code.
6. **Automate rotation and shorten lifetimes.** Short-lived certificates and tokens limit the value of any key an attacker recovers later.
7. **Keep a cryptographic inventory.** Know where each algorithm, key and certificate lives, including cloud KMS keys, HSMs and third-party integrations.
8. **Leave symmetric crypto and hashes alone** unless they are already weak (SHA-1, MD5, DES). Prefer AES-256 for new long-lived encryption.

## AI-era (post-AI) risks

- AI shortens the time between discovery and exploitation. Two labs found this weakness independently, so assume others can too, and that disclosed-without-mechanism findings leak or get reproduced on a timeline of months.
- The same capability finds ordinary bugs and leaked secrets faster. Treat secret scanning, dependency patching speed and short credential lifetimes as part of crypto hygiene.
- Do not rely on obscurity or on "nobody will find it": rotate exposed keys, remove secrets from history, and assume recorded traffic will be read later.
- Track security advisories from your crypto libraries and platform vendors on a fast path; library defaults moved within days in December 2026 (Go, OpenSSH, rustls, BoringSSL).
- Do not plan around AI-assisted cryptanalysis staying available. The NSA is reportedly weighing security clearances for such work and limits on what commercial models can find (Reuters, 6 December 2026).

## What to search for

Patterns are case-insensitive starting points. Confirm each hit by reading the code: a match in a test, a comment or a list of supported options is not a finding.

**Curves and key types (any language):** `P-256`, `P256`, `secp256r1`, `prime256v1`, `nistp256`, `nistP256`, `ES256`, `ECDSA_P256`, `Ed25519`, `EdDSA`, `X25519`, `Curve25519`, `secp256k1`, `BN254`, `bn256`, `alt_bn128`, `BLS12-381`, `RSA` with `1024` or `2048`, `SHA1`, `MD5`.

**.NET:** `ECCurve.NamedCurves.nistP256`, `ECDsa.Create(`, `ECDiffieHellman`, `SecurityAlgorithms.EcdsaSha256`, `RSA.Create(2048)`, `RSACryptoServiceProvider`, `KeySize = 2048`, `HashAlgorithmName.SHA1`, `MD5.Create`. Recent .NET versions add `MLKem` and `MLDsa` types; availability depends on the platform crypto provider.

**Java/Kotlin:** `secp256r1`, `ECGenParameterSpec`, `SHA256withECDSA`, `KeyPairGenerator.getInstance("EC")`, `"Ed25519"`, `initialize(2048)`. JDK 24+ includes ML-KEM and ML-DSA.

**Go:** `elliptic.P256()`, `ecdh.P256()`, `ecdh.X25519()`, `ed25519.`, `tls.CurveP256`, `tls.X25519`, `CurvePreferences`. Go's crypto/tls has `tlskex` and `tlsauth` settings whose value `no256ecc` disables P-256, X25519 and Ed25519 (commit 1c52a60b, December 2026); check your Go release.

**Node.js:** `namedCurve: 'prime256v1'` or `'P-256'`, `generateKeyPairSync('ed25519'` or `'x25519'`, `ecdhCurve`, `algorithm: 'ES256'`, `algorithms: ['ES256']`.

**Python:** `ec.SECP256R1()`, `Ed25519PrivateKey`, `X25519PrivateKey`, `algorithms=["ES256"]`, `ECDSA`, paramiko `Ed25519Key`.

**Rust:** `ECDSA_P256_SHA256`, `p256::`, `ed25519_dalek`, `x25519_dalek`.

**TLS and web server config:** nginx `ssl_ecdh_curve`, `ssl_conf_command Groups`; OpenSSL `Groups =` in openssl.cnf; Apache `SSLOpenSSLConfCmd Curves`; Windows SChannel `EccCurves` registry or Group Policy curve order.

**SSH:** OpenSSH now offers the hybrid `ssh-mldsa87-p384` and `ssh-mldsa44-ed25519` signature algorithms by default (December 2026 commits); check your OpenSSH release. `HostKey` lines pointing at `ssh_host_ed25519_key` or `ssh_host_ecdsa_key` (check size), `KexAlgorithms`, `HostKeyAlgorithms`, `PubkeyAcceptedAlgorithms`, public keys starting `ssh-ed25519` or `ecdsa-sha2-nistp256`.

**Certificates and keys on disk:** `*.pem`, `*.crt`, `*.cer`, `*.key`, `*.pfx`, `*.p12`, `*.jks`. Inspect the key type with `openssl x509 -noout -text` (certificates) and report only algorithm and size. Never print private key material.

**Infrastructure as code and cloud:** cert-manager `privateKey: algorithm: ECDSA` with `size: 256`; Terraform `tls_private_key` with `ecdsa_curve = "P256"`; Azure Key Vault `kty`/`key_type` `EC` with `curve`/`crv` `P-256`; AWS KMS `ECC_NIST_P256`, `ECC_SECG_P256K1`; GCP KMS `EC_SIGN_P256_SHA256`; JWKS `"crv": "P-256"`, `"alg": "ES256"`, `"crv": "Ed25519"`.

**Dependencies and versions:** rustls (December 2026 main branch sends X25519MLKEM768 plus P-384 key shares by default with aws-lc-rs; check the release that carries commit 96b105bc), BoringSSL (accepts ML-DSA signatures in TLS 1.3 by default from commit df4897da, 10 December 2026), Firefox (ML-DSA in TLS enabled on all channels from Bug 2100583, 8 December 2026, aimed at Firefox 164), OpenSSL version (3.5+ for default hybrid; Ubuntu 24.04 gets it only from the `canonical-foundations/noble-pq` preview PPA for now, so a stock 24.04 host still runs OpenSSL 3.0 without ML-KEM), Go version in `go.mod`, .NET `TargetFramework`, JDK version, BouncyCastle, `jsonwebtoken`, `jose`, `PyJWT`, `cryptography`, `ring`, `rustls`.

## Severity guide for findings

- **High:** BN254 anywhere; P-256 in a certificate chain that Windows must trust after 23 February 2027 or a browser after 15 March 2027; 256-bit curve keys that others trust long-term (CA, code signing, JWT/OIDC issuer, SSH host keys); key exchange without a post-quantum hybrid protecting data that must stay confidential for years; SHA-1, MD5 or RSA-1024 used for security.
- **Medium:** 256-bit curves in short-lived or internal-only use; new long-lived RSA-2048 keys; algorithm literals hardcoded in many places with no central configuration; no rotation for long-lived keys.
- **Low:** AES-128 for long-lived data; RSA-2048 for short-lived use; missing cryptographic inventory.
- **Info:** secp256k1 or BLS12-381 use (record it, no change yet); post-quantum readiness of dependencies.

## Change log

- 18 December 2026: second AI-generated elliptic-curve preprint (L[1/2, 2]) noted under the current reading; no status changes.
- 17 December 2026: India's CCA and New York PSC deadlines, the reported Aadhaar deadline and AWS's March 2027 target; Firefox ML-DSA in TLS and Let's Encrypt staging hybrid key exchange; NCSC restatement and the Tsinghua preprint noted under the current reading.
- 14 December 2026: Ubuntu 24.04 post-quantum preview noted under dependencies.
- 12 December 2026: Apple's P-256 dates now cite its own root-program policy, including the 15 January 2027 signing cutoff.

- 11 December 2026: Windows P-256 root distrust on 23 February 2027 becomes the earliest deadline; Cloudflare dates and its "without a quantum computer" statement; OpenSSH, rustls and BoringSSL default changes.

- 7 December 2026, evening: RSA confidence raised to medium-high; BLS12-381 note; the finding dated to October at the latest; NSA research limits under AI-era risks; corrected the joint statement's date.
- 7 December 2026: first version.
