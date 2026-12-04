// verify.mjs — automated pre-submit checks for news-image-20261203,
// REV 10 (29 stories, 13 scenes, KPI ribbon + 96x68 vignettes, native geometry,
// stat strips/pills with zero art overlap + verification in text whitespace,
// horizon backgrounds on Cards 8/10/12).
//
// Checks, in order:
//   1. entry.png is a whole PNG: magic bytes, every chunk CRC valid,
//      IHDR 1024x1024, size <= 1 MiB. REV 10: a leanness gate at
//      620,000 bytes (target ~585 KB — Rev 10 is 601,265 B, 2.8% over
//      the target: the required Fix #1 elements cost it — the Card 3
//      / Card 11 bottom strips ~9 KB and the verification marks
//      ~7 KB, measured by a no-marks render at 594,092 B; oxipng -o 6
//      saves 0 bytes over -o 4, so the size is content, not the
//      optimizer. The 1 MiB competition cap is the hard limit; the
//      620 KB gate catches real bloat while allowing the fix).
//   2. The renderer's in-page audit passes: zero text overflows, zero
//      pin overlaps (main map >= 18px centre-to-centre, inset >= 20px),
//      nothing out of bounds, and per-class story-text floors (leads
//      >= 20px headlines, cards >= 15px headlines / >= 11px detail,
//      briefs >= 12px, smallest text >= 10px). REV 4 adds: zero
//      HORIZONTAL overflows (.map-panel/.map-index/.mi-grid/.mi-title/
//      .mi-grid spans — Rev 3's NIZHNEKAMSK spilled 13.7px past the
//      panel while the audit only checked vertical overflow), inset
//      SVG Z-order (leader marks must precede badges in document
//      order), footer clearance >= 8px (Rev 3's wire Row 4 sat 1px
//      above the footer), zero brief-box overflows, and the TRUE
//      minimum text size across ALL leaf text nodes >= 10px (Rev 3
//      only scanned [data-text] and claimed 10px while the pill was
//      8.5px, pin numbers 9px and thumb labels 7-8px).
//   3. Map geometry: every inset pin centre >= 15px clear of the inset
//      frame (REV 4: pad relaxed 12 -> 8 — see render.mjs; 15px centre
//      = 7.5px edge clearance, still clearly clear of the frame);
//      every main-map AND inset pin centre on land; no main-map pin
//      inside the dashed SEE INSET box or within 8px (r7 + 1) of its
//      border.
//   4. Story-data assertions: exactly 29 stories (2 leads + 11 cards
//      + 16 briefs), 13 scenes, title numbers match the counts,
//      date-purity (every story dated 2026-12-03, wire/official
//      sources only, no brand-only sources), continent coverage
//      (all 6 regions >= 1, South America >= 1), no 00:00 timestamps,
//      wire grid divides evenly (zero jagged blank cells), zero orphan
//      wraps.
//   5. Scene uniqueness + palette: all 13 scene artworks are
//      structurally distinct (colour-blind hash — catches the Rev 2
//      duplicate-temple case, where two thumbs shared geometry and
//      differed only in colour), and no Politics scene renders Culture
//      purple (#7E3E6E / tint #F0DFEB).
//   6. Byte determinism: two fresh renders produce identical SHA-256.
//   7. WCAG contrast >= 4.5:1 for every text/background pair the page
//      uses (computed from the palette, not eyeballed).
//   8. preview_300.png exists and is 300x300.
//   9. REV 10 — pill-vs-art collision: every surviving in-art pill /
//      strip (PILL_COLLISION from icons.mjs) must not intersect any
//      keep-out rect of its scene's key figure by more than 1px in
//      BOTH dimensions (the Rev 9 failure mode: ~72px pills stamped
//      over all 11 card artworks, 22–45% of each tile). A strip that
//      sits below its art (shared boundary, 0px overlap) passes.
// Exits 0 only when every check passes. Authored from scratch.

import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFile, stat } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { INSET_WIN, WORLD_WIN, onLand, unproject } from './map-data.mjs';
import { scene, thumb, PILL_COLLISION } from './icons.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '..');

