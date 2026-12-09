---
name: Intelligence assessment
description: The look of the analysis subpages. A dark estimate document: answer first, a contents list, evidence as a ledger with its source, judgments with bracketed confidence.
applies-to: docs/analysis.html (live). docs/algorithms.html will move to it next.
not-for: docs/index.html, docs/desktop.html, docs/desktop-classic.html (the front pages keep their own look)
colors:
  page: "#0b0b0b"
  surface: "#161616"
  raised: "#212121"
  ink: "#efefef"
  ink-body: "#cfcfcf"
  ink-2: "#9c9c9c"
  rule: "#2a2a2a"
  ring: "rgba(255,255,255,.10)"
  red: "#ff6b6b"      # named insecure
  orange: "#e76624"   # most likely / likely
  orange-2: "#d08c66" # Likely (a step below Most likely)
  amber: "#e7b05a"    # Medium-high or Medium confidence, nothing else
  teal: "#00a888"     # High confidence, and the bottom line panel
  teal-ink: "#4bd6b0"
typography:
  family: 'system-ui, -apple-system, "Segoe UI", sans-serif (no web fonts, by the owner''s choice)'
  body: 16px / 1.6
  h1: 28px phone, 34px from 1000px
  h2: 21px, weight 650, sentence case, a 1px rule under it
  labels: 12 to 13px, sentence case (only the [HIGH] tags are capitals), tabular figures for dates
  measure: 70ch for every block of running text
rounded: 3px panels, 2px chips
spacing: 48px between sections, 12 to 22px inside lists
---

# Design: analysis subpages

## Overview

The reference is a declassified intelligence estimate: key judgments with explicit confidence, numbered sections, no decoration. The page exists to keep fact and inference apart, and the design should make that separation visible: who said it (the source column), how sure we are (the confidence tag and the card's coloured edge), and what nobody knows (What stays dark).

It was chosen from a mood board of four options (front-page kin, intelligence assessment, night long-read, ops status board). The owner kept the system font; the board version used monospace headings. A first impeccable critique (9 December 2026) then removed the generic "AI report" habits: tracked uppercase micro-headings, 01/02 section counters, coloured side stripes on every box, and teal meaning two things.

## Content rules (read first)

These pages are edited by the `update-situation` command. The design must never change the content, and content edits must keep the design's hooks.

- Never invent, reword or drop a fact, quote, attribution, date or confidence label to make a layout fit.
- Every claim in a signal row keeps its source in `.who`. Every inference card keeps its `.cf` label when it has one.
- The confidence words are fixed: High, Medium-high, Medium, Unconfirmed. `.cf.hi` is teal (High); `.cf.med` is amber (everything below High). The card's left edge takes the same colour automatically via `:has()`. Teal and amber mean confidence only: never use them for anything else.
- The "likely target" panel and the cards under "Best inference" must agree on labels. So must the algorithm map.

## Page skeleton

```
.page
  header.mast      back link, h1, .dek, details.updates (summary#updated "Updated <date>", ul.log, details.older)
  nav.toc          one <li><a href="#id"> per section, text = the section's h2, same order
  main.body        .note, section#target (likely target), section#bottom (bottom line), then the case: threads,
                   moves, code, named, known, inference, touches, dark
  footer
  <script>         folds the update log on phones; marks the section being read in the desktop rail
```

- The answer comes first: the likely target, then the bottom line, then the evidence. Keep that order.
- Adding a section: add `<section id="...">` with its `h2` first, and add a matching link to `nav.toc` in the same position. No section numbers.
- Section ids in use: target, bottom, threads, moves, code, named, known, inference, touches, dark.
- Update log: the newest date is the `summary` (keep `id="updated"` on it); its bullets are the `ul.log` under it. When a new date starts, move the old date (as `<p class="updated">`) and its bullets to the top of the `details.older` fold. A bullet that names a section links to it (`<a href="#named">A curve finally named</a>`), so returning readers can jump to what changed.
- Cross-references in the text ("see below", "the cards under Best inference") link to their section id. Link existing words; never add words to make a link.

## Components

| Hook | Use |
|---|---|
| `.note` | The one "this is inference" disclaimer: a plain 1px box, no colour. One per page. |
| `section.risk` | The likely-target panel: 1px red-tinted border with a 2px red top rule. `dl > .row.named / .likely / .likely / .open / .safe`, each `dd` holding `.alg` chips (`b` name, `small` note). Red = named insecure; orange = Most likely, a lighter orange = Likely (by position: the first `.likely` row after `.named` is Most likely); white with dashed chips = Open question (unknown, so no confidence colour); grey = Probably not. Chip notes that carry a confidence word must match the card. |
| `.threads` | The numbered threads (the numbers carry meaning: "thread 2" is cited); `.n` number, `.ttl` title, `.k` for a key word. |
| `.signals` | Evidence ledger: `<li><span>claim</span><span class="who">source, date</span></li>`. CSS shows the source first, as its own column from 700px. Bold (`b`) only the algorithm or the decisive word. |
| `.cards > .card` | A judgment or consequence: `.top > .claim` (+ optional `.cf`), then one `p`. No box; a 2px left rule in its confidence colour (grey with no tag). The only side rule on the page, because it carries meaning. |
| `.dark` | Unknowns; each item starts with a bold `b` phrase. No marker. |
| `section.bottom` | The bottom line: 1px teal-tinted border with a 2px teal top rule. `.turn` for the line that would flip the reading. |
| `.follow` | A paragraph that follows a list inside a section (adds top margin). |

## Layout

- Under 1000px: one column, 18px side padding. The update log is folded; the contents list sits under the masthead as plain rows (44px tap height).
- From 1000px: a 220px sticky contents rail on the left (it marks the section being read), text column up to 780px with text held to 70ch, max page width 1120px.
- Nothing scrolls sideways at 390px. Check 390 and 1440 after any change.

## Do's and Don'ts

- Do keep it static: one HTML file with inline CSS, no build, no external requests. It is served by GitHub Pages from `/docs`.
- Do use flat rules and square-ish corners (2 to 3px). Panels (note, risk, bottom) are the only boxes.
- Don't put a coloured stripe down one side of a box. Panels take a full border and, at most, a top rule.
- Don't add section numbers, uppercase tracked labels or eyebrow text above headings.
- Don't add shadows, gradients, glows, emoji, icons or decorative illustration. No Unicode symbols as bullets or markers.
- Do theme the browser surfaces: text selection, focus ring (2px ink outline), scrollbar, link underlines.
- Don't add colour outside the token set, and don't use colour for emphasis in running text. Colour carries meaning only: status (red, orange, teal, grey) and confidence (teal, amber).
- Don't add web fonts. The owner chose the system font.
- Don't use em dashes in copy (house style; see the stop-slop rules).

## Known follow-ups

- Apply this look to docs/algorithms.html, keeping its SVG diagram and "In detail" boxes in agreement.
- Jargon (CIRG, SNARK, BQP, Taproot, ACME) is never explained. That is a content decision for the owner, not a design fix.
