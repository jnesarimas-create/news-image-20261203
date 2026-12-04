// render.mjs — Illustrated Editorial Broadsheet renderer for
// news-image-20261203, REV 10.
//
// Layout (1024x1024): masthead 66 / KPI ribbon 36 / hero 276 (2 leads +
// world map with Europe/Arabia inset) / scene grid 402 (11 scene cards
// + DATE CHECK panel, 3 cols x 4 rows) / wire briefs 184 (16 sourced
// briefs, 4 cols x 4 rows) / footer 32. 29 stories, 13 drawn scenes
// (2 leads + 11 cards). Gaps: ribbon flush under masthead (66), hero
// top 106 (4), grid top 388 (6), briefs top 796 (6), footer top 992
// (12 from briefs box bottom, 18 from last brief bottom).
//
// REV 10 vs REV 9 (Gemini re-audit HOLD 01:40: P vs Rev 8 28–36%,
// vs #1 38–46% (down from Rev 8's 46–54%), vs Cut Line 82–88%;
// vs Rev 8 1 WIN / 1 TIE / 3 LOSS — Title TIE, Thumbnail Hero LOSS,
// Visual/Scene Variety LOSS, Cleanliness LOSS, Dossier WIN. The
// ~72px CONFIRMED/REPORTED pills stamped over all 11 96x68 card
// artworks were a SEVERE regression at 300px (green bar across the
// Card 7 globe, green fusing with the Card 12 coin and slicing the
// crash arrow, navy pill decapitating Card 3's dome/flag, green
// burying its colonnade) — the Rev 8 projection of 55–62% vs #1
// explicitly assumed clean non-overlapping pills, which Rev 9 did
// not deliver. Rev 9 NOT submitted; Rev 8 stays live. Fix #1: move
// verification pills OUT of all artwork into open text whitespace —
// leads carry the full word right-aligned on the .lead-src line
// (flex row: source left, coloured pill right), cards carry a
// compact coloured mark by the .card-src (green ✓ = CONFIRMED,
// slate • = REPORTED, 10px bold white on a solid chip, ≥4.5:1).
// Stat pills survive ONLY with zero art overlap (icons.mjs: Card 3
// as a 13px navy bottom strip y:55..68 with the parliament shifted
// up to y:4..53, Card 5 '3,915' in open dark sky top-left x:4,y:4,
// Card 11 '37 DEAD' as a 13px crimson bottom strip y:55..68, the
// two lead stat pills on empty sea / wet street). RETAINED from
// Rev 9: Card 10 detail 'Supreme Court confirms Kim Keon Hee's
// 5-year bribery term.' + the verbatim parity check + the Cards
// 8/10/12 horizon grounds. Fix #3 housekeeping: the sbs-300.png
// script now pulls #1 bang-milidik (light masthead, '5 killed') —
// Rev 9's side-by-side right panel was actually #2 ade-alam;
// render.mjs:2 bumped to REV 10; a pill-vs-art collision gate is
// added in verify.mjs (PILL_COLLISION from icons.mjs); entry.png
// target ≤ ~585 KB. Projected P vs Rev 8 ~68–75%, P vs #1 ~52–58%.
// Fix #2 (3-wide hero-banner prototype, Rev 10B) is a SEPARATE
// branch — NOT in this build.
//
// REV 9 vs REV 8 (Gemini re-audit APPROVE 01:10: P vs Rev 6 78-85%,
// vs #1 46-54% — now a near-50/50 coin-flip, vs Cut Line 88-93%; vs
// Rev 6 5 WIN, vs #1 2 WIN / 2 TIE / 1 LOSS — scene variety still the
// only losing axis. Rev 8 SUBMITTED as the live entry. Fix #2 FIRST:
// restore "5-year" on Card 10 (detail "Supreme Court confirms Kim Keon
// Hee's 5-year bribery term.", 58 chars) + sync Cards 5, 6, 9, 10 (and
// Card 4) strings in stories-03dec.md to match stories-final.json
// verbatim + automated parity check in verify.mjs (exact headline+detail
// comparison — a substring check would miss "Carney says Canada…" vs
// "Canada…"). Fix #1: in-scene stat callout pills (10px bold white on
// solid chips, every fill clears WCAG 4.5:1) on the 5 most visual scenes
// (Lead 1 "1 TANKER HIT" rust, Lead 2 "4 KILLED" crimson, Card 3
// "543→850" navy, Card 5 "3,915" rust, Card 11 "37 DEAD" crimson) +
// verification pills (CONFIRMED green #1E6B45 / REPORTED slate #334155)
// on Leads 1-2 and Cards 3-13 + full 0..96 horizon backgrounds on the 3
// simplest light-tile scenes (Card 8 missile tan ground, Card 10 gavel
// blue-grey ground, Card 12 bitcoin green ground). Projected P vs #1
// 55-62%. Fix #3 (optional top-3 hero banner A/B prototype, separate
// branch) is NOT in this build.
//
// REV 7 vs REV 6 (Gemini re-audit APPROVE 00:15: P vs Rev 4 74-82%,
// vs #1 38-46%, vs Cut Line 84-90% — all 3 gate conditions met, Rev 6
// SUBMITTED as entry 01a24216. #1 still wins on scene footprint
// (~4-5x larger landscape banners, ~300x90px heroes) + its 6-metric
// "IN NUMBERS" KPI strip. Fix #3 FIRST: multi-peer benchmarking via
// the leaderboard API (4-up 300px sheet tmp/top-peers-300.png: Rev 6 |
// #1 bang-milidik | #2 ade-alam | #3 sage-tapir, plus #4 jakadul) —
// VERIFIED: all four top entries use a KPI strip directly under the
// masthead + large landscape scene banners + map/wire at the bottom.
// (Leaderboard shifted since the Rev 6 audit: bang-milidik is now #1,
// ade-alam #2, sage-tapir #3, jakadul #4.) Fix #1: 36px THURSDAY IN
// NUMBERS KPI ribbon under the masthead (masthead 88->66, hero
// 292->276) with 5 figures (4 KILLED · 12 HURT Obolon mall | >2.05°C
// Nov first | 543→850 India seats | 3,915 Nepal flood dead | -14%
// Bitcoin low — correcting #1's 550→850 error); card scenes 68x68 ->
// 96x68 wide landscape vignettes (tile area +41%). Fix #2: THE WIRE
// centred (grid-to-wire gap 6px, brief-to-footer clearance 18px;
// gridToWireGap >= 5 asserted in the audit) + Card 6 maple leaf +
// downward 2030 target line (de-duplicates Column 1 vs Card 3) +
// Card 4 head-on locomotive (nose + headlights + rail ties) + Card 12
// bolder red crash arrow + "-14%" on the coin + comment drift fixed
// (footer clearance now measured, not 10px).
//
// REV 8 vs REV 7 (Gemini re-audit HOLD 00:48: P vs Rev 6 68-75% —
// clears the 65% bar but FAILS the zero-regressions gate; P vs #1
// 42-50%; Cleanliness LOSS/LOSS, Dossier LOSS/WIN. Fix #1: native
// 0..96 card-scene geometry (icons.mjs T() drops translate(14,0) —
// Rev 7's centring cut full-width bands at tile x=14/82, leaving
// pillarbox seams on Cards 5/7/9 at 300px and Cards 4/11 at 1024px)
// + native 168x134 lead art (the 11.3% vertical squash flattened
// Lead 1's blast sphere). Fix #2: KPI cell 2 ">2.05°C / Nov above
// pre-industrial" (fixes the "+2.05°C" contradiction with Card 7 and
// restores the missing "Nov"), 3 clipped headlines restored to full
// precision (Card 3 "India upper house backs 850-seat bill", Card 8
// "Missile debris hits Riyadh office; 4 hurt", Card 10 "S. Korea
// upholds ex-first lady's term"), DATE CHECK now names the Dec 1-2
// exclusions (Mauritania boat, Spotify, $96 oil) instead of the
// masthead's count line. Rev 9 (verification pills + top-card scene
// elevation) is NOT in this build.
//
// REV 6 vs REV 5 (Gemini re-audit HOLD 23:53: P vs Rev 4 56-62%,
// vs #1 40-48%, vs Cut Line 80-86% — gate fails on #1 (below the 65%
// bar) and #3 (Visual/Scene Variety gap NOT closed); zero regressions.
// Key finding: Rev 5 is ~95% visually identical to Rev 4 at 300px —
// the 5 card micro-details dissolve into 1-3px noise, Card 11 slightly
// more crowded. Fix #1: true tonal/silhouette thumb overhaul (icons.mjs)
// — one large silhouette per thumb on a strong background tone (5 dark
// + 6 light/two-tone tiles) + 1px inner frame, verified at native
// 300x300px, NOT 3x crops; Lead 2's 3 matchstick evacuee figures
// replaced by a dark-slate wet street. Fix #2: THE WIRE editorial band
// framing (bg #EFE9DC, 2px top border, 1px side/bottom #D5CBB5, 5px 8px
// padding) + deeper map land borders (PAL.landStroke #9A8C62, 0.7px) and
// warmer land fill (#DFD3B2). The band's +13px (padding 10 + borders 3)
// is paid back by .grid top 396->394, label line-height 1.1 + margin
// 2->1, briefs-grid row-gap 2->1 and .brief 40->39, so the wire box
// bottom stays 982 (10px above the footer) while the last brief bottom
// sits at 976 — the audit's footerClearance measures from the last
// brief bottom, so it reads 16px, not 10px (the old comment said
// "footer clearance stays 10px", which was the box figure; Rev 7
// corrects the comment to name both numbers). Fix #3: headers
// bumped REV 4 -> REV 6 (render.mjs:2, stories-03dec.md:1); #1's
// artifact fetched via the leaderboard API for a 300px side-by-side
// (peer benchmarking now possible: the artifact endpoint serves it).
//
// REV 4 vs REV 3 (Gemini re-audit HOLD 22:36: P vs Rev 2 86-92%,
// vs #1 26-34%, vs Cut Line 64-72% — gate fails ONLY on 3 new layout
// regressions, all verified against entry.png + probe measurements):
//   (1) map-index overflow: .mi-grid needs 197px in a 174px column
//       ("STRAIT OF HORMUZ" 107px + "NIZHNEKAMSK" 84px) so the
//       NIZHNEKAMSK span ended 13.7px past the panel's right border.
//       Fix: abbreviate index labels (HORMUZ, NIZHNEK.) + overflow:
//       hidden on .map-panel as a safety net + horizontal-overflow
//       assertions in the audit. Inset stays 200x122 (trimming to 190
//       would squeeze the land aspect 5% and tighten pin spacing).
//   (2) inset leader lines drew ON TOP of pin badges (marksAfterBadges).
//       Fix: insetSVG now paints background -> leader marks -> badges
//       -> frame; leaders thinned to navy 1.1 / opacity 0.75, dots r1.8.
//   (3) THE WIRE Row 4 bottom sat 1px above the footer (991 vs 992).
//       Fix: .briefs up 4px (top 800), label margin 4->2px, grid
//       row-gap 3->2px, .brief stays 40px, .b-head max-height 27px
//       at line-height 1.1 -> Row 4 bottom 982, clears the footer
//       by 10px. (First attempt used .brief 39px + .b-head 27px and
//       tripped a scrollHeight rounding artifact: 2-line heads are
//       26.4px in a 26.38px box — nothing clipped — but scrollHeight
//       ceils to 28 while clientHeight floors to 26, so the in-page
//       clamp check now allows +2px on scrollHeight; see audit.)
//   Plus: Lead 2's flat mall scene redrawn as a dusk editorial scene;
//   Lead 2 detail tightened to the AP-verified toll ("12 wounded
//   inside (23 across Kyiv), KCMA says"); DATE CHECK gains a second
//   body line; Brief 22 source synced (AP, not Reuters); Card 11
//   (Papua unrest) redrawn as a riot vignette; inset pins re-anchored
//   so every badge sits on its own country (Geneva->Switzerland,
//   Jerusalem->N. Saudi next to Jordan, Berlin->Czechia next to
//   Germany, Reading->Cornwall + London->Aberdeen, both on UK land —
//   possible only after relaxing the inset frame pad 12->8px, see the
//   note at the inset resolvePins call); main pins r6->r7 so the 10px
//   pin numbers fit their circles; every rendered text is now >=10px
//   (pin numbers 9->10, index badges 9->10, pill "SEE INSET" 10,
//   thumb labels "850" / ">2.05°C" 10) and the audit measures the true
//   minimum across ALL leaf text, not just [data-text].
//
// Pipeline: authored HTML/SVG (this file) -> headless Chromium via
// Playwright at 2x DPR (2048x2048) -> PIL Lanczos downsample ->
// entry.png (1024x1024, <=1 MiB) + preview_300.png + audit.json.
// Fixed geometry, no network, no external fonts, no timestamps, so two
// runs are byte-identical. Authored from scratch for this bounty.

