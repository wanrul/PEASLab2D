// Procedural dirt decals shared by the 3D view and the 2D map.
// Visual only: simulation state (position, radius, cleaned) lives in the world model.

export const DIRT_VARIANT_COUNT = 4;
const SIZE = 256;
const cache = new Map();

// Small deterministic PRNG so every load draws the same dirt.
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6D2B79F5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Point inside an irregular, clumpy patch: a few sub-clusters instead of one even disk.
function clumpPoint(rand, clumps) {
  const c = clumps[Math.floor(rand() * clumps.length)];
  const a = rand() * Math.PI * 2;
  const d = Math.pow(rand(), 1.6) * c.r; // denser toward each clump centre
  return [c.x + Math.cos(a) * d, c.y + Math.sin(a) * d];
}

function crumb(ctx, rand, x, y, size, base, dark, light) {
  // Irregular polygon with a shadow below and a highlight on top, so it reads as a solid bit.
  const n = 5 + Math.floor(rand() * 3), rot = rand() * Math.PI * 2, pts = [];
  for (let i = 0; i < n; i++) {
    const a = rot + (i / n) * Math.PI * 2, r = size * (0.6 + rand() * 0.5);
    pts.push([x + Math.cos(a) * r, y + Math.sin(a) * r * (0.7 + rand() * 0.3)]);
  }
  const path = (dx, dy) => { ctx.beginPath(); pts.forEach(([px, py], i) => (i ? ctx.lineTo : ctx.moveTo).call(ctx, px + dx, py + dy)); ctx.closePath(); };
  ctx.fillStyle = 'rgba(40,28,18,.35)'; path(size * 0.25, size * 0.3); ctx.fill();
  ctx.fillStyle = base; path(0, 0); ctx.fill();
  ctx.strokeStyle = dark; ctx.lineWidth = Math.max(0.6, size * 0.18); ctx.stroke();
  ctx.fillStyle = light; ctx.beginPath(); ctx.ellipse(x - size * 0.2, y - size * 0.25, size * 0.35, size * 0.2, rot, 0, Math.PI * 2); ctx.fill();
}

export function createDirtCanvas(variant = 0) {
  const key = variant % DIRT_VARIANT_COUNT;
  if (cache.has(key)) return cache.get(key);
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = SIZE;
  const ctx = canvas.getContext('2d');
  const rand = rng(1013 + key * 7919);
  const C = SIZE / 2;

  // 2–4 overlapping clumps give an uneven outline.
  const clumps = Array.from({ length: 2 + Math.floor(rand() * 3) }, () => ({
    x: C + (rand() - 0.5) * 70, y: C + (rand() - 0.5) * 70, r: 38 + rand() * 34,
  }));

  // 1. Soft dust haze: pale grey film that dulls the wood under the pile.
  for (const c of clumps) {
    const g = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, c.r * 1.25);
    if (!g) continue; // headless test canvases have no gradients
    g.addColorStop(0, 'rgba(120,108,92,.30)');
    g.addColorStop(0.6, 'rgba(110,100,86,.14)');
    g.addColorStop(1, 'rgba(110,100,86,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(c.x, c.y, c.r * 1.25, 0, Math.PI * 2); ctx.fill();
  }

  // 2. Fine grit: many tiny light and dark specks.
  for (let i = 0; i < 700; i++) {
    const [x, y] = clumpPoint(rand, clumps);
    const light = rand() < 0.55;
    ctx.fillStyle = light ? `rgba(205,196,180,${0.35 + rand() * 0.35})` : `rgba(58,46,36,${0.45 + rand() * 0.4})`;
    const s = 0.6 + rand() * 1.4;
    ctx.fillRect(x, y, s, s);
  }

  // 3. Crumbs: tan/brown shaded bits, the main thing the eye picks up.
  const crumbColors = [['#c9a46a', '#6e5232', '#ecd7ad'], ['#a98b62', '#4f3b26', '#d8c29a'], ['#8a7f70', '#3f372e', '#b8ae9e']];
  for (let i = 0; i < 38; i++) {
    const [x, y] = clumpPoint(rand, clumps);
    const [b, d, l] = crumbColors[Math.floor(rand() * crumbColors.length)];
    crumb(ctx, rand, x, y, 2 + rand() * 3.5, b, d, l);
  }

  // 4. A couple of larger pieces and a hair/fibre strand for realism.
  for (let i = 0; i < 2; i++) {
    const [x, y] = clumpPoint(rand, clumps);
    crumb(ctx, rand, x, y, 6 + rand() * 3, '#b9935c', '#5a4129', '#e8cf9f');
  }
  ctx.strokeStyle = 'rgba(48,40,34,.75)'; ctx.lineWidth = 1.1; ctx.lineCap = 'round';
  const [hx, hy] = clumpPoint(rand, clumps), ha = rand() * Math.PI * 2;
  ctx.beginPath(); ctx.moveTo(hx, hy);
  ctx.bezierCurveTo(hx + Math.cos(ha) * 30, hy + Math.sin(ha) * 30, hx + Math.cos(ha + 1) * 40, hy + Math.sin(ha + 1) * 20, hx + Math.cos(ha + 0.4) * 55, hy + Math.sin(ha + 0.4) * 48);
  ctx.stroke();

  // Fade everything out toward the texture edge so no square or circular border shows.
  ctx.globalCompositeOperation = 'destination-in';
  const edge = ctx.createRadialGradient(C, C, SIZE * 0.3, C, C, SIZE * 0.5);
  if (edge) {
    edge.addColorStop(0, 'rgba(0,0,0,1)'); edge.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = edge; ctx.fillRect(0, 0, SIZE, SIZE);
  }
  ctx.globalCompositeOperation = 'source-over';

  cache.set(key, canvas);
  return canvas;
}

// Stable per-spot look: variant, rotation and size jitter derived from the spot's index.
export function dirtSpotStyle(index) {
  const rand = rng(4049 + index * 2654435761);
  return { variant: index % DIRT_VARIANT_COUNT, rotation: rand() * Math.PI * 2, scale: 0.85 + rand() * 0.35 };
}
