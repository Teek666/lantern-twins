// Lantern Twins — spot the difference. Two near-identical scenes; tap a
// difference on either panel and a ring marks it on both. Three levels,
// seven differences each, hints, timer, misses and a score per level.
import { LEVELS, W, H } from './scenes.js';
import { sfx, setMuted, isMuted } from './audio.js';

const $ = (id) => document.getElementById(id);
const canvasA = $('canvas-a');
const canvasB = $('canvas-b');
const ctxA = canvasA.getContext('2d');
const ctxB = canvasB.getContext('2d');

const HINTS_PER_LEVEL = 3;

const state = {
  screen: 'cover',        // cover | playing | complete | win
  level: 0,
  found: new Set(),
  mistakes: 0,
  hintsLeft: HINTS_PER_LEVEL,
  hintsUsed: 0,
  startedAt: 0,
  elapsed: 0,             // seconds, frozen when not playing
  timerId: null,
  hintPulse: null,        // {index, until}
  wrongFlash: null,       // {panel, x, y, until}
  scores: [null, null, null],
  shot: null,
};

// Best scores persist locally; guarded so file:// and private modes work.
const best = (() => {
  try { return JSON.parse(localStorage.getItem('lantern-twins-best') || '{}'); }
  catch { return {}; }
})();
function saveBest() {
  try { localStorage.setItem('lantern-twins-best', JSON.stringify(best)); } catch { /* offline play still fine */ }
}

// ------------------------------------------------------------ rendering
function drawPanel(ctx, variant) {
  const level = LEVELS[state.level];
  ctx.clearRect(0, 0, W, H);
  level.draw(ctx, variant);
  // rings on found differences, on BOTH panels
  for (const i of state.found) {
    const d = level.diffs[i];
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r * 0.72, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.95)';
    ctx.lineWidth = 7;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r * 0.72, 0, Math.PI * 2);
    ctx.strokeStyle = '#ffb340';
    ctx.lineWidth = 4;
    ctx.stroke();
    // numbered badge
    const bx = d.x + d.r * 0.52;
    const by = d.y - d.r * 0.52;
    ctx.beginPath();
    ctx.arc(bx, by, 13, 0, Math.PI * 2);
    ctx.fillStyle = '#ffb340';
    ctx.fill();
    ctx.strokeStyle = '#7a4a10';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#3a2410';
    ctx.font = 'bold 15px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String([...state.found].indexOf(i) + 1), bx, by + 1);
  }
  // hint pulse
  if (state.hintPulse && performance.now() < state.hintPulse.until) {
    const d = level.diffs[state.hintPulse.index];
    const t = (state.hintPulse.until - performance.now()) / 1600;
    const r = d.r * (0.55 + 0.35 * Math.abs(Math.sin(t * Math.PI * 3)));
    ctx.beginPath();
    ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(120,220,255,0.95)';
    ctx.lineWidth = 5;
    ctx.setLineDash([10, 7]);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  // wrong-tap X flash
  if (state.wrongFlash && state.wrongFlash.panel === variant
      && performance.now() < state.wrongFlash.until) {
    const { x, y } = state.wrongFlash;
    ctx.strokeStyle = 'rgba(255,80,60,0.95)';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x - 16, y - 16); ctx.lineTo(x + 16, y + 16);
    ctx.moveTo(x + 16, y - 16); ctx.lineTo(x - 16, y + 16);
    ctx.stroke();
  }
}

function render() {
  drawPanel(ctxA, 0);
  drawPanel(ctxB, 1);
}

let rafId = null;
function animate() {
  render();
  const now = performance.now();
  if ((state.hintPulse && now < state.hintPulse.until)
      || (state.wrongFlash && now < state.wrongFlash.until)) {
    rafId = requestAnimationFrame(animate);
  } else {
    state.hintPulse = null;
    state.wrongFlash = null;
    render();
    rafId = null;
  }
}
function kickAnimation() {
  if (!rafId) rafId = requestAnimationFrame(animate);
}

