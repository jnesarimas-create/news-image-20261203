// map-data.mjs — world map geometry for the news-image-20261203 broadsheet.
//
// LAND comes from scripts/land-data.mjs: Natural Earth 110m land polygons
// (public domain), decoded from world-atlas land-110m.json. Projection is
// equirectangular; pins use the exact same project() as the polygons, so a
// pin and the land beneath it always agree.
// Authored from scratch for this bounty.

import { LAND } from './land-data.mjs';

export { LAND };

// Full-world window (Antarctica dropped, lat clipped to [-57, 83]).
export const WORLD_WIN = { lonMin: -180, lonMax: 180, latMin: -57, latMax: 83 };
// Europe / Middle East zoom window for the enlarged inset. Aspect
// 72 lon x 44 lat = 1.636 matches the 180x110 inset SVG, so land
// shapes are not stretched.
export const INSET_WIN = { lonMin: -14, lonMax: 58, latMin: 19, latMax: 63 };

// Equirectangular projection: lon -> x, lat -> y (y grows downward).
export function project(lon, lat, w, h, win) {
  const x = ((lon - win.lonMin) / (win.lonMax - win.lonMin)) * w;
  const y = ((win.latMax - lat) / (win.latMax - win.latMin)) * h;
  return [x, y];
}

export function unproject(x, y, w, h, win) {
  const lon = win.lonMin + (x / w) * (win.lonMax - win.lonMin);
  const lat = win.latMax - (y / h) * (win.latMax - win.latMin);
  return [lon, lat];
}

// Ray-casting point-in-polygon test against every land ring.
function pointInRing(lon, lat, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i, i += 1) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    const crosses = (yi > lat) !== (yj > lat)
      && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi;
    if (crosses) inside = !inside;
  }
  return inside;
}

// Ray-casting point-in-polygon test against every land ring.
// Ring bounding boxes are precomputed once (lazy) and indexed into a
// coarse 6°x6° lon/lat grid, so onLand only tests the handful of rings
// whose bbox covers the point's cell instead of walking every ring.
// This matters: resolvePins calls onLand millions of times while
// separating 30 pins (a full ring scan per call took minutes).
let RING_BOXES = null;
let GRID = null;
const CELL = 6;
function ringBoxes() {
  if (!RING_BOXES) {
    RING_BOXES = LAND.map((ring) => {
      let x0 = 180; let x1 = -180; let y0 = 90; let y1 = -90;
      for (const [lon, lat] of ring) {
        if (lon < x0) x0 = lon;
        if (lon > x1) x1 = lon;
        if (lat < y0) y0 = lat;
        if (lat > y1) y1 = lat;
      }
      return [x0, y0, x1, y1];
    });
    GRID = new Map();
    RING_BOXES.forEach((b, r) => {
      const cx0 = Math.floor((b[0] + 180) / CELL);
      const cx1 = Math.floor((b[2] + 180) / CELL);
      const cy0 = Math.floor((b[1] + 90) / CELL);
      const cy1 = Math.floor((b[3] + 90) / CELL);
      for (let cx = cx0; cx <= cx1; cx += 1) {
        for (let cy = cy0; cy <= cy1; cy += 1) {
          const k = `${cx},${cy}`;
          if (!GRID.has(k)) GRID.set(k, []);
          GRID.get(k).push(r);
        }
      }
    });
  }
  return RING_BOXES;
}

export function onLand(lon, lat) {
  const boxes = ringBoxes();
  const k = `${Math.floor((lon + 180) / CELL)},${Math.floor((lat + 90) / CELL)}`;
  const cands = GRID.get(k);
  if (!cands) return false;
  for (const r of cands) {
    const [x0, y0, x1, y1] = boxes[r];
    if (lon < x0 || lon > x1 || lat < y0 || lat > y1) continue;
    if (pointInRing(lon, lat, LAND[r])) return true;
  }
  return false;
}

export function polyPoints(poly, w, h, win) {
  return poly
    .map(([lon, lat]) => project(lon, lat, w, h, win).map((v) => v.toFixed(1)).join(','))
    .join(' ');
}

