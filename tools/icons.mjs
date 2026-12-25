// Procedural SyncCheck icons: pink-violet-cyan gradient with overlapping spectrum pins.
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function number(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([number(data.length), input, number(crc32(input))]);
}

function lerp(a, b, t) { return a + (b - a) * t; }
function clamp01(t) { return Math.max(0, Math.min(1, t)); }
function smoothstep(e0, e1, x) {
  const t = clamp01((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
}

function blend(bg, fg, alpha) {
  const a = clamp01(alpha);
  return [
    bg[0] * (1 - a) + fg[0] * a,
    bg[1] * (1 - a) + fg[1] * a,
    bg[2] * (1 - a) + fg[2] * a
  ];
}

function sdCapsule(px, py, ax, ay, bx, by, r) {
  const pax = px - ax, pay = py - ay;
  const bax = bx - ax, bay = by - ay;
  const h = clamp01((pax * bax + pay * bay) / (bax * bax + bay * bay));
  const dx = pax - bax * h, dy = pay - bay * h;
  return Math.hypot(dx, dy) - r;
}

function sampleGradient(u, v) {
  const t = clamp01(0.58 * u + 0.42 * v);
  if (t < 0.52) {
    const k = t / 0.52;
    return [lerp(236, 139, k), lerp(72, 92, k), lerp(153, 246, k)]; // #EC4899 -> #8B5CF6
  }
  const k = (t - 0.52) / 0.48;
  return [lerp(139, 6, k), lerp(92, 182, k), lerp(246, 212, k)]; // #8B5CF6 -> #06B6D4
}

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  const aa = 1.5 / n;
  for (let y = 0; y < n; y++) {
    const row = y * (n * 3 + 1);
    data[row] = 0;
    for (let x = 0; x < n; x++) {
      const u = (x + 0.5) / n;
      const v = (y + 0.5) / n;
      let col = sampleGradient(u, v);

      // Soft central luminous glow
      const glow = Math.max(0, 1 - Math.hypot(u - 0.5, v - 0.5) * 1.45);
      col = blend(col, [255, 255, 255], glow * glow * 0.22);

      // Subtle top & bottom telepathy wave arcs (concentric rings clipped to center band)
      const dc = Math.hypot(u - 0.5, v - 0.5);
      const ring1 = Math.abs(dc - 0.24) - 0.011;
      const ring2 = Math.abs(dc - 0.34) - 0.008;
      if (Math.abs(v - 0.5) > 0.1) {
        col = blend(col, [255, 255, 255], (1 - smoothstep(-aa, aa, ring1)) * 0.42);
        col = blend(col, [255, 255, 255], (1 - smoothstep(-aa, aa, ring2)) * 0.24);
      }

      // White spectrum track capsule
      const dTrack = sdCapsule(u, v, 0.18, 0.5, 0.82, 0.5, 0.052);
      col = blend(col, [255, 255, 255], (1 - smoothstep(-aa, aa, dTrack)) * 0.42);

      // Bridge between Creator A pin (0.34) and Guesser B pin (0.66)
      const dBridge = sdCapsule(u, v, 0.34, 0.5, 0.66, 0.5, 0.052);
      col = blend(col, [255, 255, 255], (1 - smoothstep(-aa, aa, dBridge)) * 0.96);

      // Pin A (pink core, white ring)
      const dPinA = Math.hypot(u - 0.34, v - 0.5);
      col = blend(col, [255, 255, 255], (1 - smoothstep(-aa, aa, dPinA - 0.132)) * 1);
      col = blend(col, [236, 72, 153], (1 - smoothstep(-aa, aa, dPinA - 0.088)) * 1);

      // Pin B (cyan core, white ring)
      const dPinB = Math.hypot(u - 0.66, v - 0.5);
      col = blend(col, [255, 255, 255], (1 - smoothstep(-aa, aa, dPinB - 0.132)) * 1);
      col = blend(col, [6, 182, 212], (1 - smoothstep(-aa, aa, dPinB - 0.088)) * 1);

      const idx = row + 1 + x * 3;
      data[idx] = Math.round(clamp01(col[0] / 255) * 255);
      data[idx + 1] = Math.round(clamp01(col[1] / 255) * 255);
      data[idx + 2] = Math.round(clamp01(col[2] / 255) * 255);
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([number(n), number(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
console.log('Generated SyncCheck icons (180, 192, 512).');
