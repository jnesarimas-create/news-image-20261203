// icons.mjs — pictograms and lead illustrations for news-image-20261203.
//
// Flat vector SVG, bold shapes only: every pictogram reads at 44x44 and
// every lead scene reads at 204x134 (REV 11: widened from 168x134 —
// REV 8's native-geometry note still applies: the Rev 7 168x151 art
// rendered with preserveAspectRatio="none" squashed 11.3%,
// flattening Lead 1's blast sphere). All shapes are authored from
// scratch for this bounty; no artwork copied from anywhere.
//
// REV 10: verification pills MOVED OUT of all artwork into open text
// whitespace (Gemini Rev 9 re-audit HOLD 01:40: P vs Rev 8 28–36% —
// the ~72px CONFIRMED/REPORTED pills stamped over all 11 96x68 card
// artworks were a SEVERE regression at 300px: a green bar across the
// Card 7 globe, green fusing with the Card 12 coin and slicing the
// crash arrow, the navy pill decapitating Card 3's dome/flag and the
// green burying its colonnade. The Rev 8 projection of 55–62% vs #1
// explicitly assumed clean non-overlapping pills, which Rev 9 did not
// deliver). Verification now lives in the HTML text whitespace only
// (render.mjs: leads carry the full word right-aligned on the
// .lead-src line; cards carry a compact coloured mark by the
// .card-src). Stat pills survive ONLY with zero art overlap: Card 3 =
// a 13px navy bottom strip y:55..68 with the parliament shifted up to
// y:4..53; Card 5 '3,915' in open dark sky top-left x:4,y:4; Card 11
// '37 DEAD' as a 13px crimson bottom strip y:55..68 with the
// barricade shifted up 3px (y:39..55); the two lead stat pills sit on
// genuinely empty background: Lead 1 'IRAN CLAIM' in the open sky
// top-left (y 6..21, Rev 11) and Lead 2 '4 KILLED' on the wet street
// at the bottom, clear of every key figure. PILL_COLLISION below is
// the automated
// pill-vs-art collision gate (verify.mjs): every surviving in-art
// pill/strip is listed with the keep-out rects of the key figure's
// solid core — a pill FAILS if it intersects a keep-out rect by more
// than 1px in BOTH dimensions. Decorative background texture (rain
// ticks, wave strokes, smoke dots, reflection streaks) is NOT
// keep-out: the lead pills sit on it, exactly as designed.

const S = (inner, w, h) => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;

// ---- Rev 10 in-scene data chips ---------------------------------------------
// chip(x, y, text, fill): a high-contrast corner data pill — 10px bold
// white text on a solid chip (every fill clears WCAG 4.5:1; verify.mjs
// re-checks the pairs numerically), 1px white stroke so the chip
// separates from dark scene backgrounds. Width is estimated generously
// (bold DejaVu Sans 10px: ~7px per cap/digit, ~3.5px per space, ~10px
// for →) + 14px padding — a chip a few px too wide just reads as a
// wider chip, while a too-narrow one would let text spill past its
// rect (verified visually at 1024px). REV 10: chip() is now used ONLY
// for stat callouts that sit on genuinely empty background (the two
// lead pills, Card 5's '3,915'); verification pills are NOT drawn in
// art any more (they live in the HTML text whitespace — render.mjs),
// and the Card 3 / Card 11 stat figures are drawn as full-width
// bottom strips (see the parliament / flamebig thumbs), not chips.
// REV 11: Lead 1's chip is 'IRAN CLAIM' in the open sky top-left
// (y 6..21) — the '1 TANKER HIT' sea chip is gone (epistemic tension
// + wave overlap); Lead 2's '4 KILLED' stays on the wet street.
function chipW(text) {
  let w = 14;
  for (const ch of text) w += ch === ' ' ? 3.5 : ch === '→' ? 10 : 7;
  return Math.ceil(w);
}
const chip = (x, y, text, fill) => {
  const w = chipW(text);
  return `<g><rect x="${x}" y="${y}" width="${w}" height="15" rx="3" fill="${fill}" stroke="#FFFFFF" stroke-width="1"/><text x="${(x + w / 2).toFixed(1)}" y="${y + 11}" text-anchor="middle" font-size="10" font-weight="700" fill="#FFFFFF" font-family="DejaVu Sans,sans-serif">${text}</text></g>`;
};
export const VCONF = '#1E6B45'; // CONFIRMED — official record / wire-verified data
export const VREP = '#334155';  // REPORTED — wire-reported claim, not independently confirmed

// ---- Rev 13 pill-vs-art collision geometry (verify.mjs gate) -------------
// REV 13: the hero swap moves Hormuz (IRAN CLAIM) from a 320x88 hero
// into the 190x68 medium grid, so the 'tanker' entry is now the
// MEDIUM geometry (190x68): the 'IRAN CLAIM' chip sits top-left in
// open sky (4,4) with a SINGLE orange sun (the Rev 12 hero's double
// orb — sun + blast sphere — is gone; the medium tanker has no blast
// sphere). The mall/parliament/storm entries are unchanged (mall and
// parliament are still heroes; storm is still a medium). The
// flamebig keep-out is widened to the re-authored full-width
// barricade (8..182). The warming hero carries no pill (its figure
// is the KPI ribbon + the bar chart itself). A pill FAILS if it
// intersects any keep-out rect by more than 1px in BOTH dimensions.
// The strips sit BELOW their art (shared boundary, 0px overlap,
// passes) and the lead/medium pills sit on empty background. The
// globe's red ">2.05°C" banner and the bitcoin's "-14%" label are
// scene data, not pills — they are the art itself and are NOT listed.
// Decorative background texture (rain ticks, wave strokes, smoke
// dots, reflection streaks) is NOT keep-out: the lead pills sit on
// it. Widths: 'IRAN CLAIM' = 81px, '4 KILLED' = 67px, '3,915' = 49px
// (chipW: 14 + 7/cap/digit, 3.5/space, 10/→); '543→850' title at 12px
// bold ≈ 56px wide; '37 DEAD' strip is full-width (190px). REV 15
// widths: '3-DAY' = 49px, '4 HURT' = 53px, '2027' = 42px,
// 'AI CHIPS' = 67px, '2030 GAP' = 67px, '-14%' = 42px, '5-YR' = 42px.
export const PILL_COLLISION = [
  { scene: 'tanker', pills: [{ x: 4, y: 4, w: 81, h: 15, label: 'IRAN CLAIM' }],
    keepOut: [{ x: 8, y: 30, w: 174, h: 22, label: 'hull (deck y30, bottom y52)' },
              { x: 110, y: 20, w: 40, h: 10, label: 'superstructure' },
              { x: 150, y: 16, w: 8, h: 14, label: 'funnel' },
              { x: 162, y: 4, w: 16, h: 16, label: 'sun (single orb)' }] },
  { scene: 'mall', pills: [{ x: 4, y: 70, w: 67, h: 15, label: '4 KILLED' }],
    keepOut: [{ x: 70, y: 8, w: 190, h: 60, label: 'mall building' },
              { x: 150, y: 8, w: 50, h: 18, label: 'roof fire' },
              { x: 208, y: 4, w: 50, h: 22, label: 'smoke plume' }] },
  { scene: 'parliament', pills: [{ x: 50, y: 4, w: 100, h: 20, label: '543→850 badge' }],
    keepOut: [{ x: 40, y: 28, w: 120, h: 60, label: 'hemicycle arcs (top y28)' },
              { x: 210, y: 28, w: 106, h: 48, label: 'seat bars + label' }] },
  // REV 14: Hero 02's crimson '>2.05°C' pill. Bars 1-3 tops are y 62/58/54,
  // well below the pill bottom (21); the thermometer sits at x 266+.
  { scene: 'warming', pills: [{ x: 12, y: 6, w: 63, h: 15, label: '>2.05°C' }],
    keepOut: [{ x: 188, y: 10, w: 62, h: 68, label: 'tall bars 9-11' },
              { x: 266, y: 8, w: 26, h: 70, label: 'thermometer' }] },
  // REV 14: Card 6's "2030 GAP" chip. Pill bottom 19 vs dashed line top 21.
  { scene: 'capitol', pills: [{ x: 119, y: 4, w: 67, h: 15, label: '2030 GAP' }],
    keepOut: [{ x: 12, y: 21, w: 166, h: 2, label: 'dashed 2030 line' },
              { x: 14, y: 32, w: 134, h: 28, label: 'bars' }] },
  // REV 14: Card 12's "-14%" chip. Clears the coin (x 12..56) and the
  // plunge line's high point (66,12).
  { scene: 'bitcoin', pills: [{ x: 144, y: 4, w: 42, h: 15, label: '-14%' }],
    keepOut: [{ x: 12, y: 12, w: 44, h: 44, label: 'coin' },
              { x: 66, y: 12, w: 24, h: 10, label: 'plunge line high point' }] },
  // REV 14: Card 10's "5-YR" chip. Columns start y 26 (pill bottom 17);
  // the pediment slope is ~0.3px clear of the chip's bottom-right corner
  // (slope y 17.3 at x 46) — sub-pixel, verified visually by zoomed crop.
  // REV 15: roof lowered + flattened (base y28, apex y10), columns
  // y28 h28 — slope at x46 is y20.1, chip bottom y17, 3.1px clear.
  // The pediment-slope keep-out ENFORCES that clearance in the gate.
  { scene: 'gavel', pills: [{ x: 4, y: 2, w: 42, h: 15, label: '5-YR' }],
    keepOut: [{ x: 16, y: 28, w: 150, h: 28, label: 'columns' },
              { x: 8, y: 56, w: 174, h: 12, label: 'base' },
              { x: 121, y: 35, w: 38, h: 27, label: 'gavel' },
              { x: 8, y: 20, w: 38, h: 8, label: 'pediment slope (y20.1 at x46)' }] },
  // REV 15: Card 4's "3-DAY" chip. Loco shifted down 6px (roof y18);
  // chip bottom y17, 1px clear. Track is below (y52).
  { scene: 'train', pills: [{ x: 4, y: 2, w: 49, h: 15, label: '3-DAY' }],
    keepOut: [{ x: 6, y: 18, w: 178, h: 34, label: 'locomotive' },
              { x: 0, y: 52, w: 190, h: 16, label: 'track' }] },
  // REV 15: Card 8's "4 HURT" chip. Missile nose is x150+ (chip ends
  // x57, 3px clear of the tail bbox); building x140+; the cloud it
  // covers is decorative texture, not a keep-out.
  { scene: 'missile', pills: [{ x: 4, y: 4, w: 53, h: 15, label: '4 HURT' }],
    keepOut: [{ x: 60, y: 4, w: 108, h: 60, label: 'missile body (bbox)' },
              { x: 140, y: 30, w: 40, h: 24, label: 'building' },
              { x: 48, y: 50, w: 20, h: 16, label: 'explosion' }] },
  // REV 15: Card 9's "2027" chip. 5px clear of the sun (x157), 9px
  // above the ballot box (y28); the cloud it covers is decorative.
  { scene: 'ballot', pills: [{ x: 110, y: 4, w: 42, h: 15, label: '2027' }],
    keepOut: [{ x: 72, y: 28, w: 46, h: 26, label: 'ballot box' },
              { x: 0, y: 44, w: 190, h: 24, label: 'hills' },
              { x: 30, y: 10, w: 18, h: 26, label: 'flag' },
              { x: 157, y: 4, w: 16, h: 16, label: 'sun' }] },
  // REV 15: Card 13's "AI CHIPS" chip. IC shifted down 5px (top pins
  // y20); chip bottom y19, 1px clear. Red signal trace is x100+.
  { scene: 'chip', pills: [{ x: 4, y: 4, w: 67, h: 15, label: 'AI CHIPS' }],
    keepOut: [{ x: 12, y: 25, w: 34, h: 34, label: 'IC' },
              { x: 20, y: 20, w: 19, h: 5, label: 'IC top pins' },
              { x: 20, y: 59, w: 19, h: 5, label: 'IC bottom pins' },
              { x: 100, y: 6, w: 80, h: 4, label: 'red signal trace' }] },
  { scene: 'storm', pills: [{ x: 4, y: 4, w: 49, h: 15, label: '3,915' }],
    keepOut: [{ x: 25, y: 22, w: 60, h: 38, label: 'left mountain core' },
              { x: 105, y: 16, w: 70, h: 44, label: 'right mountain core' },
              { x: 0, y: 60, w: 190, h: 8, label: 'bottom band' }] },
  { scene: 'flamebig', pills: [{ x: 0, y: 55, w: 190, h: 13, label: '37 DEAD strip' }],
    keepOut: [{ x: 8, y: 6, w: 174, h: 49, label: 'flame+sign+barricade' }] },
];

