# situation-watch

A scheduled GitHub Action that checks for developments in the December 2026 encryption warning story and sends new ones to ntfy.

Each run, Claude Code — routed through Z.AI's free tier to GLM-4.7-Flash — searches the news via keyless endpoints, compares what it finds with `watch/state.md`, writes `watch/notify.md` if anything material is new, adds the findings as events to `docs/events.js` (so the timeline updates itself), and commits both back.

## Setup

Repository secrets:

- `Z_API_KEY` — free standard API key from https://z.ai/manage-apikey/apikey-list. Flash models are free on the standard API; free-tier concurrency is limited, which is fine for a single sequential run.
- `NTFY_URL`, such as `https://ntfy.sh/<long-random-topic>`

Search needs no key: Claude Code's built-in WebSearch does not work on non-Claude models, so the run uses keyless endpoints instead (Google News RSS, Hacker News Algolia, arXiv, NVD). Z.AI's web-search MCP is Coding-Plan-only, so it is not used here; with a Coding Plan key you could add `https://api.z.ai/api/mcp/web_search_prime/mcp` via `--mcp-config` and drop the RSS endpoints. To fall back to OpenRouter instead, point `ANTHROPIC_BASE_URL` at `https://openrouter.ai/api/v1`, use `secrets.OPENROUTER_API_KEY`, and set `MODEL` to a model from https://openrouter.ai/models?max_price=0.

Then start a first run from the Actions tab.

## Files

- `watch/prompt.md`: instructions for each run
- `watch/state.md`: what has already been reported
- `.github/workflows/situation-watch.yml`: schedule and steps
- `docs/index.html`: single-page timeline for GitHub Pages (serve from `/docs`). Events live in `docs/events.js`, the daily Bitcoin price in `docs/btc.js`, the best SWE-bench Verified score over time in `docs/swe.js`