import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { INSET_WIN, LAND, WORLD_WIN, polyPoints, project, resolvePins } from './map-data.mjs';
import { icon, scene, thumb, VCONF, VREP } from './icons.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '..');
const CHROME = join(process.env.HOME || '/home/hatch', '.cache/ms-playwright/chromium-1148/chrome-linux/chrome');

// ---- palette ----------------------------------------------------------------
const PAL = {
  base: '#F6F2E9', card: '#FFFFFF', ink: '#14181F', navy: '#12263A',
  crimson: '#B8292F', muted: '#334155', rule: '#D9CFBB',
  ocean: '#DCE9F2', land: '#DFD3B2', landStroke: '#9A8C62',
};
// Six beats, dark colourblind-safe colours (white text on them clears
// WCAG 4.5:1; verify.mjs re-checks every pair numerically).
const BEATS = {
  Conflict: { color: '#9E3D00', tint: '#F7E8DC', label: 'CONFLICT' },
  Politics: { color: '#1B3B6F', tint: '#DCEBF3', label: 'POLITICS' },
  Economy: { color: '#1E6B45', tint: '#D8EDE4', label: 'ECONOMY' },
  Disaster: { color: '#6B4A1F', tint: '#EFE6D2', label: 'DISASTER' },
  Science: { color: '#0D7377', tint: '#DDE8F5', label: 'SCIENCE' },
  Culture: { color: '#7E3E6E', tint: '#F0DFEB', label: 'CULTURE' },
};
const SERIF = `'Noto Serif','DejaVu Serif',Georgia,serif`;
const SANS = `'Noto Sans','DejaVu Sans','Liberation Sans',sans-serif`;

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// ---- map --------------------------------------------------------------------
// ---- map --------------------------------------------------------------------
// REV 3 hand-placed pin hints (SVG px). Each hint was checked against
// the land mask and the pairwise >=20px (inset) / >=18px (main) gates
// before being written here; resolvePins() still verifies land + spacing
// and relaxes anything that drifts. Format: story n -> [x, y].
// Main map (388x150): NYC/DC, Seoul/Tianjin, Delhi/Kathmandu, Caracas/
// Port-au-Prince, Nyala/Addis/Banjul are the tight pairs; hints slide
// each badge onto nearby land with a leader line to its true spot.
// Banjul (28) and Nyala (24) are nudged SOUTH of the dashed SEE INSET
// box so no badge touches the box border.
// REV 7: hints rescaled for the shorter hero (main map 150->142px,
// inset 122->120px): y values x142/150 (main) and x120/122 (inset),
// so each hint stays on the same geography it was verified on.
// (resolvePins still guards every hint against land + spacing and
// drops any that drifts, so the audit is the final word.)
const MAIN_HINTS = {
  3: [272, 51.1], 4: [314, 39.8], 5: [290, 58.7], 6: [100, 30.3], 9: [242, 73.8],
  10: [331, 46.4], 12: [124, 32.2], 13: [98, 49.2], 16: [118, 64.4], 17: [82, 62.5],
  23: [130, 77.6], 24: [214, 73.8], 28: [180, 73.8],
};
// Pin 10 (Seoul) — REV 4: the hint is the exact true spot (330.9, 48.7).
// Gemini asked for a 4-5px WEST nudge "onto the Korean landmass", but
// the projection math refutes it: [328,48] is lon 124.33 / [327,48] is
// lon 123.40, both in the Yellow Sea (onLand false — probed), while the
// current centre (lon 128.04, lat 38.20) is on land (onLand true).
// Korea is ~3px wide at this scale vs the 15px badge, so the disc
// inevitably overlaps sea on both sides; the centre is what the land
// gate checks, and it is on the peninsula. Do NOT nudge west.
// Inset (200x122): the UK/Benelux cluster (Reading/London/Berlin/
// Copenhagen/Geneva) and the Levant/Arabia cluster (Jerusalem/Rafah/
// Jeddah/Riyadh/Hormuz) are each fanned out with leader lines so every
// badge sits on land, >=20px from every other badge, and >=15px clear
// of the inset frame. REV 4 re-anchored the fanned badges onto their
// OWN countries (verified against onLand by tmp/probe-land.mjs):
// Reading on Cornwall [25,35], London on Aberdeenshire [32,16] — both
// on UK land, 20.3px apart; Geneva on Switzerland [58,46] (2.2px from
// its true spot, so no leader line); Berlin on E. Czechia [84,36],
// 8px east of its true spot (Germany itself is blocked by the
// Copenhagen badge at minD 20); Jerusalem on N. Saudi Arabia [154,78],
// 18.4px from its true spot and 22.3px from Rafah — it CANNOT sit on
// Israel, because Rafah's badge occupies Israel (Jerusalem true and
// Rafah true are 2.8px apart). (First pass used [152,80]: 20.4px from
// Rafah by hand, but sub-pixel placement measured 19.95px in the
// render — 0.05px under minD. [154,78] restores a 2.3px margin.)
// Copenhagen stays on Denmark, Hormuz stays on Iran (its true
// spot is at the frame edge, so the badge cannot reach Oman/UAE
// without breaking frame clearance). Leader dots always sit on the
// true spots; the line connects the displaced badge to its dot.
const INSET_HINTS = {
  1: [180, 76.7], 7: [25, 34.4], 8: [170, 94.4], 14: [154, 76.7], 15: [66, 19.7],
  18: [58, 45.2], 20: [84, 35.4], 25: [180, 21.6], 26: [149, 100.3], 29: [33, 15.7],
};
// REV 7: pin 29 (London) nudged +1px east (32->33) — the inset height
// squeeze (122->120) left Reading/London at ~19.95px, 0.05px under the
// 20px minD; +1px east restores ~20.3px. London stays on Scotland
// (lon -2.12, lat 57.25) and >=15px from the frame.