// ------------------------------------------------------------ HUD
function fmtTime(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

function updateHud() {
  const level = LEVELS[state.level];
  const remaining = level.diffs.length - state.found.size;
  $('level-name').textContent = `${level.name} — ${level.sub.split('·')[0].trim()}`;
  $('remaining').textContent = remaining === 1 ? '1 left' : `${remaining} left`;
  $('timer').textContent = fmtTime(state.elapsed);
  $('mistakes').textContent = String(state.mistakes);
  $('hints-left').textContent = String(state.hintsLeft);
  $('btn-hint').disabled = state.screen !== 'playing' || state.hintsLeft <= 0;
  const dots = $('found-dots');
  dots.innerHTML = '';
  level.diffs.forEach((_, i) => {
    const dot = document.createElement('span');
    dot.className = 'dot' + (state.found.has(i) ? ' found' : '');
    dots.appendChild(dot);
  });
}

function startTimer() {
  stopTimer();
  state.startedAt = performance.now() - state.elapsed * 1000;
  state.timerId = setInterval(() => {
    state.elapsed = (performance.now() - state.startedAt) / 1000;
    $('timer').textContent = fmtTime(state.elapsed);
  }, 250);
}
function stopTimer() {
  if (state.timerId) clearInterval(state.timerId);
  state.timerId = null;
}

// ------------------------------------------------------------ flow
function startLevel(i) {
  state.level = i;
  state.screen = 'playing';
  state.found = new Set();
  state.mistakes = 0;
  state.hintsLeft = HINTS_PER_LEVEL;
  state.hintsUsed = 0;
  state.elapsed = 0;
  state.hintPulse = null;
  state.wrongFlash = null;
  hideOverlay();
  render();
  updateHud();
  if (!state.shot) startTimer();
}

function levelScore() {
  return Math.max(100, Math.round(
    1000 - state.elapsed * 2 - state.mistakes * 25 - state.hintsUsed * 50,
  ));
}

function completeLevel() {
  stopTimer();
  const score = levelScore();
  state.scores[state.level] = score;
  const id = LEVELS[state.level].id;
  if (!best[id] || score > best[id]) { best[id] = score; saveBest(); }
  const last = state.level === LEVELS.length - 1;
  if (last && state.scores.every((s) => s !== null)) {
    state.screen = 'win';
    sfx.win();
    showWin();
  } else {
    state.screen = 'complete';
    sfx.complete();
    showComplete(score, last);
  }
  updateHud();
}

// ------------------------------------------------------------ input
function panelTap(variant, ev) {
  if (state.screen !== 'playing') return;
  const canvas = variant === 0 ? canvasA : canvasB;
  const rect = canvas.getBoundingClientRect();
  const x = (ev.clientX - rect.left) / rect.width * W;
  const y = (ev.clientY - rect.top) / rect.height * H;
  const level = LEVELS[state.level];
  let hit = -1;
  let hitDist = Infinity;
  level.diffs.forEach((d, i) => {
    if (state.found.has(i)) return;
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= Math.max(d.r, 42) && dist < hitDist) { hit = i; hitDist = dist; }
  });
  if (hit >= 0) {
    state.found.add(hit);
    sfx.found();
    render();
    updateHud();
    if (state.found.size === level.diffs.length) {
      setTimeout(completeLevel, 650);
    }
  } else {
    state.mistakes += 1;
    state.wrongFlash = { panel: variant, x, y, until: performance.now() + 550 };
    sfx.wrong();
    updateHud();
    kickAnimation();
  }
}
canvasA.addEventListener('pointerdown', (ev) => panelTap(0, ev));
canvasB.addEventListener('pointerdown', (ev) => panelTap(1, ev));

$('btn-hint').addEventListener('click', () => {
  if (state.screen !== 'playing' || state.hintsLeft <= 0) return;
  const level = LEVELS[state.level];
  const unfound = level.diffs.map((_, i) => i).filter((i) => !state.found.has(i));
  if (!unfound.length) return;
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  state.hintPulse = {
    index: unfound[Math.floor(Math.random() * unfound.length)],
    until: performance.now() + 1600,
  };
  sfx.hint();
  updateHud();
  kickAnimation();
});

$('btn-mute').addEventListener('click', () => {
  setMuted(!isMuted());
  $('btn-mute').textContent = isMuted() ? '🔇' : '🔊';
});

$('btn-levels').addEventListener('click', () => {
  stopTimer();
  state.screen = 'cover';
  showCover();
  updateHud();
});

// ------------------------------------------------------------ overlays
const overlay = $('overlay');
const card = $('overlay-card');
function hideOverlay() { overlay.classList.remove('show'); }
function showOverlay(html) {
  card.innerHTML = html;
  overlay.classList.add('show');
}

