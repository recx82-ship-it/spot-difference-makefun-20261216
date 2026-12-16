/* scenes-harbor-alpine.js — Scene 1 "Emberwick Harbour" and Scene 2 "The
   Starwatch Observatory". Each painter receives the set of active difference
   ids: empty for the original, full for the altered twin. */
'use strict';

function paintHarbour(c, d) {
  skyGrad(c, [[0, '#2b2a5e'], [0.42, '#7a3f6e'], [0.68, '#e2703a'], [0.82, '#f7b733']]);
  sparkleField(c, 11, 46, 0, 0, W, 150, 'rgba(255,240,210,.75)', 1.4);
  glow(c, 330, 322, 150, 'rgba(255,170,60,.55)');
  circ(c, 330, 322, 44, '#ffd873'); circ(c, 330, 322, 38, '#ffe9a8');
  cloud(c, 128, 84, 1.05, 'rgba(90,52,96,.9)'); cloud(c, 452, 62, 0.85, 'rgba(110,58,104,.9)');
  cloud(c, 540, 138, 0.7, 'rgba(214,110,90,.85)'); cloud(c, 215, 150, 0.62, 'rgba(190,90,96,.8)');
  bird(c, 408, 104, 1, '#2b2140'); bird(c, 452, 86, 1.15, '#2b2140');
  if (!d.has('h4')) bird(c, 496, 112, 0.9, '#2b2140');
  bird(c, 262, 74, 0.8, '#2b2140');
  /* far headland + cottages on the right shore */
  poly(c, [[392, 348], [470, 288], [600, 272], [600, 372], [392, 372]], '#3d2c50');
  poly(c, [[392, 348], [470, 288], [600, 272], [600, 292], [478, 306], [410, 356]], '#54386a');
  const cottage = (x, y, s, wall, roof, litWin) => {
    rr(c, x, y, 54 * s, 42 * s, 3, wall);
    poly(c, [[x - 6 * s, y + 2], [x + 60 * s, y + 2], [x + 27 * s, y - 26 * s]], roof);
    rr(c, x + 8 * s, y + 12 * s, 13 * s, 15 * s, 2, litWin ? '#ffd873' : '#241c38');
    rr(c, x + 33 * s, y + 12 * s, 13 * s, 15 * s, 2, '#ffd873');
    rr(c, x + 21 * s, y + 24 * s, 12 * s, 18 * s, 2, '#4a2c20');
  };
  cottage(468, 308, 0.92, '#e8d8b8', '#8e3b4a', true);
  cottage(532, 292, 1.02, '#d9c8e8', '#374a7a', !d.has('h7'));
  cottage(430, 330, 0.72, '#f0e2c4', '#2e6e6a', true);
  pine(c, 588, 300, 0.8, '#22304a'); pine(c, 452, 322, 0.62, '#22304a');
  /* sea */
  const sea = c.createLinearGradient(0, 348, 0, H);
  sea.addColorStop(0, '#b3543e'); sea.addColorStop(0.25, '#5e3a63'); sea.addColorStop(1, '#1d2450');
  c.fillStyle = sea; c.fillRect(0, 348, W, H - 348);
  const rnd = seeded(23);
  for (let i = 0; i < 90; i++) {
    const y = 356 + rnd() * 168, x = rnd() * W, len = 8 + rnd() * 30;
    const nearSun = Math.abs(x - 330) < 70;
    line(c, x, y, x + len, y, nearSun ? 'rgba(255,200,110,.75)' : 'rgba(190,170,230,.34)', 2.2);
  }
  /* lighthouse on its rocks */
  poly(c, [[18, 392], [66, 338], [142, 338], [178, 392], [150, 412], [40, 412]], '#33284a');
  poly(c, [[40, 392], [84, 350], [132, 352], [156, 392]], '#46355f');
  const band = d.has('h1') ? '#1d9e9a' : '#d63c4a';
  poly(c, [[78, 346], [126, 346], [118, 176], [86, 176]], '#f4ecd9');
  poly(c, [[81, 306], [123, 306], [121, 272], [83, 272]], band);
  poly(c, [[84, 238], [120, 238], [118, 206], [86, 206]], band);
  rr(c, 94, 318, 16, 26, 7, '#374a7a'); circ(c, 102, 258, 7, '#ffd873');
  rr(c, 80, 158, 44, 20, 3, '#2b2140');
  glow(c, 102, 150, 58, 'rgba(255,220,130,.8)');
  rr(c, 90, 136, 24, 24, 3, '#ffe9a8');
  poly(c, [[84, 138], [120, 138], [102, 114]], '#d63c4a');
  poly(c, [[114, 146], [268, 104], [268, 150], [114, 158]], 'rgba(255,230,160,.20)');
  /* sailboat centre stage */
  line(c, 318, 356, 318, 122, '#3a2a1c', 5);
  poly(c, [[324, 140], [324, 330], [398, 330]], '#fdf6e3');
  poly(c, [[312, 158], [312, 330], [250, 330]], '#f3dfba');
  poly(c, [[324, 140], [324, 330], [398, 330]], 'rgba(0,0,0,0)');
  curve(c, [[324, 140], [368, 235], [398, 330]], '#d9c8a0', 2.5);
  if (d.has('h2')) { circ(c, 346, 242, 17, '#374a7a'); circ(c, 354, 236, 14, '#fdf6e3'); }
  else star(c, 346, 242, 19, '#e2703a');
  if (!d.has('h3')) poly(c, [[318, 122], [352, 131], [318, 142]], '#d63c4a');
  poly(c, [[238, 334], [404, 334], [378, 372], [266, 372]], '#7a3b2e');
  rr(c, 238, 330, 166, 9, 4, '#a85a3a');
  circ(c, 292, 352, 7, '#ffd873'); circ(c, 322, 352, 7, '#ffd873'); circ(c, 352, 352, 7, '#ffd873');
  ell(c, 322, 384, 86, 7, 'rgba(255,200,130,.35)');
  /* little fishing boat */
  poly(c, [[408, 398], [486, 398], [468, 424], [424, 424]], '#2e6e6a');
  rr(c, 408, 394, 78, 8, 3, '#d9a05a');
  line(c, 448, 396, 448, 356, '#3a2a1c', 4);
  lantern(c, 448, 350, '#ffc94d', 8);
  circ(c, 432, 410, 6, '#f4ecd9'); circ(c, 456, 410, 6, '#f4ecd9');
  ell(c, 448, 432, 44, 5, 'rgba(190,220,255,.3)');
  /* buoy bobbing right of the sailboat */
  const buoyCol = d.has('h8') ? '#2ee6a8' : '#ff5964';
  poly(c, [[518, 452], [546, 452], [538, 478], [526, 478]], buoyCol);
  rr(c, 521, 462, 22, 7, 2, '#f4ecd9'); circ(c, 532, 446, 6, buoyCol);
  ell(c, 532, 484, 26, 4.5, 'rgba(190,220,255,.35)');
  /* dock, crates, cat, lantern string */
  poly(c, [[0, 486], [330, 452], [360, 540], [0, 540]], '#4a3220');
  for (let i = 0; i < 7; i++) line(c, 6, 492 + i * 8, 330 - i * 4, 458 + i * 12, 'rgba(20,12,6,.55)', 2.5);
  for (let i = 0; i < 5; i++) rr(c, 26 + i * 62, 452 + (i % 2) * 6, 10, 62, 3, '#38240f');
  rr(c, 196, 430, 46, 40, 3, '#8a5a30'); rr(c, 204, 404, 38, 32, 3, '#a06a38');
  line(c, 196, 450, 242, 450, '#5e3c1c', 3); line(c, 204, 420, 242, 420, '#5e3c1c', 3);
  circ(c, 262, 446, 17, 'rgba(0,0,0,0)');
  c.strokeStyle = '#c8a86a'; c.lineWidth = 5; c.beginPath(); c.arc(266, 452, 16, 0, 7); c.stroke();
  c.strokeStyle = '#a8874e'; c.beginPath(); c.arc(266, 452, 9, 0, 7); c.stroke();
  const catCol = d.has('h6') ? '#2e2a38' : '#e88b3a';
  ell(c, 140, 474, 26, 15, catCol); circ(c, 164, 460, 13, catCol);
  poly(c, [[154, 452], [158, 438], [164, 450]], catCol); poly(c, [[166, 450], [174, 438], [176, 452]], catCol);
  curve(c, [[116, 478], [96, 466], [98, 446]], catCol, 7);
  circ(c, 168, 458, 2.4, '#1c1428'); line(c, 176, 464, 188, 462, 'rgba(255,255,255,.7)', 1.4);
  if (!d.has('h6')) { line(c, 132, 462, 130, 474, '#b35f22', 3.5); line(c, 144, 460, 143, 474, '#b35f22', 3.5); }
  curve(c, [[30, 424], [150, 452], [300, 428]], 'rgba(20,14,30,.85)', 2.5);
  const lampCols = ['#ffc94d', '#ff8fa3', '#ffc94d', '#7ae0d4', '#ffc94d'];
  const lampXY = [[58, 436], [112, 446], [168, 448], [224, 442], [278, 434]];
  lampXY.forEach(([x, y], i) => lantern(c, x, y, i === 2 && d.has('h5') ? '#c86bff' : lampCols[i], 9));
  vignette(c);
}

