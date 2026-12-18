# Falcon BD — বাংলাদেশের বাজ · Falcons of Bangladesh Field Guide

Offline, bilingual (EN/বাংলা) field guide to the 9 falcon species of Bangladesh — 4 resident, 5 migratory — from the turmuti that was common in Dhaka into the early 1970s to the peregrine (shaheen) whose hunting stoop is commonly cited up to ~389 km/h.

**Live:** https://fahad3235.github.io/falcon-bd/ · Factory run #675 · 2026-12-18

## Problem

Falcons are fast, distant and easy to confuse — a hovering kestrel, an acrobatic hobby and a crow-sized peregrine can all be "a small hawk" at a glance. This app puts source-labelled facts, all 9 species with resident/migratory status, a clue-based ID helper and a personal sighting log in one offline page, in English and বাংলা.

## Features

- **Guide** — 6 source-labelled fact cards (Banglapedia “Falcon”; eBird/Birdfact records 2019–2024; eBird raptor analysis 2010–2024; general reference for the tomial tooth). The ~389 km/h stoop figure is labelled “commonly cited”; peregrine Least Concern is a global IUCN listing.
- **Species** — all 9 species (EN name, বাংলা name, scientific name, resident/migratory badge, ID notes; size shown only for peregrine, 36–58 cm, as sourced). Text search across EN/বাংলা/scientific names, All/Resident/Migratory filter, favourite toggle persisted in `localStorage`. বাংলা names are transliterations where the sources used do not give a settled Bangla name (শাহীন বাজ, তুরমতি and লাগ্গার are the sourced names).
- **Identify** — tick the clues you actually saw (hovering over a field, chestnut head, tiny black-and-white falconet, crow-sized slaty with black hood, rusty thighs, brick-red back, ashy brown, acrobatic chase); species are ranked by matching points, with an explicit “helper only, not a definitive ID” disclaimer.
- **Speed tool** — dive-speed explorer: slider/input in km/h (validated 0–500), converted to m/s and mph, compared against the peregrine stoop (~389 km/h) as a percentage and against a 60 km/h city bus / 100 km/h highway car as “× times”.
- **Sighting log** — date (real calendar date, no future dates), species (the 9 + Other/unsure), place required, count a whole number 1–10000, optional notes. Ships empty, persisted in `localStorage`, with totals (entries, birds counted, species), strict-schema JSON export/import (unknown keys and invalid entries are rejected) and typed-`DELETE` erase.
- **Quiz** — 8 bilingual questions drawn only from the sourced facts above, with an explanation per question and a persisted best score.
- EN/বাংলা toggle persisted, Bengali digits in বাংলা mode, bilingual validation/error messages, responsive layout incl. 390px mobile with no horizontal overflow, zero network requests, works from `file://`.

## Stack

Vanilla HTML/CSS/JS. No build step, no dependencies, no tracking. `js/core.js` holds data + pure logic (also loadable in Node for tests); `js/app.js` renders the UI.

## Prerequisites

Any modern browser. Node.js only for running the tests.

## Install / run

```bash
git clone https://github.com/fahad3235/falcon-bd.git
cd falcon-bd
# open index.html directly, or:
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Development commands

No build step — edit the files and reload. Tests:

```bash
node tests/run-tests.js   # 51 unit checks
node tests/smoke.mjs      # 42 headless-Chrome smoke checks @1280px + @390px (needs a local Chromium headless shell)
```

See `TEST_RESULTS.md` for the recorded results of this run.

## Environment

No environment variables, no secrets, no API keys.

## Deployment

Static site — GitHub Pages from `main` / root. Any static host works.

## Limitations

- Facts are a sourced snapshot checked 2026-12-18, not a live survey; distribution, population and size detail beyond the cited sources is intentionally not invented (size is shown for peregrine only).
- The ID helper ranks by described clues only — it is not a definitive identification; confirm with a field guide or an experienced birder.
- No photos or audio — identification is by described traits and behaviour.
- The sighting log, favourites and best score are local-only (browser `localStorage`); export JSON to back them up.

## Sources

- Banglapedia, “Falcon” — 9 species (5 migratory, 4 resident), species descriptions, kestrel hovering / hobby hunting behaviour, red-necked falcon common in Dhaka into the early 1970s.
- eBird/Birdfact records 2019–2024 — peregrine an uncommon winter visitor, regularly September–April, 36–58 cm.
- eBird raptor analysis 2010–2024 — Amur falcon passage mainly October–November; peregrines roughly October–January.
- General reference — falcons kill with the notched beak (tomial tooth); peregrine stoop commonly cited up to ~389 km/h; peregrine globally Least Concern (IUCN).

## Status

BUILT_AND_TESTED locally (see TEST_RESULTS.md); publication (public repo + GitHub Pages) is handled by the factory run. MIT-style reuse welcome; facts remain credited to their sources above.