function gratLines(w, h, win) {
  let g = '';
  for (let lon = -150; lon <= 150; lon += 30) {
    const [x] = project(lon, 0, w, h, win);
    g += `<line x1="${x.toFixed(1)}" y1="0" x2="${x.toFixed(1)}" y2="${h}" stroke="#FFFFFF" stroke-width="0.7" opacity="0.55"/>`;
  }
  for (let lat = -30; lat <= 60; lat += 30) {
    const [, y] = project(0, lat, w, h, win);
    g += `<line x1="0" y1="${y.toFixed(1)}" x2="${w}" y2="${y.toFixed(1)}" stroke="#FFFFFF" stroke-width="0.7" opacity="0.55"/>`;
  }
  return g;
}

function pinMarks(pins) {
  // REV 4: leaders are thin navy (1.1px, 0.75 opacity) with r1.8 dots,
  // so they read as subtle ticks, not black bars. They must be painted
  // BEFORE (under) the badges — see insetSVG; the main map already
  // draws marks first via pinLayer().
  const leaders = pins.filter((p) => p.moved > 10).map((p) =>
    `<line x1="${p.trueX.toFixed(1)}" y1="${p.trueY.toFixed(1)}" x2="${p.x.toFixed(1)}" y2="${p.y.toFixed(1)}" stroke="#12263A" stroke-width="1.1" opacity="0.75"/>`).join('');
  const dots = pins.filter((p) => p.moved > 10).map((p) =>
    `<circle cx="${p.trueX.toFixed(1)}" cy="${p.trueY.toFixed(1)}" r="1.8" fill="#12263A" opacity="0.75"/>`).join('');
  return leaders + dots;
}

function pinBadges(pins, r, fs) {
  return pins.map((p) =>
    `<g class="${p.cls}" data-n="${p.n}"><circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${r}" fill="${p.color}" stroke="#FFFFFF" stroke-width="1.5"/><text x="${p.x.toFixed(1)}" y="${(p.y + fs * 0.32).toFixed(1)}" text-anchor="middle" font-size="${fs}" font-weight="700" fill="#FFFFFF" font-family="${SANS}">${p.n}</text></g>`).join('');
}

function pinLayer(pins, r, fs) {
  return pinMarks(pins) + pinBadges(pins, r, fs);
}