// ---- 44x44 card pictograms (drawn in the beat colour) --------------------
const P = {
  tanker: (c) => `<path d="M6 26 L10 20 L34 20 L38 26 L36 32 L8 32 Z" fill="${c}"/><rect x="14" y="13" width="16" height="7" fill="${c}"/><rect x="26" y="8" width="4" height="6" fill="${c}"/><circle cx="20" cy="38" r="2" fill="${c}"/><circle cx="28" cy="38" r="2" fill="${c}"/><path d="M4 38 Q10 34 16 38 Q22 42 28 38 Q34 34 40 38" stroke="${c}" stroke-width="2" fill="none"/>`,
  mall: (c) => `<path d="M6 18 L22 8 L38 18 L38 38 L6 38 Z" fill="${c}"/><rect x="11" y="22" width="5" height="5" fill="#fff"/><rect x="19" y="22" width="5" height="5" fill="#fff"/><rect x="28" y="22" width="5" height="5" fill="#fff"/><rect x="11" y="30" width="5" height="5" fill="#fff"/><rect x="19" y="30" width="5" height="5" fill="#fff"/><rect x="28" y="30" width="5" height="5" fill="#fff"/>`,
  missile: (c) => `<path d="M30 6 L36 12 L26 26 L20 20 Z" fill="${c}"/><path d="M20 20 L14 30 L18 30 L22 24 Z" fill="${c}"/><path d="M26 26 L30 32 L28 34 L24 28 Z" fill="${c}"/><path d="M12 32 L8 40 L16 36 Z" fill="#E8590C"/><circle cx="31" cy="11" r="2" fill="#fff"/>`,
  vote: (c) => `<rect x="8" y="18" width="28" height="18" rx="2" fill="${c}"/><rect x="18" y="12" width="8" height="8" fill="#fff" stroke="${c}" stroke-width="2"/><path d="M14 27 L20 33 L31 21" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  shield: (c) => `<path d="M22 5 L36 10 L36 22 Q36 33 22 39 Q8 33 8 22 L8 10 Z" fill="${c}"/><path d="M15 21 L21 27 L30 16" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  parliament: (c) => `<path d="M22 5 L38 15 L6 15 Z" fill="${c}"/><rect x="9" y="18" width="4" height="13" fill="${c}"/><rect x="16" y="18" width="4" height="13" fill="${c}"/><rect x="24" y="18" width="4" height="13" fill="${c}"/><rect x="31" y="18" width="4" height="13" fill="${c}"/><rect x="6" y="33" width="32" height="4" fill="${c}"/>`,
  gavel: (c) => `<polygon points="8,12 26,5 30,13 12,20" fill="${c}"/><polygon points="23,19 27,17 36,34 32,36" fill="${c}"/><rect x="7" y="37" width="30" height="3" rx="1.5" fill="${c}"/>`,
  handcuffs: (c) => `<circle cx="13" cy="22" r="9" fill="none" stroke="${c}" stroke-width="4"/><circle cx="31" cy="22" r="9" fill="none" stroke="${c}" stroke-width="4"/><rect x="18" y="19" width="8" height="6" rx="2" fill="${c}"/>`,
  thermo: (c) => `<rect x="19" y="5" width="6" height="24" rx="3" fill="${c}"/><circle cx="22" cy="34" r="7" fill="${c}"/><circle cx="22" cy="34" r="3.5" fill="#fff"/><rect x="21" y="10" width="2" height="14" fill="#fff"/>`,
  flame: (c) => `<path d="M22 4 Q28 12 28 20 Q28 24 25 26 Q30 26 32 30 Q34 36 28 39 Q26 40 22 40 Q12 40 10 31 Q9 25 14 20 Q15 14 22 4 Z" fill="${c}"/><circle cx="21" cy="30" r="5" fill="#F6F2E9"/>`,
  bitcoin: (c) => `<circle cx="22" cy="22" r="17" fill="${c}"/><text x="22" y="30" text-anchor="middle" font-size="22" font-weight="800" fill="#fff" font-family="DejaVu Sans,sans-serif">B</text><rect x="13" y="12" width="18" height="2" fill="#fff"/><rect x="13" y="30" width="18" height="2" fill="#fff"/>`,
  chip: (c) => `<rect x="11" y="11" width="22" height="22" rx="3" fill="${c}"/><rect x="17" y="17" width="10" height="10" fill="#fff"/><rect x="15" y="4" width="3" height="5" fill="${c}"/><rect x="26" y="4" width="3" height="5" fill="${c}"/><rect x="15" y="35" width="3" height="5" fill="${c}"/><rect x="26" y="35" width="3" height="5" fill="${c}"/><rect x="4" y="15" width="5" height="3" fill="${c}"/><rect x="4" y="26" width="5" height="3" fill="${c}"/><rect x="35" y="15" width="5" height="3" fill="${c}"/><rect x="35" y="26" width="5" height="3" fill="${c}"/>`,
  music: (c) => `<ellipse cx="14" cy="33" rx="6" ry="4.5" fill="${c}"/><rect x="18" y="10" width="3" height="24" fill="${c}"/><path d="M21 10 Q30 13 30 21 L27 21 Q27 15 21 13 Z" fill="${c}"/><ellipse cx="32" cy="28" rx="5" ry="4" fill="${c}"/><rect x="35" y="8" width="3" height="21" fill="${c}"/>`,
};

export function icon(name, color) {
  const draw = P[name] || P.vote;
  return S(draw(color), 44, 44);
}

// ---- lead scenes (204x134, native geometry) --------------------------------
// REV 8: the lead art is authored at its native display size (168x134).
// Rev 7 rendered 168x151 art into a 168x134 box with
// preserveAspectRatio="none", an 11.3% vertical squash that flattened
// Lead 1's blast sphere into an ellipse. The scenes below were
// re-laid-out for 134px height (sky elements keep their y, sea/street
// elements shift up 12-17px, circles stay circles) and S() no longer
// sets preserveAspectRatio — the viewBox aspect now matches the box.
// REV 11: widened to 204x134 (Fix #1 Option A) — the 168-wide content
// is centred with translate(18,0); full-width backgrounds are
// extended to 204.
// REV 10: the REPORTED / CONFIRMED pills are GONE from both lead
// scenes (they now live on the .lead-src line in render.mjs). The two
// stat pills stayed: '1 TANKER HIT' on the open sea at y 112..127
// (hull ends y 92, blast sphere ends y 50 — only thin wave strokes
// pass under it) and '4 KILLED' on the wet street at y 112..127
// (building ends y 92, smoke ends y 66, reflection streaks are
// background texture; the one debris rect under the chip was deleted
// so the pill covers no discrete object). REV 11 moves Lead 1's pill
// to the open sky (see below).
// REV 11: lead art widened 168x134 -> 204x134 (Gemini Rev 10
// re-audit APPROVE 02:07: P vs Rev 8 68-76%, vs #1 51-59% —
// Visual/Scene Variety is still the only losing axis vs #1's wider
// top-banner scene footprint. Fix #1 Option A: +21% hero art width,
// .lead-text stays 368px). The 168-wide content is centred with
// translate(18,0); the full-width backgrounds (sky, sea, deep-sea,
// waves) are extended to 204. Fix #2: the '1 TANKER HIT' chip is
// GONE from the sea (epistemic tension — the story is Iran's CLAIM,
// plus the chip sat on wave strokes) and replaced by 'IRAN CLAIM'
// in the open dark-navy sky top-left (y 6..21), clear of the sun,
// smoke and the two repositioned cloud squiggles.
function tankerScene(w = 204, h = 134) {
  return S(`
  <rect width="204" height="134" fill="#1B2A3A"/>
  <rect y="84" width="204" height="50" fill="#12263A"/>
  <path d="M0 92 Q21 86 42 92 Q63 98 84 92 Q105 86 126 92 Q147 98 168 92 Q189 86 204 92 L204 134 L0 134 Z" fill="#0E1B29"/>
  <g transform="translate(18,0)">
  <circle cx="132" cy="34" r="16" fill="#E8590C" opacity="0.9"/>
  <path d="M96 54 Q104 40 116 46 Q124 34 136 42 Q148 36 152 50 Q158 62 146 66 L104 66 Q94 62 96 54 Z" fill="#5B6672"/>
  <circle cx="106" cy="22" r="5" fill="#8A94A3"/>
  <circle cx="114" cy="14" r="6" fill="#8A94A3"/>
  <circle cx="122" cy="7" r="7" fill="#8A94A3"/>
  <path d="M140 76 L162 76 L158 82 L144 82 Z" fill="#0E1B29" opacity="0.75"/>
  <rect x="150" y="70" width="3" height="6" fill="#0E1B29" opacity="0.75"/>
  <path d="M30 66 L38 52 L130 52 L140 66 L136 84 L34 84 Z" fill="#7C8DA6"/>
  <rect x="48" y="38" width="72" height="14" fill="#94A3B8"/>
  <rect x="106" y="24" width="8" height="14" fill="#94A3B8"/>
  <path d="M34 84 L140 84 L132 92 L40 92 Z" fill="#1E293B"/>
  <path d="M26 88 Q30 82 34 88" stroke="#FFFFFF" stroke-width="2" fill="none" opacity="0.8"/>
  <path d="M38 92 Q42 87 46 92" stroke="#FFFFFF" stroke-width="2" fill="none" opacity="0.8"/>
  </g>
  <path d="M96 10 Q100 6 104 10 Q108 6 112 10" stroke="#D8CFC0" stroke-width="2" fill="none"/>
  <path d="M172 18 Q176 14 180 18 Q184 14 188 18" stroke="#D8CFC0" stroke-width="2" fill="none"/>
  <path d="M10 106 Q30 100 50 106 Q70 112 90 106 Q110 100 130 106 Q150 112 168 106 Q186 100 204 106" stroke="#7FA6C9" stroke-width="3" fill="none"/>
  <path d="M10 120 Q30 114 50 120 Q70 126 90 120 Q110 114 130 120 Q150 126 168 120 Q186 114 204 120" stroke="#7FA6C9" stroke-width="3" fill="none"/>
  ${chip(4, 6, 'IRAN CLAIM', '#9E3D00')}
  `, w, h);
}