function showCover() {
  showOverlay(`
    <h1>🏮 Lantern Twins</h1>
    <p class="sub">Spot the Difference</p>
    <p class="how">Teek the lantern frog keeps finding his evenings slightly
    <em>rearranged</em>. Each scene is drawn twice — the twin hides
    <strong>7 differences</strong>. Tap one on either picture and a ring marks
    it on both. Fewer misses, hints and seconds mean a better score.</p>
    <div class="level-cards">
      ${LEVELS.map((l, i) => `
        <button class="level-card" type="button" data-level="${i}">
          <canvas width="${W}" height="${H}"></canvas>
          <div class="lc-name">${l.name}</div>
          <div class="lc-meta">${l.sub} · 7 differences</div>
          <div class="lc-best">${best[l.id] ? `★ best ${best[l.id]}` : ''}</div>
        </button>`).join('')}
    </div>
  `);
  card.querySelectorAll('.level-card').forEach((btn, i) => {
    const c = btn.querySelector('canvas');
    LEVELS[i].draw(c.getContext('2d'), 0);
    btn.addEventListener('click', () => { sfx.tap(); startLevel(i); });
  });
}

function scoreRows(score) {
  return `
    <div class="score-table">
      <div><span>Time</span><span>${fmtTime(state.elapsed)}</span></div>
      <div><span>Misses</span><span>${state.mistakes}</span></div>
      <div><span>Hints used</span><span>${state.hintsUsed}</span></div>
      <div class="total"><span>Score</span><span>${score}</span></div>
    </div>`;
}

function showComplete(score, last) {
  showOverlay(`
    <h2>✨ ${LEVELS[state.level].name} — solved!</h2>
    <p class="sub">All 7 differences found.</p>
    ${scoreRows(score)}
    <div class="overlay-btns">
      ${last ? '' : `<button class="big-btn" id="ov-next" type="button">Next scene ▶</button>`}
      <button class="big-btn secondary" id="ov-replay" type="button">↻ Replay</button>
      <button class="big-btn secondary" id="ov-levels" type="button">☰ Levels</button>
    </div>
  `);
  const next = $('ov-next');
  if (next) next.addEventListener('click', () => startLevel(state.level + 1));
  $('ov-replay').addEventListener('click', () => startLevel(state.level));
  $('ov-levels').addEventListener('click', () => { state.screen = 'cover'; showCover(); });
}

function showWin() {
  const total = state.scores.reduce((a, b) => a + b, 0);
  showOverlay(`
    <h2>🏮 Every twin unmasked!</h2>
    <p class="sub">Teek's evenings are back in order — tavern, market and harbour.</p>
    <div class="score-table">
      ${LEVELS.map((l, i) => `<div><span>${l.name}</span><span>${state.scores[i]}</span></div>`).join('')}
      <div class="total"><span>Total</span><span>${total}</span></div>
    </div>
    <div class="overlay-btns">
      <button class="big-btn" id="ov-again" type="button">↻ Play again</button>
      <button class="big-btn secondary" id="ov-levels" type="button">☰ Levels</button>
    </div>
  `);
  $('ov-again').addEventListener('click', () => {
    state.scores = [null, null, null];
    startLevel(0);
  });
  $('ov-levels').addEventListener('click', () => { state.screen = 'cover'; showCover(); });
}

// ------------------------------------------------------------ boot / shots
// ?shot=cover|level1|level3|win renders a fixed mid-game state for the
// entry screenshots: real game state, rings on found differences, several
// still unfound, remaining counter visible.
function boot() {
  const params = new URLSearchParams(location.search);
  state.shot = params.get('shot');
  if (state.shot === 'level1' || state.shot === 'level3') {
    const idx = state.shot === 'level1' ? 0 : 2;
    startLevel(idx);
    state.found = new Set([0, 2, 4]);
    state.mistakes = 1;
    state.hintsLeft = 2;
    state.hintsUsed = 1;
    state.elapsed = idx === 0 ? 47 : 83;
    render();
    updateHud();
  } else if (state.shot === 'win') {
    startLevel(2);
    state.found = new Set([0, 1, 2, 3, 4, 5, 6]);
    state.mistakes = 2;
    state.hintsUsed = 1;
    state.elapsed = 96;
    state.scores = [812, 764, 705];
    render();
    updateHud();
    state.screen = 'win';
    showWin();
  } else {
    state.level = 0;
    render();
    updateHud();
    showCover();
  }
}
boot();

// Debug hook for automated playthrough checks.
window.__lanternTwins = { state, startLevel, LEVELS };
