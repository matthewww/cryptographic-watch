---
name: Intelligence assessment
description: The look of the analysis subpages. A dark estimate document with numbered sections, a contents rail on desktop, flat rules and explicit confidence labels.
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
  amber: "#d28e05"    # Medium confidence, the inference note
  teal: "#00a888"     # High confidence, open question, bottom line
  teal-ink: "#4bd6b0"
typography:
  family: 'system-ui, -apple-system, "Segoe UI", sans-serif (no web fonts, by the owner''s choice)'
  body: 16px / 1.6
  h1: 28px phone, 34px from 1000px
  h2: 12px, uppercase, .12em tracking, numbered "01" by a CSS counter
  labels: 11 to 12.5px, tabular figures for dates
rounded: 3px panels, 2px tags and chips
spacing: 44px between sections, 10 to 22px inside lists
---

# Design: analysis subpages

## Overview

The reference is a declassified intelligence estimate: key judgments with explicit confidence, numbered sections, no decoration. The page exists to keep fact and inference apart, and the design should make that separation visible: who said it (the source column), how sure we are (the confidence tag and the card's coloured edge), and what nobody knows (What stays dark).

It was chosen from a mood board of four options (front-page kin, intelligence assessment, night long-read, ops status board). The owner kept the system font; the board version used monospace headings.

## Content rules (read first)

These pages are edited by the `update-situation` command. The design must never change the content, and content edits must keep the design's hooks.

- Never invent, reword or drop a fact, quote, attribution, date or confidence label to make a layout fit.
- Every claim in a signal row keeps its source in `.who`. Every inference card keeps its `.cf` label when it has one.
- The confidence words are fixed: High, Medium-high, Medium, Unconfirmed. `.cf.hi` is teal (High); `.cf.med` is amber (everything below High). The card's left edge takes the same colour automatically via `:has()`.
- The "likely target" panel and the cards under "Best inference" must agree on labels. So must the algorithm map.

## Page skeleton

```
.page
  header.mast      back link, h1, .dek, .updates (update log + "Earlier updates" fold)
  nav.toc          one <li><a href="#id"> per section, text = the section's h2, same order
  main.body        .note, then section#id elements, each starting with its h2
  footer
```

- Adding a section: add `<section id="...">` with its `h2` first, and add a matching link to `nav.toc` in the same position. The numbering (01, 02 ...) is a CSS counter, so never type numbers into headings or the contents list.
- Section ids in use: target, threads, moves, code, named, known, inference, touches, dark, bottom.
- Update log: the newest entry stays open under "Updated ..."; when a new date starts, move the old date and its bullets to the top of the `details.older` fold.

## Components

| Hook | Use |
|---|---|
| `.note` | The one "this is inference" disclaimer, amber edge. One per page. |
| `section.risk` | The likely-target panel. `dl > .row.named / .likely / .open / .safe`, each `dd` holding `.alg` chips (`b` name, `small` note). |
| `.threads` | Numbered list of separate threads; `.n` number, `.ttl` title, `.k` for a key word. |
| `.signals` | Evidence rows: `<li><span>claim</span><span class="who">source, date</span></li>`. Bold (`b`) only the algorithm or the decisive word. |
| `.cards > .card` | Inference or consequence: `.top > .claim` (+ optional `.cf`), then one `p`. No box; a 2px left rule. |
| `.dark` | Unknowns; each item starts with a bold `b` phrase. "?" marker is CSS. |
| `section.bottom` | The bottom line, teal. `.turn` for the line that would flip the reading. |
| `.follow` | A paragraph that follows a list inside a section (adds top margin). |

## Layout

- Under 1000px: one column, full width with 18px side padding, contents list hidden.
- From 1000px: a 220px sticky contents rail on the left, text column up to 760px, max page width 1120px.
- Nothing scrolls sideways at 390px. Check 390 and 1440 after any change.

## Do's and Don'ts

- Do keep it static: one HTML file with inline CSS, no build, no external requests. It is served by GitHub Pages from `/docs`.
- Do use flat rules and square-ish corners (2 to 3px). Panels (note, risk, bottom) are the only boxes.
- Don't add shadows, gradients, glows, emoji, icons or decorative illustration.
- Don't add colour outside the token set, and don't use colour for emphasis in running text. Colour carries meaning only: status (red, orange, teal, grey) and confidence (teal, amber).
- Don't add web fonts. The owner chose the system font.
- Don't use em dashes in copy (house style; see the stop-slop rules).

## Known follow-ups

- On phones the update log takes most of the first screen; fold it.
- Apply this look to docs/algorithms.html, keeping its SVG diagram and "In detail" boxes in agreement.
- A pass for design patterns that read as AI-generated.