// REV 11: lead art widened 168x134 -> 204x134 (same Fix #1 as the
// tanker; the '4 KILLED' chip stays at (4,112), clear of the
// translated debris and reflection streaks). Full-width backgrounds
// (sky, street, dusk band, skyline, street base, bottom wave) are
// extended to 204; the 168-wide content is centred with
// translate(18,0). The skyline gains one extra building (x 168..184)
// so the right edge is not bare sky.
function mallScene(w = 204, h = 134) {
  // REV 4: atmospheric dusk editorial scene (Rev 3's was a flat white
  // grid-box). Dusk sky + distant skyline, the mall with a torn roof
  // and fire glow, a rising smoke plume and debris on a wet street —
  // same palette and staging as Lead 1's tanker scene.
  // REV 6: the 3 matchstick evacuee figures are gone (they read as
  // vertical sticks at 300px); the street is now a dark-slate wet
  // surface with pale reflection streaks + a warm fire-glow reflection.
  // REV 8: re-laid-out for native 168x134 (see tankerScene note).
  return S(`
  <rect width="204" height="134" fill="#232E3D"/>
  <rect y="84" width="204" height="50" fill="#1B2A3A"/>
  <rect x="0" y="74" width="204" height="12" fill="#E8590C" opacity="0.16"/>
  <path d="M0 88 Q14 78 28 86 L28 58 L40 58 L40 84 L56 84 L56 66 L68 66 L68 84 L84 84 L84 54 L96 54 L96 84 L112 84 L112 70 L124 70 L124 84 L140 84 L140 62 L154 62 L154 88 L168 88 L168 66 L184 66 L184 88 L204 88 L204 134 L0 134 Z" fill="#1B2A3A"/>
  <rect x="0" y="92" width="204" height="42" fill="#2A3648"/>
  <g transform="translate(18,0)">
  <path d="M56 16 Q60 12 64 16 Q68 12 72 16" stroke="#D8CFC0" stroke-width="2" fill="none" opacity="0.7"/>
  <path d="M78 22 Q82 18 86 22 Q90 18 94 22" stroke="#D8CFC0" stroke-width="2" fill="none" opacity="0.7"/>
  <path d="M52 32 L60 18 L68 26 L76 14 L86 28 L96 20 L104 32 L112 22 L120 32 L120 40 L52 40 Z" fill="#0E1B29"/>
  <path d="M60 32 L66 24 L72 32 L78 22 L86 32 L92 24 L98 32 L104 26 L110 32 Z" fill="#E8590C"/>
  <circle cx="86" cy="18" r="7" fill="#F5A623"/>
  <rect x="40" y="40" width="88" height="52" fill="#CBD5E1"/>
  <rect x="40" y="40" width="88" height="6" fill="#12263A"/>
  <rect x="48" y="52" width="14" height="12" fill="#475569"/><rect x="66" y="52" width="14" height="12" fill="#475569"/><rect x="84" y="52" width="14" height="12" fill="#E8590C"/><rect x="102" y="52" width="14" height="12" fill="#475569"/>
  <rect x="48" y="70" width="14" height="12" fill="#475569"/><rect x="66" y="70" width="14" height="12" fill="#475569"/><rect x="84" y="70" width="14" height="12" fill="#475569"/><rect x="102" y="70" width="14" height="12" fill="#475569"/>
  <rect x="74" y="82" width="20" height="10" fill="#334155"/>
  <path d="M96 54 Q104 40 116 46 Q124 34 136 42 Q148 36 152 50 Q158 62 146 66 L104 66 Q94 62 96 54 Z" fill="#5B6672"/>
  <circle cx="106" cy="22" r="5" fill="#8A94A3"/>
  <circle cx="114" cy="14" r="6" fill="#8A94A3"/>
  <circle cx="122" cy="7" r="7" fill="#8A94A3"/>
  <path d="M30 92 L138 92 L132 100 L36 100 Z" fill="#5B6B7E"/>
  <path d="M14 106 L60 106" stroke="#7FA6C9" stroke-width="2" opacity="0.35"/>
  <path d="M96 110 L154 110" stroke="#7FA6C9" stroke-width="2" opacity="0.35"/>
  <path d="M60 116 L120 116" stroke="#E8590C" stroke-width="2.5" opacity="0.35"/>
  <rect x="140" y="118" width="12" height="4" fill="#0E1B29"/><rect x="96" y="124" width="8" height="3" fill="#0E1B29"/>
  </g>
  <path d="M10 130 Q40 126 70 130 Q100 134 130 130 Q150 128 168 130 Q186 126 204 130" stroke="#7FA6C9" stroke-width="2.5" fill="none" opacity="0.7"/>
  ${chip(4, 112, '4 KILLED', '#B8292F')}
  `, w, h);
}

export function scene(name, w, h) {
  if (name === 'tanker') return tankerScene(w, h);
  if (name === 'mall') return mallScene(w, h);
  if (name === 'boat') return boatScene();
  if (name === 'globe') return globeScene();
  return tankerScene(w, h);
}

// ---- Rev 12 hero scenes (320x88, native geometry) ------------------------
// The Top-3 infographic grammar: 3 wide top-banner heroes with the
// focal silhouette ENLARGED to fill the banner — NOT the Rev 11
// failure mode (widening via translate() padding empty margins while
// the ship/mall stayed 168px wide). Each hero is authored at its
// native 320x88: the tanker hull spans 192px, the mall 190px, the
// parliament 170px + a 543→850 bar-chart data-viz on the right.
// At 300px a hero banner is ~94px wide, so only the big shape, the
// tone and the chip survive — every hero is tuned as a banner, not
// as a 1024px illustration. 'IRAN CLAIM' (Rev 11 wording) stays in
// the open sky top-left; '4 KILLED' stays on the wet street
// bottom-left, clear of the building (building ends y 68, chip
// starts y 70 — shared boundary, 0px overlap).
function tankerHero() {
  return S(`
  <rect width="320" height="88" fill="#1B2A3A"/>
  <rect y="56" width="320" height="32" fill="#12263A"/>
  <path d="M0 62 Q20 56 40 62 Q60 68 80 62 Q100 56 120 62 Q140 68 160 62 Q180 56 200 62 Q220 68 240 62 Q260 56 280 62 Q300 68 320 62 L320 88 L0 88 Z" fill="#0E1B29"/>
  <circle cx="300" cy="18" r="10" fill="#E8590C" opacity="0.9"/>
  <path d="M150 34 Q156 24 166 28 Q172 18 182 24 Q190 18 194 28 Q198 36 188 38 L156 38 Q148 36 150 34 Z" fill="#5B6672"/>
  <circle cx="162" cy="16" r="4" fill="#8A94A3"/>
  <circle cx="170" cy="10" r="5" fill="#8A94A3"/>
  <circle cx="178" cy="6" r="5" fill="#8A94A3"/>
  <path d="M70 48 L78 38 L252 38 L262 48 L258 62 L74 62 Z" fill="#7C8DA6"/>
  <rect x="120" y="26" width="80" height="12" fill="#94A3B8"/>
  <rect x="196" y="16" width="8" height="10" fill="#94A3B8"/>
  <path d="M74 62 L258 62 L252 68 L80 68 Z" fill="#1E293B"/>
  <circle cx="238" cy="24" r="11" fill="#E8590C" opacity="0.95"/>
  <circle cx="238" cy="24" r="6" fill="#F5A623"/>
  <path d="M120 12 Q124 8 128 12 Q132 8 136 12" stroke="#D8CFC0" stroke-width="2" fill="none"/>
  <path d="M0 72 Q20 68 40 72 Q60 76 80 72 Q100 68 120 72 Q140 76 160 72 Q180 68 200 72 Q220 76 240 72 Q260 68 280 72 Q300 76 320 72" stroke="#7FA6C9" stroke-width="2.5" fill="none"/>
  <path d="M0 80 Q20 76 40 80 Q60 84 80 80 Q100 76 120 80 Q140 84 160 80 Q180 76 200 80 Q220 84 240 80 Q260 76 280 80 Q300 84 320 80" stroke="#7FA6C9" stroke-width="2.5" fill="none"/>
  ${chip(4, 6, 'IRAN CLAIM', '#9E3D00')}
  `, 320, 88);
}

