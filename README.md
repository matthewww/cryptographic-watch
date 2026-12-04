# situation-watch

A scheduled GitHub Action that checks for developments in the December 2026 encryption warning story and sends new ones to ntfy.

Each run, Claude searches the news, compares what it finds with `watch/state.md`, writes `watch/notify.md` if anything material is new, and commits the updated state.

## Setup

Repository secrets:

- `ANTHROPIC_API_KEY`
- `NTFY_URL`, such as `https://ntfy.sh/<long-random-topic>`

Then start a first run from the Actions tab.

## Files

- `watch/prompt.md`: instructions for each run
- `watch/state.md`: what has already been reported
- `.github/workflows/situation-watch.yml`: schedule and steps
- `docs/index.html`: single-page timeline for GitHub Pages (serve from `/docs`). Events live in `docs/events.js`, the daily Bitcoin price in `docs/btc.js`, METR's AI task time horizons in `docs/metr.js`