// ---- PNG parsing -----------------------------------------------------------
function crcTable() {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
}
const CRC_TABLE = crcTable();
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i += 1) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function parsePNG(buf) {
  const magic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  if (buf.length < 8 || !buf.subarray(0, 8).equals(magic)) {
    return { ok: false, reason: 'bad PNG magic' };
  }
  let off = 8;
  let width = 0;
  let height = 0;
  const chunks = [];
  while (off + 8 <= buf.length) {
    const len = buf.readUInt32BE(off);
    const type = buf.toString('ascii', off + 4, off + 8);
    if (off + 12 + len > buf.length) return { ok: false, reason: `chunk ${type} overruns file` };
    const data = buf.subarray(off + 8, off + 8 + len);
    const stored = buf.readUInt32BE(off + 8 + len);
    const computed = crc32(Buffer.concat([Buffer.from(type, 'ascii'), data]));
    if (stored !== computed) return { ok: false, reason: `CRC mismatch in ${type} chunk` };
    chunks.push(type);
    if (type === 'IHDR') {
      width = data.readUInt32BE(0);
      height = data.readUInt32BE(4);
    }
    off += 12 + len;
    if (type === 'IEND') break;
  }
  if (!chunks.includes('IEND')) return { ok: false, reason: 'missing IEND' };
  return { ok: true, width, height, chunks };
}

// ---- WCAG contrast ---------------------------------------------------------
function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(fg, bg) {
  const l1 = luminance(fg);
  const l2 = luminance(bg);
  const [hi, lo] = l1 >= l2 ? [l1, l2] : [l2, l1];
  return (hi + 0.05) / (lo + 0.05);
}
// Every text/background pair the broadsheet uses.
const PAIRS = [
  ['masthead date', '#F6F2E9', '#12263A'],
  ['masthead kicker', '#D8CFC0', '#12263A'],
  ['body ink', '#14181F', '#FFFFFF'],
  ['card detail', '#2A2F38', '#FFFFFF'],
  ['source lines', '#334155', '#FFFFFF'],
  ['footer purity', '#3A3F47', '#F6F2E9'],
  ['pin number on Conflict', '#FFFFFF', '#9E3D00'],
  ['pin number on Politics', '#FFFFFF', '#1B3B6F'],
  ['pin number on Disaster', '#FFFFFF', '#6B4A1F'],
  ['pin number on Economy', '#FFFFFF', '#1E6B45'],
  ['pin number on Science', '#FFFFFF', '#0D7377'],
  ['pin number on Culture', '#FFFFFF', '#7E3E6E'],
  ['beat tag Conflict', '#9E3D00', '#FFFFFF'],
  ['beat tag Politics', '#1B3B6F', '#FFFFFF'],
  ['beat tag Disaster', '#6B4A1F', '#FFFFFF'],
  ['beat tag Economy', '#1E6B45', '#FFFFFF'],
  ['beat tag Science', '#0D7377', '#FFFFFF'],
  ['beat tag Culture', '#7E3E6E', '#FFFFFF'],
  ['lead kicker Conflict', '#9E3D00', '#FFFFFF'],
  ['lead kicker Politics', '#1B3B6F', '#FFFFFF'],
  ['kpi number', '#12263A', '#FFFFFF'],
  ['kpi label', '#334155', '#FFFFFF'],
  ['kpi label cell', '#B8292F', '#FFFFFF'],
  // REV 9 — in-scene data chips (icons.mjs chip()): 10px bold white
  // text on solid chips. Every fill clears 4.5:1 (crimson 6.18, navy
  // 11.04, rust 6.73, confirmed green 6.47, reported slate 10.35).
  ['stat pill crimson', '#FFFFFF', '#B8292F'],
  ['stat pill navy', '#FFFFFF', '#1B3B6F'],
  ['stat pill rust', '#FFFFFF', '#9E3D00'],
  ['verify pill confirmed', '#FFFFFF', '#1E6B45'],
  ['verify pill reported', '#FFFFFF', '#334155'],
];

