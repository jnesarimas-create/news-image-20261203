# World News — Thursday 3 December 2026 (Rev 15 verified dataset)

Research for make.fun bounty **news-image-20261203** ($100, final round Fri 2026-12-05 00:00 UTC).
Rev 15: 29 stories (3 heroes + 10 medium cards + 16 sourced briefs), 13 drawn scenes.
Rev 12 vs Rev 11 (Gemini re-audit HOLD 02:41: P vs Rev 10 54–60%,
vs #1 28–36%, vs Cut Line 74–82%; vs Rev 10 1 WIN (Dossier) / 4
TIE / 0 LOSS; vs #1 1 WIN / 3 TIE / 1 LOSS — Visual/Scene Variety
still the only losing axis. Key finding: Rev 11 is ~95%+ visually
indistinguishable from Rev 10 at 300px — the only change a 300px
judge reliably sees is Lead 1's chip moving to 'IRAN CLAIM'. Fix #1
Option A FAILED: widening lead art 168->204px only padded empty
dark-slate margins via translate(18,0) without enlarging the focal
ship/mall silhouettes, and the 4 light-tile card additions are pale
low-contrast details that disappear at 300px. Rev 12 IS the Rev 11B
hero-banner prototype as the main line — a structural rebuild to the
proven Top-3 infographic grammar: masthead (52px) + 6-stat THURSDAY
IN NUMBERS ribbon (4 KILLED · >2.05°C · 543→850 · 3,915 · −14% ·
2,715 pirate sites blocked) + 3 wide hero banners (320×88 scenes,
focal silhouettes ENLARGED at native size: 192px tanker hull, 190px
mall, 170px parliament + 543→850 bar-chart data-viz — NOT padded
margins) + 10 medium top-banner cards in a 5×2 grid (190×68 scenes)
+ bottom split of world map (408×158 + inset 200×122) + dark-navy
2-column wire panel (16 briefs, headline + source as one 2-line
paragraph) + high-visibility orange DATE CHECK bar + one-line legend
footer with the ✓ CONFIRMED · • REPORTED key. Story 3 (India)
promoted from card to HERO 03; roles are now 3 heroes + 10 cards +
16 briefs; all facts/headlines/details/sources and Kyiv figures
(4 killed / 12 at the mall / 23 across Kyiv) VERBATIM. Fix #2:
entry.png 593,429 B (11,093 B under Rev 11's 604,522 B; the <550 KB
aim is NOT met — the 620,000 B leanness gate holds, 1 MiB cap is the
hard limit). Fix #3: verify.mjs PASS on all gates (new REV 12
gates: wirePanelFit 0, datecheckGap 6px, footerClearance 6px
DATE CHECK -> footer, footer now in the hOverflows loop; Field meta
synced to the live field — #2 hazel-orca-14, #3 sage-tapir-37-2880,
#4 jakadul, #5 lavenderhawk, all Top-8 12W-0L provisional).
Build notes: first render FAILED the audit on all 3 hero headlines
(Georgia ink overflows a 1.05/42px box by 3px; the hero text stack
was also 6px over its 114px budget) — fixed to Rev 10's proven
1.12/45px head + 9px of stack savings (badge 18->15px, padding,
margins, verif pill). The tanker keep-out rect was corrected to the
drawn geometry (hull deck y38, superstructure y26, funnel y16 —
the old (70,16,192×52) box falsely covered empty sky). Two renders
byte-identical (sha ecb425a7…). At 300px Rev 12 is unmistakably
different from Rev 10 (heroes dominate the top third, orange DATE
CHECK pops) and sits in the same structural grammar as #1/#2.
Rev 10 stays the live entry; Rev 12 awaits the Gemini re-audit
(displaces only on ≥65% vs Rev 10 AND ≥60% vs #1, zero regressions)
before T-30 06:30.
Rev 13 vs Rev 12 (Gemini re-audit HOLD 03:09: P vs Rev 10 82–88%
PASSES the ≥65% condition cleanly, P vs #1 48–56% — a +20-point
jump over live Rev 10's recalibrated 28–36%, but ~4–12 points short
of the explicit ≥60% gate; P vs Cut Line 88–94%; Swiss 3-0 ~49% /
2-1 ~49% / 1-2 ~2%. Gate accounting: Condition #1 PASSES,
Condition #2 (zero new regressions) FAILS — 2 leading-middot wire
wraps (Brief 18 "· 10:15 UTC", Brief 26 "· 08:00 UTC") and Hero 01's
unintended double orange circles — Condition #3 (≥60% vs #1)
FAILS — Visual/Scene Variety remains LOSS vs #1. The structural
leap is real (unmistakably different from Rev 10 at 300px, tile
area ~19% → ~50%, zero legibility loss, zero overflows), but the
macro gap vs #1 is closed only structurally, not in execution: 7
of 10 medium 190×68 banners still float small centered square-era
icons in empty boxes; Heroes 01–02 form a heavy double-navy wall
(640px) with two orange orbs on Hero 01; medium cards use tiny
[✓]/[•] dots mid-row instead of right-aligned full CONFIRMED/
REPORTED pills; plus a ~35px void at the bottom of the wire panel,
a tight masthead kicker, single-word widows on Cards 7/8/9/12, and
doc drift (render.mjs comments, stories-03dec.md:201). Rev 12 NOT
submitted — Rev 10 stays live. Fix #1 (this build): re-author the
7 sparse medium banners as true full-width scenes/charts (wide
Tianjin train, Ottawa climate-gap chart, Bitcoin plunge chart,
Nvidia PCB traces, Seoul colonnade, Jayapura barricade, full-width
Hormuz tanker) and swap Hero 01/02 to break the double-navy wall —
the >2.05°C warming bar-chart is promoted to HERO 02, Hormuz (IRAN
CLAIM) moves into the medium grid, Hero 01's double orange orb is
fixed (single sun on the medium tanker). Heroes are now Kyiv (mall)
+ warming + India (parliament), display order [2,7,3] via HERO_ORDER
in render.mjs; Cards 5 (Nepal), 8 (Riyadh), 9 (Addis) were already
full enough and are unchanged. Fix #2: right-aligned full
CONFIRMED (green #1E6B45) / REPORTED (slate #334155) pills on all
10 medium cards (flex .medium-src row, word only); white-space:
nowrap on .b-src + extended orphan check (a .b-src must have
exactly 1 line rect) fixing the Brief 18/26 leading-middot wraps;
wire-grid row gap 4→7px (fills the ~35px wire void to ~15px visible;
8px overshoots the 294px panel by 3px, so 7px is the max); mast-kick
line-height 1.7→1.45; widow wording synced (stories 8/9/12 — facts
unchanged) and the HERO 07 headline reworded ("November first month
past 2°C on record") so its second line reads "2°C on record"
instead of the lone "2°C" widow. Fix #3: 256-colour quantization (Pillow adaptive
palette + oxipng -o 4, integrated INTO render.mjs after the existing
oxipng step so verify.mjs determinism still passes) targeting
<559 KB (#1's tiebreak threshold); entry.png 217,000 B (sha
9eddf4fe…), verify.mjs PASS on all gates (0 overflows, 0 orphans,
0 pin overlaps, parity 13/13, determinism det-a == det-b ==
entry.png, 35 WCAG pairs ≥4.5:1, collision gate 0 collisions).
Well under #1's 559 KB and under the 300–450 KB target — the
quantization cut 593,429 B (Rev 12) to 217,000 B with no visible
loss at 300px. All facts/headlines/details/sources and Kyiv figures (4
killed / 12 at the mall / 23 across Kyiv) VERBATIM. Rev 13
displaces Rev 10 only on ≥65% vs Rev 10 AND ≥60% vs #1, zero
regressions, before T-30 06:30.
Rev 15 vs Rev 14 (Gemini re-audit APPROVE 04:14: P vs Rev 10 92–96%,
vs #1 61–68% — first time clearing the ≥60% floor, vs Cut Line
94–97%; Swiss 3-0 ~66% / 2-1 ~33% / 1-2 ~1%. Gate: all three
conditions met (≥65% vs Rev 10, ≥60% vs #1, zero legibility loss /
zero new regressions — both Rev 13 defects verified fixed and
guarded by new automated gates). Scorecard vs #1: Title TIE, Hero
Readability WIN, Variety TIE, Cleanliness WIN, Dossier WIN; vs
Rev 10 all five axes WIN; vs Cut Line all five WIN. Rev 14
SUBMITTED 04:28 WIB Dec 5 (entry 01a242ef-341b-7764-bf61-1af91c434152,
Round 5 passed every validity check; provisional dev rate 0.976637,
12W-0L/12 — above Rev 10's 11W-1L). Minor non-blocking nits:
62-colour dither stipple visible only at 1024px (invisible at
300px), Hero 01+02 dark–dark–light adjacency, 4 of 10 medium cards
still lack corner chips, Card 10's "5-YR" pill ~0.3–1px from the
pediment corner, non-sequential numbering. Fix #1: eliminate the
dither stipple + break the dark–dark adjacency into Light–Dark–
Light — lock Hero 02 bar/halo RGBs in scripts/quantize.py (all 11
bar fills + the two halo blends #402637/#582635, measured from the
pre-quantize render — the inner halo is a DOUBLE blend: 0.20
crimson over the 0.28 outer ring, not the single-blend #332738),
dither=NONE (Floyd-Steinberg spread Chromium's 32,226-colour AA
into a stipple on the flat hero areas), brighten Hero 01 Kyiv sky
to overcast blue #C9D9EA and darken the mall facade #CBD5E1 ->
#A9C3D4 (the old facade is ~identical to the new sky). Fix #2:
complete the medium-grid data chips (Card 4 "3-DAY" — loco shifts
down 6px, wheels now on the track; Card 8 "4 HURT"; Card 9 "2027";
Card 13 "AI CHIPS" — IC shifts down 5px, the covered trace + dot
deleted; all in PILL_COLLISION) and shift Card 10's courthouse
roof down 2px + flatten the apex (y6 -> y10, columns y28 h28) so
its 5-YR pill has 3.1px clearance (guarded by a pediment-slope
keep-out). 9 of 10 mediums now carry bold corner stat chips (only
the flamebig '37 DEAD' strip is not a corner chip). All
facts/headlines/details/sources and Kyiv figures (4 killed / 12 at
the mall / 23 across Kyiv) VERBATIM. Rev 15 displaces Rev 14 only
on ≥65% vs Rev 14 AND ≥60% vs #1, zero regressions, before T-30
06:30.
Rev 14 vs Rev 13 (Gemini re-audit HOLD 03:44: P vs Rev 10 86–92%
PASSES the ≥65% condition cleanly, P vs #1 54–60% — up from Rev
12's 48–56%, a slight favorite overall but straddling just under
the strict ≥60% floor; P vs Cut Line 92–96%; Swiss 3-0 ~57% /
2-1 ~41% / 1-2 ~2%. Gate accounting: Condition #1 PASSES,
Condition #2 (zero new regressions) FAILS — 2 regressions the
parent's own visual check MISSED: (1) all 10 medium cards clip
the bottom 3–4px of every CONFIRMED/REPORTED pill (only 12px of
vertical height remains for a ~15–16px pill under overflow:hidden),
(2) Pillow's 256-colour quantization evicted CULTURE purple
#7E3E6E (only ~300px of 1,048,576 — Pin 29, Brief 29, the CULTURE
legend square all turned muddy grey #5F5850). Condition #3 (≥60%
vs #1) BORDERLINE — Visual/Scene Variety upgraded LOSS→TIE vs #1,
remaining gaps: pale Hero 02 + Hero 03 pair vs #1/#2's
high-contrast triad, out-of-order numbering (2→7→3→1→4...), only
3 of 10 medium cards carrying bold corner stat pills, minor doc
drift. Fix #1: unclip the pills (.pin-badge 16→14px, .medium-text
padding-top 2→1px, .medium-src margin-top 1→0, .card-verif-pill
line-height 1.1 — frees ~5.7px, new stack ~169px vs 172px content,
~3px slack) + a vertical-overflow assertion in the in-page audit
(pill.bottom vs card.bottom, gated in verify.mjs) AND a
locked-palette quantizer (scripts/quantize.py: every semantic
colour incl. #7E3E6E locked into the palette first, then the
most-populous MEDIANCUT entries fill the rest; self-checks the
palette + purple pixel count) + a post-quantize pixel-colour
assertion in verify.mjs (PLTE must contain the locked colours;
entry.png must be palette colour type 3). Fix #2: Hero 02 dark-navy
glowing >2.05°C (11 bold gradient bars teal→orange→crimson across
the series, glowing crimson thermometer, solid crimson pill),
Hero 03 hemicycle (8 dashed arc rows, 543 navy inner + 307
crimson/gold outer beneath a bold navy 543→850 badge; a literal
850 discrete arcs is infeasible at 88px, so the split is carried
by row colours + badge + bars), corner stat chips on Card 6
(2030 GAP), Card 12 (−14%), Card 10 (5-YR) — 5 of 10 mediums now
carry bold corner stat chips. Renumbering SKIPPED: story numbers
are the cross-reference key between cards, map pins, map index and
wire — renumbering display-only risks breaking that key and dossier
parity for a cosmetic gain. Fix #3: render.mjs header + this file
synced (heights 52/204/36/26, Field meta #2 ade-alam / #3
hazel-orca-14). All facts/headlines/details/sources and Kyiv figures
(4 killed / 12 at the mall / 23 across Kyiv) VERBATIM. Rev 14
displaces Rev 10 only on ≥65% vs Rev 10 AND ≥60% vs #1, zero
regressions, before T-30 06:30.
Rev 11 vs Rev 10 (Gemini re-audit APPROVE 02:07: P vs Rev 8 68–76%,
vs #1 51–59%, vs Cut Line 90–94%; Swiss 3-0 ~55% / 2-1 ~43%; vs
Rev 8 3 WIN / 2 TIE / 0 LOSS; vs #1 2 WIN / 2 TIE / 1 LOSS —
Visual/Scene Variety still the only losing axis vs #1's wider
top-banner scene footprint. Rev 10 SUBMITTED as the live entry
02:15 (01a2427b) — dev-phase 11W-1L/12, rank #3542 (live poll
#3547). Fix #1 Option A (surgical): the two lead scenes widen
168x134 -> 204x134 (+21% hero art width, .lead-text stays ~368px;
icons.mjs: 168-wide content centred with translate(18,0),
full-width backgrounds extended to 204) + the 4 sparsest light-tile
card backgrounds upgraded (Card 6 capitol: ground band + skyline +
clouds; Card 8 missile: cloud + skyline block; Card 9 ballot: sun
disc + cloud; Card 10 gavel: flag pole + navy triangle — the 4th
sparsest light tile after Gemini's truncated list). Fix #2: Lead 1's
'1 TANKER HIT' chip is GONE (epistemic tension — the story is Iran's
CLAIM — plus wave overlap) and replaced by 'IRAN CLAIM' in the open
dark-navy sky top-left (y 6..21); the footer gains a concise inline
key (✓ CONFIRMED · • REPORTED) so the ~2px card marks have a
readable key at 300px, and the purity line is shortened to keep the
footer on one line. Fix #3: live leaderboard poll (Top-5 + Rev 10's
dev-phase matchups) + tmp/top-peers-300.png refreshed with live
Top-3 artifacts (#1 bang-milidik, #2 ade-alam, #3 hazel-orca-14 —
the new "Ideal Forge" entry, 212 KB, 3 hero banners, now #3 after
sage-tapir slipped to #4). entry.png 604,522 B (3,257 B over Rev 10:
the wider lead art + richer card backgrounds cost it; oxipng -o 6
saves 0 bytes over -o 4, so the size is content, not the optimizer;
the ~585 KB target is NOT met — the 1 MiB cap is the hard limit,
verify.mjs gates leanness at 620,000 B). Projected P vs Rev 10
≥65% with zero legibility loss. Option B (3-wide hero-banner
prototype, Rev 11B) is a SEPARATE experiment — NOT in this build.
Rev 10: 29 stories (2 leads + 11 scene cards + 16 sourced briefs), 13 drawn scenes.
Rev 10 vs Rev 9 (Gemini re-audit HOLD 01:40: P vs Rev 8 28–36%,
vs #1 38–46% (down from Rev 8's 46–54%), vs Cut Line 82–88%; vs
Rev 8 1 WIN / 1 TIE / 3 LOSS — Title TIE, Thumbnail Hero LOSS,
Visual/Scene Variety LOSS, Cleanliness LOSS, Dossier WIN. The ~72px
CONFIRMED/REPORTED pills stamped over all 11 96x68 card artworks
were a SEVERE regression at 300px: a green bar across the Card 7
globe, green fusing with the Card 12 coin and slicing the crash
arrow, the navy pill decapitating Card 3's dome/flag and the green
burying its colonnade — the Rev 8 projection of 55–62% vs #1
explicitly assumed clean non-overlapping pills, which Rev 9 did not
deliver. Rev 9 NOT submitted; Rev 8 stays live. Fix #1: move
verification pills OUT of all artwork into open text whitespace —
leads carry the full word right-aligned on the .lead-src line (flex
row: source left, coloured pill right — Lead 1 "• REPORTED" slate,
Lead 2 "✓ CONFIRMED" green), cards carry a compact coloured mark by
the .card-src (green ✓ = CONFIRMED, slate • = REPORTED, 10px bold
white on a solid chip, ≥4.5:1). Stat pills survive ONLY with zero
art overlap: Card 3 as a 13px navy bottom strip y:55..68 ("543→850",
10px bold white) with the parliament shifted up to y:4..53 (dome
r8 cy 18, roof apex y 12, columns y 32..48, base y 48..53); Card 5
"3,915" in open dark sky top-left x:4,y:4; Card 11 "37 DEAD" as a
13px crimson bottom strip y:55..68 with the barricade shifted up 3px
(y:39..55, flame bottom y 38); the two lead stat pills sit on
genuinely empty background ("1 TANKER HIT" on open sea y 112..127,
hull ends y 92; "4 KILLED" on wet street y 112..127, building ends
y 92 — the one debris rect under the chip was deleted). RETAINED
from Rev 9: Card 10 detail "Supreme Court confirms Kim Keon Hee's
5-year bribery term." + the verbatim parity check in verify.mjs +
the Cards 8/10/12 horizon grounds. Fix #3 housekeeping: the
sbs-300.png script (tmp/make-sbs-300.py) now fetches the LIVE
leaderboard and pulls #1 bang-milidik (light masthead, "5 killed",
entry 01a2418d) — Rev 9's side-by-side right panel was actually #2
ade-alam; render.mjs:2 bumped to REV 10; a pill-vs-art collision
gate is added in verify.mjs (PILL_COLLISION from icons.mjs: 5
in-art pills/strips vs 10 keep-out rects, zero collisions); the
in-page audit now also asserts zero overflow on .card-head and
.lead-src (the rows carrying the new marks). entry.png 601,265 B
(2.8% over the ~585 KB target: the Card 3 / Card 11 strips cost
~9 KB and the verification marks ~7 KB, measured by a no-marks
render at 594,092 B; oxipng -o 6 saves 0 bytes over -o 4, so the
size is content, not the optimizer; the 1 MiB cap is the hard
limit, verify.mjs gates leanness at 620,000 B). Projected P vs
Rev 8 ~68–75%, P vs #1 ~52–58%. Fix #2 (3-wide hero-banner
prototype, Rev 10B) is a SEPARATE branch — NOT in this build.
Rev 9: 29 stories (2 leads + 11 scene cards + 16 sourced briefs), 13 drawn scenes.
Rev 9 vs Rev 8 (Gemini re-audit APPROVE 01:10: P vs Rev 6 78–85%, vs #1
46–54% — now a near-50/50 coin-flip, vs Cut Line 88–93%; vs Rev 6 5 WIN,
vs #1 2 WIN / 2 TIE / 1 LOSS (scene variety still the only losing axis),
vs Cut Line 5 WIN. Rev 8 SUBMITTED as the live entry. Fix #2 FIRST:
restore "5-year" on Card 10 (detail now "Supreme Court confirms Kim Keon
Hee's 5-year bribery term.", 58 chars) + sync Cards 5, 6, 9, 10 (and
Card 4) strings to match stories-final.json verbatim + automated parity
check in verify.mjs. Fix #1: in-scene stat callout pills (≥10px,
≥4.5:1 WCAG) on the 5 most visual scenes (Lead 1 "1 TANKER HIT",
Lead 2 "4 KILLED" crimson, Card 3 "543→850" navy, Card 5 "3,915" rust,
Card 11 "37 DEAD" crimson) + verification pills (Lead 1 "REPORTED" vs
Lead 2 "CONFIRMED"; cards CONFIRMED green / REPORTED slate) on Leads
1–2 and Cards 3–13 + full 0..96 horizon backgrounds on the 3 simplest
light-tile scenes (Card 8 missile, Card 10 gavel, Card 12 bitcoin).
Projected P vs #1 55–62%. Fix #3 (optional): top-3 hero banner A/B
prototype in a separate branch — NOT in this build unless it verifies
clean after Fix #1 + Fix #2.
Rev 8: 29 stories (2 leads + 11 scene cards + 16 sourced briefs), 13 drawn scenes.
Rev 8 vs Rev 7 (Gemini re-audit HOLD 00:48: P vs Rev 6 68–75% — clears the
65% bar but FAILS the zero-regressions gate; P vs #1 42–50%; Cleanliness
LOSS/LOSS, Dossier LOSS/WIN. Gemini: displacing now burns a live slot when
a ~10-min cleanup lifts P(beats Rev 6) to 78–86%. Fix #1: native 0..96
card-scene geometry — T() drops translate(14,0), whose centring cut
full-width bands at tile x=14/82 (storm bottom band, globe red banner,
ballot hills, flamebig bottom rect) leaving pillarbox seams on Cards
5/7/9 at 300px and Cards 4/11 at 1024px; native 168x134 lead art — the
11.3% vertical squash flattened Lead 1's blast sphere. Fix #2: KPI cell
2 ">2.05°C / Nov above pre-industrial" (the bare "+2.05°C" contradicted
Card 7's ">2.05°C" and dropped "Nov"); 3 clipped headlines restored to
full precision — Card 3 "India upper house backs 850-seat bill", Card 8
"Missile debris hits Riyadh office; 4 hurt", Card 10 "S. Korea upholds
ex-first lady's term" (the "S. Korea" prefix also fixes the clipped
"Korea upholds…" reading under a North Korea card); DATE CHECK's redundant
count line replaced with "Excl. Dec 1–2: Mauritania boat, Spotify, $96
oil." Rev 9 (verification pills + top-card scene elevation) is NOT in
this build.
Rev 7: 29 stories (2 leads + 11 scene cards + 16 sourced briefs), 13 drawn scenes.
Rev 7 vs Rev 6 (Gemini re-audit APPROVE 00:15: P vs Rev 4 74–82%,
vs #1 38–46%, vs Cut Line 84–90% — all 3 gate conditions met, Rev 6
SUBMITTED as entry 01a24216. #1 still wins on scene footprint (~4–5x
larger landscape banners, ~300×90px heroes) + its 6-metric "IN
NUMBERS" KPI strip. Fix #3 FIRST: multi-peer benchmarking via the
leaderboard API (4-up 300px sheet tmp/top-peers-300.png: Rev 6 | #1
bang-milidik | #2 ade-alam | #3 sage-tapir, plus #4 jakadul) —
VERIFIED: all four top entries use a KPI strip directly under the
masthead + large landscape scene banners + map/wire at the bottom.
(Leaderboard shifted since the Rev 6 audit: bang-milidik is now #1,
ade-alam #2, sage-tapir #3, jakadul #4.) Fix #1: 36px THURSDAY IN
NUMBERS KPI ribbon under the masthead (masthead 88->66, hero 292->276)
with 5 figures (4 KILLED · 12 HURT Obolon mall | >2.05°C Nov first |
543→850 India seats | 3,915 Nepal flood dead | -14% Bitcoin low —
correcting #1/#2/#3's shared 550→850 error); card scenes 68x68 ->
96x68 wide landscape vignettes (tile area +41%). Fix #2: THE WIRE
centred (grid-to-wire gap 6px, brief-to-footer clearance 18px;
gridToWireGap >= 5 asserted in the audit) + Card 6 maple leaf +
downward 2030 target line (de-duplicates Column 1 vs Card 3) + Card 4
head-on locomotive (nose + headlights + rail ties) + Card 12 bolder
red crash arrow + "-14%" on the coin + comment drift fixed (footer
clearance now measured, not 10px). Card 4 detail tightened 84->66
chars for the narrower 195px text column (facts unchanged). Round-2
fit fixes (first render: 6 headlines + Card 10 detail overflowed the
195px column, Reading/London at ~19.95px, "2030" label 9px, panel
overflow 2px): headlines tightened to <=41 chars (Cards 3, 5, 6, 8, 9,
10 — facts unchanged), Card 10 detail 73->53 chars, London hint +1px
east (32->33, ~20.3px), "2030" label 9->10px, map-panel top padding
6->4px (content now exactly fills the client box).
Rev 6 vs Rev 5 (Gemini re-audit HOLD 23:53: P vs Rev 4 56–62%, vs #1
40–48%, vs Cut Line 80–86% — gate fails on #1 (below the 65% bar) and
#3 (Visual/Scene Variety gap NOT closed); zero regressions. Key finding:
Rev 5 is ~95% identical to Rev 4 at 300px — the 5 card micro-details
dissolve into 1–3px noise, Card 11 slightly more crowded. Fix #1: true
tonal/silhouette thumb overhaul (one large silhouette per thumb on a
strong background tone, 5 dark + 6 light/two-tone tiles, 1px inner
frame), Lead 2's 3 matchstick evacuee figures replaced by a dark-slate
wet street. Fix #2: THE WIRE editorial band framing + deeper map land
borders and warmer land fill. Fix #3: headers bumped to Rev 6; #1's
artifact fetched via the leaderboard API for a 300px side-by-side.
Rev 4 vs Rev 3 (Gemini re-audit HOLD 22:36: P vs Rev 2 86–92%, vs #1
26–34%, vs Cut Line 64–72% — gate fails ONLY on 3 new layout
regressions, all probe-verified): (1) map-index overflow 197px in a
174px column, "25 NIZHNEKAMSK" ending 13.7px past the panel border —
fixed by index abbreviations (HORMUZ, NIZHNEK.) + overflow:hidden +
horizontal-overflow assertions; (2) inset leader lines drawn ON TOP of
badges — fixed by painting background → marks → badges → frame, leaders
thinned to navy 1.1 / 0.75 opacity; (3) wire Row 4 bottom 1px above the
footer — fixed by .briefs top 800, .brief 39px, .b-head max-height 27px
(Row 4 now clears the footer by 11px). Also: Lead 2 mall scene redrawn
as a dusk editorial scene; Lead 2 detail tightened to the AP-verified
toll; DATE CHECK gains a second line; Card 11 redrawn as a riot
vignette; inset pins re-anchored onto their own countries; every
rendered text is now >=10px and the audit measures the true minimum
across ALL leaf text. Pin 10 (Seoul): Gemini's suggested 4–5px WEST
nudge is REFUTED by the projection math — [328,48] is lon 124.33 and
[327,48] is lon 123.40, both in the Yellow Sea (onLand false, probed);
the current centre (lon 128.04, lat 38.20) is on land (onLand true).
Korea is ~3px wide at this scale vs the 15px badge, so the disc
inevitably overlaps sea on both sides; the centre is what the land gate
checks. Hint moved 1px to the exact true spot [331,49].
Rev 2 had 30 stories; Rev 3 drops brief 26 (EU ministers curb visas for
Russians, Brussels) — Politics was over-represented (14 of 30) and the
story is the least distinctive Politics brief — and renumbers old 27–30
to 26–29. 29 stories matches #1 bang-milidik, #2 ade-alam and #4 jakadul exactly.
Researched 4 Dec 2026, ~21:15–22:30 WIB, via news-vertical web search
(Just Security Early Edition Dec 3, Journal of Occurrences evening brief,
Reuters/AP/AFP/BBC/UPI/Bloomberg wires, WMO, official ministry releases).

## Field meta (parent verified vs live leaderboard API — overrides Gemini)

- #1 bang-milidik: 29 stories + 13 drawn scenes, 559,488 B, 12W-0L dev.
- #2 ade-alam: 656,353 B, 12W-0L dev. #3 hazel-orca-14: "Ideal Forge", 212,169 B, 12W-0L. #4 sage-tapir-37-2880: 58 stories, 539,608 B, 12W-0L. #5 jakadul: 29 stories, 384,150 B, 12W-0L. #6 lavenderhawk: 193,910 B. Top-8 all 12W-0L provisional; cut line ~29–35 stories. Live poll ~04:35 WIB Dec 5 (16,817 entries): Top-5 unchanged from the 04:00 poll; #6 lavenderhawk, #7 swaylows, #8 trump; my live Rev 14 now #3529, 12W-0L/12 (provisional dev rate 0.976637, rank_range best 71 / worst 13,458) — up from Rev 10's #3624 at 11W-1L.
- Bar is ~29–30 stories + 13 scenes, NOT 40+. Story count past ~30 has
  diminishing returns; scene quality, layout, factual correctness decide.
- Judge: z-ai/glm-5.3-flash, no news feed, image must name the day and be
  legible at ~300px (RULES.txt).

## Date-purity notes (items that look Dec 3 but are NOT)

- **Mauritania migrant boat, 224 dead: FAIL — 1 Dec.** Wikipedia infobox
  dates the disaster 1 Dec 2026; BBC/Reuters/AP all reported it Tue 1 Dec
  (50 dead first, >100, then 224 via BBC that afternoon); IOM statement
  2 Dec. The 224 figure was given to the BBC on 1 Dec. DROPPED (muse3
  also excluded it as another day's news).
- **Spotify Wrapped (Bad Bunny 5th time): FAIL — 2 Dec release.** DROPPED.
- **Brent oil tops $96: FAIL — 2 Dec.** Brent breached $96 Wed 2 Dec
  ($96.20); on 3 Dec it traded $95.67–$95.87. DROPPED.
- **US ultra-processed food definition: FAIL — 2 Dec.** HHS/USDA press
  release datelined 2 Dec. DROPPED.
- **Pentagon China space-weapon test: FAIL — test late Oct, reported 1 Dec.**
  DROPPED.
- **Nobel Peace Prize chair (Frydnes) ousted: EXCLUDED — announced 2 Dec.**
  Labour announced the non-renewal Wed 2 Dec; BBC/CNBC reported it 3 Dec
  and Trump celebrated Thu 3 Dec, but the decision itself is 2 Dec.
- **Sparta Prague 1–3 Bournemouth: FAIL — 5 Nov.** Europa League matchday 4,
  played 5 Nov 2026 (BBC page re-crawled 3 Dec). DROPPED.
- **Big Tech / NSA post-quantum encryption call: Dec 2.** NOT used.
- **Nepal 3,915 missing declared dead: PASS — declaration Thu 3 Dec.**
  Rev 1 wrongly excluded it as Dec 2 ("yesterday" in the Dec 3 Early
  Edition referred to the process starting, not the declaration).
  Reuters/AP/CNN all dateline the NDRRMA declaration 3 Dec.
- **Kyiv evening toll 6 killed / 53 injured: NOT a separate event.** UPI's
  6/53 is the Dec 3 day total for Kyiv city + oblast, INCLUDING the 4 Obolon
  mall deaths. Do not list it as a second Kyiv strike (would double-count).
- **SCOTUS assault-weapons hearing: FAIL — Wed 2 Dec** (AP/CNN).
- **Canada NEXCOL export-permit system offline: FAIL — breach Nov 25,**
  restored Nov 28, disclosed Nov 30; Dec 3 was only a status update.
- **Cyclone Xavier re-forms: FAIL — re-named Fri 4 Dec** (RNZ/MetService);
  still a disturbance on Dec 2–3.
- **Australia Hunter Valley coal-mine approval: FAIL — signed Dec 2,**
  announced/reported Dec 3 (date trap; dropped under strict rule).
- **Trump 63 pardons (Dec 3, AP): verified but NOT used** — Washington pin
  would collide with the Nvidia card (same DC location); spare.
- **Venezuela quake recovery bill $21.95bn (Reuters/UN, Dec 3): verified
  but NOT used** — La Guaira pin sits ~2 km from the González Maiquetía
  pin; spare.
- **Kyiv wounded count — VERIFIED AGAINST THE WIRES 22:23 WIB Dec 4 (do NOT
  re-adjudicate from secondhand claims):** the wires report DIFFERENT
  scopes, and only ONE figure is mall-specific. **AP** (Yana Bzot, evening
  roundup published Dec 3 19:30 CST): "The Russian strike on a shopping
  mall in Kyiv killed four civilians and wounded 12 others, the city's
  military administration said on social media. Elsewhere in the capital,
  another civilian was killed and 11 others were wounded." → **mall:
  4 killed / 12 wounded; city-wide: 5 killed / 23 wounded.** **Reuters**
  (Valentyn Ogirenko, Dec 3): "A missile hit the roof of a shopping center
  in Obolon... Twenty people were taken for treatment in the city's
  hospitals" — the 20 is CITY-wide hospital admissions, NOT mall-scoped;
  "a fifth person had been killed during the morning's attacks, but did
  not specify where." **26** is the OBOLONSKYI DISTRICT figure (KCMA:
  26 injured in the district, 17 inpatient) — it includes a SECOND strike
  in Obolon district near a different shopping center (Reuters confirms
  the second strike). Anchors #13/#18 writing "26 hurt" as the MALL toll
  conflate district with mall. Rev 3 uses the single AP-verified mall
  figure, scope labelled explicitly: "12 hurt at the mall". No second
  number is used. AP never said "Ballistic missile" — headline keeps
  Reuters' "missile" (Reuters: "A missile hit the roof").
- **2°C attribution — nuance:** the 2.05°C November figure is preliminary
  Copernicus data first analysed Dec 2 (AFP); AP's story ran Dec 3 06:55 UTC
  and that is what the card cites (source AP, not WMO). The WMO El Niño
  announcement is a separate Dec 3 story (brief 18). Rev 3 writes
  ">2.05°C" per AP and softens DATE CHECK to "Verified 3 Dec 2026 wire
  & official reports" (defensible: data published Dec 2, reported Dec 3).
- **Hormuz: PASS — distinct Dec 3 event.** Reuters Thu 3 Dec (single tanker,
  IRGC statement Thursday) is separate from the Fri 4 Dec IRGC announcement
  of three tankers hit since Thursday night. Headline attributes the claim
  to Iran ("Iran says...") — the claim is unverified independently.
  Rev 3 time 09:56 UTC = Reuters' actual wire time (09:10 came from an
  akhbar mirror).
- **November 2°C: PASS — Copernicus data, AP/CNN reported 3 Dec.**
  Source is Copernicus (via AP 06:55 UTC), NOT WMO. Rev 1's "WMO" was wrong.
  Pin: Reading, UK (ECMWF/Copernicus HQ).
- **India 850: PASS — Rajya Sabha approved Thu 3 Dec, 177–65** (Lok Sabha
  passed it Tue 1 Dec 363–166; the Dec 3 event is the upper-house passage).
- **Sudan Nyala (brief 24):** strike ~02:00 local (CAT); Rev 3 stamps it
  "02:00 CAT" instead of the placeholder-looking "00:00 UTC".

## The 29 stories (3 heroes + 10 cards + 16 briefs)

Times are UTC as reported (some approximate to the hour — see notes).
Headlines ≤12 words; one factual detail line each (cards/heroes only).
Heroes are in DISPLAY order (Kyiv, warming, India) — the HERO number
is the story number, matching render.mjs HERO_ORDER [2,7,3].

### HERO 2 — Conflict · Europe · Kyiv
**Russian missile hits Kyiv shopping centre; 4 killed**
Obolon mall roof struck; 12 wounded inside and 23 across Kyiv, military administration says.
Source: AP · 06:20 UTC · 50.45N, 30.52E
("Oasis" mall name NOT used: neither the AP nor the Reuters wire in
the record names the mall "Oasis" — Gemini's proposed copy used it,
but it is unverified against the wires, so the detail says "Obolon
mall". Figures are AP-verified: 4 killed / 12 wounded at the mall,
5 killed / 23 wounded city-wide.)

### HERO 7 — Science · Europe · Reading, UK
**November first month past 2°C on record**
Copernicus: November averaged >2.05°C above pre-industrial, a first.
Source: AP · 06:55 UTC · 51.45N, -0.98E

### HERO 3 — Politics · Asia · New Delhi
**India upper house backs 850-seat bill**
Rajya Sabha passes bill 177–65; Lok Sabha grows 543 to 850.
Source: Reuters · 09:16 UTC · 28.61N, 77.21E

### Cards (10)
1. **Iran: tanker hit mine in Strait of Hormuz** — IRGC Navy says the tanker hit a mine leaving via the southern route under US air cover. Reuters · 09:56 · Strait of Hormuz (26.5N, 56.2E) · Conflict · Middle East · scene tanker
4. **Kim ends 3-day China visit in Tianjin** — After Xi talks in Beijing, Kim tours Tianjin port and heads home. Reuters · 07:48 · Tianjin (39.08N, 117.20E) · Politics · Asia · scene train
5. **Nepal declares 3,915 missing dead** — Authority declares August flood missing dead; toll now 5,366. Reuters · 11:42 · Kathmandu (27.72N, 85.32E) · Disaster · Asia · scene storm
6. **Canada will miss 2030 climate goal** — PM unveils Net-Zero Agenda as House passes Bill C-39. Reuters · 17:03 · Ottawa (45.42N, -75.70E) · Politics · North America · scene capitol
8. **Missile debris hits Riyadh office; 4 hurt** — Saudi forces intercept the missile; debris injures four. AFP · 18:25 · Riyadh (24.71N, 46.68E) · Conflict · Middle East · scene missile
9. **Ethiopia votes for presidential system** — Parliament approves the shift; Abiy to become president in April of 2027. Reuters · 11:00 · Addis Ababa (9.01N, 38.75E) · Politics · Africa · scene ballot
10. **S. Korea upholds ex-first lady's term** — Supreme Court confirms Kim Keon Hee's 5-year bribery term. AP · 01:45 · Seoul (37.57N, 126.98E) · Politics · Asia · scene gavel
11. **At least 37 killed in Papua unrest** — Riots sweep Indonesia's Papua region; police confirm the toll. Reuters · 12:40 · Jayapura (-2.53S, 140.72E) · Conflict · Oceania · scene flamebig
12. **Bitcoin plunges 14% to a two-year low** — Crypto market value drops below $2 trillion as bitcoin sinks to a fresh low. Reuters · 21:00 · New York (40.71N, -74.01W) · Economy · North America · scene bitcoin
13. **Nvidia chief grilled over chip smuggling** — Jensen Huang testifies on illicit chip shipments to China. Reuters · 15:00 · Washington (38.91N, -77.04W) · Science · North America · scene chip

### Briefs (16) — headline + source · time only
14. **Eisenkot bid to unseat Netanyahu back on track** — Reuters · 08:10 · Jerusalem · Politics · Middle East
15. **Denmark joins France's nuclear deterrence pact** — Reuters · 13:30 · Copenhagen · Politics · Europe
16. **Haiti forces retake gang-held sites in Carrefour** — UPI · 16:30 · Port-au-Prince · Conflict · North America
17. **Mexico arrests four mayors in graft sweep** — Bloomberg · 17:20 · Mexico City · Politics · North America
18. **El Niño now strongest since the 1950s** — WMO · 10:15 · Geneva · Disaster · Europe
19. **Brazil blocks 2,715 pirate sites in global sweep** — MJSP (Brazil Ministry of Justice, official) · 12:00 approx · Brasília · Politics · South America
20. **Germany summons Russian envoy over embassy blast** — Reuters · 09:00 approx · Berlin · Politics · Europe
21. **Moscow summons UK, French envoys over fake call** — Reuters · 16:00 approx · Moscow · Politics · Europe
22. **Gaza force chief: 500 troops ready in 60 days** — AP · 12:49 · Rafah · Conflict · Middle East
23. **González returns to Venezuela after two-year exile** — Reuters · 15:00 approx · Caracas (departure from Madrid reported Thu 3 Dec; landed Maiquetía late Thu local) · Politics · South America
24. **Drone hits UN guesthouse in Nyala, Sudan** — UN · 02:00 CAT (strike ~02:00 local; UN/OCHA statement; no deaths, casualty reports conflict) · Conflict · Africa
25. **Ukraine strikes Taneco refinery deep inside Russia** — Ukrainian General Staff (official) · 11:07 · Nizhnekamsk (AVT-9 unit + RVS-2000 tank hit, claim published Dec 3) · Conflict · Europe
26. **Syria navy chief killed at Saudi base** — Reuters · 08:00 approx · Jeddah area (base not officially named — pin approximate; official line "training accident", AP/Reuters sources say Houthi strike; DISTINCT from the Riyadh debris incident — different place/time/victims) · Conflict · Middle East
27. **Philippines, Japan, Australia hold first defence talks** — Philippines DND (official) · 12:00 approx · Manila (first-ever virtual trilateral, Dec 3; Japan confirmed Dec 4 "yesterday") · Conflict · Asia
28. **Gambia campaign ends as Barrow seeks third term** — AP · 11:47 · Banjul (campaigning ends ahead of Sat Dec 5 vote) · Politics · Africa
29. **Russell Brand appeals rape conviction, 10-year term** — AP · 23:00 approx · London · Culture · Europe
    (Met Police confirmed late Thu 3 Dec; Reuters Dec 4 is follow-up.)

### Dropped in Rev 3
- **EU ministers curb visas for Russians** (old brief 26) — Politics
  over-represented; least distinctive Politics brief. Brussels pin removed,
  which also eases the Europe inset cluster.
- **González promotion considered and rejected:** promoting it to an 11th
  card would break the 5×2 medium grid (10 cards = 2 full rows; an 11th
  card leaves a jagged trailing cell and shrinks the grid rhythm). It
  stays a wire brief.

## Breadth matrix (29 stories)

- Regions: Europe 8 · Middle East 5 · Asia 5 · North America 5 · Africa 3 ·
  South America 2 · Oceania 1 — 7 regions = 6 continents (Middle East folds
  into Asia for the masthead claim).
- Beats: Conflict 10 · Politics 13 · Disaster 2 · Science 2 · Economy 1 ·
  Culture 1 — all 6 covered.

## Time-approximation notes

- Hormuz 09:56 UTC = Reuters wire time (~04:56 ET); the 09:10 in Rev 2
  came from an akhbar mirror timestamp (11:10 +02:00).
- India 09:16 UTC from the 2:46 PM IST Rajya Sabha vote.
- Kim 07:48 UTC approx (Chinese FM confirmation reported 16:48 KST).
- Nepal 11:42 UTC approx (AnewZ timestamp 15:42 +04:00).
- 2°C 06:55 UTC = AP story 1:55 AM EST.
- Brazil 12:00, Germany 09:00, Moscow 16:00, Brand 23:00:
  approximate to the hour (day-part anchored, exact wire times not stated).
- Sudan 02:00 CAT = strike time in local time (UTC+2); the UN/OCHA
  statement followed the same morning.