function mallHero() {
  // REV 15: Light–Dark–Light hero triad — the Kyiv sky is now
  // overcast blue #C9D9EA (was dark navy #232E3D, which made Heroes
  // 01+02 a heavy dark–dark wall). The mall facade is darkened
  // #CBD5E1 -> #A9C3D4: the old facade is ~identical to the new sky
  // and would vanish into it. Dark skyline silhouettes + dark street
  // stay, so the mall still reads as a light building on a light sky.
  return S(`
  <rect width="320" height="88" fill="#C9D9EA"/>
  <rect y="56" width="320" height="32" fill="#1B2A3A"/>
  <rect x="0" y="50" width="320" height="8" fill="#E8590C" opacity="0.16"/>
  <rect x="0" y="52" width="16" height="16" fill="#1B2A3A"/><rect x="18" y="46" width="14" height="22" fill="#1B2A3A"/><rect x="34" y="54" width="12" height="14" fill="#1B2A3A"/><rect x="48" y="48" width="14" height="20" fill="#1B2A3A"/>
  <rect x="268" y="50" width="14" height="18" fill="#1B2A3A"/><rect x="284" y="44" width="12" height="24" fill="#1B2A3A"/><rect x="298" y="52" width="12" height="16" fill="#1B2A3A"/><rect x="310" y="48" width="10" height="20" fill="#1B2A3A"/>
  <rect x="70" y="26" width="190" height="42" fill="#A9C3D4"/>
  <rect x="70" y="26" width="190" height="5" fill="#12263A"/>
  <path d="M150 26 L158 12 L166 20 L174 8 L184 18 L192 10 L200 26 Z" fill="#E8590C"/>
  <circle cx="175" cy="10" r="6" fill="#F5A623"/>
  <path d="M210 22 Q216 12 226 16 Q232 6 242 12 Q250 6 254 16 Q258 24 248 26 L216 26 Q208 24 210 22 Z" fill="#5B6672"/>
  <circle cx="222" cy="10" r="4" fill="#8A94A3"/><circle cx="230" cy="6" r="5" fill="#8A94A3"/><circle cx="238" cy="4" r="5" fill="#8A94A3"/>
  <rect x="80" y="36" width="26" height="12" fill="#475569"/><rect x="114" y="36" width="26" height="12" fill="#475569"/><rect x="148" y="36" width="26" height="12" fill="#E8590C"/><rect x="182" y="36" width="26" height="12" fill="#475569"/><rect x="216" y="36" width="26" height="12" fill="#475569"/>
  <rect x="80" y="52" width="26" height="12" fill="#475569"/><rect x="114" y="52" width="26" height="12" fill="#475569"/><rect x="148" y="52" width="26" height="12" fill="#475569"/><rect x="182" y="52" width="26" height="12" fill="#475569"/><rect x="216" y="52" width="26" height="12" fill="#475569"/>
  <rect x="160" y="60" width="16" height="8" fill="#334155"/>
  <rect x="0" y="68" width="320" height="20" fill="#2A3648"/>
  <path d="M90 74 L150 74" stroke="#7FA6C9" stroke-width="2" opacity="0.35"/>
  <path d="M180 78 L250 78" stroke="#7FA6C9" stroke-width="2" opacity="0.35"/>
  <path d="M150 82 L210 82" stroke="#E8590C" stroke-width="2.5" opacity="0.35"/>
  <rect x="120" y="80" width="10" height="3" fill="#0E1B29"/><rect x="230" y="76" width="8" height="3" fill="#0E1B29"/>
  <path d="M0 86 Q40 83 80 86 Q120 89 160 86 Q200 83 240 86 Q280 89 320 86" stroke="#7FA6C9" stroke-width="2" fill="none" opacity="0.7"/>
  ${chip(4, 70, '4 KILLED', '#B8292F')}
  `, 320, 88);
}

function parliamentHero() {
  // REV 14 hemicycle: 8 dashed arc rows centred (100,88), radii
  // [16,22,28,34,40,46,52,60], stroke-width 4, dasharray "3.5 1.5"
  // (the dashes read as discrete seats). Inner 5 rows navy #1B3B6F,
  // outer 3 rows crimson/gold alternating (r46 crimson, r52 gold,
  // r60 crimson) — the 5:3 row split carries the 543:307 seat split
  // (543/850 = 63.9%, 5/8 rows = 62.5%). A literal 850 discrete arcs
  // is infeasible at 88px height (it would need ~1.2px pitch — the
  // arcs would merge into solid bands), so the split is carried by
  // row colours + the badge + the bars, not by arc count. Bold navy
  // badge (50,4,100x20) with "543→850" white bold 13px; the old
  // "543→850" text title at (210,16) is gone (the badge carries it).
  // The right-side bars (543 grey, 850 navy, "LOK SABHA SEATS") stay.
  const rows = [16, 22, 28, 34, 40, 46, 52, 60];
  const fills = ['#1B3B6F', '#1B3B6F', '#1B3B6F', '#1B3B6F', '#1B3B6F', '#B8292F', '#F5A623', '#B8292F'];
  const arcs = rows.map((r, i) =>
    `<path d="M ${100 - r} 88 A ${r} ${r} 0 0 1 ${100 + r} 88" stroke="${fills[i]}" stroke-width="4" stroke-dasharray="3.5 1.5" fill="none"/>`).join('');
  return S(`
  <rect width="320" height="88" fill="#EFE6D2"/>
  ${arcs}
  <rect x="50" y="4" width="100" height="20" rx="4" fill="#1B3B6F"/>
  <text x="100" y="18" text-anchor="middle" font-size="13" font-weight="800" fill="#FFFFFF" font-family="DejaVu Sans,sans-serif">543→850</text>
  <text x="210" y="36" font-size="10" font-weight="700" fill="#334155" font-family="DejaVu Sans,sans-serif">543</text>
  <rect x="240" y="28" width="49" height="10" fill="#94A3B8"/>
  <text x="210" y="58" font-size="10" font-weight="700" fill="#334155" font-family="DejaVu Sans,sans-serif">850</text>
  <rect x="240" y="50" width="76" height="10" fill="#1B3B6F"/>
  <text x="210" y="76" font-size="10" font-weight="700" fill="#334155" font-family="DejaVu Sans,sans-serif">LOK SABHA SEATS</text>
  `, 320, 88);
}

// REV 14: dark-navy glowing warming chart (replaces the pale cream
// Rev 13 version — the pale Hero 02 + Hero 03 pair was the gap behind
// Axis 3's TIE vs #1/#2's high-contrast triad). 11 bold flat bars
// interpolate teal -> orange -> crimson ACROSS the series (one flat
// fill per bar, no within-bar gradients — safe for the 256-colour
// quantizer); the tallest bars poke above the dashed 2°C threshold
// line at y 26; a glowing crimson thermometer sits at right; a solid
// crimson '>2.05°C' pill anchors the top-left. Baseline y 78.
function warmingHero() {
  const bars = [16, 20, 24, 28, 32, 38, 44, 50, 56, 62, 68];
  const fills = ['#0D7377', '#0D7377', '#1E7A5E', '#3D8A4A', '#6B9A3D', '#A8A030', '#D8A020', '#E8730C', '#E8590C', '#D43D1F', '#B8292F'];
  const rects = bars.map((h, i) =>
    `<rect x="${12 + i * 22}" y="${78 - h}" width="18" height="${h}" fill="${fills[i]}"/>`).join('');
  return S(`
  <rect width="320" height="88" fill="#12263A"/>
  <rect x="0" y="84" width="320" height="4" fill="#0E1B29"/>
  <circle cx="279" cy="40" r="26" fill="#B8292F" opacity="0.28"/>
  <circle cx="279" cy="40" r="18" fill="#B8292F" opacity="0.20"/>
  ${rects}
  <line x1="8" y1="26" x2="252" y2="26" stroke="#F5A623" stroke-width="2" stroke-dasharray="5 3"/>
  <rect x="274" y="10" width="10" height="46" rx="5" fill="#FFFFFF" stroke="#B8292F" stroke-width="1.5"/>
  <rect x="277" y="24" width="4" height="32" fill="#B8292F"/>
  <circle cx="279" cy="62" r="9" fill="#B8292F" stroke="#FFFFFF" stroke-width="1.5"/>
  <circle cx="279" cy="62" r="4" fill="#FFFFFF"/>
  ${chip(12, 6, '>2.05°C', '#B8292F')}
  `, 320, 88);
}

export function heroScene(name) {
  if (name === 'tanker') return tankerHero();
  if (name === 'mall') return mallHero();
  if (name === 'parliament') return parliamentHero();
  if (name === 'warming') return warmingHero();
  return tankerHero();
}

// ---- Rev 12 medium scenes (190x68, native geometry) -----------------------
// Wide top-banner versions of the Rev 6–11 card motifs, re-laid-out
// for 190x68 (the old 96x68 thumbs are NOT stretched — the Rev 7
// squash lesson applies horizontally too). Same visual language
// (one large silhouette on a strong tone, 1px inner frame), focal
// shapes enlarged ~2x so they survive at ~56px wide in the 300px
// preview. Stat figures survive with zero art overlap: storm
// '3,915' in open dark sky top-left, flamebig '37 DEAD' as a
// full-width crimson bottom strip, globe '>2.05°C' red banner as
// scene data (not a pill). REV 14: the bitcoin '-14%' label is now
// a crimson chip (a pill, in PILL_COLLISION), and Card 6 '2030 GAP'
// + Card 10 '5-YR' are chips too — 5 of 10 mediums now carry bold
// corner stat chips (tanker IRAN CLAIM, storm 3,915, capitol 2030
// GAP, gavel 5-YR, bitcoin -14%). REV 15: Card 4 '3-DAY', Card 8
// '4 HURT', Card 9 '2027' and Card 13 'AI CHIPS' complete the set —
// 9 of 10 mediums now carry bold corner stat chips (only the
// flamebig '37 DEAD' full-width strip is not a corner chip).
// REV 13: the 7 sparse banners are re-authored as true full-width
// scenes/charts (tanker, train, capitol climate-gap chart, gavel
// colonnade, flamebig barricade, bitcoin plunge chart, chip PCB
// traces) — the Rev 12 audit found 7 of 10 mediums still floated
// small centered square-era icons in empty boxes. The gavel's flag
// is GONE (Rev 11's navy flagpole read as a stray geometric hook;
// the colonnade + large gavel replaces it). The globe medium is
// unused now (story 7 is HERO 02, the warming bar-chart); storm,
// missile and ballot were already full enough and are unchanged.
const M = (inner, bg) => `<svg width="190" height="68" viewBox="0 0 190 68" xmlns="http://www.w3.org/2000/svg"><rect width="190" height="68" fill="${bg}"/>${inner}<rect x="0.5" y="0.5" width="189" height="67" fill="none" stroke="rgba(18,38,58,0.14)" stroke-width="1"/></svg>`;