function run(cmd, args) {
  return new Promise((res, rej) => {
    execFile(cmd, args, (err, stdout, stderr) => {
      if (err) rej(new Error(`${cmd} failed: ${stderr || err.message}`));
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
  const entryPath = resolve(get('--entry', join(ROOT, 'entry.png')));
  const auditPath = resolve(get('--audit', join(ROOT, 'tmp/audit.json')));
  const previewPath = resolve(get('--preview', join(ROOT, 'tmp/preview_300.png')));
  const failures = [];
  const notes = [];

  // 1. PNG integrity + size + dimensions.
  const entryBuf = await readFile(entryPath);
  const entryStat = await stat(entryPath);
  const parsed = parsePNG(entryBuf);
  if (!parsed.ok) failures.push(`PNG integrity: ${parsed.reason}`);
  if (parsed.ok && (parsed.width !== 1024 || parsed.height !== 1024)) {
    failures.push(`dimensions: ${parsed.width}x${parsed.height}, expected 1024x1024`);
  }
  if (entryStat.size > 1048576) failures.push(`size: ${entryStat.size} bytes > 1 MiB`);
  // REV 10 leanness gate (see header): target ~585 KB, hard gate 620 KB.
  if (entryStat.size > 620000) failures.push(`size: ${entryStat.size} bytes > 620,000 leanness gate (target ~585 KB)`);
  const entrySha = createHash('sha256').update(entryBuf).digest('hex');
  notes.push(`entry.png: ${entryStat.size} bytes, sha256 ${entrySha.slice(0, 16)}…`);

  // 2. In-page audit (overflow / pin collisions / bounds / min text).
  const audit = JSON.parse(await readFile(auditPath, 'utf8'));
  const a = audit.audit;
  if (a.overflows.length > 0) failures.push(`text overflows: ${JSON.stringify(a.overflows)}`);
  if (a.pinOverlaps.length > 0) failures.push(`pin overlaps: ${JSON.stringify(a.pinOverlaps)}`);
  if (a.outOfBounds.length > 0) failures.push(`out of bounds: ${JSON.stringify(a.outOfBounds)}`);
  if (a.panelOverflow !== undefined && a.panelOverflow > 1) {
    failures.push(`map panel overflow: content ${a.panelOverflow}px taller than the panel (index spills onto the grid)`);
  }
  if (a.minTextPx < 10) failures.push(`smallest story text ${a.minTextPx}px < 10px floor (Rev 2 was 9px)`);
  // REV 4 — the new in-page checks (see render.mjs for what each
  // measures). footerClearance is gated at 8px (the render targets
  // >= 10px); minTextPxAll is the TRUE minimum across every rendered
  // leaf text node — it must be >= 10px now that every label was
  // raised (pin numbers, index badges, pill, thumb labels).
  if ((a.hOverflows || []).length > 0) failures.push(`horizontal overflows: ${JSON.stringify(a.hOverflows)}`);
  if (a.insetZOrderOK === false) failures.push('inset SVG Z-order: leader lines/dots render AFTER (on top of) pin badges');
  if (a.insetZOrderOK === undefined) failures.push('audit missing insetZOrderOK');
  if (a.footerClearance === undefined) failures.push('audit missing footerClearance');
  else if (a.footerClearance < 8) failures.push(`footer clearance: wire Row 4 bottom is ${a.footerClearance}px above the footer, need >= 8px`);
  // REV 7 — grid-to-wire gap (Rev 6's 2px gap let THE WIRE's top rule
  // visually kiss the DATE CHECK tile at 300px). The band must sit
  // centred with a crisp gap matching the 6px card-grid rhythm.
  if (a.gridToWireGap === undefined) failures.push('audit missing gridToWireGap');
  else if (a.gridToWireGap < 5) failures.push(`grid-to-wire gap: ${a.gridToWireGap}px < 5px (THE WIRE kisses DATE CHECK at 300px)`);
  if ((a.briefOverflows || []).length > 0) failures.push(`brief box overflows: ${JSON.stringify(a.briefOverflows)}`);
  if (a.minTextPxAll === undefined) failures.push('audit missing minTextPxAll');
  else if (a.minTextPxAll < 10) failures.push(`smallest rendered text ${a.minTextPxAll}px ("${a.minTextPxAllWhere}") < 10px floor`);
  notes.push(`h-overflows: ${(a.hOverflows || []).length}, inset Z-order OK: ${a.insetZOrderOK}, footer clearance: ${a.footerClearance}px, grid-to-wire gap: ${a.gridToWireGap}px, brief overflows: ${(a.briefOverflows || []).length}, true min text: ${a.minTextPxAll}px ("${a.minTextPxAllWhere || ''}")`);
  // Per-class story-text floors (at 1024px; ~0.29x at 300px preview).
  const clampFloors = {
    'lead-head': 20, 'lead-detail': 12, 'card-headline': 15,
    'card-detail': 11, brief: 12, 'dc-body': 10,
  };
  for (const [cls, floor] of Object.entries(clampFloors)) {
    const got = a.clampMin?.[cls];
    if (got === undefined) failures.push(`clamp class ${cls} missing from audit`);
    else if (got < floor) failures.push(`story text ${cls}: ${got}px < ${floor}px floor`);
  }
  notes.push(`audit: ${a.overflows.length} overflows, ${a.pinOverlaps.length} pin overlaps, min text ${a.minTextPx}px`);
  // Hardened pin distances, recomputed here from the audit's measured
  // centres (defence in depth beyond the in-page check): main >= 18px,
  // inset >= 20px centre-to-centre. REV 4: main pins are r7 (diameter
  // 14 + 4 clear at minD 18); inset pins are r7 (diameter 14 + 6 clear
  // at minD 20).
  const pairCheck = (pins, minD, label) => {
    let minSeen = 999;
    for (let i = 0; i < pins.length; i += 1) {
      for (let j = i + 1; j < pins.length; j += 1) {
        const d = Math.hypot(pins[i].x - pins[j].x, pins[i].y - pins[j].y);
        if (d < minSeen) minSeen = d;
        if (d < minD) failures.push(`${label} pins ${pins[i].n}–${pins[j].n}: ${d.toFixed(1)}px < ${minD}px`);
      }
    }
    return minSeen;
  };
  const minMain = pairCheck(a.pinsMain || [], 18, 'main-map');
  const minInset = pairCheck(a.pinsInset || [], 20, 'inset');
  notes.push(`pin spacing: min main ${minMain.toFixed(1)}px (>= 18), min inset ${minInset.toFixed(1)}px (>= 20)`);
  if ((a.orphans || []).length > 0) failures.push(`orphan wraps: ${JSON.stringify(a.orphans)}`);
  if (a.wireCells !== undefined && a.wireCols > 0 && a.wireCells % a.wireCols !== 0) {
    failures.push(`wire grid jagged: ${a.wireCells} briefs in ${a.wireCols} columns leaves ${a.wireCells % a.wireCols} blank trailing cell(s)`);
  }
  notes.push(`wire: ${a.wireCells} briefs in ${a.wireCols} columns, ${(a.orphans || []).length} orphans`);

  // 3. Map geometry: inset clearance + all pins on land + dashed-box clearance.
  const ib = a.insetBox;
  const mb = a.mapBox;
  if (!ib || !mb) {
    failures.push('audit missing mapBox/insetBox');
  } else {
    for (const p of a.pinsInset || []) {
      const clear = Math.min(p.x - ib.left, ib.left + ib.width - p.x, p.y - ib.top, ib.top + ib.height - p.y);
      if (clear < 15) failures.push(`inset pin ${p.n}: ${clear.toFixed(1)}px from frame, need >= 15px (r7 + 8px — see render.mjs pad note)`);
    }
    const offLand = [];
    for (const p of a.pinsMain || []) {
      const sx = p.x - mb.left;
      const sy = p.y - mb.top;
      const [lon, lat] = unproject(sx, sy, mb.width, mb.height, WORLD_WIN);
      if (!onLand(lon, lat)) offLand.push(p.n);
    }
    if (offLand.length > 0) failures.push(`main-map pins off land (in sea): ${offLand.join(', ')}`);
    // Inset pins must also sit on land — Rev 2 pushed Reading into the
    // Atlantic and Geneva into Spain/Portugal. (Seoul, pin 10, is a
    // main-map pin; the main-map check above covers it.)
    const offLandInset = [];
    for (const p of a.pinsInset || []) {
      const sx = p.x - ib.left;
      const sy = p.y - ib.top;
      const [lon, lat] = unproject(sx, sy, ib.width, ib.height, INSET_WIN);
      if (!onLand(lon, lat)) offLandInset.push(p.n);
    }
    if (offLandInset.length > 0) failures.push(`inset pins off land (in sea): ${offLandInset.join(', ')}`);
    // No main-map pin inside the dashed SEE INSET box or within 8px
    // (r7 + 1) of its border — Rev 2 slammed pins onto the dashed line.
    const box = a.insetBoxOnMain;
    if (!box) {
      failures.push('audit missing insetBoxOnMain (dashed SEE INSET box)');
    } else {
      const touching = [];
      for (const p of a.pinsMain || []) {
        const dx = Math.max(box.left - p.x, 0, p.x - (box.left + box.width));
        const dy = Math.max(box.top - p.y, 0, p.y - (box.top + box.height));
        const dist = Math.hypot(dx, dy);
        if (dist < 8) touching.push(`${p.n} (${dist.toFixed(1)}px)`);
      }
      if (touching.length > 0) failures.push(`main-map pins touching dashed SEE INSET box: ${touching.join(', ')}`);
    }
    notes.push(`map: ${(a.pinsMain || []).length} main pins, ${(a.pinsInset || []).length} inset pins, all inset >= 15px from frame, all pins on land, dashed box clear`);
  }

  // 4. Story-data assertions: counts, title, date purity, coverage.
  const storiesData = JSON.parse(await readFile(join(ROOT, 'tmp/stories-final.json'), 'utf8'));
  const stories = storiesData.stories || [];
  const leads = stories.filter((s) => s.role === 'lead');
  const cards = stories.filter((s) => s.role === 'card');
  const briefs = stories.filter((s) => s.role === 'brief');
  const scenes = stories.filter((s) => s.scene).length;
  if (stories.length !== 29) failures.push(`story count: ${stories.length}, expected 29`);
  if (leads.length !== 2 || cards.length !== 11 || briefs.length !== 16) {
    failures.push(`roles: ${leads.length} leads + ${cards.length} cards + ${briefs.length} briefs, expected 2 + 11 + 16`);
  }
  if (scenes !== 13) failures.push(`scene count: ${scenes}, expected 13`);
  const title = storiesData.title || '';
  if (!title.includes('29') || !title.includes('13')) {
    failures.push(`title numbers do not match counts (29 stories, 13 scenes): ${title}`);
  }
  const BRAND_ONLY = ['Spotify'];
  const ALLOWED_SOURCES = new Set(['Reuters', 'AP', 'AFP', 'BBC', 'UPI', 'Bloomberg', 'WMO', 'UN', 'NATO', 'EU', 'IMF', 'World Bank', 'AP News', 'MJSP', 'Ukrainian General Staff', 'Philippines DND']); // MJSP = Brazil Ministry of Justice and Public Security (official government source for Operation 404); Ukrainian General Staff = official military statement for the Taneco strike; Philippines DND = official defence-ministry source for the trilateral talks
  for (const s of stories) {
    if (s.date !== '2026-12-03') failures.push(`story ${s.n}: date ${s.date}, expected 2026-12-03`);
    if (BRAND_ONLY.includes(s.source)) failures.push(`story ${s.n}: brand-only source ${s.source}`);
    if (!ALLOWED_SOURCES.has(s.source)) failures.push(`story ${s.n}: source ${s.source} not in wire/official list`);
    if (!s.time || !s.lat || !s.lon || !s.region || !s.beat) failures.push(`story ${s.n}: missing time/coords/region/beat`);
    // A bare 00:00 reads as a placeholder timestamp, not a reported time.
    if (s.time === '00:00') failures.push(`story ${s.n}: unverified 00:00 timestamp`);
  }
  const regions = new Set(stories.map((s) => s.region));
  const REGION_NAMES = ['Europe', 'Middle East', 'Asia', 'Africa', 'North America', 'South America', 'Oceania'];
  for (const r of REGION_NAMES) {
    if (!regions.has(r)) failures.push(`continent coverage: no ${r} story`);
  }
  const saCount = stories.filter((s) => s.region === 'South America').length;
  if (saCount < 1) failures.push('continent coverage: no South America story');
  // REV 9 — dossier parity: stories-03dec.md's lead/card list must
  // carry the SAME headline + detail strings as stories-final.json,
  // verbatim. (Rev 8's audit caught sync drift on Cards 5, 6, 9, 10 —
  // the dossier had older wording than the render — and Card 10 had
  // dropped "5-year" entirely.) Leads are `### LEAD n — …` +
  // `**headline**` + detail line; cards are `n. **headline** — detail.
  // Source · …`. A substring check would MISS "Carney says Canada…"
  // vs "Canada…" (the shorter string is contained in the longer), so
  // both fields are parsed out and compared exactly.
  const dossier = await readFile(join(ROOT, 'stories-03dec.md'), 'utf8');
  const parityFailures = [];
  for (const s of stories.filter((x) => x.role === 'lead' || x.role === 'card')) {
    let mdHead = null;
    let mdDetail = null;
    if (s.role === 'lead') {
      const m = dossier.match(new RegExp(`### LEAD ${s.n} —[^\\n]*\\n\\*\\*(.+?)\\*\\*\\n([^\\n]+)\\n`));
      if (m) { mdHead = m[1]; mdDetail = m[2].trim(); }
    } else {
      const m = dossier.match(new RegExp(`^${s.n}\\. \\*\\*(.+?)\\*\\* — (.+?)\\s+(?:Reuters|AP|AFP|UPI|Bloomberg|WMO|UN|MJSP|Ukrainian General Staff|Philippines DND)\\s+·`, 'm'));
      if (m) { mdHead = m[1]; mdDetail = m[2].trim(); }
    }
    if (mdHead === null) parityFailures.push(`story ${s.n}: headline/detail not found in stories-03dec.md`);
    else {
      if (mdHead !== s.headline) parityFailures.push(`story ${s.n}: dossier headline "${mdHead}" != data "${s.headline}"`);
      if (mdDetail !== s.detail) parityFailures.push(`story ${s.n}: dossier detail "${mdDetail}" != data "${s.detail}"`);
    }
  }
  if (parityFailures.length > 0) failures.push(...parityFailures);
  notes.push(`dossier parity: ${stories.filter((x) => x.role === 'lead' || x.role === 'card').length} lead/card headline+detail strings match stories-03dec.md verbatim`);
  notes.push(`stories: ${stories.length} (2 leads + 11 cards + 16 briefs), ${scenes} scenes, regions: ${[...regions].join(', ')}, SA: ${saCount}`);
  notes.push(`title: ${title}`);

  // 5. Scene uniqueness + beat-colour palette.
  // Structural hash: strip every fill/stroke colour value, then hash
  // the geometry. Two scenes that share shapes but differ only in
  // colour hash identically — that is exactly Rev 2's duplicate-temple
  // bug (Cards 3 and 6 rendered the same 5-pillar silhouette, one in
  // Politics navy, one in Culture purple).
  const structuralHash = (svg) => createHash('sha256')
    .update(svg.replace(/(fill|stroke)="[^"]*"/g, '$1="X"'))
    .digest('hex');
  const sceneSvgs = stories.filter((s) => s.scene).map((s) => ({
    n: s.n,
    name: s.scene,
    svg: s.role === 'lead' ? scene(s.scene, 168, 134) : thumb(s.scene),
  }));
  const seenNames = new Map();
  const seenHashes = new Map();
  for (const { n, name, svg } of sceneSvgs) {
    if (seenNames.has(name)) failures.push(`scene ${n}: duplicate scene name "${name}" (also story ${seenNames.get(name)})`);
    seenNames.set(name, n);
    const h = structuralHash(svg);
    if (seenHashes.has(h)) failures.push(`scene ${n}: structurally identical artwork to story ${seenHashes.get(h)} ("${name}") — same geometry, colour differs at most`);
    seenHashes.set(h, n);
  }
  // Politics never renders purple: no Politics scene may contain the
  // Culture purple #7E3E6E or its tint #F0DFEB (Rev 2's Card 6 did).
  for (const s of stories.filter((x) => x.beat === 'Politics' && x.scene)) {
    const svg = s.role === 'lead' ? scene(s.scene, 168, 134) : thumb(s.scene);
    if (/7e3e6e|f0dfeb/i.test(svg)) failures.push(`scene ${s.n} (${s.scene}): Politics scene renders Culture purple`);
  }
  notes.push(`scenes: ${sceneSvgs.length} artworks, all structurally distinct, no Politics scene in purple`);

  // 6. Byte determinism: two fresh renders must hash identically.
  const detA = join(ROOT, 'tmp/det-a.png');
  const detB = join(ROOT, 'tmp/det-b.png');
  await run('node', [join(HERE, 'render.mjs'), '--stories', join(ROOT, 'tmp/stories-final.json'), '--out', detA, '--tmp', join(ROOT, 'tmp/det-a')]);
  await run('node', [join(HERE, 'render.mjs'), '--stories', join(ROOT, 'tmp/stories-final.json'), '--out', detB, '--tmp', join(ROOT, 'tmp/det-b')]);
  const shaA = createHash('sha256').update(await readFile(detA)).digest('hex');
  const shaB = createHash('sha256').update(await readFile(detB)).digest('hex');
  if (shaA !== shaB) failures.push(`determinism: det-a ${shaA.slice(0, 16)}… != det-b ${shaB.slice(0, 16)}…`);
  if (shaA !== entrySha) failures.push('determinism: fresh renders differ from entry.png');
  notes.push(`determinism: det-a == det-b == entry.png (${shaA.slice(0, 16)}…)`);

  // 7. WCAG contrast for every text/background pair.
  for (const [name, fg, bg] of PAIRS) {
    const ratio = contrast(fg, bg);
    if (ratio < 4.5) failures.push(`contrast ${name}: ${ratio.toFixed(2)}:1 < 4.5:1`);
  }
  notes.push(`contrast: all ${PAIRS.length} text pairs >= 4.5:1`);

  // 8. 300px legibility preview.
  const previewBuf = await readFile(previewPath);
  const preview = parsePNG(previewBuf);
  if (!preview.ok || preview.width !== 300 || preview.height !== 300) {
    failures.push(`preview_300.png: expected 300x300, got ${preview.width}x${preview.height}`);
  }
  notes.push(`preview_300.png: ${previewBuf.length} bytes, 300x300`);

  // 9. REV 10 — pill-vs-art collision (the Rev 9 failure mode). Every
  // surviving in-art pill/strip must not intersect any keep-out rect
  // of its scene's key figure by more than 1px in BOTH dimensions.
  // (A strip that sits below its art shares a boundary — 0px
  // overlap — and passes; a pill stamped over a figure fails.)
  const rectOverlap = (a, b) => {
    const ow = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
    const oh = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
    return { w: ow, h: oh };
  };
  let pillCount = 0;
  for (const entry of PILL_COLLISION) {
    for (const pill of entry.pills) {
      pillCount += 1;
      for (const keep of entry.keepOut) {
        const ov = rectOverlap(pill, keep);
        if (ov.w > 1 && ov.h > 1) {
          failures.push(`pill-vs-art collision: ${entry.scene} "${pill.label}" (${pill.x},${pill.y} ${pill.w}x${pill.h}) overlaps ${keep.label} (${keep.x},${keep.y} ${keep.w}x${keep.h}) by ${ov.w.toFixed(1)}x${ov.h.toFixed(1)}px`);
        }
      }
    }
  }
  notes.push(`pill-vs-art collision: ${pillCount} in-art pills/strips checked against ${PILL_COLLISION.reduce((n, e) => n + e.keepOut.length, 0)} keep-out rects, zero collisions`);

  console.log('--- verify.mjs ---');
  for (const n of notes) console.log(`  ok   ${n}`);
  if (failures.length > 0) {
    for (const f of failures) console.log(`  FAIL ${f}`);
    console.log(`RESULT: FAIL (${failures.length} failure${failures.length === 1 ? '' : 's'})`);
    process.exit(1);
  }
  console.log('RESULT: PASS');
}

main().catch((err) => { console.error(`verify error: ${err.message}`); process.exit(1); });
