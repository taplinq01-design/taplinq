// Generates every logo asset from one source of truth.
// Run with: npm run brand
//
// Outputs (all committed to the repo, so this only needs re-running if the logo changes):
//   components/logo-data.json   path data used by the <Logo/> React component
//   public/logo.svg             navy + teal wordmark (for light backgrounds)
//   public/logo-on-dark.svg     white + teal wordmark (for dark backgrounds)
//   app/icon.svg                favicon (modern browsers)
//   app/favicon.ico             favicon (legacy browsers)
//   app/apple-icon.png          iOS home-screen icon
//   app/opengraph-image.png     link-preview image (WhatsApp, Instagram, etc.)

import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import opentype from 'opentype.js';
import sharp from 'sharp';

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1')), '..');
const fontDir = path.join(path.dirname(require.resolve('@fontsource/poppins/package.json')), 'files');
const loadFont = (w) => {
  const buf = fs.readFileSync(path.join(fontDir, `poppins-latin-${w}-normal.woff`));
  return opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
};

const NAVY = '#0F1B2D';
const TEAL = '#009E8E';
const TEAL_BRIGHT = '#19D3B5';

const heavy = loadFont(800);
const medium = loadFont(500);

// Serialise an opentype Path to SVG path data (own implementation for stable output).
function pd(p, dp = 2) {
  const n = (v) => +v.toFixed(dp);
  return p.commands
    .map((c) =>
      c.type === 'M' ? `M${n(c.x)} ${n(c.y)}`
      : c.type === 'L' ? `L${n(c.x)} ${n(c.y)}`
      : c.type === 'Q' ? `Q${n(c.x1)} ${n(c.y1)} ${n(c.x)} ${n(c.y)}`
      : c.type === 'C' ? `C${n(c.x1)} ${n(c.y1)} ${n(c.x2)} ${n(c.y2)} ${n(c.x)} ${n(c.y)}`
      : 'Z'
    )
    .join('');
}

// Lay out text glyph-by-glyph with kerning and tracking (em/1000).
function layout(font, text, x, y, size, tracking = 0) {
  const p = new opentype.Path();
  const glyphs = font.stringToGlyphs(text);
  const scale = size / font.unitsPerEm;
  let cx = x;
  glyphs.forEach((g, i) => {
    // Transform the raw glyph outline ourselves (font units, y-up -> SVG px, y-down).
    const X = (v) => cx + v * scale;
    const Y = (v) => y - v * scale;
    for (const c of g.path.commands) {
      if (c.type === 'M') p.moveTo(X(c.x), Y(c.y));
      else if (c.type === 'L') p.lineTo(X(c.x), Y(c.y));
      else if (c.type === 'Q') p.quadraticCurveTo(X(c.x1), Y(c.y1), X(c.x), Y(c.y));
      else if (c.type === 'C') p.curveTo(X(c.x1), Y(c.y1), X(c.x2), Y(c.y2), X(c.x), Y(c.y));
      else if (c.type === 'Z') p.close();
    }
    cx += g.advanceWidth * scale + (tracking / 1000) * size;
    if (i < glyphs.length - 1) cx += (Number(font.getKerningValue(g, glyphs[i + 1])) || 0) * scale;
  });
  return { path: p, endX: cx };
}

// ---------- Wordmark ----------
const SIZE = 200;
const BASE = 260; // baseline y inside the canvas
const TRACK = -28;
const tap = layout(heavy, 'Tap', 0, BASE, SIZE, TRACK);
const linq = layout(heavy, 'linq', tap.endX, BASE, SIZE, TRACK);

// The final "q" — used to anchor the NFC waves.
const qOnly = layout(heavy, 'q', 0, 0, SIZE);
const qBox = qOnly.path.getBoundingBox();
const linqBox = linq.path.getBoundingBox();
const xHeightTop = linqBox.y1 + 0; // top of l is ascender; compute q top separately
const qTop = BASE + qBox.y1; // q bowl top
const qRight = linqBox.x2;
const stem = SIZE * 0.155; // approx stem width at this weight