function mapSVG(stories, w, h) {
  const land = LAND.map((p) => `<polygon points="${polyPoints(p, w, h, WORLD_WIN)}" fill="${PAL.land}" stroke="${PAL.landStroke}" stroke-width="0.7"/>`).join('');
  const [ix0, iy0] = project(INSET_WIN.lonMin, INSET_WIN.latMax, w, h, WORLD_WIN);
  const [ix1, iy1] = project(INSET_WIN.lonMax, INSET_WIN.latMin, w, h, WORLD_WIN);
  const box = `<rect data-inset-box="1" x="${ix0.toFixed(1)}" y="${iy0.toFixed(1)}" width="${(ix1 - ix0).toFixed(1)}" height="${(iy1 - iy0).toFixed(1)}" fill="none" stroke="${PAL.navy}" stroke-width="2" stroke-dasharray="6 3"/>`;
  // REV 3: the dashed SEE INSET box is EMPTY on the world map — only the
  // 16 non-inset stories pin here, so no badge ever sits inside the box
  // or on its border (Rev 2 had 30 pins here and several slammed onto
  // the dashed line). A single white pill names the inset instead.
  const inWin = stories.filter((s) => s.lon >= INSET_WIN.lonMin && s.lon <= INSET_WIN.lonMax
    && s.lat >= INSET_WIN.latMin && s.lat <= INSET_WIN.latMax);
  const pillX = (ix0 + ix1) / 2;
  const pillY = (iy0 + iy1) / 2;
  // REV 4: plain "SEE INSET" at 10px (was "SEE INSET · 13" at 8.5px —
  // the smallest text on the page and the only sub-10px label left).
  // The count lives in the index below, which lists all 13 items.
  const pill = `<rect x="${(pillX - 31).toFixed(1)}" y="${(pillY - 7.5).toFixed(1)}" width="62" height="15" rx="7.5" fill="#FFFFFF" stroke="${PAL.navy}" stroke-width="1"/><text x="${pillX.toFixed(1)}" y="${(pillY + 3.5).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="700" fill="${PAL.navy}" font-family="${SANS}">SEE INSET</text>`;
  const raw = stories.filter((s) => !(s.lon >= INSET_WIN.lonMin && s.lon <= INSET_WIN.lonMax
    && s.lat >= INSET_WIN.latMin && s.lat <= INSET_WIN.latMax)).map((s) => {
    const [x, y] = project(s.lon, s.lat, w, h, WORLD_WIN);
    const hint = MAIN_HINTS[s.n];
    return { n: s.n, x, y, color: BEATS[s.beat].color, cls: 'pin-main', ...(hint ? { hx: hint[0], hy: hint[1] } : {}) };
  });
  // REV 3: minD 18 (r6 badges: diameter 12 + 6 clear) — hardened from
  // Rev 2's 2r+2 = 14, which let badges fuse into blobs at 300px.
  // REV 4: main pins are r7 (diameter 14 + 4 clear) so the 10px pin
  // numbers fit their circles; minD stays 18 (tightest pair is 18.4px).
  const pins = resolvePins(raw, 7, 30, { w, h }, { w, h, win: WORLD_WIN }, 18);
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${gratLines(w, h, WORLD_WIN)}${land}${box}${pill}${pinLayer(pins, 7, 10)}</svg>`;
}

function insetSVG(stories, w, h) {
  const inWin = stories.filter((s) => s.lon >= INSET_WIN.lonMin && s.lon <= INSET_WIN.lonMax
    && s.lat >= INSET_WIN.latMin && s.lat <= INSET_WIN.latMax);
  const land = LAND.map((p) => `<polygon points="${polyPoints(p, w, h, INSET_WIN)}" fill="${PAL.land}" stroke="${PAL.landStroke}" stroke-width="0.7"/>`).join('');
  const raw = inWin.map((s) => {
    const [x, y] = project(s.lon, s.lat, w, h, INSET_WIN);
    const hint = INSET_HINTS[s.n];
    return { n: s.n, x, y, color: BEATS[s.beat].color, cls: 'pin-inset', ...(hint ? { hx: hint[0], hy: hint[1] } : {}) };
  });
  // REV 3: pad 12 keeps every badge >=12px clear of the inset frame
  // (centre >= r+12 = 19px from every edge); maxNudge 40 lets the far
  // hints (Hormuz, Berlin, Jerusalem) reach their fanned-out spots;
  // minD 20 (r7 badges: diameter 14 + 6 clear) replaces Rev 2's 2r+2,
  // which left 16px centre-to-centre chains that fused at 300px.
  // REV 4: pad 12 -> 8 (centre >= r+8 = 15px from every edge, badge
  // edge still 7.5px clear of the frame). The 19px margin made it
  // GEOMETRICALLY IMPOSSIBLE to anchor both UK badges on Britain:
  // the island is ~18x17px of usable land at y>=19 and the two badges
  // need 20px centres (best achievable was 18.4px). With pad 8,
  // Reading [25,35] (Cornwall) and London [32,16] (Aberdeenshire) sit
  // 20.3px apart, both on UK land, London 16px from the frame (1px of
  // margin over the 15px gate — the audit measures it every render).
  const pins = resolvePins(raw, 7, 40, { w, h, pad: 8 }, { w, h, win: INSET_WIN }, 20);
  // Z-ORDER (REV 4 — Rev 3 drew the marks AFTER the badges, so black
  // leader lines and dots sat ON TOP of the coloured badges):
  // background -> leader marks -> badges -> frame. The marks stay
  // UNCLIPPED (a corner pin's true spot, e.g. Hormuz at the frame
  // edge, would otherwise be sliced by the rounded corner and read
  // as a stray wedge) but they are painted before the badges, so each
  // line terminates UNDER its badge's white ring. The badges sit in
  // their own clipped group so a badge can never spill past the frame.
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <defs><clipPath id="insetClip"><rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="3"/></clipPath></defs>
    <g clip-path="url(#insetClip)"><rect width="${w}" height="${h}" fill="${PAL.ocean}"/>${gratLines(w, h, INSET_WIN)}${land}</g>
    ${pinMarks(pins)}
    <g clip-path="url(#insetClip)">${pinBadges(pins, 7, 10)}</g>
    <rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="3" fill="none" stroke="${PAL.navy}" stroke-width="2"/>
  </svg>`;
}

// ---- page pieces --------------------------------------------------------------
// Times are UTC unless the value already carries its zone (e.g. the
// Sudan brief's "02:00 CAT" — strike time in local time). Never render
// a bare "00:00 UTC": it reads as a placeholder.
function fmtTime(s) {
  return s.time.includes(' ') ? s.time : `${s.time} UTC`;
}

// REV 10 — verification status per story (the words are the same as
// the Rev 9 in-art pills, but the pills are now OUT of the artwork
// and in the text whitespace). Lead 1 REPORTED (Iran's mine claim,
// unverified) vs Lead 2 CONFIRMED (AP-verified toll); cards
// CONFIRMED except Cards 4, 6, 8 REPORTED (tour / projection /
// intercept claim). Leads carry the full word right-aligned on the
// .lead-src line; cards carry a compact coloured mark by the
// .card-src (green ✓ / slate •) — the lead words establish the
// legend, the card marks echo the same colours.
const VERIF = {
  1: 'reported', 2: 'confirmed',
  3: 'confirmed', 4: 'reported', 5: 'confirmed', 6: 'reported',
  7: 'confirmed', 8: 'reported', 9: 'confirmed', 10: 'confirmed',
  11: 'confirmed', 12: 'confirmed', 13: 'confirmed',
};
const verifPill = (n) => VERIF[n] === 'confirmed'
  ? `<span class="lead-verif" style="background:${VCONF}">✓ CONFIRMED</span>`
  : `<span class="lead-verif" style="background:${VREP}">• REPORTED</span>`;
const verifMark = (n) => VERIF[n] === 'confirmed'
  ? `<span class="card-verif" style="background:${VCONF}">✓</span>`
  : `<span class="card-verif" style="background:${VREP}">•</span>`;

function leadHTML(story, tag) {
  const beat = BEATS[story.beat];
  return `<div class="lead">
    <div class="lead-art">${scene(story.scene || 'tanker', 168, 134)}</div>
    <div class="lead-text">
      <div class="lead-kicker" data-text><span class="lead-badge" style="background:${beat.color}">${story.n}</span><span style="color:${beat.color}">${tag} · ${esc(story.loc)}</span></div>
      <div class="lead-head" data-clamp="lead-head" data-text>${esc(story.headline)}</div>
      <div class="lead-detail" data-clamp="lead-detail" data-text>${esc(story.detail)}</div>
      <div class="lead-src" data-text><span>${esc(story.source)} · ${esc(fmtTime(story))}</span>${verifPill(story.n)}</div>
    </div>
  </div>`;
}

function cardHTML(story) {
  const beat = BEATS[story.beat];
  // REV 3: concise city dateline restored on every card (Rev 2 stripped
  // them; Rev 1 had them). Head row: badge + beat + city, source right.
  const city = story.loc.split(' · ')[0];
  return `<div class="card">
    <div class="card-head">
      <span class="pin-badge" style="background:${beat.color}">${story.n}</span>
      <span class="beat-tag" data-text style="color:${beat.color}">${beat.label}</span>
      <span class="card-loc" data-text>${esc(city)}</span>
      <span class="card-src" data-text>${esc(story.source)} · ${esc(fmtTime(story))} ${verifMark(story.n)}</span>
    </div>
    <div class="card-body">
      <div class="picto">${thumb(story.scene || 'ballot')}</div>
      <div class="card-text">
        <div class="card-headline" data-clamp="card-headline" data-text>${esc(story.headline)}</div>
        <div class="card-detail" data-clamp="card-detail" data-text>${esc(story.detail)}</div>
      </div>
    </div>
  </div>`;
}

