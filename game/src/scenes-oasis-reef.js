/* scenes-oasis-reef.js — Scene 3 "The Amber Oasis" and Scene 4 "Coral
   Kingdom". Same contract as the first pair: an empty set paints the
   original, the full set paints its altered twin. */
'use strict';

function palmTree(c, x, y, s, lean, dates) {
  curve(c, [[x, y], [x + lean * 22 * s, y - 80 * s], [x + lean * 46 * s, y - 148 * s]], '#7a5230', 13 * s);
  curve(c, [[x, y], [x + lean * 22 * s, y - 80 * s], [x + lean * 46 * s, y - 148 * s]], '#96683c', 7 * s);
  const tx = x + lean * 46 * s, ty = y - 150 * s;
  for (let i = 0; i < 7; i++) {
    const a = Math.PI * (0.08 + i * 0.14), len = (86 - Math.abs(i - 3) * 9) * s;
    const ex = tx + Math.cos(a) * len * (i < 3 ? -1 : 1) * (i === 3 ? 0.25 : 1);
    curve(c, [[tx, ty], [tx + (ex - tx) * 0.55, ty - 34 * s], [ex, ty + 16 * s]], i % 2 ? '#2e8f5b' : '#37a866', 7 * s);
  }
  if (dates) { circ(c, tx - 9 * s, ty + 12 * s, 7 * s, '#e8762a'); circ(c, tx + 6 * s, ty + 15 * s, 7 * s, '#f08c3a'); circ(c, tx - 1 * s, ty + 22 * s, 7 * s, '#d96a1e'); }
  return [tx, ty];
}

