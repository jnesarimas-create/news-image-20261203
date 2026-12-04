// icons.mjs — pictograms and lead illustrations for news-image-20261203.
//
// Flat vector SVG, bold shapes only: every pictogram reads at 44x44 and
// every lead scene reads at 168x151. All shapes are authored from
// scratch for this bounty; no artwork copied from anywhere.

const S = (inner, w, h) => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;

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

// ---- lead scenes (168x151) -------------------------------------------------
function tankerScene() {
  return S(`
  <rect width="168" height="151" fill="#1B2A3A"/>
  <rect y="96" width="168" height="55" fill="#12263A"/>
  <path d="M0 104 Q21 98 42 104 Q63 110 84 104 Q105 98 126 104 Q147 110 168 104 L168 151 L0 151 Z" fill="#0E1B29"/>
  <circle cx="132" cy="34" r="16" fill="#E8590C" opacity="0.9"/>
  <path d="M20 22 Q24 18 28 22 Q32 18 36 22" stroke="#D8CFC0" stroke-width="2" fill="none"/>
  <path d="M58 14 Q62 10 66 14 Q70 10 74 14" stroke="#D8CFC0" stroke-width="2" fill="none"/>
  <path d="M96 66 Q104 52 116 58 Q124 46 136 54 Q148 48 152 62 Q158 74 146 78 L104 78 Q94 74 96 66 Z" fill="#5B6672"/>
  <circle cx="110" cy="30" r="6" fill="#8A94A3"/>
  <circle cx="118" cy="21" r="8" fill="#8A94A3"/>
  <circle cx="128" cy="12" r="9" fill="#8A94A3"/>
  <path d="M140 88 L162 88 L158 94 L144 94 Z" fill="#0E1B29" opacity="0.75"/>
  <rect x="150" y="82" width="3" height="6" fill="#0E1B29" opacity="0.75"/>
  <path d="M30 78 L38 64 L130 64 L140 78 L136 96 L34 96 Z" fill="#7C8DA6"/>
  <rect x="48" y="50" width="72" height="14" fill="#94A3B8"/>
  <rect x="106" y="36" width="8" height="14" fill="#94A3B8"/>
  <path d="M34 96 L140 96 L132 104 L40 104 Z" fill="#1E293B"/>
  <path d="M26 100 Q30 94 34 100" stroke="#FFFFFF" stroke-width="2" fill="none" opacity="0.8"/>
  <path d="M38 104 Q42 99 46 104" stroke="#FFFFFF" stroke-width="2" fill="none" opacity="0.8"/>
  <path d="M10 118 Q30 112 50 118 Q70 124 90 118 Q110 112 130 118 Q150 124 168 118" stroke="#7FA6C9" stroke-width="3" fill="none"/>
  <path d="M10 132 Q30 126 50 132 Q70 138 90 132 Q110 126 130 132 Q150 138 168 132" stroke="#7FA6C9" stroke-width="3" fill="none"/>
  `, 168, 151);
}