function paintAlpine(c, d) {
  skyGrad(c, [[0, '#070d2b'], [0.5, '#14265c'], [0.78, '#274a7c'], [1, '#3a6a9a']]);
  sparkleField(c, 41, 170, 0, 0, W, 300, 'rgba(235,245,255,.9)', 1.7);
  const rndS = seeded(43);
  for (let i = 0; i < 14; i++) star(c, rndS() * W, rndS() * 210, 3.4, 'rgba(255,244,200,.95)');
  /* aurora ribbons */
  const ribbon = (base, col, amp) => {
    c.fillStyle = col; c.beginPath(); c.moveTo(-10, base);
    for (let x = 0; x <= W; x += 40) c.lineTo(x, base + Math.sin(x / 95 + base) * amp);
    for (let x = W; x >= 0; x -= 40) c.lineTo(x, base + 44 + Math.sin(x / 95 + base) * amp);
    c.closePath(); c.fill();
  };
  ribbon(46, 'rgba(46,230,200,.20)', 20);
  ribbon(84, d.has('a2') ? 'rgba(200,107,255,.30)' : 'rgba(90,220,160,.26)', 24);
  ribbon(128, 'rgba(90,160,255,.16)', 18);
  /* moon */
  glow(c, 492, 78, 74, 'rgba(220,235,255,.5)');
  circ(c, 492, 78, 31, '#f2f6ff');
  if (!d.has('a1')) circ(c, 508, 68, 27, '#101c46');
  else { circ(c, 480, 68, 6, '#cfdaf2'); circ(c, 502, 90, 4.5, '#cfdaf2'); circ(c, 488, 84, 3.4, '#dbe6fa'); }
  /* peaks */
  const peak = (x, top, wdt, col) => {
    poly(c, [[x - wdt, 360], [x, top], [x + wdt, 360]], col);
    poly(c, [[x - wdt * 0.34, top + (360 - top) * 0.34], [x, top], [x + wdt * 0.34, top + (360 - top) * 0.34],
      [x + wdt * 0.13, top + (360 - top) * 0.26], [x, top + (360 - top) * 0.38], [x - wdt * 0.15, top + (360 - top) * 0.27]], '#eef6ff');
  };
  peak(96, 150, 150, '#2c4470'); peak(300, 108, 185, '#22365e'); peak(512, 164, 150, '#2c4470');
  peak(196, 212, 130, '#38527e'); peak(428, 224, 128, '#38527e');
  /* snowfield + frozen lake */
  poly(c, [[0, 352], [600, 336], [600, 540], [0, 540]], '#dfeaf8');
  poly(c, [[0, 352], [600, 336], [600, 386], [0, 404]], '#f4faff');
  ell(c, 330, 486, 215, 42, '#a8cdea'); ell(c, 330, 482, 196, 35, '#c2e0f6');
  curve(c, [[190, 478], [280, 466], [380, 480]], 'rgba(255,255,255,.8)', 2.5);
  curve(c, [[250, 500], [340, 490], [450, 500]], 'rgba(255,255,255,.65)', 2.5);
  ell(c, 492, 470, 46, 8, 'rgba(240,248,255,.55)');
  /* observatory on the right knoll */
  ell(c, 452, 366, 104, 26, '#eef6ff');
  rr(c, 404, 292, 96, 66, 6, '#8a93b8'); rr(c, 404, 292, 96, 14, 6, '#6e77a0');
  c.fillStyle = '#c7d2ea'; c.beginPath(); c.arc(452, 294, 52, Math.PI, 0); c.fill();
  c.strokeStyle = '#8a93b8'; c.lineWidth = 3; c.beginPath(); c.arc(452, 294, 52, Math.PI, 0); c.stroke();
  poly(c, [[446, 244], [470, 244], [466, 294], [450, 294]], '#31406e');
  const tilt = d.has('a3') ? 0.5 : -0.62;
  c.save(); c.translate(458, 262); c.rotate(tilt);
  rr(c, -8, -11, 86, 22, 10, '#e8b64a'); rr(c, 62, -13, 20, 26, 6, '#b57f26');
  circ(c, 80, 0, 8, '#9adcf5'); rr(c, -22, -7, 16, 14, 4, '#7a5a20');
  c.restore();
  rr(c, 440, 318, 24, 40, 9, '#31406e'); circ(c, 458, 338, 3, '#ffd873');
  rr(c, 414, 314, 16, 18, 3, '#ffd873'); rr(c, 476, 314, 16, 18, 3, '#ffd873');
  lantern(c, 402, 344, '#ffc94d', 8); lantern(c, 506, 344, '#ffc94d', 8);
  /* cabin left, smoke curling */
  rr(c, 108, 330, 118, 74, 5, '#6e4526');
  for (let i = 0; i < 4; i++) line(c, 112, 348 + i * 16, 222, 348 + i * 16, 'rgba(40,22,10,.5)', 3);
  poly(c, [[94, 334], [240, 334], [167, 282]], '#4a2c18');
  poly(c, [[94, 334], [240, 334], [228, 322], [106, 322]], '#f4faff');
  rr(c, 196, 292, 20, 34, 3, '#7a7f92'); rr(c, 193, 288, 26, 9, 3, '#f4faff');
  const puff = (x, y, r, a) => circ(c, x, y, r, 'rgba(235,242,252,' + a + ')');
  puff(206, 274, 10, .85); puff(198, 254, 13, .7);
  if (!d.has('a8')) puff(206, 230, 16, .55);
  puff(220, 208, 19, .38);
  rr(c, 128, 352, 30, 30, 4, d.has('a4') ? '#1c2748' : '#ffd873');
  line(c, 143, 352, 143, 382, '#6e4526', 3.5); line(c, 128, 367, 158, 367, '#6e4526', 3.5);
  rr(c, 182, 356, 26, 48, 4, '#4a2c18'); circ(c, 201, 382, 3, '#ffd873');
  lantern(c, 172, 344, '#ff9d5c', 7.5);
  /* pines, one wearing a star */
  pine(c, 52, 404, 1.5, '#1d3a3a', true); pine(c, 268, 392, 1.05, '#1d3a3a', true);
  pine(c, 312, 402, 0.85, '#24484a', true); pine(c, 566, 398, 1.25, '#1d3a3a', true);
  pine(c, 84, 440, 1.0, '#24484a', true); pine(c, 540, 440, 0.8, '#24484a', true);
  if (!d.has('a7')) { glow(c, 52, 306, 30, 'rgba(255,220,130,.75)'); star(c, 52, 306, 13, '#ffd873'); }
  /* path of lanterns to the lake */
  [[238, 420], [282, 442], [330, 458]].forEach(([x, y]) => { line(c, x, y + 16, x, y, '#4a3220', 3.5); lantern(c, x, y - 6, '#ffc94d', 7); });
  /* fox crossing the snow */
  ell(c, 228, 462, 30, 14, '#e07038'); circ(c, 256, 450, 12, '#e07038');
  poly(c, [[248, 442], [250, 430], [256, 440]], '#e07038'); poly(c, [[258, 440], [264, 430], [266, 442]], '#e07038');
  poly(c, [[264, 452], [278, 456], [264, 460]], '#f4e2d0'); circ(c, 260, 448, 2.2, '#1c1428');
  curve(c, [[202, 458], [178, 450], [172, 434]], '#e07038', 13);
  if (!d.has('a6')) curve(c, [[178, 446], [172, 434]], '#fdf6ec', 12);
  line(c, 216, 474, 214, 488, '#8a4520', 5); line(c, 242, 474, 244, 488, '#8a4520', 5);
  ell(c, 228, 492, 36, 4.5, 'rgba(140,170,215,.5)');
  /* snowman by the lake */
  circ(c, 502, 452, 27, '#f7fbff'); circ(c, 502, 412, 19, '#f7fbff'); circ(c, 502, 382, 13.5, '#f7fbff');
  circ(c, 497, 379, 2.2, '#1c2438'); circ(c, 507, 379, 2.2, '#1c2438');
  poly(c, [[502, 383], [524, 387], [502, 389]], '#e8762a');
  const scarf = d.has('a5') ? '#1d9e9a' : '#d63c4a';
  rr(c, 486, 392, 33, 9, 4, scarf); rr(c, 510, 398, 10, 24, 4, scarf);
  circ(c, 502, 414, 3, '#31406e'); circ(c, 502, 428, 3, '#31406e');
  line(c, 482, 408, 452, 392, '#6e4526', 4); line(c, 522, 408, 550, 388, '#6e4526', 4);
  ell(c, 502, 482, 34, 5, 'rgba(140,170,215,.5)');
  sparkleField(c, 47, 60, 0, 380, W, 535, 'rgba(255,255,255,.9)', 1.5);
  vignette(c);
}