function briefHTML(story) {
  const beat = BEATS[story.beat];
  // REV 3: the source stamp is its own nowrap line, so a headline can
  // never strand "UTC" or a "·" alone on a last line (Rev 2's 5 orphans).
  return `<div class="brief">
    <span class="b-num" style="background:${beat.color}">${story.n}</span>
    <div class="b-body">
      <div class="b-head" data-clamp="brief" data-text>${esc(story.headline)}</div>
      <div class="b-src" data-text>${esc(story.source)} · ${esc(fmtTime(story))}</div>
    </div>
  </div>`;
}

function dateCheckHTML(counts) {
  const order = ['Europe', 'Middle East', 'Asia', 'Africa', 'North America', 'South America', 'Oceania'];
  const short = { Europe: 'EU', 'Middle East': 'ME', Asia: 'ASIA', Africa: 'AF', 'North America': 'NA', 'South America': 'SA', Oceania: 'OC' };
  const regions = order.filter((r) => counts[r]).map((r) => `${short[r]} ${counts[r]}`).join(' · ');
  return `<div class="datecheck">
    <div class="dc-title" data-text>✓ DATE CHECK</div>
    <div class="dc-date" data-text>THURSDAY 3 DECEMBER 2026</div>
    <div class="dc-body" data-clamp="dc-body" data-text>Verified 3 Dec 2026 wire &amp; official reports.<br>Excl. Dec 1–2: Mauritania boat, Spotify, $96 oil.</div>
    <div class="dc-regions" data-text>${regions}</div>
  </div>`;
}

function mapIndexHTML(stories) {
  const inWin = stories.filter((s) => s.lon >= INSET_WIN.lonMin && s.lon <= INSET_WIN.lonMax
    && s.lat >= INSET_WIN.latMin && s.lat <= INSET_WIN.latMax).sort((a, b) => a.n - b.n);
  // REV 4: the index is display-only, so long place names are
  // abbreviated here (the story data keeps the full names). Rev 3's
  // grid needed 197px in a 174px column ("STRAIT OF HORMUZ" alone is
  // 107px), so "25 NIZHNEKAMSK" ended 13.7px past the panel's right
  // border. With HORMUZ + NIZHNEK. the widest column is ~72px and the
  // grid needs ~139px — 35px of margin inside the 174px column.
  const ABBR = { 'STRAIT OF HORMUZ': 'HORMUZ', 'NIZHNEKAMSK': 'NIZHNEK.' };
  const items = inWin.map((st) => {
    const city = st.loc.split(' · ')[0];
    return `<span><i style="background:${BEATS[st.beat].color}">${st.n}</i>${esc(ABBR[city] || city)}</span>`;
  }).join('');
  const rows = Math.ceil(inWin.length / 2);
  const gridStyle = `grid-auto-flow:column;grid-template-rows:repeat(${rows},auto)`;
  // No regions line here: the DATE CHECK panel already carries the
  // region counts, and the line pushed the index past the panel.
  return `<div class="map-index"><div class="mi-title" data-text>EUROPE &amp; ARABIA — ENLARGED</div><div class="mi-grid" style="${gridStyle}">${items}</div></div>`;
}

function kpiHTML() {
  // REV 7: THURSDAY IN NUMBERS ribbon — the single most consistent
  // high-win element across the top 4 peers (all four use a KPI strip
  // directly under the masthead). 5 figures, all Dec 3 verified, and
  // the India figure corrects #1/#2/#3's shared 550→850 error (the
  // Lok Sabha actually grows 543→850). Numbers 19px bold navy, caps
  // 10px muted — every rendered text stays >= 10px.
  const cells = [
    ['4 KILLED', '12 HURT · Obolon mall'],
    ['>2.05°C', 'Nov above pre-industrial'],
    ['543→850', 'India seats · Lok Sabha'],
    ['3,915', 'Nepal flood dead declared'],
    ['−14%', 'Bitcoin · two-year low'],
  ];
  const items = cells.map(([num, cap]) =>
    `<div class="kpi-cell"><div class="kpi-num" data-text>${num}</div><div class="kpi-cap" data-text>${cap}</div></div>`).join('');
  return `<div class="kpi"><div class="kpi-label" data-text>THURSDAY<br>IN NUMBERS</div>${items}</div>`;
}