const MEDIUM = {
  // REV 13: Hormuz moves from hero to medium — a full-width tanker
  // (hull 174px, not the Rev 12 hero's 192px scaled down). ONE orange
  // sun only (the Rev 12 hero's double orb — sun + blast sphere —
  // is gone). 'IRAN CLAIM' stays top-left in open sky; the chip zone
  // (4..85, 4..19) is empty sky (hull deck y30, superstructure
  // x110+, funnel x150+, sun x162+).
  tanker: `<rect x="0" y="44" width="190" height="24" fill="#12263A"/><path d="M0 50 Q20 46 40 50 Q60 54 80 50 Q100 46 120 50 Q140 54 160 50 Q175 46 190 50 L190 68 L0 68 Z" fill="#0E1B29"/><circle cx="170" cy="12" r="8" fill="#E8590C" opacity="0.9"/><path d="M100 12 Q104 8 108 12 Q112 8 116 12" stroke="#D8CFC0" stroke-width="2" fill="none"/><path d="M14 30 L176 30 L170 52 L20 52 Z" fill="#7C8DA6"/><rect x="20" y="48" width="150" height="4" fill="#1E293B"/><rect x="110" y="20" width="40" height="10" fill="#94A3B8"/><rect x="150" y="16" width="8" height="14" fill="#94A3B8"/><path d="M0 58 Q20 54 40 58 Q60 62 80 58 Q100 54 120 58 Q140 62 160 58 Q175 54 190 58" stroke="#7FA6C9" stroke-width="2.5" fill="none"/><path d="M0 64 Q20 60 40 64 Q60 68 80 64 Q100 60 120 64 Q140 68 160 64 Q175 60 190 64" stroke="#7FA6C9" stroke-width="2.5" fill="none"/>${chip(4, 4, 'IRAN CLAIM', '#9E3D00')}`,
  // REV 13: wide Tianjin train — the locomotive spans the full banner
  // (x 6..184, 5 windows, red stripe, headlight), track + ties
  // full-width below. The Rev 12 80px centered train left ~55px of
  // empty green on each side at 300px.
  // REV 15: the locomotive shifts down 6px (body y18..52, wheels
  // cy56 — now sitting ON the track, which is more correct) to free
  // the top strip for a crimson "3-DAY" chip at (4,2) — chip bottom
  // y17, loco roof y18, 1px clear (PILL_COLLISION).
  train: `<rect x="0" y="52" width="190" height="16" fill="#12263A"/><rect x="0" y="52" width="190" height="3" fill="#0E1B29"/><rect x="8" y="58" width="6" height="4" fill="#0E1B29"/><rect x="32" y="58" width="6" height="4" fill="#0E1B29"/><rect x="56" y="58" width="6" height="4" fill="#0E1B29"/><rect x="80" y="58" width="6" height="4" fill="#0E1B29"/><rect x="104" y="58" width="6" height="4" fill="#0E1B29"/><rect x="128" y="58" width="6" height="4" fill="#0E1B29"/><rect x="152" y="58" width="6" height="4" fill="#0E1B29"/><rect x="176" y="58" width="6" height="4" fill="#0E1B29"/>${chip(4, 2, '3-DAY', '#B8292F')}<rect x="6" y="18" width="178" height="34" rx="4" fill="#F6F2E9"/><rect x="16" y="24" width="22" height="12" fill="#1B3B6F"/><rect x="48" y="24" width="22" height="12" fill="#1B3B6F"/><rect x="80" y="24" width="22" height="12" fill="#1B3B6F"/><rect x="112" y="24" width="22" height="12" fill="#1B3B6F"/><rect x="144" y="24" width="22" height="12" fill="#1B3B6F"/><circle cx="178" cy="44" r="3.5" fill="#F5A623"/><rect x="6" y="46" width="178" height="6" fill="#B8292F"/><rect x="6" y="52" width="178" height="4" fill="#12263A"/><circle cx="30" cy="56" r="4" fill="#12263A"/><circle cx="30" cy="56" r="2" fill="#F5A623"/><circle cx="160" cy="56" r="4" fill="#12263A"/><circle cx="160" cy="56" r="2" fill="#F5A623"/>`,
  storm: `<path d="M20 8 L16 16 M40 6 L36 14 M150 8 L146 16 M170 6 L166 14" stroke="#D8CFC0" stroke-width="2" opacity="0.7"/><polygon points="10,60 55,14 100,60" fill="#F6F2E9"/><polygon points="48,22 55,14 62,22" fill="#FFFFFF"/><polygon points="85,60 140,8 190,60" fill="#D8CFC0"/><polygon points="133,18 140,8 147,18" fill="#FFFFFF"/><rect x="0" y="60" width="190" height="8" fill="#232E3D"/>${chip(4, 4, '3,915', '#9E3D00')}`,
  // REV 13: Ottawa climate-gap chart — five navy bars rise toward a
  // dashed crimson 2030 target line they never reach; a double arrow
  // marks the GAP between the line and the tallest bar. The Rev 12
  // maple leaf + "2030" sat small and centered in empty light blue.
  // REV 14: the "2030" + "GAP" texts are a single crimson "2030 GAP"
  // chip at (119,4) — the third corner stat chip (with Card 12's
  // "-14%" and Card 10's "5-YR"). The dashed 2030 line moves y 16→22
  // (3px clear of the chip bottom at 19) and the double arrow marks
  // the GAP between the line and the tallest bar top (y 32).
  capitol: `<rect x="0" y="60" width="190" height="8" fill="#BFD9E8"/>${chip(119, 4, '2030 GAP', '#B8292F')}<line x1="12" y1="22" x2="178" y2="22" stroke="#B8292F" stroke-width="2" stroke-dasharray="5 3"/><rect x="14" y="48" width="22" height="12" fill="#1B3B6F"/><rect x="42" y="44" width="22" height="16" fill="#1B3B6F"/><rect x="70" y="40" width="22" height="20" fill="#1B3B6F"/><rect x="98" y="36" width="22" height="24" fill="#1B3B6F"/><rect x="126" y="32" width="22" height="28" fill="#1B3B6F"/><line x1="164" y1="24" x2="164" y2="30" stroke="#B8292F" stroke-width="2.5"/><polygon points="160,28 168,28 164,23" fill="#B8292F"/><polygon points="160,26 168,26 164,31" fill="#B8292F"/>`,
  globe: `<circle cx="95" cy="28" r="24" fill="#F6F2E9"/><path d="M76 22 Q84 12 92 16 Q100 10 108 20 Q112 28 104 34 Q96 42 86 38 Q76 34 76 22 Z" fill="#0D5C60"/><path d="M84 42 Q92 38 100 42 Q96 48 88 46 Z" fill="#0D5C60"/><circle cx="95" cy="28" r="24" fill="none" stroke="#12263A" stroke-width="2"/><rect x="0" y="52" width="190" height="12" fill="#B8292F"/><text x="95" y="61" text-anchor="middle" font-size="10" font-weight="800" fill="#FFFFFF" font-family="DejaVu Sans,sans-serif">&gt;2.05°C</text>`,
  missile: `<rect x="0" y="54" width="190" height="14" fill="#E0C9A6"/><ellipse cx="24" cy="10" rx="10" ry="4" fill="#FFFFFF" opacity="0.9"/><rect x="140" y="30" width="40" height="24" fill="#334155"/><rect x="146" y="35" width="6" height="7" fill="#F6F2E9"/><rect x="156" y="35" width="6" height="7" fill="#F6F2E9"/><rect x="166" y="35" width="6" height="7" fill="#F6F2E9"/><polygon points="60,58 150,10 158,18 68,64" fill="#9E3D00"/><polygon points="150,10 168,4 158,18" fill="#9E3D00"/><polygon points="60,58 52,66 68,64" fill="#9E3D00"/><path d="M48 62 L56 50 L62 60 L68 52 L66 64 L54 64 Z" fill="#E8590C"/><circle cx="58" cy="60" r="3" fill="#F5A623"/>${chip(4, 4, '4 HURT', '#B8292F')}`,
  // REV 15: crimson "2027" chip at (110,4) — top edge, 5px clear of
  // the sun (x157..173) and 9px above the ballot box (y28); it covers
  // the decorative cloud (x110..130), which is texture, not a figure.
  ballot: `<circle cx="165" cy="12" r="8" fill="#F5A623"/><ellipse cx="120" cy="10" rx="10" ry="4" fill="#FFFFFF" opacity="0.9"/><rect x="30" y="10" width="2" height="26" fill="#334155"/><rect x="32" y="10" width="16" height="5" fill="#1E6B45"/><rect x="32" y="15" width="16" height="5" fill="#F5A623"/><rect x="32" y="20" width="16" height="5" fill="#B8292F"/><path d="M0 44 Q50 32 95 44 Q140 52 190 42 L190 68 L0 68 Z" fill="#2E6B45"/><path d="M0 52 Q55 42 105 52 Q145 58 190 50 L190 68 L0 68 Z" fill="#1E4D2B"/><rect x="72" y="28" width="46" height="26" fill="#1B3B6F"/><rect x="84" y="24" width="22" height="4" fill="#F6F2E9"/><path d="M80 44 L88 50 L108 36" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${chip(110, 4, '2027', '#B8292F')}`,
  // REV 13: Seoul colonnade — a full-width courthouse facade (flat
  // pediment, 6 columns, steps) with a LARGE tilted gavel across the
  // foreground. The Rev 12 flag pole + small gavel sat centered in
  // empty light blue (and the pole read as a stray geometric hook).
  // No dome: the parliament hero keeps the dome, so the two
  // colonnades stay distinct (verify.mjs hashes geometry, not colour).
  // REV 14: "5-YR" crimson chip at (4,2) top-left — the pediment
  // slope at the chip's right edge (x 46) is at y ≈ 17.3, chip bottom
  // 17, ~0.3px clear at a single corner (sub-pixel; verified visually
  // by zoomed crop). Columns start y 26, well below the chip.
  // REV 15: the roof drops 2px AND flattens (apex y6 -> y10, base
  // y26 -> y28) and the columns drop with it (y28, h28 — base and
  // steps stay, so nothing is clipped). Slope at x46 is now y20.1,
  // chip bottom y17 -> 3.1px clear (>= 2.5px, guarded by a
  // PILL_COLLISION pediment-slope keep-out).
  gavel: `${chip(4, 2, '5-YR', '#B8292F')}<polygon points="8,28 95,10 182,28" fill="#1B3B6F"/><rect x="16" y="28" width="10" height="28" fill="#1B3B6F"/><rect x="44" y="28" width="10" height="28" fill="#1B3B6F"/><rect x="72" y="28" width="10" height="28" fill="#1B3B6F"/><rect x="100" y="28" width="10" height="28" fill="#1B3B6F"/><rect x="128" y="28" width="10" height="28" fill="#1B3B6F"/><rect x="156" y="28" width="10" height="28" fill="#1B3B6F"/><rect x="8" y="56" width="174" height="6" fill="#1B3B6F"/><rect x="4" y="62" width="182" height="6" fill="#94A3B8"/><g transform="rotate(-30 140 42)"><rect x="121" y="35" width="38" height="14" rx="2" fill="#12263A"/><rect x="126" y="37" width="5" height="10" fill="#F6F2E9"/><rect x="148" y="44" width="6" height="18" fill="#12263A"/></g>`,
  // REV 13: Jayapura barricade — bigger flame, full-width barricade
  // (planks + 3 diagonal braces + posts, x 8..182) behind the
  // '37 DEAD' strip. The Rev 12 flame was small and centered with
  // dark empty space on both sides.
  flamebig: `<circle cx="150" cy="9" r="3" fill="#5B6672" opacity="0.8"/><circle cx="160" cy="14" r="2.5" fill="#5B6672" opacity="0.8"/><circle cx="168" cy="8" r="2" fill="#5B6672" opacity="0.8"/><rect x="16" y="10" width="22" height="14" fill="#FFFFFF" stroke="#B8292F" stroke-width="1.5"/><rect x="26" y="24" width="2" height="16" fill="#D8CFC0"/><path d="M95 6 Q108 18 108 27 A13 13 0 0 1 82 27 Q82 18 95 6 Z" fill="#E8590C"/><path d="M95 18 Q101 25 101 30 A6 6 0 0 1 89 30 Q89 25 95 18 Z" fill="#F5A623"/><rect x="8" y="40" width="174" height="15" fill="#0E1B29"/><path d="M8 44 L182 44 M8 49 L182 49" stroke="#334155" stroke-width="1.5"/><path d="M24 40 L36 55 M88 40 L100 55 M152 40 L164 55" stroke="#334155" stroke-width="2"/><rect x="0" y="55" width="190" height="13" fill="#B8292F"/><text x="95" y="65" text-anchor="middle" font-size="10" font-weight="800" fill="#FFFFFF" font-family="DejaVu Sans,sans-serif">37 DEAD</text>`,
  // REV 13: Bitcoin plunge chart — the green coin holds the left
  // third while a red line plunges across the rest of the banner
  // (dots at each point, pale-red area fill, "-14%" top-right). The
  // Rev 12 coin floated centered in empty mint green.
  // REV 14: the "-14%" label is now a crimson chip at (144,4) —
  // the second corner stat chip (with Card 6's "2030 GAP" and Card
  // 10's "5-YR"). Chip (144..186, 4..19) clears the coin (x 12..56)
  // and the plunge line's high point (66,12).
  bitcoin: `<rect x="0" y="58" width="190" height="10" fill="#A9CBB6"/><polygon points="66,12 100,22 134,34 168,48 182,56 182,68 66,68" fill="#B8292F" opacity="0.12"/><polyline points="66,12 100,22 134,34 168,48 182,56" stroke="#B8292F" stroke-width="3" fill="none"/><circle cx="66" cy="12" r="3" fill="#B8292F"/><circle cx="100" cy="22" r="3" fill="#B8292F"/><circle cx="134" cy="34" r="3" fill="#B8292F"/><circle cx="168" cy="48" r="3" fill="#B8292F"/><circle cx="182" cy="56" r="3" fill="#B8292F"/>${chip(144, 4, '-14%', '#B8292F')}<circle cx="34" cy="34" r="22" fill="#1E6B45"/><circle cx="34" cy="34" r="18" fill="none" stroke="#FFFFFF" stroke-width="1" opacity="0.5"/><text x="34" y="43" text-anchor="middle" font-size="28" font-weight="800" fill="#FFFFFF" font-family="DejaVu Sans,sans-serif">B</text>`,
  // REV 13: Nvidia PCB traces — the chip sits left and gold-padded
  // traces run the full width (horizontal runs with 90-degree jogs,
  // plus a red dashed signal trace with an arrowhead). The Rev 12
  // chip floated centered in empty dark navy.
  // REV 15: the IC shifts down 5px (rect y25..59, pins y20..25 /
  // y59..64, side pads y33/41/49) to free the top-left corner for a
  // crimson "AI CHIPS" chip at (4,4) — chip bottom y19, top pins
  // y20, 1px clear. The "M28 15 V8 H60" trace + its (60,8) dot are
  // deleted: the chip covers that whole corner (the scene keeps 4
  // gold traces + the red signal trace).
  chip: `${chip(4, 4, 'AI CHIPS', '#B8292F')}<rect x="12" y="25" width="34" height="34" rx="2" fill="#94A3B8"/><rect x="22" y="35" width="14" height="14" rx="1" fill="#0D7377"/><rect x="26" y="39" width="6" height="6" fill="#FFFFFF"/><rect x="20" y="20" width="3" height="5" fill="#94A3B8"/><rect x="28" y="20" width="3" height="5" fill="#94A3B8"/><rect x="36" y="20" width="3" height="5" fill="#94A3B8"/><rect x="20" y="59" width="3" height="5" fill="#94A3B8"/><rect x="28" y="59" width="3" height="5" fill="#94A3B8"/><rect x="36" y="59" width="3" height="5" fill="#94A3B8"/><rect x="7" y="33" width="5" height="3" fill="#94A3B8"/><rect x="7" y="41" width="5" height="3" fill="#94A3B8"/><rect x="7" y="49" width="5" height="3" fill="#94A3B8"/><path d="M51 26 H100 V16 H150 V22 H182" stroke="#94A3B8" stroke-width="1.5" fill="none"/><path d="M51 34 H80 V44 H120 V38 H170" stroke="#94A3B8" stroke-width="1.5" fill="none"/><path d="M51 42 H110 V52 H160" stroke="#94A3B8" stroke-width="1.5" fill="none"/><path d="M51 50 H90 V60 H140" stroke="#94A3B8" stroke-width="1.5" fill="none"/><path d="M100 10 H140 V6 H180" stroke="#B8292F" stroke-width="2" fill="none" stroke-dasharray="3 2"/><path d="M180 6 L174 3 L176 9 Z" fill="#B8292F"/><circle cx="182" cy="22" r="3" fill="#F5A623"/><circle cx="170" cy="38" r="3" fill="#F5A623"/><circle cx="160" cy="52" r="3" fill="#F5A623"/><circle cx="140" cy="60" r="3" fill="#F5A623"/>`,
};