// Waves: three arcs opening toward bottom-left, centred just inside the top-right of the q.
function arc(cx, cy, r, a0, a1) {
  const rad = (d) => (d * Math.PI) / 180;
  const x0 = cx + r * Math.cos(rad(a0));
  const y0 = cy + r * Math.sin(rad(a0));
  const x1 = cx + r * Math.cos(rad(a1));
  const y1 = cy + r * Math.sin(rad(a1));
  return `M${x0.toFixed(2)} ${y0.toFixed(2)}A${r} ${r} 0 0 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`;
}
const wcx = qRight - stem * 0.55;
const wcy = qTop - stem * 0.15;
const waveStroke = stem * 0.5;
const radii = [stem * 0.85, stem * 1.6, stem * 2.35];
const waves = radii.map((r) => arc(wcx, wcy, r, -112, -8)).join('');

// Bounding box for the whole mark (letters + waves).
const tapBox = tap.path.getBoundingBox();
const pad = waveStroke / 2 + 2;
const minX = Math.floor(Math.min(tapBox.x1, linqBox.x1) - 2);
const minY = Math.floor(wcy - radii[2] - pad);
const maxX = Math.ceil(Math.max(linqBox.x2, wcx + radii[2] + pad));
const maxY = Math.ceil(Math.max(tapBox.y2, linqBox.y2) + 2);
const vb = { x: minX, y: minY, w: maxX - minX, h: maxY - minY };

const data = {
  viewBox: `${vb.x} ${vb.y} ${vb.w} ${vb.h}`,
  width: vb.w,
  height: vb.h,
  tap: pd(tap.path, 2),
  linq: pd(linq.path, 2),
  waves,
  waveStroke: +waveStroke.toFixed(2),
};
fs.writeFileSync(path.join(root, 'components/logo-data.json'), JSON.stringify(data, null, 2));

const wordmarkSvg = (tapFill, linqFill, wavesFill) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${data.viewBox}" width="${vb.w}" height="${vb.h}" role="img" aria-label="Taplinq">` +
  `<path fill="${tapFill}" d="${data.tap}"/>` +
  `<path fill="${linqFill}" d="${data.linq}"/>` +
  `<path fill="none" stroke="${wavesFill}" stroke-width="${data.waveStroke}" stroke-linecap="round" d="${data.waves}"/>` +
  `</svg>`;

fs.writeFileSync(path.join(root, 'public/logo.svg'), wordmarkSvg(NAVY, TEAL, TEAL));
fs.writeFileSync(path.join(root, 'public/logo-on-dark.svg'), wordmarkSvg('#FFFFFF', TEAL_BRIGHT, TEAL_BRIGHT));

// ---------- Icon: the "q" with its waves, on a navy rounded square ----------
{
  const S = 512;
  const qSize = 360;
  const q = layout(heavy, 'q', 0, 0, qSize);
  const b = q.path.getBoundingBox();
  const st = qSize * 0.155;
  const r = [st * 0.85, st * 1.6, st * 2.35];
  const ws = st * 0.5;
  // overall glyph+waves box (relative), then centre it
  const gx1 = b.x1, gx2 = Math.max(b.x2, b.x2 - st * 0.55 + r[2] + ws / 2);
  const gy1 = Math.min(b.y1, b.y1 - st * 0.15 - r[2] - ws / 2), gy2 = b.y2;
  const ox = (S - (gx2 - gx1)) / 2 - gx1;
  const oy = (S - (gy2 - gy1)) / 2 - gy1;
  const qc = layout(heavy, 'q', ox, oy, qSize);
  const qb = qc.path.getBoundingBox();
  const cx = qb.x2 - st * 0.55;
  const cy = qb.y1 - st * 0.15;
  const w = r.map((rr) => arc(cx, cy, rr, -112, -8)).join('');
  const iconSvg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${S} ${S}">` +
    `<rect width="${S}" height="${S}" rx="112" fill="${NAVY}"/>` +
    `<path fill="${TEAL_BRIGHT}" d="${pd(qc.path, 1)}"/>` +
    `<path fill="none" stroke="${TEAL_BRIGHT}" stroke-width="${ws.toFixed(1)}" stroke-linecap="round" d="${w}"/>` +
    `</svg>`;
  fs.writeFileSync(path.join(root, 'app/icon.svg'), iconSvg);
  const png180 = await sharp(Buffer.from(iconSvg)).resize(180, 180).png().toBuffer();
  fs.writeFileSync(path.join(root, 'app/apple-icon.png'), png180);

  // favicon.ico containing 32px and 16px PNGs
  const sizes = [32, 16];
  const pngs = await Promise.all(sizes.map((s) => sharp(Buffer.from(iconSvg)).resize(s, s).png().toBuffer()));
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(pngs.length, 4);
  let offset = 6 + 16 * pngs.length;
  const entries = pngs.map((png, i) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(sizes[i], 0);
    e.writeUInt8(sizes[i], 1);
    e.writeUInt8(0, 2);
    e.writeUInt8(0, 3);
    e.writeUInt16LE(1, 4);
    e.writeUInt16LE(32, 6);
    e.writeUInt32LE(png.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += png.length;
    return e;
  });
  fs.writeFileSync(path.join(root, 'app/favicon.ico'), Buffer.concat([header, ...entries, ...pngs]));
}

