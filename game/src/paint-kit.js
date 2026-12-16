/* paint-kit.js — shared vector brushes for every Twinlight Atlas scene.
   Scenes are painted fresh on canvas each frame from these primitives, so the
   original and its altered twin share every brushstroke except the changes. */
'use strict';
const W = 600, H = 540;

/* Deterministic scatter: same seed, same stars / pebbles / bubbles in both twins. */
function seeded(seed) {
  let s = seed >>> 0;
  return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
function skyGrad(c, stops) {
  const g = c.createLinearGradient(0, 0, 0, H);
  for (const [at, col] of stops) g.addColorStop(at, col);
  c.fillStyle = g; c.fillRect(0, 0, W, H);
}
function circ(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
function ell(c, x, y, rx, ry, col, rot) {
  c.fillStyle = col; c.beginPath(); c.ellipse(x, y, rx, ry, rot || 0, 0, 7); c.fill();
}
function rr(c, x, y, w, h, r, col) {
  c.fillStyle = col; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill();
}
function poly(c, pts, col) {
  c.fillStyle = col; c.beginPath();
  c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath(); c.fill();
}
function line(c, x1, y1, x2, y2, col, w) {
  c.strokeStyle = col; c.lineWidth = w || 2; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
}
function curve(c, pts, col, w) {
  c.strokeStyle = col; c.lineWidth = w || 2; c.lineCap = 'round'; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2;
    c.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
  }
  c.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]); c.stroke();
}
function star(c, x, y, r, col, rot) {
  c.fillStyle = col; c.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 ? r * 0.45 : r, a = (rot || -Math.PI / 2) + i * Math.PI / 5;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    i ? c.lineTo(px, py) : c.moveTo(px, py);
  }
  c.closePath(); c.fill();
}
function glow(c, x, y, r, col) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
}
function cloud(c, x, y, s, col) {
  ell(c, x, y, 46 * s, 17 * s, col); ell(c, x - 30 * s, y + 5 * s, 30 * s, 13 * s, col);
  ell(c, x + 32 * s, y + 5 * s, 32 * s, 14 * s, col); ell(c, x + 2 * s, y - 11 * s, 30 * s, 16 * s, col);
}
function bird(c, x, y, s, col) {
  c.strokeStyle = col; c.lineWidth = 2.4 * s; c.lineCap = 'round';
  c.beginPath(); c.arc(x - 8 * s, y, 8 * s, Math.PI * 1.15, Math.PI * 1.95); c.stroke();
  c.beginPath(); c.arc(x + 8 * s, y, 8 * s, Math.PI * 1.05, Math.PI * 1.85); c.stroke();
}
function pine(c, x, y, s, col, snow) {
  rr(c, x - 3 * s, y - 14 * s, 6 * s, 16 * s, 2, '#4a3220');
  for (let i = 0; i < 3; i++) {
    const wdt = (30 - i * 7) * s, top = y - (34 + i * 22) * s;
    poly(c, [[x - wdt, top + 26 * s], [x + wdt, top + 26 * s], [x, top]], col);
    if (snow) poly(c, [[x - wdt * 0.55, top + 15 * s], [x + wdt * 0.55, top + 15 * s], [x, top]], 'rgba(240,248,255,.85)');
  }
}
function lantern(c, x, y, col, r) {
  glow(c, x, y, (r || 9) * 3.4, 'rgba(255,190,80,.35)');
  ell(c, x, y, r || 9, (r || 9) * 1.18, col);
  line(c, x - (r || 9) * 0.55, y - (r || 9) * 1.05, x + (r || 9) * 0.55, y - (r || 9) * 1.05, '#5a3a1a', 2.5);
  line(c, x - (r || 9) * 0.55, y + (r || 9) * 1.05, x + (r || 9) * 0.55, y + (r || 9) * 1.05, '#5a3a1a', 2.5);
}
function sparkleField(c, seed, n, x0, y0, x1, y1, col, maxR) {
  const rnd = seeded(seed);
  for (let i = 0; i < n; i++) {
    const x = x0 + rnd() * (x1 - x0), y = y0 + rnd() * (y1 - y0);
    circ(c, x, y, 0.8 + rnd() * (maxR || 1.6), col);
  }
}
function vignette(c) {
  const g = c.createRadialGradient(W / 2, H / 2, H * 0.42, W / 2, H / 2, H * 0.86);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(8,6,24,.34)');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
}