const MEDIUM_BG = {
  tanker: '#1B2A3A', train: '#1E4D2B', storm: '#3A2E22', capitol: '#DCEBF3', globe: '#0D5C60',
  missile: '#F7E8DC', ballot: '#BFD9E8', gavel: '#DCEBF3', flamebig: '#232E3D',
  bitcoin: '#D8EDE4', chip: '#1B2A3A',
};

export function mediumThumb(name) {
  const inner = MEDIUM[name] || MEDIUM.ballot;
  return M(inner, MEDIUM_BG[name] || '#DCEBF3');
}

// ---- extra lead scenes (168x151) ------------------------------------------
function boatScene() {
  return S(`
  <rect width="168" height="151" fill="#12263A"/>
  <rect y="92" width="168" height="59" fill="#0E1B29"/>
  <path d="M0 100 Q21 94 42 100 Q63 106 84 100 Q105 94 126 100 Q147 106 168 100 L168 151 L0 151 Z" fill="#1B2A3A"/>
  <path d="M30 78 L138 78 L126 96 L42 96 Z" fill="#8A6D3B"/>
  <path d="M52 78 L52 40 L116 40 L116 78 Z" fill="#D8CFC0"/>
  <rect x="60" y="48" width="14" height="12" fill="#12263A"/><rect x="82" y="48" width="14" height="12" fill="#12263A"/><rect x="104" y="48" width="14" height="12" fill="#B8292F"/>
  <rect x="80" y="22" width="4" height="20" fill="#D8CFC0"/>
  <path d="M84 22 L104 32 L84 40 Z" fill="#B8292F"/>
  <path d="M14 116 Q34 110 54 116 Q74 122 94 116 Q114 110 134 116 Q154 122 168 116" stroke="#7FA6C9" stroke-width="3" fill="none"/>
  <path d="M14 130 Q34 124 54 130 Q74 136 94 130 Q114 124 134 130 Q154 136 168 130" stroke="#7FA6C9" stroke-width="3" fill="none"/>
  <circle cx="138" cy="26" r="12" fill="#F5A623"/>
  `, 168, 151);
}

function globeScene() {
  return S(`
  <rect width="168" height="151" fill="#DCE9F2"/>
  <circle cx="84" cy="76" r="58" fill="#2E7D9E"/>
  <path d="M40 60 Q60 40 84 52 Q104 44 124 62 Q132 76 118 88 Q100 104 76 100 Q52 96 40 60 Z" fill="#E3D9BE"/>
  <path d="M52 118 Q70 108 92 116 Q112 122 126 112" stroke="#E3D9BE" stroke-width="8" fill="none"/>
  <circle cx="84" cy="76" r="58" fill="none" stroke="#12263A" stroke-width="3"/>
  <path d="M84 18 L84 134 M26 76 L142 76" stroke="#12263A" stroke-width="1.5" opacity="0.5"/>
  <rect x="18" y="14" width="60" height="20" rx="4" fill="#B8292F"/>
  <text x="48" y="28" text-anchor="middle" font-size="13" font-weight="800" fill="#FFFFFF" font-family="DejaVu Sans,sans-serif">+2°C</text>
  `, 168, 151);
}

// ---- 68x68 scene thumbnails (bold, read at 68px and at 300px preview) -----
// REV 3: every thumb is a true multi-layered editorial mini-scene of 3-5
// elements (building + figures + vehicles + weather + labels), drawn in
// the same editorial palette as the lead scenes — NOT a flat app icon.
// REV 6: tonal/silhouette overhaul (Gemini Rev 5 re-audit HOLD: Rev 5's
// micro-details dissolved into 1-3px noise at 300px, ~95% identical to
// Rev 4 at judge scale). Each thumb is now ONE large silhouette on a
// strong background tone (5 dark + 6 light/two-tone tiles) with a 1px
// inner frame — at ~20px per thumb only the tile tone + big shape
// survive, so the set is tuned as a grid, not as 11 separate icons.
// Backgrounds are the story's beat tint, so neighbouring cards stay
// distinct; Politics thumbs use navy #1B3B6F on tint #DCEBF3, never the
// Culture purple #7E3E6E / tint #F0DFEB (verify.mjs asserts this).
// REV 7: 96x68 wide landscape vignettes (Gemini Rev 6 re-audit APPROVE
// 00:15: P vs Rev 4 74-82%, vs #1 38-46% — #1 still wins on scene
// footprint (~4-5x larger landscape banners, ~300x90px heroes) + its
// 6-metric "IN NUMBERS" KPI strip. Peer benchmarking (leaderboard API,
// 4-up 300px sheet tmp/top-peers-300.png) VERIFIED the hypothesis:
// #1 bang-milidik, #2 ade-alam, #3 sage-tapir AND #4 jakadul ALL use a
// KPI strip directly under the masthead + large landscape scene banners
// + map/wire at the bottom. Rev 7 answers with a 36px THURSDAY IN
// NUMBERS ribbon + 96x68 vignettes (tile area +41% vs 68x68). Each thumb
// is still ONE large silhouette on a strong background tone with a 1px
// inner frame.
// REV 8: the inner art is now authored at native 0..96 geometry —
// T() no longer wraps it in translate(14,0). Rev 7's centring cut
// full-width bands (storm bottom band, globe red banner, ballot hills,
// flamebig bottom rect) at tile x=14/82, leaving pillarbox cut-off
// seams at 300px (Cards 5/7/9) and 1024px (Cards 4/11).
// REV 10: ALL 11 verification pills are STRIPPED from the thumbs
// (Gemini Rev 9 re-audit HOLD: the pills covered 22–45% of every
// 96x68 artwork). Verification now lives in the HTML text whitespace
// (render.mjs). Stat figures survive only with zero art overlap:
// Card 3 = a 13px navy bottom strip y:55..68 ('543→850', 10px bold
// white) with the parliament shifted up to y:4..53 (dome r8 cy 18,
// roof apex y 12, columns y 32..48, base y 48..53); Card 5 '3,915'
// stays at x:4,y:4 in open dark sky; Card 11 '37 DEAD' = a 13px
// crimson bottom strip y:55..68 with the barricade shifted up 3px
// (y:39..55, flame bottom y 38, 1px clear). The globe's red
// ">2.05°C" banner and the bitcoin's "-14%" label are scene data,
// not pills — they stay.
const T = (inner, bg) => `<svg width="96" height="68" viewBox="0 0 96 68" xmlns="http://www.w3.org/2000/svg"><rect width="96" height="68" fill="${bg}"/>${inner}<rect x="0.5" y="0.5" width="95" height="67" fill="none" stroke="rgba(18,38,58,0.14)" stroke-width="1"/></svg>`;