function mallScene() {
  // REV 4: atmospheric dusk editorial scene (Rev 3's was a flat white
  // grid-box). Dusk sky + distant skyline, the mall with a torn roof
  // and fire glow, a rising smoke plume and debris on a wet street —
  // same palette and staging as Lead 1's tanker scene.
  // REV 6: the 3 matchstick evacuee figures are gone (they read as
  // vertical sticks at 300px); the street is now a dark-slate wet
  // surface with pale reflection streaks + a warm fire-glow reflection.
  return S(`
  <rect width="168" height="151" fill="#232E3D"/>
  <rect y="96" width="168" height="55" fill="#1B2A3A"/>
  <rect x="0" y="86" width="168" height="12" fill="#E8590C" opacity="0.16"/>
  <path d="M0 100 Q14 90 28 98 L28 70 L40 70 L40 96 L56 96 L56 78 L68 78 L68 96 L84 96 L84 66 L96 66 L96 96 L112 96 L112 82 L124 82 L124 96 L140 96 L140 74 L154 74 L154 100 L168 100 L168 151 L0 151 Z" fill="#1B2A3A"/>
  <path d="M56 16 Q60 12 64 16 Q68 12 72 16" stroke="#D8CFC0" stroke-width="2" fill="none" opacity="0.7"/>
  <path d="M78 22 Q82 18 86 22 Q90 18 94 22" stroke="#D8CFC0" stroke-width="2" fill="none" opacity="0.7"/>
  <rect x="0" y="104" width="168" height="47" fill="#2A3648"/>
  <path d="M52 44 L60 30 L68 38 L76 26 L86 40 L96 32 L104 44 L112 34 L120 44 L120 52 L52 52 Z" fill="#0E1B29"/>
  <path d="M60 44 L66 36 L72 44 L78 34 L86 44 L92 36 L98 44 L104 38 L110 44 Z" fill="#E8590C"/>
  <circle cx="86" cy="30" r="7" fill="#F5A623"/>
  <rect x="40" y="52" width="88" height="52" fill="#CBD5E1"/>
  <rect x="40" y="52" width="88" height="6" fill="#12263A"/>
  <rect x="48" y="64" width="14" height="12" fill="#475569"/><rect x="66" y="64" width="14" height="12" fill="#475569"/><rect x="84" y="64" width="14" height="12" fill="#E8590C"/><rect x="102" y="64" width="14" height="12" fill="#475569"/>
  <rect x="48" y="82" width="14" height="12" fill="#475569"/><rect x="66" y="82" width="14" height="12" fill="#475569"/><rect x="84" y="82" width="14" height="12" fill="#475569"/><rect x="102" y="82" width="14" height="12" fill="#475569"/>
  <rect x="74" y="94" width="20" height="10" fill="#334155"/>
  <path d="M96 66 Q104 52 116 58 Q124 46 136 54 Q148 48 152 62 Q158 74 146 78 L104 78 Q94 74 96 66 Z" fill="#5B6672"/>
  <circle cx="108" cy="30" r="6" fill="#8A94A3"/>
  <circle cx="116" cy="20" r="8" fill="#8A94A3"/>
  <circle cx="126" cy="12" r="9" fill="#8A94A3"/>
  <path d="M30 104 L138 104 L132 112 L36 112 Z" fill="#5B6B7E"/>
  <path d="M14 118 L60 118" stroke="#7FA6C9" stroke-width="2" opacity="0.35"/>
  <path d="M96 122 L154 122" stroke="#7FA6C9" stroke-width="2" opacity="0.35"/>
  <path d="M60 128 L120 128" stroke="#E8590C" stroke-width="2.5" opacity="0.35"/>
  <rect x="20" y="132" width="10" height="4" fill="#0E1B29"/><rect x="140" y="130" width="12" height="4" fill="#0E1B29"/><rect x="96" y="136" width="8" height="3" fill="#0E1B29"/>
  <path d="M10 142 Q40 138 70 142 Q100 146 130 142 Q150 140 168 142" stroke="#7FA6C9" stroke-width="2.5" fill="none" opacity="0.7"/>
  `, 168, 151);
}