// ---------- Open Graph image (1200x630) ----------
{
  const W = 1200, H = 630;
  const logoW = 620;
  const logoH = (logoW / vb.w) * vb.h;
  const lx = (W - logoW) / 2;
  const ly = 170;
  const tag = layout(medium, 'Get more Google reviews with one tap.', 0, 0, 44, -10);
  const tb = tag.path.getBoundingBox();
  const tx = (W - (tb.x2 - tb.x1)) / 2 - tb.x1;
  const ty = ly + logoH + 110;
  const tagPath = pd(layout(medium, 'Get more Google reviews with one tap.', tx, ty, 44, -10).path, 1);
  const sub = 'NFC + QR review cards for cafes and restaurants';
  const sb = layout(medium, sub, 0, 0, 28, 0).path.getBoundingBox();
  const sx = (W - (sb.x2 - sb.x1)) / 2 - sb.x1;
  const subPath = pd(layout(medium, sub, sx, ty + 56, 28, 0).path, 1);

  const og =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">` +
    `<defs>` +
    `<radialGradient id="g1" cx="0.5" cy="0.05" r="0.75"><stop offset="0" stop-color="#0E6B63" stop-opacity="0.95"/><stop offset="0.55" stop-color="#0B2A3A" stop-opacity="0.6"/><stop offset="1" stop-color="#07101C" stop-opacity="0"/></radialGradient>` +
    `<radialGradient id="g2" cx="0.85" cy="1" r="0.6"><stop offset="0" stop-color="#19D3B5" stop-opacity="0.35"/><stop offset="1" stop-color="#19D3B5" stop-opacity="0"/></radialGradient>` +
    `</defs>` +
    `<rect width="${W}" height="${H}" fill="#07101C"/>` +
    `<rect width="${W}" height="${H}" fill="url(#g1)"/>` +
    `<rect width="${W}" height="${H}" fill="url(#g2)"/>` +
    `<svg x="${lx}" y="${ly}" width="${logoW}" height="${logoH}" viewBox="${data.viewBox}">` +
    `<path fill="#FFFFFF" d="${data.tap}"/><path fill="${TEAL_BRIGHT}" d="${data.linq}"/>` +
    `<path fill="none" stroke="${TEAL_BRIGHT}" stroke-width="${data.waveStroke}" stroke-linecap="round" d="${data.waves}"/>` +
    `</svg>` +
    `<path fill="#FFFFFF" d="${tagPath}"/>` +
    `<path fill="#9FB3C8" d="${subPath}"/>` +
    `</svg>`;
  await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile(path.join(root, 'app/opengraph-image.png'));
  fs.writeFileSync(
    path.join(root, 'app/opengraph-image.alt.txt'),
    'Taplinq: Get more Google reviews with one tap. NFC + QR review cards for cafes and restaurants.'
  );
}

console.log('Brand assets generated. viewBox:', data.viewBox);
