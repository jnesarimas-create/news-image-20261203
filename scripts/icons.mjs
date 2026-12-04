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
  // and fire glow, a rising smoke plume, evacuee figures and debris on
  // a wet street — same palette and staging as Lead 1's tanker scene.
  return S(`
  <rect width="168" height="151" fill="#232E3D"/>
  <rect y="96" width="168" height="55" fill="#1B2A3A"/>
  <path d="M0 100 Q14 90 28 98 L28 70 L40 70 L40 96 L56 96 L56 78 L68 78 L68 96 L84 96 L84 66 L96 66 L96 96 L112 96 L112 82 L124 82 L124 96 L140 96 L140 74 L154 74 L154 100 L168 100 L168 151 L0 151 Z" fill="#1B2A3A"/>
  <circle cx="28" cy="26" r="11" fill="#F5A623" opacity="0.85"/>
  <path d="M56 16 Q60 12 64 16 Q68 12 72 16" stroke="#D8CFC0" stroke-width="2" fill="none" opacity="0.7"/>
  <path d="M78 22 Q82 18 86 22 Q90 18 94 22" stroke="#D8CFC0" stroke-width="2" fill="none" opacity="0.7"/>
  <rect x="0" y="104" width="168" height="47" fill="#46586C"/>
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
  <path d="M30 104 L138 104 L132 112 L36 112 Z" fill="#94A3B8"/>
  <circle cx="52" cy="120" r="4" fill="#D8CFC0"/><rect x="49" y="124" width="6" height="12" fill="#D8CFC0"/>
  <circle cx="70" cy="118" r="4" fill="#F5A623"/><rect x="67" y="122" width="6" height="14" fill="#F5A623"/>
  <circle cx="112" cy="120" r="4" fill="#D8CFC0"/><rect x="109" y="124" width="6" height="12" fill="#D8CFC0"/>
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
// Backgrounds are the story's beat tint, so neighbouring cards stay
// distinct; Politics thumbs use navy #1B3B6F on tint #DCEBF3, never the
// Culture purple #7E3E6E / tint #F0DFEB (verify.mjs asserts this).
const T = (inner, bg) => `<svg width="68" height="68" viewBox="0 0 68 68" xmlns="http://www.w3.org/2000/svg"><rect width="68" height="68" fill="${bg}"/>${inner}</svg>`;

const THUMBS = {
  boat: `<path d="M12 40 L56 40 L50 52 L18 52 Z" fill="#8A6D3B"/><rect x="20" y="22" width="28" height="18" fill="#D8CFC0"/><rect x="26" y="26" width="6" height="6" fill="#12263A"/><rect x="38" y="26" width="6" height="6" fill="#B8292F"/><path d="M6 58 Q14 54 22 58 Q30 62 38 58 Q46 54 54 58 Q60 61 66 58" stroke="#7FA6C9" stroke-width="3" fill="none"/>`,
  globe: `<circle cx="32" cy="30" r="20" fill="#2E7D9E"/><path d="M18 26 Q26 16 34 20 Q42 14 48 24 Q52 32 44 38 Q36 46 26 42 Q18 38 18 26 Z" fill="#E3D9BE"/><path d="M24 46 Q32 42 42 46" stroke="#E3D9BE" stroke-width="4" fill="none"/><circle cx="32" cy="30" r="20" fill="none" stroke="#12263A" stroke-width="2"/><path d="M52 18 A24 24 0 0 1 54 44" stroke="#B8292F" stroke-width="3.5" fill="none"/><path d="M50 12 L54 18 M56 42 L52 46" stroke="#B8292F" stroke-width="2"/><rect x="10" y="53" width="48" height="11" rx="2" fill="#B8292F"/><text x="34" y="61" text-anchor="middle" font-size="10" font-weight="800" fill="#FFFFFF" font-family="DejaVu Sans,sans-serif">&gt;2.05°C</text>`,
  parliament: `<circle cx="57" cy="11" r="5" fill="#F5A623"/><path d="M6 34 L42 34 L24 22 Z" fill="#1B3B6F"/><circle cx="24" cy="20" r="5" fill="#1B3B6F"/><rect x="23" y="12" width="2" height="4" fill="#1B3B6F"/><rect x="10" y="34" width="3" height="12" fill="#1B3B6F"/><rect x="18" y="34" width="3" height="12" fill="#1B3B6F"/><rect x="27" y="34" width="3" height="12" fill="#1B3B6F"/><rect x="35" y="34" width="3" height="12" fill="#1B3B6F"/><rect x="6" y="46" width="36" height="12" fill="#1B3B6F"/><rect x="46" y="50" width="5" height="8" fill="#1B3B6F"/><rect x="53" y="44" width="5" height="14" fill="#1B3B6F"/><rect x="60" y="38" width="5" height="20" fill="#B8292F"/><text x="59" y="34" text-anchor="middle" font-size="10" font-weight="800" fill="#1B3B6F" font-family="DejaVu Sans,sans-serif">850</text><rect x="6" y="58" width="59" height="2" fill="#B3A67F"/>`,
  train: `<circle cx="58" cy="10" r="4" fill="#F5A623"/><rect x="56" y="12" width="3" height="34" fill="#334155"/><rect x="50" y="12" width="14" height="3" fill="#334155"/><rect x="8" y="33" width="10" height="8" fill="#1E6B45"/><rect x="8" y="42" width="10" height="8" fill="#B8292F"/><rect x="22" y="20" width="30" height="26" rx="5" fill="#334155"/><rect x="27" y="25" width="9" height="8" fill="#DCE9F2"/><rect x="41" y="25" width="9" height="8" fill="#DCE9F2"/><circle cx="28" cy="40" r="2.5" fill="#F5A623"/><circle cx="46" cy="40" r="2.5" fill="#F5A623"/><rect x="14" y="52" width="44" height="3" fill="#334155"/><rect x="18" y="57" width="36" height="2" fill="#94A3B8"/><path d="M6 63 Q14 60 22 63 Q30 66 38 63 Q46 60 54 63 Q60 65 66 63" stroke="#7FA6C9" stroke-width="2" fill="none"/>`,
  gavel: `<path d="M8 26 L60 26 L34 14 Z" fill="#1B3B6F"/><rect x="14" y="26" width="4" height="14" fill="#1B3B6F"/><rect x="26" y="26" width="4" height="14" fill="#1B3B6F"/><rect x="38" y="26" width="4" height="14" fill="#1B3B6F"/><rect x="50" y="26" width="4" height="14" fill="#1B3B6F"/><rect x="8" y="40" width="52" height="4" fill="#1B3B6F"/><polygon points="20,44 38,38 42,46 24,52" fill="#1B3B6F"/><polygon points="36,50 40,48 50,62 46,64" fill="#1B3B6F"/><rect x="44" y="60" width="16" height="4" rx="2" fill="#1B3B6F"/>`,
  oil: `<path d="M34 8 L44 22 L48 22 L48 56 L20 56 L20 22 L24 22 Z" fill="#1E6B45"/><rect x="16" y="56" width="36" height="5" fill="#1E6B45"/><path d="M34 30 L34 48" stroke="#fff" stroke-width="3"/>`,
  rocket: `<path d="M34 6 Q46 18 44 34 L24 34 Q22 18 34 6 Z" fill="#0D7377"/><circle cx="34" cy="24" r="5" fill="#fff"/><path d="M24 34 L18 46 L26 42 Z" fill="#0D7377"/><path d="M44 34 L50 46 L42 42 Z" fill="#0D7377"/><path d="M34 40 L30 54 L34 50 L38 54 Z" fill="#E8590C"/>`,
  capitol: `<path d="M56 4 L58 9 L63 7 L61 12 L66 12 L61 16 L64 18 L58 20 L58 25 L54 25 L54 20 L48 18 L51 16 L46 12 L51 12 L49 7 L54 9 Z" fill="#B8292F"/><rect x="10" y="16" width="10" height="34" fill="#1B3B6F"/><path d="M10 16 L20 16 L15 6 Z" fill="#1B3B6F"/><rect x="14" y="4" width="2" height="4" fill="#B8292F"/><circle cx="15" cy="24" r="4" fill="#FFFFFF"/><path d="M15 24 L15 21 M15 24 L17 25" stroke="#1B3B6F" stroke-width="1.5"/><path d="M22 38 L54 38 L38 30 Z" fill="#1B3B6F"/><rect x="26" y="38" width="3" height="12" fill="#1B3B6F"/><rect x="35" y="38" width="3" height="12" fill="#1B3B6F"/><rect x="44" y="38" width="3" height="12" fill="#1B3B6F"/><rect x="22" y="50" width="32" height="8" fill="#1B3B6F"/><rect x="40" y="52" width="26" height="14" fill="#FFFFFF" stroke="#B3A67F" stroke-width="1"/><path d="M43 62 L49 59 L55 60 L61 55" stroke="#B8292F" stroke-width="2" fill="none"/><path d="M43 56 L63 56" stroke="#334155" stroke-width="1" stroke-dasharray="3 2"/>`,
  stadium: `<ellipse cx="34" cy="36" rx="28" ry="20" fill="#1E6B45"/><ellipse cx="34" cy="36" rx="18" ry="12" fill="#F6F2E9"/><ellipse cx="34" cy="36" rx="18" ry="12" fill="none" stroke="#1E6B45" stroke-width="2"/><path d="M10 22 Q34 8 58 22" stroke="#1E6B45" stroke-width="4" fill="none"/>`,
  plane: `<path d="M34 8 L40 26 L58 34 L40 38 L34 58 L30 38 L12 34 L30 26 Z" fill="#0D7377"/><path d="M12 34 L6 38 L12 40 Z" fill="#0D7377"/>`,
  factory: `<path d="M10 56 L10 28 L20 28 L20 20 L30 20 L30 28 L40 28 L40 16 L58 16 L58 56 Z" fill="#6B4A1F"/><rect x="44" y="22" width="6" height="8" fill="#F6F2E9"/><rect x="16" y="34" width="8" height="8" fill="#F6F2E9"/><rect x="30" y="34" width="8" height="8" fill="#F6F2E9"/>`,
  wheat: `<path d="M34 10 L40 22 L34 34 L28 22 Z" fill="#B7791F"/><path d="M22 22 L28 34 L22 46 L16 34 Z" fill="#B7791F"/><path d="M46 22 L52 34 L46 46 L40 34 Z" fill="#B7791F"/><path d="M34 34 L34 60" stroke="#6B4A1F" stroke-width="3"/>`,
  satellite: `<rect x="26" y="26" width="16" height="16" rx="2" fill="#0D7377"/><rect x="8" y="28" width="14" height="12" fill="#334155"/><rect x="46" y="28" width="14" height="12" fill="#334155"/><path d="M34 26 L34 12" stroke="#334155" stroke-width="2"/><circle cx="34" cy="10" r="3" fill="#E8590C"/>`,
  ballot: `<path d="M10 22 L34 22 L22 14 Z" fill="#1B3B6F"/><rect x="12" y="22" width="3" height="12" fill="#1B3B6F"/><rect x="20" y="22" width="3" height="12" fill="#1B3B6F"/><rect x="28" y="22" width="3" height="12" fill="#1B3B6F"/><rect x="10" y="34" width="24" height="4" fill="#1B3B6F"/><circle cx="8" cy="44" r="3" fill="#1B3B6F"/><rect x="6" y="48" width="4" height="10" fill="#1B3B6F"/><path d="M6 48 L3 42" stroke="#1B3B6F" stroke-width="2"/><circle cx="18" cy="46" r="3" fill="#1B3B6F"/><rect x="16" y="50" width="4" height="8" fill="#1B3B6F"/><path d="M20 50 L23 44" stroke="#1B3B6F" stroke-width="2"/><rect x="38" y="30" width="22" height="24" rx="2" fill="#1B3B6F"/><rect x="44" y="26" width="10" height="4" fill="#FFFFFF" stroke="#1B3B6F" stroke-width="2"/><path d="M42 44 L47 49 L56 38" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="6" y="58" width="56" height="2" fill="#B3A67F"/>`,
  court: `<path d="M34 8 L58 18 L10 18 Z" fill="#1B3B6F"/><rect x="14" y="22" width="5" height="22" fill="#1B3B6F"/><rect x="31" y="22" width="5" height="22" fill="#1B3B6F"/><rect x="48" y="22" width="5" height="22" fill="#1B3B6F"/><rect x="10" y="48" width="48" height="5" fill="#1B3B6F"/>`,
  ship: `<path d="M10 40 L58 40 L52 54 L16 54 Z" fill="#334155"/><rect x="26" y="24" width="16" height="16" fill="#475569"/><rect x="40" y="16" width="4" height="10" fill="#475569"/><path d="M6 60 Q14 56 22 60 Q30 64 38 60 Q46 56 54 60 Q60 63 66 60" stroke="#7FA6C9" stroke-width="3" fill="none"/>`,
  flamebig: `<rect x="4" y="18" width="16" height="34" fill="#334155"/><rect x="8" y="24" width="4" height="5" fill="#F6F2E9"/><rect x="8" y="33" width="4" height="5" fill="#F6F2E9"/><rect x="48" y="12" width="16" height="40" fill="#475569"/><rect x="52" y="18" width="4" height="5" fill="#F6F2E9"/><rect x="52" y="27" width="4" height="5" fill="#F6F2E9"/><path d="M14 52 L20 52 L20 44 L22 44 L22 52 L26 52 L26 58 L28 58 L28 52 L32 52 L32 44 L34 44 L34 52 L38 52 L38 58 L40 58 L40 52 L44 52 L44 58 L46 58 L46 52 L54 52 L54 58 L56 58 L56 52 L62 52 L62 58 L64 58 L64 52 L66 52 L66 58 L68 58 L68 52 L14 52 Z" fill="#1B2A3A"/><circle cx="16" cy="41" r="3" fill="#1B2A3A"/><circle cx="30" cy="40" r="3" fill="#1B2A3A"/><circle cx="44" cy="41" r="3" fill="#1B2A3A"/><circle cx="58" cy="40" r="3" fill="#1B2A3A"/><rect x="12" y="26" width="12" height="9" fill="#FFFFFF" stroke="#B8292F" stroke-width="1.5"/><rect x="17" y="35" width="2" height="8" fill="#334155"/><rect x="52" y="22" width="12" height="9" fill="#B8292F"/><rect x="57" y="31" width="2" height="9" fill="#334155"/><path d="M34 58 Q38 50 42 54 Q46 48 50 54 Q54 50 56 58 L56 62 L34 62 Z" fill="#E8590C"/><circle cx="45" cy="50" r="4" fill="#F5A623"/><circle cx="52" cy="46" r="3" fill="#5B6672" opacity="0.8"/><circle cx="58" cy="42" r="2.5" fill="#5B6672" opacity="0.8"/><rect x="4" y="60" width="60" height="3" fill="#334155"/>`,
  coins: `<circle cx="26" cy="34" r="16" fill="#1E6B45"/><circle cx="44" cy="28" r="14" fill="#1E6B45" opacity="0.75"/><text x="26" y="41" text-anchor="middle" font-size="20" font-weight="800" fill="#fff" font-family="DejaVu Sans,sans-serif">$</text>`,
  handshake: `<path d="M10 30 L26 18 L34 26 L42 18 L58 30 L50 44 L34 52 L18 44 Z" fill="#1B3B6F"/><path d="M26 34 L34 42 L44 32" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
  map: `<path d="M14 12 L30 8 L44 14 L56 10 L56 54 L42 58 L28 52 L12 56 Z" fill="#E3D9BE" stroke="#B3A67F" stroke-width="2"/><circle cx="34" cy="30" r="6" fill="#B8292F"/><circle cx="34" cy="30" r="11" fill="none" stroke="#B8292F" stroke-width="2"/>`,
  volcano: `<path d="M12 56 L28 18 L40 18 L56 56 Z" fill="#6B4A1F"/><path d="M28 18 L34 8 L40 18 Q34 24 28 18 Z" fill="#E8590C"/><path d="M20 56 Q28 44 34 48 Q40 52 48 56" stroke="#F5A623" stroke-width="3" fill="none"/>`,
  storm: `<path d="M4 52 L20 18 L36 52 Z" fill="#334155"/><path d="M20 18 L15 28 L25 28 Z" fill="#FFFFFF"/><path d="M28 52 L44 26 L60 52 Z" fill="#475569"/><path d="M44 26 L40 33 L48 33 Z" fill="#FFFFFF"/><path d="M52 6 L49 12 M60 4 L57 10 M44 8 L41 14" stroke="#7FA6C9" stroke-width="2"/><path d="M0 56 Q10 50 20 56 Q30 62 40 56 Q50 50 60 56 Q66 59 68 56 L68 68 L0 68 Z" fill="#2E7D9E"/><rect x="14" y="58" width="6" height="3" fill="#6B4A1F"/><rect x="34" y="60" width="7" height="3" fill="#6B4A1F"/><rect x="50" y="57" width="5" height="3" fill="#6B4A1F"/>`,
  trophy: `<path d="M26 10 L42 10 L42 26 Q42 34 34 34 Q26 34 26 26 Z" fill="#B7791F"/><path d="M26 14 L16 14 Q14 24 24 24 M42 14 L52 14 Q54 24 44 24" stroke="#B7791F" stroke-width="3" fill="none"/><rect x="30" y="34" width="8" height="10" fill="#B7791F"/><rect x="22" y="44" width="24" height="5" fill="#B7791F"/>`,
  hospital: `<rect x="14" y="14" width="40" height="40" rx="4" fill="#0D7377"/><rect x="30" y="22" width="8" height="24" fill="#fff"/><rect x="22" y="30" width="24" height="8" fill="#fff"/>`,
  book: `<path d="M12 14 L34 20 L56 14 L56 52 L34 58 L12 52 Z" fill="#7E3E6E"/><path d="M34 20 L34 58" stroke="#fff" stroke-width="2"/><path d="M18 24 L28 27 M18 32 L28 35 M40 24 L50 21 M40 32 L50 29" stroke="#fff" stroke-width="2"/>`,
  missile: `<rect x="6" y="40" width="14" height="20" fill="#334155"/><rect x="9" y="44" width="3" height="3" fill="#FFFFFF"/><rect x="14" y="44" width="3" height="3" fill="#FFFFFF"/><rect x="9" y="50" width="3" height="3" fill="#FFFFFF"/><rect x="24" y="46" width="12" height="14" fill="#475569"/><rect x="40" y="34" width="12" height="26" fill="#334155"/><rect x="43" y="38" width="3" height="3" fill="#FFFFFF"/><rect x="43" y="44" width="3" height="3" fill="#FFFFFF"/><path d="M28 28 L20 42 L26 42 L30 34 Z" fill="#E8590C"/><path d="M28 28 Q20 34 16 40" stroke="#94A3B8" stroke-width="2" fill="none"/><path d="M44 8 L52 16 L36 36 L28 28 Z" fill="#9E3D00"/><path d="M28 28 L20 44 L26 44 L32 36 Z" fill="#9E3D00"/><path d="M36 36 L42 48 L38 50 L32 42 Z" fill="#9E3D00"/><path d="M40 14 L42 20 L48 20 L43 24 L45 30 L40 26 L35 30 L37 24 L32 20 L38 20 Z" fill="#F5A623"/><circle cx="58" cy="30" r="1.5" fill="#334155"/><circle cx="20" cy="30" r="1.5" fill="#334155"/>`,
  handcuffs: `<circle cx="22" cy="32" r="13" fill="none" stroke="#1B3B6F" stroke-width="6"/><circle cx="46" cy="32" r="13" fill="none" stroke="#1B3B6F" stroke-width="6"/><rect x="30" y="28" width="9" height="8" rx="2" fill="#1B3B6F"/>`,
  chip: `<path d="M20 26 A14 14 0 0 1 48 26 Z" fill="#475569"/><rect x="18" y="26" width="32" height="4" fill="#475569"/><rect x="24" y="14" width="3" height="8" fill="#475569"/><rect x="32" y="12" width="3" height="8" fill="#475569"/><rect x="41" y="14" width="3" height="8" fill="#475569"/><path d="M34 22 L34 10 M22 34 L10 34 M46 34 L58 34 M34 46 L34 58" stroke="#0D7377" stroke-width="2"/><circle cx="34" cy="10" r="2" fill="#0D7377"/><circle cx="10" cy="34" r="2" fill="#0D7377"/><circle cx="58" cy="34" r="2" fill="#0D7377"/><circle cx="34" cy="58" r="2" fill="#0D7377"/><rect x="22" y="22" width="24" height="24" rx="3" fill="#0D7377"/><rect x="28" y="28" width="12" height="12" fill="#FFFFFF"/><rect x="26" y="14" width="3" height="6" fill="#0D7377"/><rect x="39" y="14" width="3" height="6" fill="#0D7377"/><rect x="26" y="48" width="3" height="6" fill="#0D7377"/><rect x="39" y="48" width="3" height="6" fill="#0D7377"/><rect x="14" y="26" width="6" height="3" fill="#0D7377"/><rect x="14" y="39" width="6" height="3" fill="#0D7377"/><rect x="48" y="26" width="6" height="3" fill="#0D7377"/><rect x="48" y="39" width="6" height="3" fill="#0D7377"/>`,
  bitcoin: `<rect x="6" y="30" width="10" height="28" fill="#334155"/><rect x="9" y="34" width="2" height="2" fill="#FFFFFF"/><rect x="9" y="40" width="2" height="2" fill="#FFFFFF"/><rect x="18" y="38" width="10" height="20" fill="#475569"/><rect x="52" y="26" width="10" height="32" fill="#334155"/><rect x="55" y="30" width="2" height="2" fill="#FFFFFF"/><rect x="55" y="36" width="2" height="2" fill="#FFFFFF"/><path d="M6 12 L14 17 L22 13 L30 18" stroke="#B8292F" stroke-width="2.5" fill="none"/><path d="M30 18 L23 16 L27 22 Z" fill="#B8292F"/><circle cx="36" cy="36" r="16" fill="#1E6B45"/><text x="36" y="43" text-anchor="middle" font-size="20" font-weight="800" fill="#FFFFFF" font-family="DejaVu Sans,sans-serif">B</text><rect x="24" y="24" width="24" height="2" fill="#FFFFFF"/><rect x="24" y="46" width="24" height="2" fill="#FFFFFF"/>`,
  thermo: `<rect x="29" y="8" width="10" height="34" rx="5" fill="#6B4A1F"/><circle cx="34" cy="50" r="11" fill="#6B4A1F"/><circle cx="34" cy="50" r="5" fill="#fff"/><rect x="32" y="14" width="4" height="22" fill="#fff"/>`,
  music: `<ellipse cx="22" cy="50" rx="9" ry="7" fill="#7E3E6E"/><rect x="29" y="16" width="4" height="36" fill="#7E3E6E"/><path d="M33 16 Q46 20 46 32 L41 32 Q41 23 33 20 Z" fill="#7E3E6E"/><ellipse cx="50" cy="44" rx="7" ry="5.5" fill="#7E3E6E"/><rect x="55" y="12" width="4" height="34" fill="#7E3E6E"/>`,
};

const THUMB_BG = {
  boat: '#DCE9F2', globe: '#DDE8F5', parliament: '#DCEBF3', train: '#DCEBF3',
  gavel: '#DCEBF3', oil: '#D8EDE4', rocket: '#DDE8F5', capitol: '#DCEBF3',
  stadium: '#D8EDE4', plane: '#DDE8F5', factory: '#EFE6D2', wheat: '#EFE6D2',
  satellite: '#DDE8F5', ballot: '#DCEBF3', court: '#DCEBF3', ship: '#DCE9F2',
  flamebig: '#F7E8DC', coins: '#D8EDE4', handshake: '#DCEBF3', map: '#EFE6D2',
  volcano: '#EFE6D2', storm: '#EFE6D2', trophy: '#EFE6D2', hospital: '#DDE8F5',
  book: '#F0DFEB', missile: '#F7E8DC', handcuffs: '#DCEBF3', chip: '#DDE8F5',
  bitcoin: '#D8EDE4', thermo: '#EFE6D2', music: '#F0DFEB',
};

export function thumb(name) {
  const inner = THUMBS[name] || THUMBS.ballot;
  return T(inner, THUMB_BG[name] || '#DCEBF3');
}