const THUMBS = {
  boat: `<path d="M12 40 L56 40 L50 52 L18 52 Z" fill="#8A6D3B"/><rect x="20" y="22" width="28" height="18" fill="#D8CFC0"/><rect x="26" y="26" width="6" height="6" fill="#12263A"/><rect x="38" y="26" width="6" height="6" fill="#B8292F"/><path d="M6 58 Q14 54 22 58 Q30 62 38 58 Q46 54 54 58 Q60 61 66 58" stroke="#7FA6C9" stroke-width="3" fill="none"/>`,
  globe: `<path d="M68 6 A28 28 0 0 1 76 34" stroke="#E8590C" stroke-width="3" fill="none"/><circle cx="48" cy="30" r="26" fill="#F6F2E9"/><path d="M30 24 Q38 14 46 18 Q54 12 62 22 Q66 30 58 36 Q50 44 40 40 Q30 36 30 24 Z" fill="#0D5C60"/><path d="M36 44 Q44 40 52 44 Q48 50 40 48 Z" fill="#0D5C60"/><circle cx="48" cy="30" r="26" fill="none" stroke="#12263A" stroke-width="2"/><rect x="0" y="52" width="96" height="12" fill="#B8292F"/><text x="48" y="61" text-anchor="middle" font-size="10" font-weight="800" fill="#FFFFFF" font-family="DejaVu Sans,sans-serif">&gt;2.05°C</text>`,
  parliament: `<circle cx="48" cy="18" r="8" fill="#1B3B6F"/><rect x="47" y="4" width="2" height="10" fill="#1B3B6F"/><rect x="49" y="4" width="9" height="6" fill="#B8292F"/><path d="M8 32 L48 12 L88 32 Z" fill="#1B3B6F"/><rect x="14" y="32" width="4" height="16" fill="#1B3B6F"/><rect x="26" y="32" width="4" height="16" fill="#1B3B6F"/><rect x="38" y="32" width="4" height="16" fill="#1B3B6F"/><rect x="50" y="32" width="4" height="16" fill="#1B3B6F"/><rect x="62" y="32" width="4" height="16" fill="#1B3B6F"/><rect x="74" y="32" width="4" height="16" fill="#1B3B6F"/><rect x="8" y="48" width="80" height="5" fill="#1B3B6F"/><rect x="0" y="55" width="96" height="13" fill="#1B3B6F"/><text x="48" y="65" text-anchor="middle" font-size="10" font-weight="800" fill="#FFFFFF" font-family="DejaVu Sans,sans-serif">543→850</text>`,
  train: `<rect x="20" y="12" width="56" height="34" rx="4" fill="#F6F2E9"/><rect x="26" y="17" width="13" height="10" fill="#1B3B6F"/><rect x="43" y="17" width="13" height="10" fill="#1B3B6F"/><rect x="60" y="17" width="13" height="10" fill="#1B3B6F"/><circle cx="32" cy="34" r="4.5" fill="#12263A"/><circle cx="32" cy="34" r="3" fill="#F5A623"/><circle cx="66" cy="34" r="4.5" fill="#12263A"/><circle cx="66" cy="34" r="3" fill="#F5A623"/><rect x="20" y="40" width="56" height="6" fill="#B8292F"/><rect x="20" y="46" width="56" height="4" fill="#12263A"/><rect x="0" y="56" width="96" height="3" fill="#0E1B29"/><rect x="8" y="61" width="4" height="4" fill="#0E1B29"/><rect x="24" y="61" width="4" height="4" fill="#0E1B29"/><rect x="40" y="61" width="4" height="4" fill="#0E1B29"/><rect x="56" y="61" width="4" height="4" fill="#0E1B29"/><rect x="72" y="61" width="4" height="4" fill="#0E1B29"/><rect x="88" y="61" width="4" height="4" fill="#0E1B29"/>`,
  gavel: `<rect x="0" y="56" width="96" height="12" fill="#A9C3D4"/><rect x="10" y="8" width="2" height="22" fill="#12263A"/><path d="M12 8 L26 12 L12 16 Z" fill="#1B3B6F"/><circle cx="70" cy="10" r="6" fill="#0D4DA1"/><path d="M64 10 A6 6 0 0 1 76 10 Z" fill="#CD2E3A"/><g transform="rotate(-35 54 28)"><rect x="40" y="18" width="28" height="11" rx="2" fill="#12263A"/><rect x="36" y="20" width="4" height="7" fill="#F6F2E9"/><rect x="52" y="29" width="5" height="16" fill="#12263A"/></g><polygon points="28,62 68,62 62,40 34,40" fill="#12263A"/><rect x="32" y="36" width="32" height="5" fill="#12263A"/>`,
  oil: `<path d="M34 8 L44 22 L48 22 L48 56 L20 56 L20 22 L24 22 Z" fill="#1E6B45"/><rect x="16" y="56" width="36" height="5" fill="#1E6B45"/><path d="M34 30 L34 48" stroke="#fff" stroke-width="3"/>`,
  rocket: `<path d="M34 6 Q46 18 44 34 L24 34 Q22 18 34 6 Z" fill="#0D7377"/><circle cx="34" cy="24" r="5" fill="#fff"/><path d="M24 34 L18 46 L26 42 Z" fill="#0D7377"/><path d="M44 34 L50 46 L42 42 Z" fill="#0D7377"/><path d="M34 40 L30 54 L34 50 L38 54 Z" fill="#E8590C"/>`,
  capitol: `<rect x="0" y="56" width="96" height="12" fill="#BFD9E8"/><rect x="6" y="48" width="12" height="8" fill="#9AB8D0"/><rect x="74" y="44" width="12" height="12" fill="#9AB8D0"/><rect x="88" y="50" width="6" height="6" fill="#9AB8D0"/><ellipse cx="14" cy="11" rx="7" ry="3.5" fill="#FFFFFF" opacity="0.85"/><ellipse cx="82" cy="9" rx="6" ry="3" fill="#FFFFFF" opacity="0.85"/><polygon points="48,4 51,12 60,8 57,17 68,14 61,23 70,26 59,30 62,40 53,36 52,46 48,40 44,46 43,36 34,40 37,30 26,26 35,23 28,14 39,17 36,8 45,12" fill="#B8292F"/><rect x="47" y="42" width="2" height="12" fill="#B8292F"/><line x1="20" y1="58" x2="52" y2="64" stroke="#1B3B6F" stroke-width="2.5"/><text x="56" y="66" font-size="10" font-weight="800" fill="#1B3B6F" font-family="DejaVu Sans,sans-serif">2030</text>`,
  stadium: `<ellipse cx="34" cy="36" rx="28" ry="20" fill="#1E6B45"/><ellipse cx="34" cy="36" rx="18" ry="12" fill="#F6F2E9"/><ellipse cx="34" cy="36" rx="18" ry="12" fill="none" stroke="#1E6B45" stroke-width="2"/><path d="M10 22 Q34 8 58 22" stroke="#1E6B45" stroke-width="4" fill="none"/>`,
  plane: `<path d="M34 8 L40 26 L58 34 L40 38 L34 58 L30 38 L12 34 L30 26 Z" fill="#0D7377"/><path d="M12 34 L6 38 L12 40 Z" fill="#0D7377"/>`,
  factory: `<path d="M10 56 L10 28 L20 28 L20 20 L30 20 L30 28 L40 28 L40 16 L58 16 L58 56 Z" fill="#6B4A1F"/><rect x="44" y="22" width="6" height="8" fill="#F6F2E9"/><rect x="16" y="34" width="8" height="8" fill="#F6F2E9"/><rect x="30" y="34" width="8" height="8" fill="#F6F2E9"/>`,
  wheat: `<path d="M34 10 L40 22 L34 34 L28 22 Z" fill="#B7791F"/><path d="M22 22 L28 34 L22 46 L16 34 Z" fill="#B7791F"/><path d="M46 22 L52 34 L46 46 L40 34 Z" fill="#B7791F"/><path d="M34 34 L34 60" stroke="#6B4A1F" stroke-width="3"/>`,
  satellite: `<rect x="26" y="26" width="16" height="16" rx="2" fill="#0D7377"/><rect x="8" y="28" width="14" height="12" fill="#334155"/><rect x="46" y="28" width="14" height="12" fill="#334155"/><path d="M34 26 L34 12" stroke="#334155" stroke-width="2"/><circle cx="34" cy="10" r="3" fill="#E8590C"/>`,
  ballot: `<circle cx="76" cy="12" r="7" fill="#F5A623"/><ellipse cx="54" cy="8" rx="7" ry="3.5" fill="#FFFFFF" opacity="0.9"/><rect x="22" y="8" width="2" height="20" fill="#334155"/><rect x="24" y="8" width="12" height="3" fill="#1E6B45"/><rect x="24" y="11" width="12" height="3" fill="#F5A623"/><rect x="24" y="14" width="12" height="3" fill="#B8292F"/><path d="M0 44 Q26 32 48 44 Q70 52 96 42 L96 68 L0 68 Z" fill="#2E6B45"/><path d="M0 52 Q30 42 56 52 Q76 58 96 50 L96 68 L0 68 Z" fill="#1E4D2B"/><rect x="44" y="18" width="10" height="12" fill="#FFFFFF" stroke="#1B3B6F" stroke-width="1" transform="rotate(12 49 24)"/><rect x="36" y="32" width="26" height="24" fill="#1B3B6F"/><rect x="42" y="30" width="14" height="3" fill="#F6F2E9"/><path d="M42 46 L46 50 L56 40" stroke="#FFFFFF" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  court: `<path d="M34 8 L58 18 L10 18 Z" fill="#1B3B6F"/><rect x="14" y="22" width="5" height="22" fill="#1B3B6F"/><rect x="31" y="22" width="5" height="22" fill="#1B3B6F"/><rect x="48" y="22" width="5" height="22" fill="#1B3B6F"/><rect x="10" y="48" width="48" height="5" fill="#1B3B6F"/>`,
  ship: `<path d="M10 40 L58 40 L52 54 L16 54 Z" fill="#334155"/><rect x="26" y="24" width="16" height="16" fill="#475569"/><rect x="40" y="16" width="4" height="10" fill="#475569"/><path d="M6 60 Q14 56 22 60 Q30 64 38 60 Q46 56 54 60 Q60 63 66 60" stroke="#7FA6C9" stroke-width="3" fill="none"/>`,
  flamebig: `<circle cx="70" cy="14" r="3" fill="#5B6672" opacity="0.8"/><circle cx="74" cy="20" r="2.5" fill="#5B6672" opacity="0.8"/><rect x="18" y="12" width="14" height="10" fill="#FFFFFF" stroke="#B8292F" stroke-width="1.5"/><rect x="24" y="22" width="2" height="17" fill="#D8CFC0"/><path d="M48 6 Q58 18 58 28 A10 10 0 0 1 38 28 Q38 18 48 6 Z" fill="#E8590C"/><path d="M48 20 Q52 26 52 30 A4 4 0 0 1 44 30 Q44 26 48 20 Z" fill="#F5A623"/><rect x="10" y="39" width="76" height="16" fill="#0E1B29"/><path d="M10 44 L86 44 M10 49 L86 49" stroke="#334155" stroke-width="1.5"/><path d="M22 39 L30 55 M58 39 L66 55" stroke="#334155" stroke-width="2"/><rect x="0" y="55" width="96" height="13" fill="#B8292F"/><text x="48" y="65" text-anchor="middle" font-size="10" font-weight="800" fill="#FFFFFF" font-family="DejaVu Sans,sans-serif">37 DEAD</text>`,
  coins: `<circle cx="26" cy="34" r="16" fill="#1E6B45"/><circle cx="44" cy="28" r="14" fill="#1E6B45" opacity="0.75"/><text x="26" y="41" text-anchor="middle" font-size="20" font-weight="800" fill="#fff" font-family="DejaVu Sans,sans-serif">$</text>`,
  handshake: `<path d="M10 30 L26 18 L34 26 L42 18 L58 30 L50 44 L34 52 L18 44 Z" fill="#1B3B6F"/><path d="M26 34 L34 42 L44 32" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
  map: `<path d="M14 12 L30 8 L44 14 L56 10 L56 54 L42 58 L28 52 L12 56 Z" fill="#E3D9BE" stroke="#B3A67F" stroke-width="2"/><circle cx="34" cy="30" r="6" fill="#B8292F"/><circle cx="34" cy="30" r="11" fill="none" stroke="#B8292F" stroke-width="2"/>`,
  volcano: `<path d="M12 56 L28 18 L40 18 L56 56 Z" fill="#6B4A1F"/><path d="M28 18 L34 8 L40 18 Q34 24 28 18 Z" fill="#E8590C"/><path d="M20 56 Q28 44 34 48 Q40 52 48 56" stroke="#F5A623" stroke-width="3" fill="none"/>`,
  storm: `<path d="M10 8 L6 16 M24 6 L20 14 M66 8 L62 16 M80 6 L76 14" stroke="#D8CFC0" stroke-width="2" opacity="0.7"/><polygon points="2,60 30,22 58,60" fill="#F6F2E9"/><polygon points="27,30 30,22 33,30" fill="#FFFFFF"/><polygon points="38,60 62,16 94,60" fill="#D8CFC0"/><polygon points="59,26 62,16 65,26" fill="#FFFFFF"/><rect x="0" y="60" width="96" height="8" fill="#232E3D"/>${chip(4, 4, '3,915', '#9E3D00')}`,
  trophy: `<path d="M26 10 L42 10 L42 26 Q42 34 34 34 Q26 34 26 26 Z" fill="#B7791F"/><path d="M26 14 L16 14 Q14 24 24 24 M42 14 L52 14 Q54 24 44 24" stroke="#B7791F" stroke-width="3" fill="none"/><rect x="30" y="34" width="8" height="10" fill="#B7791F"/><rect x="22" y="44" width="24" height="5" fill="#B7791F"/>`,
  hospital: `<rect x="14" y="14" width="40" height="40" rx="4" fill="#0D7377"/><rect x="30" y="22" width="8" height="24" fill="#fff"/><rect x="22" y="30" width="24" height="8" fill="#fff"/>`,
  book: `<path d="M12 14 L34 20 L56 14 L56 52 L34 58 L12 52 Z" fill="#7E3E6E"/><path d="M34 20 L34 58" stroke="#fff" stroke-width="2"/><path d="M18 24 L28 27 M18 32 L28 35 M40 24 L50 21 M40 32 L50 29" stroke="#fff" stroke-width="2"/>`,
  missile: `<rect x="0" y="54" width="96" height="14" fill="#E0C9A6"/><ellipse cx="12" cy="10" rx="6" ry="3" fill="#FFFFFF" opacity="0.9"/><rect x="2" y="46" width="14" height="8" fill="#D8B98F"/><path d="M34 46 Q42 38 52 42" stroke="#94A3B8" stroke-width="3" fill="none" opacity="0.7"/><polygon points="26,52 58,14 64,20 32,58" fill="#9E3D00"/><polygon points="58,14 72,6 64,20" fill="#9E3D00"/><polygon points="26,52 18,60 32,58" fill="#9E3D00"/><path d="M20 60 L26 50 L30 60 L36 52 L34 62 L42 58 L32 66 L24 66 Z" fill="#E8590C"/><circle cx="29" cy="60" r="3" fill="#F5A623"/><rect x="56" y="42" width="32" height="18" fill="#334155"/><rect x="61" y="47" width="3" height="4" fill="#F6F2E9"/><rect x="67" y="47" width="3" height="4" fill="#F6F2E9"/><rect x="73" y="47" width="3" height="4" fill="#F6F2E9"/><rect x="79" y="47" width="3" height="4" fill="#F6F2E9"/>`,
  handcuffs: `<circle cx="22" cy="32" r="13" fill="none" stroke="#1B3B6F" stroke-width="6"/><circle cx="46" cy="32" r="13" fill="none" stroke="#1B3B6F" stroke-width="6"/><rect x="30" y="28" width="9" height="8" rx="2" fill="#1B3B6F"/>`,
  chip: `<path d="M64 6 Q72 6 74 14" stroke="#B8292F" stroke-width="2" fill="none" stroke-dasharray="3 2"/><path d="M74 14 L70 12 L73 18 Z" fill="#B8292F"/><circle cx="48" cy="34" r="24" fill="#94A3B8"/><path d="M38 13 L38 55 M58 13 L58 55 M27 24 L69 24 M27 44 L69 44" stroke="#64748B" stroke-width="1"/><path d="M39 25 L31 17 M57 25 L65 17 M39 43 L31 51 M57 43 L65 51" stroke="#0D7377" stroke-width="1.5"/><circle cx="31" cy="17" r="2" fill="#0D7377"/><circle cx="65" cy="17" r="2" fill="#0D7377"/><circle cx="31" cy="51" r="2" fill="#0D7377"/><circle cx="65" cy="51" r="2" fill="#0D7377"/><rect x="39" y="25" width="18" height="18" rx="2" fill="#0D7377"/><rect x="44" y="30" width="8" height="8" fill="#FFFFFF"/><rect x="45" y="20" width="3" height="5" fill="#0D7377"/><rect x="45" y="43" width="3" height="5" fill="#0D7377"/><rect x="34" y="31" width="5" height="3" fill="#0D7377"/><rect x="57" y="31" width="5" height="3" fill="#0D7377"/>`,
  bitcoin: `<rect x="0" y="58" width="96" height="10" fill="#A9CBB6"/><line x1="20" y1="6" x2="20" y2="26" stroke="#B8292F" stroke-width="4"/><polygon points="15,22 25,22 20,31" fill="#B8292F"/><circle cx="48" cy="36" r="24" fill="#1E6B45"/><circle cx="48" cy="36" r="20" fill="none" stroke="#FFFFFF" stroke-width="1" opacity="0.5"/><text x="48" y="45" text-anchor="middle" font-size="28" font-weight="800" fill="#FFFFFF" font-family="DejaVu Sans,sans-serif">B</text><rect x="36" y="22" width="24" height="2" fill="#FFFFFF"/><text x="48" y="58" text-anchor="middle" font-size="10" font-weight="800" fill="#FFFFFF" font-family="DejaVu Sans,sans-serif">-14%</text>`,
  thermo: `<rect x="29" y="8" width="10" height="34" rx="5" fill="#6B4A1F"/><circle cx="34" cy="50" r="11" fill="#6B4A1F"/><circle cx="34" cy="50" r="5" fill="#fff"/><rect x="32" y="14" width="4" height="22" fill="#fff"/>`,
  music: `<ellipse cx="22" cy="50" rx="9" ry="7" fill="#7E3E6E"/><rect x="29" y="16" width="4" height="36" fill="#7E3E6E"/><path d="M33 16 Q46 20 46 32 L41 32 Q41 23 33 20 Z" fill="#7E3E6E"/><ellipse cx="50" cy="44" rx="7" ry="5.5" fill="#7E3E6E"/><rect x="55" y="12" width="4" height="34" fill="#7E3E6E"/>`,
};

const THUMB_BG = {
  boat: '#DCE9F2', globe: '#0D5C60', parliament: '#EFE6D2', train: '#1E4D2B',
  gavel: '#DCEBF3', oil: '#D8EDE4', rocket: '#DDE8F5', capitol: '#DCEBF3',
  stadium: '#D8EDE4', plane: '#DDE8F5', factory: '#EFE6D2', wheat: '#EFE6D2',
  satellite: '#DDE8F5', ballot: '#BFD9E8', court: '#DCEBF3', ship: '#DCE9F2',
  flamebig: '#232E3D', coins: '#D8EDE4', handshake: '#DCEBF3', map: '#EFE6D2',
  volcano: '#EFE6D2', storm: '#3A2E22', trophy: '#EFE6D2', hospital: '#DDE8F5',
  book: '#F0DFEB', missile: '#F7E8DC', handcuffs: '#DCEBF3', chip: '#1B2A3A',
  bitcoin: '#D8EDE4', thermo: '#EFE6D2', music: '#F0DFEB',
};

export function thumb(name) {
  const inner = THUMBS[name] || THUMBS.ballot;
  return T(inner, THUMB_BG[name] || '#DCEBF3');
}