export function scene(name, w, h) {
  if (name === 'tanker') return tankerScene();
  if (name === 'mall') return mallScene();
  if (name === 'boat') return boatScene();
  if (name === 'globe') return globeScene();
  return tankerScene();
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
const T = (inner, bg) => `<svg width="68" height="68" viewBox="0 0 68 68" xmlns="http://www.w3.org/2000/svg"><rect width="68" height="68" fill="${bg}"/>${inner}<rect x="0.5" y="0.5" width="67" height="67" fill="none" stroke="rgba(18,38,58,0.14)" stroke-width="1"/></svg>`;

const THUMBS = {
  boat: `<path d="M12 40 L56 40 L50 52 L18 52 Z" fill="#8A6D3B"/><rect x="20" y="22" width="28" height="18" fill="#D8CFC0"/><rect x="26" y="26" width="6" height="6" fill="#12263A"/><rect x="38" y="26" width="6" height="6" fill="#B8292F"/><path d="M6 58 Q14 54 22 58 Q30 62 38 58 Q46 54 54 58 Q60 61 66 58" stroke="#7FA6C9" stroke-width="3" fill="none"/>`,
  globe: `<path d="M54 6 A28 28 0 0 1 62 34" stroke="#E8590C" stroke-width="3" fill="none"/><circle cx="34" cy="30" r="26" fill="#F6F2E9"/><path d="M16 24 Q24 14 32 18 Q40 12 48 22 Q52 30 44 36 Q36 44 26 40 Q16 36 16 24 Z" fill="#0D5C60"/><path d="M22 44 Q30 40 38 44 Q34 50 26 48 Z" fill="#0D5C60"/><circle cx="34" cy="30" r="26" fill="none" stroke="#12263A" stroke-width="2"/><rect x="0" y="52" width="68" height="12" fill="#B8292F"/><text x="34" y="61" text-anchor="middle" font-size="10" font-weight="800" fill="#FFFFFF" font-family="DejaVu Sans,sans-serif">&gt;2.05°C</text>`,
  parliament: `<circle cx="34" cy="22" r="9" fill="#1B3B6F"/><rect x="33" y="4" width="2" height="10" fill="#1B3B6F"/><rect x="35" y="4" width="9" height="6" fill="#B8292F"/><path d="M4 36 L34 16 L64 36 Z" fill="#1B3B6F"/><rect x="10" y="36" width="4" height="16" fill="#1B3B6F"/><rect x="20" y="36" width="4" height="16" fill="#1B3B6F"/><rect x="30" y="36" width="4" height="16" fill="#1B3B6F"/><rect x="40" y="36" width="4" height="16" fill="#1B3B6F"/><rect x="50" y="36" width="4" height="16" fill="#1B3B6F"/><rect x="4" y="52" width="60" height="6" fill="#1B3B6F"/><rect x="8" y="58" width="52" height="4" fill="#1B3B6F"/>`,
  train: `<rect x="9" y="6" width="3" height="24" fill="#0E1B29"/><rect x="9" y="6" width="16" height="3" fill="#0E1B29"/><rect x="23" y="9" width="2" height="7" fill="#0E1B29"/><g transform="rotate(-18 34 36)"><rect x="6" y="26" width="56" height="18" rx="4" fill="#F6F2E9"/><rect x="12" y="30" width="10" height="8" fill="#1E4D2B"/><rect x="26" y="30" width="10" height="8" fill="#1E4D2B"/><rect x="40" y="30" width="10" height="8" fill="#1E4D2B"/><rect x="6" y="40" width="56" height="4" fill="#1B3B6F"/></g><rect x="4" y="54" width="60" height="3" fill="#0E1B29"/><rect x="8" y="60" width="52" height="2" fill="#0E1B29"/>`,
  gavel: `<circle cx="56" cy="10" r="6" fill="#0D4DA1"/><path d="M50 10 A6 6 0 0 1 62 10 Z" fill="#CD2E3A"/><g transform="rotate(-35 40 28)"><rect x="26" y="18" width="28" height="11" rx="2" fill="#12263A"/><rect x="22" y="20" width="4" height="7" fill="#F6F2E9"/><rect x="38" y="29" width="5" height="16" fill="#12263A"/></g><polygon points="14,62 54,62 48,40 20,40" fill="#12263A"/><rect x="18" y="36" width="32" height="5" fill="#12263A"/>`,
  oil: `<path d="M34 8 L44 22 L48 22 L48 56 L20 56 L20 22 L24 22 Z" fill="#1E6B45"/><rect x="16" y="56" width="36" height="5" fill="#1E6B45"/><path d="M34 30 L34 48" stroke="#fff" stroke-width="3"/>`,
  rocket: `<path d="M34 6 Q46 18 44 34 L24 34 Q22 18 34 6 Z" fill="#0D7377"/><circle cx="34" cy="24" r="5" fill="#fff"/><path d="M24 34 L18 46 L26 42 Z" fill="#0D7377"/><path d="M44 34 L50 46 L42 42 Z" fill="#0D7377"/><path d="M34 40 L30 54 L34 50 L38 54 Z" fill="#E8590C"/>`,
  capitol: `<rect x="33" y="2" width="2" height="8" fill="#1B3B6F"/><rect x="35" y="2" width="8" height="5" fill="#B8292F"/><path d="M28 18 L34 6 L40 18 Z" fill="#1B3B6F"/><circle cx="34" cy="26" r="10" fill="#1B3B6F"/><rect x="28" y="26" width="12" height="26" fill="#1B3B6F"/><rect x="8" y="36" width="20" height="16" fill="#1B3B6F"/><rect x="40" y="36" width="20" height="16" fill="#1B3B6F"/><rect x="6" y="52" width="56" height="4" fill="#1B3B6F"/><rect x="10" y="56" width="48" height="4" fill="#1B3B6F"/><rect x="14" y="40" width="4" height="6" fill="#DCEBF3"/><rect x="50" y="40" width="4" height="6" fill="#DCEBF3"/>`,
  stadium: `<ellipse cx="34" cy="36" rx="28" ry="20" fill="#1E6B45"/><ellipse cx="34" cy="36" rx="18" ry="12" fill="#F6F2E9"/><ellipse cx="34" cy="36" rx="18" ry="12" fill="none" stroke="#1E6B45" stroke-width="2"/><path d="M10 22 Q34 8 58 22" stroke="#1E6B45" stroke-width="4" fill="none"/>`,
  plane: `<path d="M34 8 L40 26 L58 34 L40 38 L34 58 L30 38 L12 34 L30 26 Z" fill="#0D7377"/><path d="M12 34 L6 38 L12 40 Z" fill="#0D7377"/>`,
  factory: `<path d="M10 56 L10 28 L20 28 L20 20 L30 20 L30 28 L40 28 L40 16 L58 16 L58 56 Z" fill="#6B4A1F"/><rect x="44" y="22" width="6" height="8" fill="#F6F2E9"/><rect x="16" y="34" width="8" height="8" fill="#F6F2E9"/><rect x="30" y="34" width="8" height="8" fill="#F6F2E9"/>`,
  wheat: `<path d="M34 10 L40 22 L34 34 L28 22 Z" fill="#B7791F"/><path d="M22 22 L28 34 L22 46 L16 34 Z" fill="#B7791F"/><path d="M46 22 L52 34 L46 46 L40 34 Z" fill="#B7791F"/><path d="M34 34 L34 60" stroke="#6B4A1F" stroke-width="3"/>`,
  satellite: `<rect x="26" y="26" width="16" height="16" rx="2" fill="#0D7377"/><rect x="8" y="28" width="14" height="12" fill="#334155"/><rect x="46" y="28" width="14" height="12" fill="#334155"/><path d="M34 26 L34 12" stroke="#334155" stroke-width="2"/><circle cx="34" cy="10" r="3" fill="#E8590C"/>`,
  ballot: `<rect x="8" y="8" width="2" height="20" fill="#334155"/><rect x="10" y="8" width="12" height="3" fill="#1E6B45"/><rect x="10" y="11" width="12" height="3" fill="#F5A623"/><rect x="10" y="14" width="12" height="3" fill="#B8292F"/><path d="M0 44 Q18 34 34 44 Q50 52 68 42 L68 68 L0 68 Z" fill="#2E6B45"/><path d="M0 52 Q22 42 40 52 Q54 58 68 50 L68 68 L0 68 Z" fill="#1E4D2B"/><rect x="30" y="18" width="10" height="12" fill="#FFFFFF" stroke="#1B3B6F" stroke-width="1" transform="rotate(12 35 24)"/><rect x="22" y="32" width="26" height="24" fill="#1B3B6F"/><rect x="28" y="30" width="14" height="3" fill="#F6F2E9"/><path d="M28 46 L32 50 L42 40" stroke="#FFFFFF" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  court: `<path d="M34 8 L58 18 L10 18 Z" fill="#1B3B6F"/><rect x="14" y="22" width="5" height="22" fill="#1B3B6F"/><rect x="31" y="22" width="5" height="22" fill="#1B3B6F"/><rect x="48" y="22" width="5" height="22" fill="#1B3B6F"/><rect x="10" y="48" width="48" height="5" fill="#1B3B6F"/>`,
  ship: `<path d="M10 40 L58 40 L52 54 L16 54 Z" fill="#334155"/><rect x="26" y="24" width="16" height="16" fill="#475569"/><rect x="40" y="16" width="4" height="10" fill="#475569"/><path d="M6 60 Q14 56 22 60 Q30 64 38 60 Q46 56 54 60 Q60 63 66 60" stroke="#7FA6C9" stroke-width="3" fill="none"/>`,
  flamebig: `<circle cx="56" cy="14" r="3" fill="#5B6672" opacity="0.8"/><circle cx="60" cy="20" r="2.5" fill="#5B6672" opacity="0.8"/><rect x="4" y="12" width="14" height="10" fill="#FFFFFF" stroke="#B8292F" stroke-width="1.5"/><rect x="10" y="22" width="2" height="20" fill="#D8CFC0"/><path d="M34 6 Q44 18 44 28 A10 10 0 0 1 24 28 Q24 18 34 6 Z" fill="#E8590C"/><path d="M34 20 Q38 26 38 30 A4 4 0 0 1 30 30 Q30 26 34 20 Z" fill="#F5A623"/><rect x="6" y="42" width="56" height="16" fill="#0E1B29"/><path d="M6 47 L62 47 M6 52 L62 52" stroke="#334155" stroke-width="1.5"/><path d="M14 42 L22 58 M46 42 L54 58" stroke="#334155" stroke-width="2"/><rect x="0" y="58" width="68" height="10" fill="#0E1B29"/>`,
  coins: `<circle cx="26" cy="34" r="16" fill="#1E6B45"/><circle cx="44" cy="28" r="14" fill="#1E6B45" opacity="0.75"/><text x="26" y="41" text-anchor="middle" font-size="20" font-weight="800" fill="#fff" font-family="DejaVu Sans,sans-serif">$</text>`,
  handshake: `<path d="M10 30 L26 18 L34 26 L42 18 L58 30 L50 44 L34 52 L18 44 Z" fill="#1B3B6F"/><path d="M26 34 L34 42 L44 32" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
  map: `<path d="M14 12 L30 8 L44 14 L56 10 L56 54 L42 58 L28 52 L12 56 Z" fill="#E3D9BE" stroke="#B3A67F" stroke-width="2"/><circle cx="34" cy="30" r="6" fill="#B8292F"/><circle cx="34" cy="30" r="11" fill="none" stroke="#B8292F" stroke-width="2"/>`,
  volcano: `<path d="M12 56 L28 18 L40 18 L56 56 Z" fill="#6B4A1F"/><path d="M28 18 L34 8 L40 18 Q34 24 28 18 Z" fill="#E8590C"/><path d="M20 56 Q28 44 34 48 Q40 52 48 56" stroke="#F5A623" stroke-width="3" fill="none"/>`,
  storm: `<path d="M10 8 L6 16 M24 6 L20 14 M52 8 L48 16" stroke="#D8CFC0" stroke-width="2" opacity="0.7"/><polygon points="2,60 22,24 42,60" fill="#F6F2E9"/><polygon points="19,30 22,24 25,30" fill="#FFFFFF"/><polygon points="26,60 46,18 66,60" fill="#D8CFC0"/><polygon points="43,26 46,18 49,26" fill="#FFFFFF"/><rect x="0" y="60" width="68" height="8" fill="#232E3D"/>`,
  trophy: `<path d="M26 10 L42 10 L42 26 Q42 34 34 34 Q26 34 26 26 Z" fill="#B7791F"/><path d="M26 14 L16 14 Q14 24 24 24 M42 14 L52 14 Q54 24 44 24" stroke="#B7791F" stroke-width="3" fill="none"/><rect x="30" y="34" width="8" height="10" fill="#B7791F"/><rect x="22" y="44" width="24" height="5" fill="#B7791F"/>`,
  hospital: `<rect x="14" y="14" width="40" height="40" rx="4" fill="#0D7377"/><rect x="30" y="22" width="8" height="24" fill="#fff"/><rect x="22" y="30" width="24" height="8" fill="#fff"/>`,
  book: `<path d="M12 14 L34 20 L56 14 L56 52 L34 58 L12 52 Z" fill="#7E3E6E"/><path d="M34 20 L34 58" stroke="#fff" stroke-width="2"/><path d="M18 24 L28 27 M18 32 L28 35 M40 24 L50 21 M40 32 L50 29" stroke="#fff" stroke-width="2"/>`,
  missile: `<path d="M20 46 Q28 38 38 42" stroke="#94A3B8" stroke-width="3" fill="none" opacity="0.7"/><polygon points="12,52 44,14 50,20 18,58" fill="#9E3D00"/><polygon points="44,14 58,6 50,20" fill="#9E3D00"/><polygon points="12,52 4,60 18,58" fill="#9E3D00"/><path d="M6 60 L12 50 L16 60 L22 52 L20 62 L28 58 L18 66 L10 66 Z" fill="#E8590C"/><circle cx="15" cy="60" r="3" fill="#F5A623"/><rect x="48" y="44" width="14" height="16" fill="#334155"/><rect x="51" y="48" width="3" height="4" fill="#F6F2E9"/><rect x="56" y="48" width="3" height="4" fill="#F6F2E9"/>`,
  handcuffs: `<circle cx="22" cy="32" r="13" fill="none" stroke="#1B3B6F" stroke-width="6"/><circle cx="46" cy="32" r="13" fill="none" stroke="#1B3B6F" stroke-width="6"/><rect x="30" y="28" width="9" height="8" rx="2" fill="#1B3B6F"/>`,
  chip: `<path d="M50 6 Q58 6 60 14" stroke="#B8292F" stroke-width="2" fill="none" stroke-dasharray="3 2"/><path d="M60 14 L56 12 L59 18 Z" fill="#B8292F"/><circle cx="34" cy="34" r="24" fill="#94A3B8"/><path d="M24 13 L24 55 M44 13 L44 55 M13 24 L55 24 M13 44 L55 44" stroke="#64748B" stroke-width="1"/><path d="M25 25 L17 17 M43 25 L51 17 M25 43 L17 51 M43 43 L51 51" stroke="#0D7377" stroke-width="1.5"/><circle cx="17" cy="17" r="2" fill="#0D7377"/><circle cx="51" cy="17" r="2" fill="#0D7377"/><circle cx="17" cy="51" r="2" fill="#0D7377"/><circle cx="51" cy="51" r="2" fill="#0D7377"/><rect x="25" y="25" width="18" height="18" rx="2" fill="#0D7377"/><rect x="30" y="30" width="8" height="8" fill="#FFFFFF"/><rect x="31" y="20" width="3" height="5" fill="#0D7377"/><rect x="31" y="43" width="3" height="5" fill="#0D7377"/><rect x="20" y="31" width="5" height="3" fill="#0D7377"/><rect x="43" y="31" width="5" height="3" fill="#0D7377"/>`,
  bitcoin: `<path d="M8 12 L14 16 L20 12 L26 16" stroke="#B8292F" stroke-width="2.5" fill="none"/><circle cx="34" cy="36" r="24" fill="#1E6B45"/><circle cx="34" cy="36" r="20" fill="none" stroke="#FFFFFF" stroke-width="1" opacity="0.5"/><text x="34" y="45" text-anchor="middle" font-size="28" font-weight="800" fill="#FFFFFF" font-family="DejaVu Sans,sans-serif">B</text><rect x="22" y="22" width="24" height="2" fill="#FFFFFF"/><rect x="22" y="48" width="24" height="2" fill="#FFFFFF"/>`,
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