function paintOasis(c, d) {
  skyGrad(c, [[0, '#7ec8f2'], [0.45, '#bfe6f7'], [0.72, '#fdeed3'], [1, '#f7d9a0']]);
  glow(c, 96, 84, 92, 'rgba(255,225,140,.85)');
  circ(c, 96, 84, 36, '#ffdf6b'); circ(c, 96, 84, 30, '#ffeeb0');
  cloud(c, 330, 70, 0.9, 'rgba(255,255,255,.92)'); cloud(c, 528, 118, 0.68, 'rgba(255,255,255,.88)');
  cloud(c, 196, 128, 0.55, 'rgba(255,255,255,.8)');
  bird(c, 392, 112, 0.9, '#4a5a7a'); bird(c, 430, 90, 1.05, '#4a5a7a');
  if (!d.has('o6')) bird(c, 468, 118, 0.85, '#4a5a7a');
  /* dunes in three warm bands */
  poly(c, [[0, 300], [170, 246], [360, 292], [600, 252], [600, 540], [0, 540]], '#eec27e');
  poly(c, [[0, 356], [210, 302], [430, 348], [600, 318], [600, 540], [0, 540]], '#e3ab5e');
  poly(c, [[0, 430], [240, 388], [470, 424], [600, 402], [600, 540], [0, 540]], '#d99a4e');
  const rnd = seeded(61);
  for (let i = 0; i < 70; i++) ell(c, rnd() * W, 330 + rnd() * 200, 3 + rnd() * 7, 1.6, 'rgba(160,105,45,.4)');
  /* oasis pool */
  ell(c, 452, 492, 128, 34, '#57b8c9'); ell(c, 452, 488, 112, 28, '#7fd0dd');
  curve(c, [[382, 486], [430, 478], [486, 486]], 'rgba(255,255,255,.85)', 3);
  curve(c, [[420, 500], [470, 494], [520, 500]], 'rgba(255,255,255,.6)', 2.5);
  ell(c, 408, 492, 13, 5, '#3f9e63'); circ(c, 408, 488, 5, '#ff8fa3');
  ell(c, 500, 482, 11, 4.5, '#3f9e63'); circ(c, 500, 478, 4.5, '#ffd873');
  /* palms framing the scene */
  const [lx, ly] = palmTree(c, 66, 420, 1.25, 1, !d.has('o1'));
  palmTree(c, 556, 408, 1.1, -1, true);
  palmTree(c, 508, 372, 0.78, -1, true);
  /* striped travelling tent, centre */
  poly(c, [[196, 402], [404, 402], [368, 288], [232, 288]], '#f3e3c2');
  const stripeCols = ['#c94f4f', '#e8a63a', '#2e8f8a', '#c94f4f', '#e8a63a'];
  for (let i = 0; i < 5; i++) {
    const x0 = 232 + i * 27.2;
    poly(c, [[x0, 288], [x0 + 14, 288], [x0 + 30 + i * 4, 402], [x0 + 6 + i * 4, 402]],
      i === 2 && d.has('o2') ? '#7a4fa3' : stripeCols[i]);
  }
  poly(c, [[186, 292], [414, 292], [376, 258], [224, 258]], '#a83e3e');
  poly(c, [[224, 258], [376, 258], [340, 238], [260, 238]], '#c94f4f');
  line(c, 300, 238, 300, 206, '#6e4526', 4);
  if (!d.has('o8')) lantern(c, 300, 198, '#ffc94d', 10);
  poly(c, [[272, 402], [328, 402], [318, 322], [282, 322]], '#4a2c3a');
  poly(c, [[272, 402], [300, 402], [300, 322], [282, 322]], '#6e3a4a');
  rr(c, 210, 352, 26, 34, 4, '#7a4a26'); rr(c, 364, 352, 26, 34, 4, '#7a4a26');
  circ(c, 223, 366, 6, '#ffd873'); circ(c, 377, 366, 6, '#ffd873');
  /* market stall, left */
  rr(c, 62, 386, 118, 12, 4, '#7a4a26');
  rr(c, 70, 398, 10, 52, 3, '#5e3a1e'); rr(c, 162, 398, 10, 52, 3, '#5e3a1e');
  for (let i = 0; i < 6; i++) {
    const col = i % 2 ? '#fdf6e3' : (d.has('o4') ? '#2e8f8a' : '#c94f4f');
    poly(c, [[52 + i * 23, 356], [75 + i * 23, 356], [70 + i * 23, 386], [57 + i * 23, 386]], col);
  }
  line(c, 62, 356, 62, 386, '#5e3a1e', 4); line(c, 180, 356, 180, 386, '#5e3a1e', 4);
  const fruit = (x, y, col) => { circ(c, x, y, 8, col); circ(c, x + 13, y + 2, 8, col); circ(c, x + 6, y - 8, 8, col); };
  rr(c, 74, 368, 34, 18, 3, '#96683c'); fruit(86, 366, '#e8762a');
  rr(c, 116, 368, 34, 18, 3, '#96683c'); fruit(128, 366, '#c94f6e');
  rr(c, 150, 368, 26, 18, 3, '#96683c'); fruit(158, 367, '#7ac74f');
  /* camel resting right of the tent, neck up and watching the market */
  ell(c, 452, 408, 56, 28, '#d9a05e');
  ell(c, 428, 380, 23, 20, '#d9a05e'); ell(c, 474, 380, 23, 20, '#d9a05e');
  ell(c, 428, 374, 15, 13, '#e8b878'); ell(c, 474, 374, 15, 13, '#e8b878');
  const blanket = d.has('o3') ? '#2e8f8a' : '#c94f4f';
  poly(c, [[424, 392], [480, 392], [488, 424], [416, 424]], blanket);
  poly(c, [[452, 396], [466, 408], [452, 420], [438, 408]], '#ffd873');
  curve(c, [[498, 398], [526, 368], [530, 332]], '#d9a05e', 20);
  curve(c, [[498, 398], [526, 368], [530, 332]], '#e8b878', 11);
  ell(c, 538, 324, 19, 12, '#d9a05e', -0.25);
  circ(c, 534, 320, 3, '#2b1c10'); ell(c, 554, 331, 8, 5.5, '#c98d4a');
  poly(c, [[522, 314], [527, 300], [534, 312]], '#c98d4a');
  curve(c, [[540, 334], [548, 336], [552, 332]], '#8a5a28', 2.4);
  curve(c, [[404, 398], [388, 420], [392, 440]], '#c98d4a', 8);
  ell(c, 428, 434, 24, 9, '#c98d4a'); ell(c, 478, 434, 24, 9, '#c98d4a');
  ell(c, 452, 446, 62, 7, 'rgba(150,95,40,.4)');
  /* rug, pots and jars in the foreground */
  poly(c, [[196, 506], [404, 506], [432, 458], [168, 458]], '#8e3b5e');
  poly(c, [[210, 498], [390, 498], [410, 466], [190, 466]], '#a84a6e');
  poly(c, [[300, 468], [330, 482], [300, 496], [270, 482]], d.has('o7') ? '#2ee6c8' : '#ffd873');
  poly(c, [[238, 474], [254, 482], [238, 490], [222, 482]], '#f3e3c2');
  poly(c, [[362, 474], [378, 482], [362, 490], [346, 482]], '#f3e3c2');
  const pot = (x, y, s, col) => {
    ell(c, x, y, 15 * s, 18 * s, col); rr(c, x - 7 * s, y - 24 * s, 14 * s, 9 * s, 3, col);
    line(c, x - 13 * s, y - 4 * s, x + 13 * s, y - 4 * s, 'rgba(255,240,210,.65)', 3 * s);
  };
  pot(478, 470, 1, '#b3543e'); pot(516, 476, 0.82, '#2e8f8a');
  if (!d.has('o5')) pot(548, 466, 1.08, '#c97a3a');
  pot(96, 478, 0.95, '#8e5aa3'); pot(132, 486, 0.75, '#b3543e');
  /* tufts of oasis grass */
  const grass = (x, y, s) => { for (let i = -2; i <= 2; i++) curve(c, [[x, y], [x + i * 5 * s, y - 16 * s], [x + i * 9 * s, y - 24 * s]], '#3f9e63', 3.2); };
  grass(352, 452, 1); grass(560, 452, 1.1); grass(44, 470, 1); grass(330, 428, 0.8); grass(196, 446, 0.85);
  vignette(c);
}