// Place numbered pin badges so no two circles overlap. Pairwise
// relaxation over many passes: each overlapping pair pushes both badges
// apart along the pair axis until every centre is at least minD apart,
// or a badge's nudge budget (maxNudge from its true spot) is spent.
// Every move is guarded: a badge may only land on land and inside bounds,
// and never more than maxNudge from its true position, so a badge is
// never shoved onto the wrong country or into the sea. After the passes,
// any badge still in water is moved to the nearest on-land, in-bounds,
// non-overlapping spot found by a deterministic spiral search.
// Returns each pin with x, y (placed centre), trueX, trueY, moved (px).
//
// REV 3: minD is explicit (default radius*2+2). The hardened gates are
// minD 18 on the main map (r6 badges, diameter 12 + 6) and minD 20 on
// the inset (r7 badges, diameter 14 + 6) — a >=4px clear gap between
// outer white rings, so badges never fuse into blobs at 300px.
// Pins may carry hx/hy (a hand-placed start position, e.g. a leader-line
// nudge for a dense cluster). A hint is used only if it is on land and
// in bounds; otherwise the true position is used and relaxation runs.
// Hints are verified against onLand() by the caller (see render.mjs).
export function resolvePins(pins, radius, maxNudge = 30, bounds = null, proj = null, minD = null) {
  minD = minD || radius * 2 + 2;
  const placed = pins.map((p) => ({ ...p, x: p.x, y: p.y, trueX: p.x, trueY: p.y }));
  const pad = (bounds && bounds.pad) || 1;

  // Pin badges render at toFixed(1) precision, so the guard must test the
  // ROUNDED coordinates — an unrounded point 0.02° off a coastline can flip
  // to sea once rounded (pin 12 NYC did exactly that: guard said land,
  // verify on the rendered coords said sea). Rounding here makes the guard
  // agree with verify bit-for-bit.
  const landOK = (x, y) => {
    if (!proj) return true;
    const rx = Math.round(x * 10) / 10;
    const ry = Math.round(y * 10) / 10;
    const [lon, lat] = unproject(rx, ry, proj.w, proj.h, proj.win);
    return onLand(lon, lat);
  };

  const clamp = (p) => {
    if (!bounds) return;
    p.x = Math.max(radius + pad, Math.min(bounds.w - radius - pad, p.x));
    p.y = Math.max(radius + pad, Math.min(bounds.h - radius - pad, p.y));
    if (bounds.circle) {
      const dx = p.x - bounds.circle.cx;
      const dy = p.y - bounds.circle.cy;
      const d = Math.hypot(dx, dy);
      const maxR = bounds.circle.r - radius - pad;
      if (d > maxR && d > 0) {
        p.x = bounds.circle.cx + (dx / d) * maxR;
        p.y = bounds.circle.cy + (dy / d) * maxR;
      }
    }
  };

  // Try a displacement, scaling it back to the nudge budget first, then
  // halving up to four times if it still lands in water. If the straight
  // direction is blocked by water on every halving (a coastal pin pushed
  // seaward, e.g. Copenhagen shoved south into the Baltic), try the same
  // displacement rotated ±45° and ±90° — a badge that slides along the
  // coast instead of into the sea still separates the pair. If every
  // direction lands in water, hold still this pass.
  const moveGuarded = (p, dx, dy) => {
    const ox = p.x;
    const oy = p.y;
    const cur = Math.hypot(ox - p.trueX, oy - p.trueY);
    const want = Math.hypot(dx, dy);
    if (want > 0 && cur + want > maxNudge) {
      const scale = Math.max(0, (maxNudge - cur) / want);
      dx *= scale;
      dy *= scale;
    }
    const mag = Math.hypot(dx, dy);
    if (mag < 0.01) return;
    for (const a of [0, Math.PI / 4, -Math.PI / 4, Math.PI / 2, -Math.PI / 2]) {
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const vx = dx * ca - dy * sa;
      const vy = dx * sa + dy * ca;
      let step = 1;
      for (let k = 0; k < 5; k += 1) {
        p.x = ox + vx * step;
        p.y = oy + vy * step;
        clamp(p);
        if (landOK(p.x, p.y)) return;
        step /= 2;
      }
    }
    p.x = ox;
    p.y = oy;
  };

  placed.forEach(clamp); // clamp up front, not only on overlap
  // REV 3 hints: a hand-placed start must itself be on land and in
  // bounds; the land guard below uses the same rounded-coordinate test
  // as verify.mjs, so a hint that passes here passes there. A hint that
  // fails land is dropped (true position + relaxation instead).
  for (const p of placed) {
    if (p.hx !== undefined && p.hy !== undefined && landOK(p.hx, p.hy)
      && (!bounds || (p.hx >= radius + pad && p.hx <= bounds.w - radius - pad
        && p.hy >= radius + pad && p.hy <= bounds.h - radius - pad))) {
      p.x = p.hx;
      p.y = p.hy;
    }
  }
  // 60 passes: relaxation converges or stalls well before that with
  // 30 pins; 300 passes at 435 pairs/pass was minutes of CPU.
  // (Raised to 100: cheap now the grid index is in, and close pairs
  // like Geneva/Paris need the extra passes to clear 2r+1.)
  for (let pass = 0; pass < 100; pass += 1) {
    let any = false;
    for (let i = 0; i < placed.length; i += 1) {
      for (let j = i + 1; j < placed.length; j += 1) {
        const a = placed[i];
        const b = placed[j];
        let dx = b.x - a.x;
        let dy = b.y - a.y;
        let d = Math.hypot(dx, dy);
        if (d >= minD) continue;
        any = true;
        if (d < 0.01) {
          // Coincident pins: deterministic golden-angle split.
          const ang = (a.n + 1) * 2.39996;
          dx = Math.cos(ang);
          dy = Math.sin(ang);
          d = 1;
        }
        const ux = dx / d;
        const uy = dy / d;
        const overlap = (minD - d) / 2;
        const da = Math.hypot(a.x - a.trueX, a.y - a.trueY);
        const db = Math.hypot(b.x - b.trueX, b.y - b.trueY);
        let pa = overlap;
        let pb = overlap;
        if (da >= maxNudge && db < maxNudge) { pa = 0; pb = overlap * 2; }
        else if (db >= maxNudge && da < maxNudge) { pa = overlap * 2; pb = 0; }
        else if (da >= maxNudge && db >= maxNudge) { pa = 0; pb = 0; }
        moveGuarded(a, -ux * pa, -uy * pa);
        moveGuarded(b, ux * pb, uy * pb);
      }
    }
    if (!any) break;
  }

  const inBounds = (x, y) => {
    if (!bounds) return true;
    return x >= radius + pad && x <= bounds.w - radius - pad
      && y >= radius + pad && y <= bounds.h - radius - pad;
  };
  const clearOf = (x, y, self) => {
    for (const q of placed) {
      if (q === self) continue;
      if (Math.hypot(q.x - x, q.y - y) < minD) return false;
    }
    return true;
  };
  for (const p of placed) {
    if (landOK(p.x, p.y)) continue;
    let found = null;
    for (let r = 1; r <= 60 && !found; r += 1) {
      for (let k = 0; k < 16; k += 1) {
        const a = (k / 16) * Math.PI * 2;
        const cx = p.x + r * Math.cos(a);
        const cy = p.y + r * Math.sin(a);
        if (Math.hypot(cx - p.trueX, cy - p.trueY) > maxNudge) continue;
        if (!inBounds(cx, cy)) continue;
        if (!landOK(cx, cy)) continue;
        if (!clearOf(cx, cy, p)) continue;
        found = [cx, cy];
        break;
      }
    }
    if (found) {
      p.x = found[0];
      p.y = found[1];
    }
  }
  return placed.map((p) => ({ ...p, moved: Math.hypot(p.x - p.trueX, p.y - p.trueY) }));
}