function buildHTML(data) {
  const stories = data.stories;
  const leads = stories.filter((s) => s.role === 'lead');
  const cards = stories.filter((s) => s.role === 'card');
  const briefs = stories.filter((s) => s.role === 'brief');
  const counts = {};
  for (const st of stories) counts[st.region] = (counts[st.region] || 0) + 1;
  // Continents, not regions: the Middle East folds into Asia, so the
  // seven story regions (EU/ME/ASIA/AF/NA/SA/OC) are six continents.
  const continentCount = new Set(stories.map((s) => (s.region === 'Middle East' ? 'Asia' : s.region))).size;
  const legend = Object.values(BEATS).map((b) =>
    `<span class="leg"><span class="sw" style="background:${b.color}"></span>${b.label}</span>`).join('');
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
  *{margin:0;padding:0;box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}
  html,body{width:1024px;height:1024px;overflow:hidden}
  body{background:${PAL.base};font-family:${SANS};color:${PAL.ink};font-variant-numeric:tabular-nums}
  .page{width:1024px;height:1024px;position:relative}
  .masthead{height:66px;background:${PAL.navy};color:#F6F2E9;padding:8px 24px 0;display:flex;justify-content:space-between;border-bottom:4px solid ${PAL.crimson}}
  .mast-date{font-family:${SERIF};font-weight:900;font-size:38px;line-height:1.05;letter-spacing:0.5px}
  .mast-kick{text-align:right;font-size:12px;letter-spacing:1.5px;line-height:1.7;color:#D8CFC0;padding-top:4px}
  .kpi{position:absolute;top:66px;left:20px;width:984px;height:36px;background:#FFFFFF;border-top:2px solid ${PAL.navy};border-bottom:1px solid ${PAL.rule};display:flex;align-items:center}
  .kpi-label{flex:none;width:140px;font-size:11px;font-weight:700;letter-spacing:1px;line-height:1.25;color:${PAL.crimson};padding-left:10px;border-right:1px solid ${PAL.rule};margin-right:10px}
  .kpi-cell{flex:1;min-width:0;padding:0 8px;border-right:1px solid #EDE6D6}
  .kpi-cell:last-child{border-right:none}
  .kpi-num{font-size:19px;font-weight:800;line-height:1.1;color:${PAL.navy};white-space:nowrap}
  .kpi-cap{font-size:10px;line-height:1.15;color:${PAL.muted};white-space:nowrap;overflow:hidden}
  .hero{position:absolute;top:106px;left:20px;width:984px;height:276px;display:flex;gap:12px}
  .leads{width:572px;display:flex;flex-direction:column;gap:8px}
  .lead{height:134px;background:${PAL.card};border:1px solid ${PAL.rule};display:flex;overflow:hidden}
  .lead-art{width:168px;height:134px;flex:none;overflow:hidden}
  .lead-art svg{display:block;width:168px;height:134px}
  .lead-text{padding:6px 14px 6px;flex:1;min-width:0}
  .lead-kicker{font-size:10px;font-weight:700;letter-spacing:1.5px;display:flex;align-items:center;gap:7px}
  .lead-badge{width:20px;height:20px;border-radius:50%;color:#fff;font-size:11.5px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;flex:none;letter-spacing:0}
  .lead-head{font-family:${SERIF};font-weight:800;font-size:20px;line-height:1.12;height:45px;overflow:hidden;margin-top:2px}
  .lead-detail{font-size:12px;line-height:1.35;height:32px;overflow:hidden;margin-top:2px;color:#2A2F38}
  .lead-src{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:11px;letter-spacing:1px;color:${PAL.muted};margin-top:2px}
  .lead-verif{font-size:10px;font-weight:700;color:#FFFFFF;padding:2px 6px;border-radius:3px;letter-spacing:0.5px;white-space:nowrap;flex:none}
  .card-verif{display:inline-block;font-size:10px;font-weight:700;color:#FFFFFF;padding:1px 4px;border-radius:2px;line-height:1.2;vertical-align:1px}
  .map-panel{width:400px;background:${PAL.ocean};border:1px solid ${PAL.rule};padding:4px 6px 4px;overflow:hidden}
  .map-panel svg{display:block}
  .inset-row{display:flex;gap:8px;align-items:flex-start;padding:4px 2px 0}
  .map-index{flex:1;min-width:0}
  .mi-title{font-size:10px;font-weight:700;letter-spacing:0.3px;line-height:1.2;white-space:nowrap}
  .mi-grid{display:grid;grid-template-columns:1fr 1fr;gap:2px 6px;margin-top:3px}
  .mi-grid span{font-size:10px;line-height:1.1;letter-spacing:0;display:flex;align-items:center;gap:4px;white-space:nowrap}
  .mi-grid i{width:13px;height:13px;border-radius:50%;color:#fff;font-size:10px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;font-style:normal;flex:none}
  .mi-regions{font-size:10.5px;font-weight:600;color:#1E293B;letter-spacing:0.5px;margin-top:6px;white-space:nowrap}
  .grid{position:absolute;top:388px;left:20px;width:984px;display:grid;grid-template-columns:320px 320px 320px;gap:6px}
  .card{height:96px;background:${PAL.card};border:1px solid ${PAL.rule};padding:4px 10px}
  .card-head{display:flex;align-items:center;gap:7px}
  .pin-badge{width:18px;height:18px;border-radius:50%;color:#fff;font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center;flex:none}
  .beat-tag{font-size:10px;font-weight:700;letter-spacing:1px}
  .card-loc{font-size:10px;font-weight:700;letter-spacing:1px;color:#12263A;white-space:nowrap}
  .card-src{margin-left:auto;font-size:10px;color:${PAL.muted};white-space:nowrap}
  .card-body{display:flex;gap:9px;margin-top:4px}
  .picto{width:96px;height:68px;flex:none;border-radius:4px;overflow:hidden}
  .picto svg{display:block}
  .card-text{flex:1;min-width:0}
  .card-headline{font-family:${SERIF};font-weight:800;font-size:15.5px;line-height:1.1;height:35px;overflow:hidden}
  .card-detail{font-size:11px;line-height:1.25;height:28px;overflow:hidden;color:#2A2F38;margin-top:2px}
  .datecheck{height:96px;background:${PAL.navy};color:#F6F2E9;border:1px solid ${PAL.navy};padding:8px 12px}
  .dc-title{font-size:11px;font-weight:700;letter-spacing:1.5px;color:#F5A623}
  .dc-date{font-family:${SERIF};font-weight:800;font-size:16px;line-height:1.15;margin-top:3px}
  .dc-body{font-size:10.5px;line-height:1.3;height:28px;overflow:hidden;margin-top:3px;color:#D8CFC0}
  .dc-regions{font-size:10px;font-weight:700;letter-spacing:0.5px;margin-top:4px;color:#FFFFFF;white-space:nowrap}
  .briefs{position:absolute;top:796px;left:20px;width:984px;background:#EFE9DC;border-top:2px solid ${PAL.navy};border-left:1px solid #D5CBB5;border-right:1px solid #D5CBB5;border-bottom:1px solid #D5CBB5;padding:5px 8px}
  .briefs-label{font-size:10px;font-weight:700;letter-spacing:1.5px;line-height:1.1;color:${PAL.muted};margin-bottom:1px}
  .briefs-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:1px 8px}
  .brief{display:flex;gap:5px;align-items:flex-start;height:39px;overflow:hidden}
  .b-num{width:15px;height:15px;border-radius:50%;color:#fff;font-size:10px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;flex:none;margin-top:1px}
  .b-body{flex:1;min-width:0}
  .b-head{font-size:12px;line-height:1.1;max-height:27px;overflow:hidden;color:#14181F;font-weight:700}
  .b-src{font-size:10px;line-height:1.1;letter-spacing:0.5px;color:#334155;white-space:nowrap;overflow:hidden;margin-top:1px}
  /* REV 7 geometry (masthead 88->66, KPI ribbon 36 flush under it,
     hero 292->276): masthead 0-66, ribbon 66-102, hero 106-382
     (leads 2x134 + 8 gap; map panel 276 border-box = 274 client
     height: 4 pad + 142 map + 4 inset pad + 120 inset + 4 pad — the
     2px borders eat the other 2px, so content exactly fills the
     client box and panelOverflow reads 0), grid 388-790 (4x96 + 3x6 gap), briefs
     796-980 (label 11 + 1 margin + 4x39 grid + 3x1 gaps + 10 padding
     + 3 borders), footer top 992. Grid-to-wire gap 796-790 = 6px
     (matches the 6px card-grid rhythm; gridToWireGap >= 5 asserted
     in the audit — Rev 6's 2px gap let THE WIRE kiss DATE CHECK at
     300px). Footer clearance: last brief bottom 974 -> 18px above
     the footer; briefs box bottom 980 -> 12px. .b-head max-height 27
     (not fixed 28) so 1-line briefs hug their source stamp instead
     of leaving a blank gap; 2-line heads are 26.4px and fit with
     0.6px to spare. .brief 39px still clears its content (26.4 head
     + 1 margin + 11 stamp = 38.4, scrollHeight 39 vs clientHeight 39
     + 1 tolerance). */
  .footer{position:absolute;top:992px;left:20px;width:984px;height:32px;border-top:2px solid ${PAL.navy};display:flex;align-items:center;gap:14px}
  .leg{font-size:10px;letter-spacing:0.8px;display:flex;align-items:center;gap:5px;white-space:nowrap}
  .sw{width:10px;height:10px;border-radius:2px;flex:none}
  .purity{margin-left:auto;font-family:${SERIF};font-style:italic;font-size:11px;color:#3A3F47;white-space:nowrap}
  </style></head><body><div class="page">
  <div class="masthead">
    <div class="mast-date" data-text>${esc(data.date)}</div>
    <div class="mast-kick" data-text>WORLD NEWS IN ONE FRAME<br>${stories.length} VERIFIED STORIES · ${leads.length + cards.length} SCENES · ${continentCount} CONTINENTS</div>
  </div>
  ${kpiHTML()}
  <div class="hero">
    <div class="leads">${leadHTML(leads[0], 'LEAD 01')}${leadHTML(leads[1], 'LEAD 02')}</div>
    <div class="map-panel">
      ${mapSVG(stories, 388, 142)}
      <div class="inset-row">
        ${insetSVG(stories, 200, 120)}
        ${mapIndexHTML(stories)}
      </div>
    </div>
  </div>
  <div class="grid">${cards.map(cardHTML).join('')}${dateCheckHTML(counts)}</div>
  <div class="briefs">
    <div class="briefs-label" data-text>THE WIRE — ${briefs.length} MORE STORIES, EACH SOURCED</div>
    <div class="briefs-grid">${briefs.map(briefHTML).join('')}</div>
  </div>
  <div class="footer">${legend}<span class="purity" data-text>All ${stories.length} stories occurred or first reported 3 Dec 2026 · Wire &amp; official reports</span></div>
  </div></body></html>`;
}

// ---- run ---------------------------------------------------------------------
function sha256(buf) {
  return createHash('sha256').update(buf).digest('hex');
}

function run(cmd, args) {
  return new Promise((res, rej) => {
    execFile(cmd, args, (err, stdout, stderr) => {
      if (err) rej(new Error(`${cmd} ${args.join(' ')} failed: ${stderr || err.message}`));
      else res(stdout);
    });
  });
}

async function main() {
  const args = process.argv.slice(2);
  const get = (flag, dflt) => {
    const i = args.indexOf(flag);
    return i >= 0 && args[i + 1] ? args[i + 1] : dflt;
  };
  const storiesPath = resolve(get('--stories', join(ROOT, 'tmp/stories-final.json')));
  const outPath = resolve(get('--out', join(ROOT, 'entry.png')));
  const tmpDir = resolve(get('--tmp', join(ROOT, 'tmp')));
  await mkdir(tmpDir, { recursive: true });
  const data = JSON.parse(await readFile(storiesPath, 'utf8'));
  if (!Array.isArray(data.stories) || data.stories.length !== 29) {
    throw new Error(`expected exactly 29 stories, got ${data.stories?.length}`);
  }
  const leads = data.stories.filter((s) => s.role === 'lead');
  const cards = data.stories.filter((s) => s.role === 'card');
  const briefs = data.stories.filter((s) => s.role === 'brief');
  if (leads.length !== 2 || cards.length !== 11 || briefs.length !== 16) {
    throw new Error(`expected 2 leads + 11 cards + 16 briefs, got ${leads.length} + ${cards.length} + ${briefs.length}`);
  }
  if (!leads.every((s) => s.scene) || !cards.every((s) => s.scene)) {
    throw new Error('every lead and card story must name a scene');
  }
  const html = buildHTML(data);
  const htmlPath = join(tmpDir, 'page.html');
  await writeFile(htmlPath, html);
  const shot2048 = join(tmpDir, 'page-2048.png');
  const browser = await chromium.launch({
    executablePath: CHROME,
    args: ['--no-sandbox', '--font-render-hinting=none', '--disable-lcd-text', '--hide-scrollbars'],
  });
  let audit;
  try {
    const page = await browser.newPage({ viewport: { width: 1024, height: 1024 }, deviceScaleFactor: 2 });
    await page.setContent(html, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(150);
    audit = await page.evaluate(() => {
      const out = { overflows: [], pinOverlaps: [], outOfBounds: [], minTextPx: 999, pinsMain: [], pinsInset: [] };
      document.querySelectorAll('[data-clamp]').forEach((el) => {
        // Height tolerance +2, not +1: scrollHeight CEILS the content
        // height while clientHeight FLOORS the box height, so a
        // 2-line 12px/1.1 head (26.4px content in a 26.38px box —
        // nothing clipped) measures scrollH 28 vs clientH 26. A real
        // clip is a whole missing line (13px+) or a cut descender
        // (3px+), so +2 only forgives integer-rounding noise. Width
        // stays +1 (no equivalent rounding artifact for text width).
        if (el.scrollHeight > el.clientHeight + 2 || el.scrollWidth > el.clientWidth + 1) {
          out.overflows.push({ cls: el.getAttribute('data-clamp'), text: (el.textContent || '').slice(0, 48) });
        }
      });
      // Pins are circles: overlap is centre distance < minD, not
      // bounding-box overlap — two circles 20px apart diagonally have
      // overlapping square rects but a clear gap between the circles.
      // REV 3 hardened gates: main minD 18 (r6, diameter 12 + 6 clear),
      // inset minD 20 (r7, diameter 14 + 6 clear). Rev 2's 2r+1 let
      // 16px chains through that fused into blobs at 300px.
      out.minPinDist = {};
      for (const [cls, minD, key] of [["pin-main", 18, "pinsMain"], ["pin-inset", 20, "pinsInset"]]) {
        const pins = [...document.querySelectorAll(`.${cls}`)].map((el) => {
          const c = el.querySelector('circle').getBoundingClientRect();
          return { n: el.getAttribute('data-n'), x: (c.left + c.right) / 2, y: (c.top + c.bottom) / 2 };
        });
        out[key] = pins;
        let minDSeen = 999;
        for (let i = 0; i < pins.length; i += 1) {
          for (let j = i + 1; j < pins.length; j += 1) {
            const d = Math.hypot(pins[i].x - pins[j].x, pins[i].y - pins[j].y);
            if (d < minDSeen) minDSeen = d;
            if (d < minD) out.pinOverlaps.push({ cls, a: pins[i].n, b: pins[j].n, d: +d.toFixed(1), minD });
          }
        }
        out.minPinDist[cls] = pins.length > 1 ? +minDSeen.toFixed(1) : null;
      }
      // Orphan wraps: a brief headline whose last word is a lone "UTC"
      // or "·", or a source stamp that wraps (it is nowrap by CSS, so a
      // wrap means the column is too narrow for the stamp).
      out.orphans = [];
      document.querySelectorAll('.b-head').forEach((el) => {
        const words = (el.textContent || '').trim().split(/\s+/);
        const last = words[words.length - 1];
        if (last === 'UTC' || last === '·' || (last && last.endsWith('·'))) {
          out.orphans.push({ what: 'brief-head-orphan', text: (el.textContent || '').slice(0, 48) });
        }
      });
      document.querySelectorAll('.b-src').forEach((el) => {
        if (el.scrollWidth > el.clientWidth + 1) {
          out.orphans.push({ what: 'brief-stamp-wrap', text: (el.textContent || '').slice(0, 48) });
        }
      });
      // Wire grid symmetry: zero jagged blank cells means the brief count
      // divides evenly by the column count.
      const briefGrid = document.querySelector('.briefs-grid');
      out.wireCols = briefGrid ? getComputedStyle(briefGrid).gridTemplateColumns.split(' ').length : 0;
      out.wireCells = document.querySelectorAll('.brief').length;
      document.querySelectorAll('[data-text]').forEach((el) => {
        const fs = parseFloat(getComputedStyle(el).fontSize);
        if (Number.isFinite(fs) && fs < out.minTextPx) out.minTextPx = fs;
      });
      out.minClampPx = 999;
      out.clampMin = {};
      document.querySelectorAll('[data-clamp]').forEach((el) => {
        const fs = parseFloat(getComputedStyle(el).fontSize);
        const cls = el.getAttribute('data-clamp');
        if (Number.isFinite(fs) && fs < out.minClampPx) out.minClampPx = fs;
        if (Number.isFinite(fs)) out.clampMin[cls] = Math.min(out.clampMin[cls] ?? 999, fs);
      });
      const pageEl = document.querySelector('.page').getBoundingClientRect();
      if (Math.abs(pageEl.width - 1024) > 1 || Math.abs(pageEl.height - 1024) > 1) {
        out.outOfBounds.push({ what: 'page', w: pageEl.width, h: pageEl.height });
      }
      // REV 4 — horizontal overflow (Rev 3's "25 NIZHNEKAMSK" spilled
      // 13.7px past the panel's right border, but the audit only ever
      // checked VERTICAL panel overflow and [data-clamp] scrollWidth).
      // .map-index / .mi-grid / .mi-title / spans are checked by
      // scrollWidth (their content boxes have no border artifact).
      // .map-panel is checked by descendant bounding boxes instead:
      // its box-sizing:border-box width (400px) includes a 2px border,
      // so the 388px SVG + 12px padding always reports scrollWidth
      // 400 vs clientWidth 398 — a 2px box-model artifact, not a
      // spill (the SVG ends at x=998, inside the panel's 1004 edge).
      // Only HTML descendants + the SVG roots are checked: SVG
      // internals are clipped by their SVG viewport by definition,
      // and getBoundingClientRect on the inset land <g>/polygons
      // returns untransformed coordinates (the <g> spans user
      // x -461..539, rect 151..1152) that do NOT reflect the rendered,
      // clipped geometry — measuring them flags 86 false positives.
      // A real spill is an HTML element or an SVG root crossing the
      // panel edge (the NIZHNEKAMSK case was HTML text, caught by
      // the .map-index/.mi-grid scrollWidth checks below).
      out.hOverflows = [];
      {
        const panel = document.querySelector('.map-panel');
        if (panel) {
          const pr = panel.getBoundingClientRect();
          const SVGNS = 'http://www.w3.org/2000/svg';
          panel.querySelectorAll('*').forEach((el) => {
            // Skip SVG internals (clipped by their viewport; their
            // rects are in untransformed user space, not page space).
            if (el.namespaceURI === SVGNS && el.tagName !== 'svg') return;
            const r = el.getBoundingClientRect();
            if (r.width > 0 && (r.right > pr.right + 1 || r.left < pr.left - 1)) {
              out.hOverflows.push({ what: '.map-panel descendant', tag: el.tagName, cls: el.getAttribute('class') || '', right: +r.right.toFixed(1), panelRight: +pr.right.toFixed(1) });
            }
          });
        }
      }
      for (const sel of ['.map-index', '.mi-grid', '.mi-title']) {
        const el = document.querySelector(sel);
        if (el && el.scrollWidth > el.clientWidth + 1) {
          out.hOverflows.push({ what: sel, scrollW: el.scrollWidth, clientW: el.clientWidth });
        }
      }
      // REV 10 — the verification marks live in the head rows now: a
      // .card-head or .lead-src that overflows its box would clip the
      // mark or push it past the card edge. The marks are the only new
      // content in these rows, so an overflow here is a Rev 10
      // regression, not a pre-existing fit issue. (Card 9's head is
      // the widest: ADDIS ABABA + POLITICS + Reuters · 11:00 UTC +
      // the mark.)
      document.querySelectorAll('.card-head, .lead-src').forEach((el) => {
        if (el.scrollWidth > el.clientWidth + 1) {
          out.hOverflows.push({ what: el.className, scrollW: el.scrollWidth, clientW: el.clientWidth });
        }
      });
      document.querySelectorAll('.mi-grid span').forEach((el) => {
        if (el.scrollWidth > el.clientWidth + 1) {
          out.hOverflows.push({ what: 'mi-grid span', text: (el.textContent || '').slice(0, 24), scrollW: el.scrollWidth, clientW: el.clientWidth });
        }
      });
      // REV 4 — inset SVG Z-order: every leader line / dot must precede
      // every pin badge in document order (Rev 3 painted the marks
      // AFTER the badges, so black lines sat on top of the badges).
      // Marks are the SVG's direct line/circle children; badges live
      // inside <g class="pin-inset"> groups.
      {
        const insetSvg = document.querySelectorAll('.map-panel svg')[1];
        const marks = [...insetSvg.querySelectorAll(':scope > line, :scope > circle')];
        const badges = [...insetSvg.querySelectorAll('g.pin-inset')];
        out.insetZOrderOK = marks.length > 0 && badges.length > 0
          && marks.every((mk) => badges.every((b) => (mk.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0));
        out.insetMarkCount = marks.length;
      }
      // REV 4 — footer clearance (Rev 3's wire Row 4 bottom sat 1px
      // above the footer line and fused into it at 300px).
      {
        const briefRects = [...document.querySelectorAll('.brief')].map((el) => el.getBoundingClientRect().bottom);
        const footerTop = document.querySelector('.footer').getBoundingClientRect().top;
        out.footerClearance = +(footerTop - Math.max(...briefRects)).toFixed(1);
      }
      // REV 7 — grid-to-wire gap (Rev 6's 2px gap let THE WIRE's top
      // rule visually kiss the DATE CHECK tile at 300px). The gap is
      // the briefs top minus the grid bottom; it must be >= 5px so
      // the band sits centred with a crisp gap matching the 6px
      // card-grid rhythm.
      {
        const gridBottom = document.querySelector('.grid').getBoundingClientRect().bottom;
        const briefsTop = document.querySelector('.briefs').getBoundingClientRect().top;
        out.gridToWireGap = +(briefsTop - gridBottom).toFixed(1);
      }
      // REV 4 — brief box overflow: a .b-head that no longer fits its
      // fixed-height .brief (or a source stamp clipped by it) would
      // not be caught by the [data-clamp] check alone.
      out.briefOverflows = [];
      document.querySelectorAll('.brief').forEach((el) => {
        if (el.scrollHeight > el.clientHeight + 1) {
          out.briefOverflows.push({ n: el.querySelector('.b-num').textContent, scrollH: el.scrollHeight, clientH: el.clientHeight });
        }
      });
      // REV 4 — TRUE minimum text size across every rendered leaf text
      // node (Rev 3's minTextPx only scanned [data-text] elements and
      // claimed 10px while the pill was 8.5px, pin numbers 9px and the
      // thumb labels 7-8px). Story text keeps its own per-class floors;
      // this is the honesty check for everything else.
      out.minTextPxAll = 999;
      out.minTextPxAllWhere = '';
      // REV 5 — TreeWalker over every non-whitespace text node (the
      // Rev 4 leaf-element loop skipped mixed-content spans like
      // <span><i>1</i>HORMUZ</span>, so the 9.5px .mi-grid span never
      // registered and "true min text 10px" was not airtight).
      {
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        let node;
        while ((node = walker.nextNode())) {
          if (!(node.nodeValue || '').trim()) continue;
          const el = node.parentElement;
          if (!el || el.tagName === 'SCRIPT' || el.tagName === 'STYLE') continue;
          const fs = parseFloat(getComputedStyle(el).fontSize);
          if (Number.isFinite(fs) && fs < out.minTextPxAll) {
            out.minTextPxAll = fs;
            out.minTextPxAllWhere = (node.nodeValue || '').trim().slice(0, 24);
          }
        }
      }
      // Bounding boxes (viewport CSS px) of the two map SVGs, so the
      // verifier can check inset-frame clearance and pin-to-landmass.
      const svgs = document.querySelectorAll('.map-panel svg');
      const boxOf = (el) => {
        const r = el.getBoundingClientRect();
        return { left: r.left, top: r.top, width: r.width, height: r.height };
      };
      out.mapBox = boxOf(svgs[0]);
      out.insetBox = boxOf(svgs[1]);
      // Dashed SEE INSET box on the world map (page coords), so the
      // verifier can prove no main-map pin sits inside it or touches
      // its border.
      const insetRect = document.querySelector('[data-inset-box]');
      out.insetBoxOnMain = insetRect ? boxOf(insetRect) : null;
      // Panel overflow: the map panel has a fixed height; if the inset
      // index grows taller than the panel, its last rows spill onto the
      // scene grid below (caught here, not by eyeballing).
      const panel = document.querySelector('.map-panel');
      out.panelOverflow = panel.scrollHeight - panel.clientHeight;
      return out;
    });
    await page.screenshot({ path: shot2048 });
  } finally {
    await browser.close();
  }
  const previewPath = join(tmpDir, 'preview_300.png');
  await run('python3', [join(HERE, 'downsample.py'), shot2048, outPath, previewPath]);
  // Lossless PNG optimization (pixel-identical, deterministic): oxipng -o 4
  // shrinks the flat-colour editorial graphic ~22%. Integrated here so
  // every render — including the determinism renders verify.mjs runs —
  // produces identical bytes.
  const oxipng = join(process.env.HOME || '/home/hatch', 'bin/oxipng');
  try {
    await run(oxipng, ['-o', '4', '--strip', 'safe', outPath]);
    await run(oxipng, ['-o', '4', '--strip', 'safe', previewPath]);
  } catch (e) {
    console.log(`(oxipng unavailable, keeping unoptimized PNG: ${e.message})`);
  }
  const entryBuf = await readFile(outPath);
  const previewBuf = await readFile(previewPath);
  const result = {
    stories: data.stories.length,
    audit,
    entry: { path: 'entry.png', bytes: entryBuf.length, sha256: sha256(entryBuf) },
    preview300: { path: 'tmp/preview_300.png', bytes: previewBuf.length },
  };
  await writeFile(join(tmpDir, 'audit.json'), JSON.stringify(result, null, 2));
  console.log(JSON.stringify(result, null, 2));
}

main().catch((err) => { console.error(err.message); process.exit(1); });