function fish(c, x, y, s, col, flip) {
  c.save(); c.translate(x, y); c.scale(flip ? -s : s, s);
  ell(c, 0, 0, 17, 9.5, col);
  poly(c, [[-15, 0], [-27, -10], [-27, 10]], col);
  poly(c, [[-2, -8], [6, -15], [9, -7]], col);
  circ(c, 9, -2, 2.6, '#0d2438'); circ(c, 10, -3, 1, '#fff');
  curve(c, [[3, -7], [6, 0], [3, 7]], 'rgba(255,255,255,.55)', 2.4);
  c.restore();
}
function coralBranch(c, x, y, s, col) {
  const branch = (bx, by, ang, len, wdt, depth) => {
    const ex = bx + Math.cos(ang) * len, ey = by + Math.sin(ang) * len;
    line(c, bx, by, ex, ey, col, wdt); circ(c, ex, ey, wdt * 0.62, col);
    if (depth > 0) { branch(ex, ey, ang - 0.55, len * 0.72, wdt * 0.72, depth - 1); branch(ex, ey, ang + 0.5, len * 0.72, wdt * 0.72, depth - 1); }
  };
  branch(x, y, -Math.PI / 2, 34 * s, 9 * s, 3);
}

function paintReef(c, d) {
  skyGrad(c, [[0, '#3ec6e0'], [0.4, '#1d8fc9'], [0.78, '#14639e'], [1, '#0d4474']]);
  for (let i = 0; i < 5; i++) {
    const x = 60 + i * 118;
    poly(c, [[x, 0], [x + 44, 0], [x + 96, 360], [x + 30, 360]], 'rgba(220,250,255,.13)');
  }
  sparkleField(c, 71, 80, 0, 0, W, 420, 'rgba(220,250,255,.5)', 2);
  /* distant reef silhouettes */
  poly(c, [[0, 430], [90, 368], [190, 420], [300, 376], [430, 424], [530, 380], [600, 416], [600, 540], [0, 540]], 'rgba(13,68,116,.55)');
  /* sandy floor */
  poly(c, [[0, 478], [180, 452], [400, 472], [600, 456], [600, 540], [0, 540]], '#e8d29a');
  poly(c, [[0, 500], [220, 480], [460, 496], [600, 486], [600, 540], [0, 540]], '#dcc084');
  const rnd = seeded(73);
  for (let i = 0; i < 60; i++) ell(c, rnd() * W, 478 + rnd() * 56, 2.5 + rnd() * 5, 1.6, 'rgba(170,140,80,.55)');
  /* fish school sweeping across the top */
  const schoolCols = ['#ffb03a', '#ff8fa3', '#ffd873', '#ff9d5c', '#ffb03a', '#ff8fa3'];
  const schoolXY = [[120, 108], [172, 88], [224, 112], [150, 142], [206, 148], [262, 92]];
  schoolXY.forEach(([x, y], i) => fish(c, x, y, 0.92, i === 2 && d.has('r4') ? '#4a7ae0' : schoolCols[i], false));
  fish(c, 520, 250, 0.8, '#7ae0d4', true); fish(c, 468, 282, 0.68, '#ffd873', true);
  fish(c, 84, 262, 0.74, '#c86bff', false);
  /* jellyfish drifting top-right */
  if (!d.has('r5')) {
    glow(c, 512, 132, 52, 'rgba(255,160,220,.45)');
    c.fillStyle = 'rgba(255,170,225,.88)'; c.beginPath(); c.arc(512, 138, 30, Math.PI, 0); c.fill();
    ell(c, 512, 138, 30, 8, 'rgba(255,140,210,.9)');
    circ(c, 500, 122, 5, 'rgba(255,255,255,.65)'); circ(c, 522, 116, 4, 'rgba(255,255,255,.65)');
    for (let i = -2; i <= 2; i++)
      curve(c, [[512 + i * 11, 144], [512 + i * 14, 172], [512 + i * 9, 198]], 'rgba(255,170,225,.8)', 4);
  }
  /* sea turtle gliding centre */
  ell(c, 300, 238, 74, 46, '#3f9e63');
  ell(c, 300, 232, 62, 38, '#57b874');
  const shellSpots = [[268, 216], [302, 208], [334, 220], [282, 244], [320, 246], [300, 228]];
  shellSpots.forEach(([x, y], i) => {
    if (i === 5 && d.has('r1')) return;
    poly(c, [[x, y - 13], [x + 12, y - 6], [x + 12, y + 8], [x, y + 14], [x - 12, y + 8], [x - 12, y - 6]], '#2e7a4a');
  });
  circ(c, 386, 228, 19, '#7ac78a'); circ(c, 392, 223, 3.2, '#0d2438');
  curve(c, [[394, 236], [402, 234], [406, 228]], '#2e7a4a', 2.4);
  ell(c, 252, 282, 30, 12, '#7ac78a', 0.6); ell(c, 348, 284, 30, 12, '#7ac78a', -0.6);
  ell(c, 232, 216, 24, 10, '#7ac78a', -0.7);
  /* seahorse curled by the coral */
  const horseCol = d.has('r8') ? '#4a7ae0' : '#ffb03a';
  curve(c, [[420, 268], [402, 292], [406, 322], [428, 336], [442, 324], [432, 310]], horseCol, 15);
  ell(c, 424, 262, 15, 11, horseCol, -0.4); poly(c, [[436, 258], [456, 264], [436, 270]], horseCol);
  circ(c, 428, 258, 2.8, '#0d2438');
  poly(c, [[412, 250], [406, 234], [420, 246]], horseCol);
  ell(c, 398, 296, 13, 7, 'rgba(255,220,150,.85)', -0.7);
  line(c, 408, 292, 424, 298, 'rgba(160,90,20,.55)', 3); line(c, 408, 308, 424, 312, 'rgba(160,90,20,.55)', 3);
  /* coral gardens left and right */
  coralBranch(c, 66, 500, 1.15, '#ff7a8a'); coralBranch(c, 116, 508, 0.85, '#ff9d5c');
  coralBranch(c, 540, 504, 1.05, '#c86bff'); coralBranch(c, 492, 512, 0.75, '#ff7a8a');
  const anemone = (x, y, col) => { for (let i = -3; i <= 3; i++) curve(c, [[x, y], [x + i * 6, y - 18], [x + i * 9, y - 30]], col, 5); circ(c, x, y, 9, col); };
  anemone(176, 500, '#2ee6c8'); anemone(448, 506, '#ff8fa3');
  const weed = (x, y, s) => { for (let i = -1; i <= 1; i++) curve(c, [[x + i * 9, y], [x + i * 14, y - 44 * s], [x + i * 7, y - 82 * s]], '#2e9e6a', 6); };
  weed(216, 512, 1); weed(388, 516, 0.85); weed(28, 516, 0.9); weed(574, 514, 1);
  /* treasure chest, bottom-left */
  rr(c, 96, 452, 96, 52, 6, '#7a4a26');
  for (let i = 0; i < 3; i++) line(c, 100, 466 + i * 14, 188, 466 + i * 14, 'rgba(40,22,10,.55)', 3);
  rr(c, 96, 452, 14, 52, 4, '#e8b64a'); rr(c, 178, 452, 14, 52, 4, '#e8b64a');
  if (d.has('r3')) {
    rr(c, 96, 438, 96, 18, 8, '#8a5a30'); rr(c, 96, 438, 14, 18, 4, '#e8b64a'); rr(c, 178, 438, 14, 18, 4, '#e8b64a');
  } else {
    c.save(); c.translate(96, 452); c.rotate(-0.62);
    rr(c, 0, -20, 96, 22, 9, '#8a5a30'); rr(c, 0, -20, 14, 22, 4, '#e8b64a'); rr(c, 82, -20, 14, 22, 4, '#e8b64a');
    c.restore();
    circ(c, 118, 448, 8, '#ffd873'); circ(c, 140, 442, 9, '#ffe9a8'); circ(c, 162, 448, 8, '#ffd873');
    star(c, 130, 436, 8, '#ff5964'); star(c, 154, 434, 7, '#2ee6c8');
    glow(c, 144, 444, 44, 'rgba(255,220,130,.55)');
  }
  rr(c, 136, 470, 16, 20, 4, '#e8b64a'); circ(c, 144, 478, 4, '#7a5a20');
  /* crab blowing bubbles beside the chest */
  ell(c, 66, 448, 22, 15, '#e85a4a'); circ(c, 58, 434, 4.5, '#e85a4a'); circ(c, 74, 434, 4.5, '#e85a4a');
  circ(c, 58, 433, 2, '#0d2438'); circ(c, 74, 433, 2, '#0d2438');
  circ(c, 38, 438, 11, '#e85a4a'); circ(c, 94, 438, 11, '#e85a4a');
  for (let i = 0; i < 3; i++) { line(c, 48, 458, 32, 468 + i * 4, '#c94a3a', 4); line(c, 84, 458, 100, 468 + i * 4, '#c94a3a', 4); }
  if (!d.has('r7')) {
    [[52, 408, 7], [66, 388, 9], [50, 364, 6], [72, 342, 8]].forEach(([x, y, r]) => {
      c.strokeStyle = 'rgba(230,250,255,.9)'; c.lineWidth = 2.2;
      c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); circ(c, x - r * 0.35, y - r * 0.35, r * 0.28, 'rgba(255,255,255,.85)');
    });
  }
  /* octopus waving bottom-right */
  const octo = d.has('r2') ? '#1d9e9a' : '#9a5ac9';
  c.fillStyle = octo; c.beginPath(); c.arc(478, 438, 34, Math.PI, 0); c.fill();
  rr(c, 444, 434, 68, 16, 8, octo);
  for (let i = 0; i < 5; i++) {
    const x = 450 + i * 14;
    curve(c, [[x, 448], [x - 6, 470], [x + (i % 2 ? 8 : -8), 484]], octo, 11);
  }
  curve(c, [[510, 430], [534, 414], [540, 392]], octo, 12); circ(c, 541, 388, 8, octo);
  circ(c, 466, 428, 5, '#fff'); circ(c, 490, 428, 5, '#fff');
  circ(c, 467, 429, 2.6, '#0d2438'); circ(c, 491, 429, 2.6, '#0d2438');
  curve(c, [[470, 442], [478, 447], [486, 442]], '#0d2438', 2.6);
  circ(c, 458, 440, 5, 'rgba(255,160,190,.75)'); circ(c, 498, 440, 5, 'rgba(255,160,190,.75)');
  circ(c, 462, 408, 4, 'rgba(255,255,255,.5)'); circ(c, 492, 402, 3.2, 'rgba(255,255,255,.5)');
  /* starfish + shells on the sand */
  star(c, 352, 492, 21, d.has('r6') ? '#9a5ac9' : '#ff8c42', 0.3);
  circ(c, 352, 492, 4, 'rgba(255,255,255,.7)');
  star(c, 262, 508, 13, '#ff8fa3', -0.2);
  ell(c, 300, 520, 13, 8, '#f3d8e8'); curve(c, [[290, 520], [300, 512], [310, 520]], '#c98ab0', 2.2);
  ell(c, 412, 522, 11, 7, '#ffe9c9');
  vignette(c);
}
