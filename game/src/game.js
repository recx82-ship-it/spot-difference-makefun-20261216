/* game.js — Twinlight Atlas rules: four scenes, eight quiet changes each.
   Click either twin to mark a difference. Streaks pay, wrong clicks cost
   five seconds, hints ring the neighbourhood of one unfound change. */
'use strict';

const LEVELS = [
  { name: 'Emberwick Harbour', sub: 'dusk · gentle', seconds: 150, paint: paintHarbour, diffs: [
    { id: 'h1', x: 102, y: 222, r: 40, label: 'the lighthouse bands changed colour' },
    { id: 'h2', x: 346, y: 242, r: 38, label: 'the sail emblem became a crescent moon' },
    { id: 'h3', x: 335, y: 131, r: 34, label: 'the red pennant vanished from the mast' },
    { id: 'h4', x: 496, y: 112, r: 34, label: 'one gull left the flock' },
    { id: 'h5', x: 168, y: 448, r: 34, label: 'the middle dock lantern turned violet' },
    { id: 'h6', x: 150, y: 465, r: 42, label: 'the dock cat changed its coat' },
    { id: 'h7', x: 547, y: 312, r: 34, label: 'a cottage window went dark' },
    { id: 'h8', x: 532, y: 462, r: 36, label: 'the harbour buoy changed colour' } ] },
  { name: 'Starwatch Observatory', sub: 'night · trickier', seconds: 140, paint: paintAlpine, diffs: [
    { id: 'a1', x: 492, y: 78, r: 44, label: 'the crescent moon filled in' },
    { id: 'a2', x: 300, y: 105, r: 52, label: 'an aurora ribbon changed colour' },
    { id: 'a3', x: 488, y: 252, r: 52, label: 'the telescope swung to a new star' },
    { id: 'a4', x: 143, y: 367, r: 36, label: 'the cabin window went dark' },
    { id: 'a5', x: 502, y: 402, r: 38, label: 'the snowman swapped scarf colours' },
    { id: 'a6', x: 178, y: 442, r: 38, label: 'the fox lost its white tail tip' },
    { id: 'a7', x: 52, y: 306, r: 38, label: 'the star left the tallest pine' },
    { id: 'a8', x: 206, y: 230, r: 40, label: 'a puff of chimney smoke is missing' } ] },
  { name: 'The Amber Oasis', sub: 'midday · busy', seconds: 130, paint: paintOasis, diffs: [
    { id: 'o1', x: 123, y: 248, r: 40, label: 'the tall palm lost its dates' },
    { id: 'o2', x: 305, y: 345, r: 44, label: 'a tent stripe changed colour' },
    { id: 'o3', x: 452, y: 403, r: 44, label: 'the camel blanket changed colour' },
    { id: 'o4', x: 121, y: 371, r: 48, label: 'the market awning changed colour' },
    { id: 'o5', x: 548, y: 466, r: 38, label: 'a clay pot vanished from the row' },
    { id: 'o6', x: 468, y: 118, r: 34, label: 'one bird left the sky' },
    { id: 'o7', x: 300, y: 482, r: 40, label: 'the rug diamond changed colour' },
    { id: 'o8', x: 300, y: 198, r: 36, label: 'the tent lantern went out' } ] },
  { name: 'Coral Kingdom', sub: 'deep · hardest', seconds: 120, paint: paintReef, diffs: [
    { id: 'r1', x: 300, y: 228, r: 42, label: 'a plate vanished from the turtle shell' },
    { id: 'r2', x: 478, y: 438, r: 52, label: 'the octopus changed colour' },
    { id: 'r3', x: 144, y: 444, r: 48, label: 'the treasure chest slammed shut' },
    { id: 'r4', x: 224, y: 112, r: 38, label: 'one fish in the school turned blue' },
    { id: 'r5', x: 512, y: 150, r: 52, label: 'the jellyfish drifted away' },
    { id: 'r6', x: 352, y: 492, r: 38, label: 'the starfish changed colour' },
    { id: 'r7', x: 60, y: 375, r: 48, label: 'the crab stopped blowing bubbles' },
    { id: 'r8', x: 420, y: 300, r: 46, label: 'the seahorse changed colour' } ] }
];

const $ = id => document.getElementById(id);
const cvL = $('cvLeft'), cvR = $('cvRight');
const ctxL = cvL.getContext('2d'), ctxR = cvR.getContext('2d');
const state = {
  level: 0, found: new Set(), score: 0, streak: 0, mistakes: 0,
  hints: 3, hintId: null, hintUntil: 0, secondsLeft: 150, playing: true,
  paused: false, frozen: false, completed: new Set(), wrongMark: null,
  reticle: { x: 300, y: 270, shown: false }, lastTickSecond: -1, startedAt: 0
};
const level = () => LEVELS[state.level];
const remaining = () => level().diffs.length - state.found.size;

