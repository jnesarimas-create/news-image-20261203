// decode-land.mjs — one-off build tool for news-image-20261203.
//
// Reads world-atlas land-110m TopoJSON (Natural Earth, public domain),
// decodes its delta-encoded arcs into plain [lon, lat] rings, splits
// rings at the antimeridian, clips latitude to the map window and drops
// Antarctica. Emits scripts/land-data.mjs holding a single-line LAND
// literal. Run once: node scripts/decode-land.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..');

const topo = JSON.parse(readFileSync(join(ROOT, 'tmp/land-110m.json'), 'utf8'));
const { scale, translate } = topo.transform;
const arcs = topo.arcs;

function decodeArc(index) {
  const raw = arcs[index];
  const pts = [];
  let x = 0;
  let y = 0;
  for (const [dx, dy] of raw) {
    x += dx;
    y += dy;
    pts.push([x * scale[0] + translate[0], y * scale[1] + translate[1]]);
  }
  return pts;
}

function decodeRing(arcIndexes) {
  const pts = [];
  for (const a of arcIndexes) {
    const arc = a >= 0 ? decodeArc(a) : decodeArc(~a).reverse();
    for (let i = 0; i < arc.length; i += 1) {
      if (pts.length > 0 && i === 0) continue; // shared vertex with previous arc
      pts.push(arc[i]);
    }
  }
  return pts;
}

function splitRing(ring) {
  const pieces = [[]];
  let prev = null;
  let jumps = 0;
  for (const [lon, lat] of ring) {
    const clon = +lon.toFixed(2);
    const clat = Math.max(-57, Math.min(83, +lat.toFixed(2)));
    if (prev !== null && Math.abs(clon - prev[0]) > 180) {
      jumps += 1;
      const fromSide = prev[0] > 0 ? 180 : -180;
      const toSide = clon > 0 ? 180 : -180;
      const d1 = Math.abs(fromSide - prev[0]);
      const d2 = Math.abs(clon - toSide);
      const t = d1 / (d1 + d2);
      const latCross = +(prev[1] + t * (clat - prev[1])).toFixed(2);
      pieces[pieces.length - 1].push([fromSide, latCross]);
      pieces.push([[toSide, latCross]]);
    }
    pieces[pieces.length - 1].push([clon, clat]);
    prev = [clon, clat];
  }
  return { pieces: pieces.filter((p) => p.length >= 4), jumps };
}

const polys = [];
for (const geom of topo.objects.land.geometries) {
  if (geom.type === 'Polygon') {
    polys.push(geom.arcs.map(decodeRing));
  } else if (geom.type === 'MultiPolygon') {
    for (const poly of geom.arcs) polys.push(poly.map(decodeRing));
  }
}

const clipped = [];
let totalJumps = 0;
for (const poly of polys) {
  const rings = [];
  for (const ring of poly) {
    const { pieces, jumps } = splitRing(ring);
    totalJumps += jumps;
    for (const piece of pieces) rings.push(piece);
  }
  if (rings.length === 0) continue;
  const allSouth = rings[0].every(([, lat]) => lat <= -55);
  if (allSouth) continue; // Antarctica
  for (const ring of rings) clipped.push(ring);
}

const totalPts = clipped.reduce((n, r) => n + r.length, 0);
console.error(`polygons: ${clipped.length}, points: ${totalPts}, antimeridian jumps: ${totalJumps}`);
const literal = `// land-data.mjs — Natural Earth 110m land polygons (public domain),\n// decoded from world-atlas land-110m.json by scripts/decode-land.mjs.\n// ${clipped.length} polygons, Antarctica dropped, lat clipped to [-57, 83].\n// Single-line literal: geographic data, not authored code.\nexport const LAND = ${JSON.stringify(clipped)};\n`;
writeFileSync(join(HERE, 'land-data.mjs'), literal);
console.error(`wrote scripts/land-data.mjs (${literal.length} bytes)`);