function buildLevelBar() {
  const bar = $('levelBar'); bar.innerHTML = '';
  LEVELS.forEach((lv, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'levelBtn' + (i === state.level ? ' active' : '');
    b.innerHTML = '<span>' + (i + 1) + ' · ' + lv.name + (state.completed.has(i) ? ' <span class="done">★</span>' : '') +
      '</span><small>' + lv.sub + ' · ' + lv.diffs.length + ' changes</small>';
    b.addEventListener('click', () => startLevel(i, true));
    bar.appendChild(b);
  });
}
function say(text, bad) {
  const m = $('message'); m.textContent = text; m.className = bad ? 'bad' : '';
}
function fmtTime(s) { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
function refreshHud() {
  $('remainingNum').textContent = remaining();
  $('scoreNum').textContent = state.score;
  $('mistakeNum').textContent = state.mistakes;
  const clock = $('clockNum');
  clock.textContent = fmtTime(state.secondsLeft);
  clock.className = 'stat-num' + (state.secondsLeft <= 20 && state.playing ? ' low' : '');
  $('hintCount').textContent = '×' + state.hints;
  $('hintBtn').disabled = state.hints <= 0 || !state.playing;
  $('pauseBtn').innerHTML = (state.paused ? 'Resume' : 'Pause') + ' <kbd>P</kbd>';
  const fill = $('timeFill');
  fill.style.width = Math.max(0, state.secondsLeft / level().seconds * 100) + '%';
  fill.className = state.secondsLeft <= 20 ? 'low' : '';
  const tray = $('foundTray'); tray.innerHTML = '';
  level().diffs.forEach(d => {
    const pip = document.createElement('span');
    pip.className = 'pip' + (state.found.has(d.id) ? ' found' : '');
    pip.textContent = '✓'; pip.title = state.found.has(d.id) ? d.label : 'still hiding';
    tray.appendChild(pip);
  });
}
function startLevel(i, keepScore) {
  state.level = i; state.found = new Set(); state.streak = 0; state.mistakes = 0;
  state.hints = 3; state.hintId = null; state.wrongMark = null;
  state.secondsLeft = level().seconds; state.playing = true; state.paused = false;
  state.reticle = { x: 300, y: 270, shown: false };
  if (!keepScore) state.score = 0;
  $('overlay').hidden = true;
  $('nameLeft').textContent = level().name;
  $('nameRight').textContent = level().name + ', altered';
  buildLevelBar(); refreshHud();
  say(level().name + ': find all ' + level().diffs.length + ' changes before the light runs out.');
}
function drawMarkers(c, now) {
  for (const d of level().diffs) {
    if (!state.found.has(d.id)) continue;
    const pulse = 1 + Math.sin(now / 320 + d.x) * 0.045;
    c.strokeStyle = '#2ee6c8'; c.lineWidth = 4.5;
    c.beginPath(); c.arc(d.x, d.y, d.r * 0.82 * pulse, 0, 7); c.stroke();
    c.strokeStyle = 'rgba(255,201,77,.95)'; c.lineWidth = 2;
    c.beginPath(); c.arc(d.x, d.y, d.r * 0.82 * pulse + 5, 0, 7); c.stroke();
    const bx = d.x + d.r * 0.62, by = d.y - d.r * 0.62;
    circ(c, bx, by, 12, '#12b886'); c.strokeStyle = '#eafff8'; c.lineWidth = 2.5;
    c.beginPath(); c.arc(bx, by, 12, 0, 7); c.stroke();
    c.strokeStyle = '#fff'; c.lineWidth = 3.4; c.lineCap = 'round'; c.lineJoin = 'round';
    c.beginPath(); c.moveTo(bx - 6, by); c.lineTo(bx - 1.5, by + 5); c.lineTo(bx + 6.5, by - 5.5); c.stroke();
  }
  if (state.hintId && now < state.hintUntil) {
    const d = level().diffs.find(v => v.id === state.hintId);
    if (d && !state.found.has(d.id)) {
      const r = 66 + Math.sin(now / 180) * 9;
      c.strokeStyle = '#ffc94d'; c.lineWidth = 4; c.setLineDash([12, 9]);
      c.beginPath(); c.arc(d.x, d.y, r, 0, 7); c.stroke(); c.setLineDash([]);
      star(c, d.x, d.y - r - 14, 11, '#ffc94d');
    }
  }
  if (state.wrongMark && now - state.wrongMark.at < 750) {
    const m = state.wrongMark, a = 1 - (now - m.at) / 750;
    c.strokeStyle = 'rgba(255,80,100,' + a + ')'; c.lineWidth = 6; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(m.x - 15, m.y - 15); c.lineTo(m.x + 15, m.y + 15);
    c.moveTo(m.x + 15, m.y - 15); c.lineTo(m.x - 15, m.y + 15); c.stroke();
  }
}
function drawReticle(c, now) {
  if (!state.reticle.shown) return;
  const { x, y } = state.reticle;
  c.strokeStyle = '#fff'; c.lineWidth = 3;
  c.beginPath(); c.arc(x, y, 21 + Math.sin(now / 200) * 2, 0, 7); c.stroke();
  c.strokeStyle = '#ffc94d'; c.lineWidth = 2;
  c.beginPath(); c.arc(x, y, 27, 0, 7); c.stroke();
  line(c, x - 34, y, x - 24, y, '#fff', 3); line(c, x + 24, y, x + 34, y, '#fff', 3);
  line(c, x, y - 34, x, y - 24, '#fff', 3); line(c, x, y + 24, x, y + 34, '#fff', 3);
  circ(c, x, y, 3, '#ffc94d');
}
function render(now) {
  level().paint(ctxL, new Set());
  level().paint(ctxR, new Set(level().diffs.map(d => d.id)));
  drawMarkers(ctxL, now); drawMarkers(ctxR, now);
  drawReticle(ctxR, now);
  if (state.paused && state.playing) {
    for (const c of [ctxL, ctxR]) {
      c.fillStyle = 'rgba(10,12,28,.62)'; c.fillRect(0, 0, W, H);
      c.fillStyle = '#f4ecd9'; c.font = '700 34px Georgia, serif'; c.textAlign = 'center';
      c.fillText('Paused', W / 2, H / 2);
    }
  }
}
function endLevel(won) {
  state.playing = false;
  const stars = won ? (state.mistakes === 0 && state.hints === 3 ? 3 : state.mistakes <= 3 ? 2 : 1) : 0;
  if (won) {
    state.completed.add(state.level);
    const bonus = Math.ceil(state.secondsLeft) * 4;
    state.score += bonus; Chime.win();
    $('overlayStars').textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
    $('overlayTitle').textContent = state.level === LEVELS.length - 1 ? 'Atlas complete!' : level().name + ' solved';
    $('overlayText').textContent = 'Every change found with ' + fmtTime(state.secondsLeft) +
      ' to spare (+' + bonus + ' time bonus). Score ' + state.score + ' · mistakes ' + state.mistakes + '.';
    $('overlayMain').textContent = state.level === LEVELS.length - 1 ? 'Play the atlas again' : 'Next scene →';
  } else {
    Chime.lose();
    $('overlayStars').textContent = '☆☆☆';
    $('overlayTitle').textContent = 'The light ran out';
    $('overlayText').textContent = remaining() + ' change' + (remaining() === 1 ? '' : 's') +
      ' still hiding in ' + level().name + '. Hints ring the neighbourhood — spend one early.';
    $('overlayMain').textContent = 'Try this scene again';
  }
  $('overlay').hidden = false;
  buildLevelBar(); refreshHud();
}
function mark(x, y, panelEl) {
  if (!state.playing || state.paused) return;
  const hit = level().diffs.find(d => !state.found.has(d.id) &&
    Math.hypot(x - d.x, y - d.y) <= Math.max(d.r, 34));
  if (hit) {
    state.found.add(hit.id); state.streak++;
    const gained = 150 + (state.streak - 1) * 25;
    state.score += gained; Chime.found(state.streak);
    if (state.hintId === hit.id) state.hintId = null;
    say('Found — ' + hit.label + '. +' + gained + (state.streak > 1 ? '  ·  streak ×' + state.streak : '') +
      '  ·  ' + remaining() + ' to go.');
    if (remaining() === 0) { refreshHud(); endLevel(true); return; }
  } else {
    const already = level().diffs.some(d => state.found.has(d.id) && Math.hypot(x - d.x, y - d.y) <= d.r);
    if (already) { say('That one is already ringed — ' + remaining() + ' still hiding.'); return; }
    state.mistakes++; state.streak = 0; state.score = Math.max(0, state.score - 40);
    state.secondsLeft = Math.max(0, state.secondsLeft - 5);
    state.wrongMark = { x, y, at: performance.now() };
    Chime.wrong();
    if (panelEl) { panelEl.classList.remove('shake'); void panelEl.offsetWidth; panelEl.classList.add('shake'); }
    const warm = level().diffs.some(d => !state.found.has(d.id) &&
      Math.hypot(x - d.x, y - d.y) <= d.r * 2.1);
    say(warm ? 'Warm — something changed near that spot. Minus 5 seconds.'
      : 'Not there — minus 5 seconds. Compare one corner at a time.', true);
    if (state.secondsLeft <= 0) { refreshHud(); endLevel(false); return; }
  }
  refreshHud();
}
function canvasPoint(ev, cv) {
  const r = cv.getBoundingClientRect();
  return { x: (ev.clientX - r.left) / r.width * W, y: (ev.clientY - r.top) / r.height * H };
}
cvL.addEventListener('click', ev => { const p = canvasPoint(ev, cvL); mark(p.x, p.y, $('panelLeft')); });
cvR.addEventListener('click', ev => { const p = canvasPoint(ev, cvR); mark(p.x, p.y, $('panelRight')); });

function useHint() {
  if (!state.playing || state.paused || state.hints <= 0) return;
  const open = level().diffs.filter(d => !state.found.has(d.id));
  if (!open.length) return;
  const pick = open[Math.floor(Math.random() * open.length)];
  state.hints--; state.hintId = pick.id; state.hintUntil = performance.now() + 4200;
  state.score = Math.max(0, state.score - 75); Chime.hint();
  say('Hint: something changed inside the golden ring. (−75)');
  refreshHud();
}
$('hintBtn').addEventListener('click', useHint);
$('restartBtn').addEventListener('click', () => startLevel(state.level, true));
$('pauseBtn').addEventListener('click', () => { if (state.playing) { state.paused = !state.paused; refreshHud(); } });
$('overlayRetry').addEventListener('click', () => startLevel(state.level, true));
$('overlayMain').addEventListener('click', () => {
  if (!state.playing && remaining() > 0) startLevel(state.level, true);
  else startLevel((state.level + 1) % LEVELS.length, state.level !== LEVELS.length - 1);
});
document.addEventListener('keydown', ev => {
  const k = ev.key.toLowerCase();
  if (k === 'h') useHint();
  else if (k === 'r') startLevel(state.level, true);
  else if (k === 'p') { if (state.playing) { state.paused = !state.paused; refreshHud(); } }
  else if (k >= '1' && k <= '4') startLevel(Number(k) - 1, true);
  else if (k.startsWith('arrow')) {
    ev.preventDefault(); state.reticle.shown = true;
    const step = ev.shiftKey ? 42 : 16;
    if (k === 'arrowleft') state.reticle.x -= step;
    if (k === 'arrowright') state.reticle.x += step;
    if (k === 'arrowup') state.reticle.y -= step;
    if (k === 'arrowdown') state.reticle.y += step;
    state.reticle.x = Math.min(W - 8, Math.max(8, state.reticle.x));
    state.reticle.y = Math.min(H - 8, Math.max(8, state.reticle.y));
  } else if (k === 'enter' || k === ' ') {
    if (state.reticle.shown) { ev.preventDefault(); mark(state.reticle.x, state.reticle.y, $('panelRight')); }
  }
});

/* Screenshot staging: ?shot=<level>,<found>,<secondsLeft>,<score>,<mistakes>[,hint]
   freezes the clock mid-hunt so a still frame shows real gameplay state. */
function stageShot() {
  const q = new URLSearchParams(location.search).get('shot');
  if (!q) return false;
  const [lv, found, secs, score, mistakes, hint] = q.split(',');
  startLevel(Math.min(3, Math.max(0, Number(lv) || 0)), true);
  level().diffs.slice(0, Number(found) || 0).forEach(d => state.found.add(d.id));
  state.secondsLeft = Number(secs) || 90;
  state.score = Number(score) || 0;
  state.mistakes = Number(mistakes) || 0;
  state.streak = Math.min(4, state.found.size);
  state.frozen = true;
  if (hint === 'hint') {
    const open = level().diffs.find(d => !state.found.has(d.id));
    if (open) { state.hintId = open.id; state.hintUntil = performance.now() + 600000; state.hints = 2; }
  }
  const last = [...state.found].pop();
  const lastDiff = level().diffs.find(d => d.id === last);
  say(lastDiff ? 'Found — ' + lastDiff.label + '.  ·  ' + remaining() + ' to go.'
    : 'Click a spot that differs between the twins — on either picture.');
  refreshHud();
  return true;
}

let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000); lastFrame = now;
  if (state.playing && !state.paused && !state.frozen) {
    state.secondsLeft -= dt;
    const whole = Math.ceil(state.secondsLeft);
    if (whole !== state.lastTickSecond) {
      state.lastTickSecond = whole;
      if (whole <= 10 && whole > 0) Chime.tick();
      refreshHud();
    }
    if (state.secondsLeft <= 0) { state.secondsLeft = 0; refreshHud(); endLevel(false); }
  }
  render(now);
  requestAnimationFrame(frame);
}
if (!stageShot()) startLevel(0, false);
requestAnimationFrame(frame);
