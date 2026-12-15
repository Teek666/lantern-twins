// The three scenes of Lantern Twins. Each scene is drawn twice from the same
// code — variant 0 (original) and variant 1 (twin) — and the twin differs
// in exactly the seven places listed in `diffs`. Hit-testing uses those
// same coordinates, so what you see is exactly what you tap.
import { rr, circle, ellipse, line, lantern, frog, cat, barrel, bottle, mug, signBoard, gull } from './art.js';

export const W = 640;
export const H = 480;

// ---------------------------------------------------------------- Level 1
function drawTavern(ctx, v) {
  // wall + floor
  const wall = ctx.createLinearGradient(0, 0, 0, 480);
  wall.addColorStop(0, '#6b4226');
  wall.addColorStop(0.72, '#59351d');
  wall.addColorStop(0.72, '#4a2c15');
  wall.addColorStop(1, '#3a2210');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(30,16,6,0.35)';
  ctx.lineWidth = 2;
  for (let x = 40; x < W; x += 64) line(ctx, x, 0, x, 346, 'rgba(30,16,6,0.30)', 2);
  for (let i = 0; i < 4; i++) line(ctx, 0, 362 + i * 32, W, 362 + i * 32, 'rgba(20,10,4,0.45)', 2);
  // top beam + posts
  ctx.fillStyle = '#3d2612';
  ctx.fillRect(0, 0, W, 26);
  ctx.fillRect(0, 0, 18, H);
  ctx.fillRect(W - 18, 0, 18, H);

  // hanging lanterns (middle one is dark in the twin)
  for (const [lx, isMiddle] of [[92, false], [320, true], [548, false]]) {
    line(ctx, lx, 26, lx, 66, '#2e1c0c', 3);
    lantern(ctx, lx, 94, 1.05, { lit: !(v === 1 && isMiddle) });
  }

  // inn sign (text changes in the twin)
  line(ctx, 250, 118, 250, 130, '#2e1c0c', 3);
  line(ctx, 390, 118, 390, 130, '#2e1c0c', 3);
  signBoard(ctx, 320, 152, 248, 46, v === 1 ? 'MOONLIGHT INN' : 'LANTERN INN', { size: 25 });

  // window with night sky (moon gone in the twin)
  ctx.fillStyle = '#2e1c0c';
  rr(ctx, 34, 148, 126, 156, 6); ctx.fill();
  const sky = ctx.createLinearGradient(0, 154, 0, 298);
  sky.addColorStop(0, '#16264d');
  sky.addColorStop(1, '#2c4470');
  ctx.fillStyle = sky;
  rr(ctx, 42, 156, 110, 140, 4); ctx.fill();
  for (const [sx, sy] of [[62, 178], [92, 166], [132, 200], [70, 226], [118, 248], [58, 268]]) {
    circle(ctx, sx, sy, 2.2, '#ffeeb8');
  }
  if (v === 0) {
    circle(ctx, 122, 188, 17, '#f5e9c0');
    circle(ctx, 114, 182, 14, '#22355c');
  }
  line(ctx, 97, 156, 97, 296, '#2e1c0c', 5);
  line(ctx, 42, 226, 152, 226, '#2e1c0c', 5);
  // curtains
  ctx.fillStyle = '#a83a2e';
  ctx.beginPath();
  ctx.moveTo(42, 156); ctx.lineTo(74, 156); ctx.quadraticCurveTo(58, 226, 70, 296);
  ctx.lineTo(42, 296); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(152, 156); ctx.lineTo(120, 156); ctx.quadraticCurveTo(136, 226, 124, 296);
  ctx.lineTo(152, 296); ctx.closePath(); ctx.fill();

  // shelves of bottles (one bottle changes colour in the twin)
  for (const sy of [196, 252]) {
    ctx.fillStyle = '#3d2612';
    rr(ctx, 438, sy, 172, 9, 3); ctx.fill();
  }
  const shelfBottles = [
    [458, 196, 44, '#3f7a4e'], [486, 196, 54, '#7a3a5e'], [514, 196, 48, null],
    [544, 196, 56, '#2e5e7a'], [574, 196, 42, '#8a6a2e'], [598, 196, 50, '#5e7a2e'],
    [458, 252, 40, '#7a4a2e'], [488, 252, 48, '#2e7a6e'], [518, 252, 38, '#a83a2e'],
    [548, 252, 46, '#4e5e9e'], [580, 252, 40, '#7a7a2e'],
  ];
  for (const [bx, by, bh, col] of shelfBottles) {
    bottle(ctx, bx, by, bh, col || (v === 1 ? '#2e9e5e' : '#c23c2e'));
  }

  // fireplace (right) with fire, mantel candles
  ctx.fillStyle = '#5e4a3a';
  rr(ctx, 472, 318, 140, 142, 6); ctx.fill();
  ctx.strokeStyle = 'rgba(30,20,12,0.5)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) line(ctx, 472, 352 + i * 28, 612, 352 + i * 28, 'rgba(30,20,12,0.5)', 2);
  ctx.fillStyle = '#3d2612';
  rr(ctx, 462, 306, 160, 14, 4); ctx.fill();
  ctx.fillStyle = '#241407';
  ctx.beginPath();
  ctx.moveTo(500, 460); ctx.lineTo(500, 392);
  ctx.quadraticCurveTo(542, 356, 584, 392);
  ctx.lineTo(584, 460); ctx.closePath(); ctx.fill();
  const fire = ctx.createRadialGradient(542, 440, 4, 542, 430, 66);
  fire.addColorStop(0, 'rgba(255,190,80,0.9)');
  fire.addColorStop(1, 'rgba(255,90,20,0)');
  ctx.fillStyle = fire;
  ctx.beginPath(); ctx.arc(542, 430, 66, 0, Math.PI * 2); ctx.fill();
  for (const [fx, fh, col] of [[522, 44, '#e86a1e'], [542, 60, '#f59a2e'], [562, 42, '#e86a1e'], [542, 36, '#ffd968']]) {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(fx - 13, 458);
    ctx.quadraticCurveTo(fx - 4, 458 - fh * 0.6, fx, 458 - fh);
    ctx.quadraticCurveTo(fx + 6, 458 - fh * 0.55, fx + 13, 458);
    ctx.closePath(); ctx.fill();
  }
  line(ctx, 516, 458, 568, 450, '#4a2c15', 9);
  line(ctx, 518, 450, 566, 458, '#5e3a1c', 9);
  for (const cx of [486, 598]) {
    ctx.fillStyle = '#f3ead8';
    rr(ctx, cx - 4, 282, 8, 24, 2); ctx.fill();
    ellipse(ctx, cx, 276, 4.5, 7, '#ffb340');
    circle(ctx, cx, 277, 2.2, '#fff3c4');
  }

  // wall clock above the fireplace (hands move in the twin)
  circle(ctx, 542, 262, 27, '#f3ead8');
  ctx.strokeStyle = '#3d2612';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(542, 262, 27, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circle(ctx, 542 + Math.sin(a) * 20, 262 - Math.cos(a) * 20, 1.8, '#3d2612');
  }
  const hourA = (v === 1 ? 4 : 8) / 12 * Math.PI * 2;
  line(ctx, 542, 262, 542 + Math.sin(hourA) * 13, 262 - Math.cos(hourA) * 13, '#3d2612', 4.5);
  line(ctx, 542, 262, 542, 262 - 19, '#3d2612', 3);
  circle(ctx, 542, 262, 3, '#a83a2e');

  // rug + table with mugs and a candle
  ellipse(ctx, 330, 448, 190, 26, '#7a2e2e');
  ellipse(ctx, 330, 448, 160, 20, '#8f3a30');
  ellipse(ctx, 330, 448, 120, 14, '#7a2e2e');
  ctx.fillStyle = '#4a2c15';
  rr(ctx, 252, 392, 14, 58, 3); ctx.fill();
  rr(ctx, 398, 392, 14, 58, 3); ctx.fill();
  ctx.fillStyle = '#6b4226';
  rr(ctx, 228, 372, 208, 20, 6); ctx.fill();
  ctx.fillStyle = '#7d4f2d';
  rr(ctx, 228, 372, 208, 8, 4); ctx.fill();
  mug(ctx, 272, 372);
  mug(ctx, 388, 372, '#c8a24e');
  ctx.fillStyle = '#f3ead8';
  rr(ctx, 328, 340, 9, 32, 2); ctx.fill();
  ellipse(ctx, 332, 333, 5, 8, '#ffb340');
  circle(ctx, 332, 334, 2.4, '#fff3c4');
  const cg = ctx.createRadialGradient(332, 334, 2, 332, 334, 52);
  cg.addColorStop(0, 'rgba(255,180,70,0.4)');
  cg.addColorStop(1, 'rgba(255,180,70,0)');
  ctx.fillStyle = cg;
  ctx.beginPath(); ctx.arc(332, 334, 52, 0, Math.PI * 2); ctx.fill();
  // stools
  for (const sx of [252, 412]) {
    ctx.fillStyle = '#59351d';
    rr(ctx, sx - 24, 416, 48, 10, 4); ctx.fill();
    rr(ctx, sx - 18, 426, 8, 30, 2); ctx.fill();
    rr(ctx, sx + 10, 426, 8, 30, 2); ctx.fill();
  }

  // barrels + cat (cat gone in the twin)
  barrel(ctx, 66, 462, 62, 84);
  barrel(ctx, 138, 466, 54, 66, '#6e4525');
  if (v === 0) cat(ctx, 66, 378, 1.05);

  // Teek, holding a lantern (red scarf appears in the twin)
  frog(ctx, 196, 466, 208, { holdLantern: true, scarf: v === 1 });
}

// ---------------------------------------------------------------- Level 2
function drawMarket(ctx, v) {
  // rainy dusk sky + buildings
  const sky = ctx.createLinearGradient(0, 0, 0, 480);
  sky.addColorStop(0, '#2c3a55');
  sky.addColorStop(0.55, '#46586e');
  sky.addColorStop(0.72, '#5e6a72');
  sky.addColorStop(0.72, '#3f4448');
  sky.addColorStop(1, '#2e3236');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);
  // rooftops
  ctx.fillStyle = '#232d3d';
  ctx.beginPath();
  ctx.moveTo(0, 190); ctx.lineTo(0, 96); ctx.lineTo(70, 62); ctx.lineTo(150, 96);
  ctx.lineTo(150, 190); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(470, 200); ctx.lineTo(470, 84); ctx.lineTo(555, 48); ctx.lineTo(640, 84);
  ctx.lineTo(640, 200); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#1c2534';
  ctx.fillRect(196, 108, 248, 92);
  ctx.beginPath();
  ctx.moveTo(186, 110); ctx.lineTo(320, 66); ctx.lineTo(454, 110); ctx.closePath(); ctx.fill();
  // building windows (one goes dark in the twin)
  const wins = [
    [44, 128, true], [96, 128, false], [44, 162, false],
    [232, 136, true], [286, 136, false], [340, 136, true], [394, 136, false],
    [506, 116, true], [556, 116, null], [506, 156, false], [580, 156, true],
  ];
  for (const [wx, wy, lit] of wins) {
    const on = lit === null ? v === 0 : lit;
    ctx.fillStyle = on ? '#ffcf7a' : '#141c28';
    rr(ctx, wx, wy, 26, 34, 3); ctx.fill();
    ctx.strokeStyle = 'rgba(10,14,20,0.7)';
    ctx.lineWidth = 2;
    rr(ctx, wx, wy, 26, 34, 3); ctx.stroke();
    line(ctx, wx + 13, wy, wx + 13, wy + 34, 'rgba(10,14,20,0.7)', 2);
  }

  // market sign (text changes in the twin)
  line(ctx, 238, 96, 252, 118, '#141c28', 3);
  line(ctx, 402, 96, 388, 118, '#141c28', 3);
  signBoard(ctx, 320, 142, 190, 44, v === 1 ? 'BAZAAR' : 'MARKET', { size: 30, board: '#2e4055', trim: '#e8b34e' });

  // bunting (big middle flag gone in the twin)
  ctx.strokeStyle = 'rgba(230,220,200,0.75)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(20, 176);
  ctx.quadraticCurveTo(320, 224, 620, 176);
  ctx.stroke();
  const flagCols = ['#e8563a', '#f0b34e', '#3f9e8e', '#e8e0cc', '#c23c5e', '#f0b34e', '#3f9e8e', '#e8563a', '#e8e0cc'];
  for (let i = 0; i < 9; i++) {
    const t = (i + 0.5) / 9;
    const fx = 20 + t * 600;
    const fy = 176 + Math.sin(t * Math.PI) * 24;
    const big = i === 4;
    if (big && v === 1) continue;
    const fw = big ? 34 : 24;
    const fh = big ? 40 : 28;
    ctx.fillStyle = big ? '#e83a3a' : flagCols[i];
    ctx.beginPath();
    ctx.moveTo(fx - fw / 2, fy);
    ctx.lineTo(fx + fw / 2, fy);
    ctx.lineTo(fx, fy + fh);
    ctx.closePath(); ctx.fill();
  }

  // cobbled street + puddles
  ctx.strokeStyle = 'rgba(16,20,24,0.55)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) line(ctx, 0, 378 + i * 28, W, 378 + i * 28, 'rgba(16,20,24,0.55)', 2);
  for (const [px, py, pr] of [[120, 448, 62], [320, 462, 78], [520, 446, 58], [228, 420, 40]]) {
    ellipse(ctx, px, py, pr, pr * 0.22, 'rgba(150,180,205,0.35)');
    ellipse(ctx, px - pr * 0.3, py - 2, pr * 0.4, pr * 0.09, 'rgba(255,210,130,0.30)');
  }

  // lamppost (left)
  ctx.fillStyle = '#1c2534';
  rr(ctx, 52, 238, 8, 196, 3); ctx.fill();
  rr(ctx, 40, 428, 32, 10, 3); ctx.fill();
  const lg = ctx.createRadialGradient(56, 222, 4, 56, 222, 76);
  lg.addColorStop(0, 'rgba(255,200,100,0.65)');
  lg.addColorStop(1, 'rgba(255,200,100,0)');
  ctx.fillStyle = lg;
  ctx.beginPath(); ctx.arc(56, 222, 76, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffd98a';
  rr(ctx, 42, 204, 28, 36, 6); ctx.fill();
  ctx.fillStyle = '#1c2534';
  ctx.beginPath();
  ctx.moveTo(36, 206); ctx.lineTo(56, 188); ctx.lineTo(76, 206); ctx.closePath(); ctx.fill();
  line(ctx, 56, 206, 56, 240, '#8a6a2e', 2.5);

  // left stall (awning stripes + fruit change in the twin)
  const stall = (x0, stripeA, stripeB) => {
    ctx.fillStyle = '#4a3420';
    rr(ctx, x0, 268, 10, 168, 3); ctx.fill();
    rr(ctx, x0 + 168, 268, 10, 168, 3); ctx.fill();
    ctx.fillStyle = '#5e4226';
    rr(ctx, x0 - 6, 356, 190, 16, 4); ctx.fill();
    rr(ctx, x0 - 2, 372, 182, 64, 4); ctx.fill();
    ctx.strokeStyle = 'rgba(30,18,8,0.5)';
    for (let i = 1; i < 4; i++) line(ctx, x0 - 2 + i * 46, 372, x0 - 2 + i * 46, 436, 'rgba(30,18,8,0.5)', 2);
    // striped awning with scalloped edge
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = i % 2 ? stripeB : stripeA;
      const ax = x0 - 14 + i * 26;
      ctx.beginPath();
      ctx.moveTo(ax, 268);
      ctx.lineTo(ax + 12, 216);
      ctx.lineTo(ax + 38, 216);
      ctx.lineTo(ax + 26, 268);
      ctx.closePath(); ctx.fill();
      ctx.beginPath();
      ctx.arc(ax + 13, 268, 13, 0, Math.PI);
      ctx.fill();
    }
  };
  stall(84, v === 1 ? '#7a3a9e' : '#c23c2e', '#f3ead8');
  stall(392, '#2e7a6e', '#f3ead8');

  // left stall goods: crates of fruit (apples become oranges in the twin)
  const crate = (x, y, fruit, leaf) => {
    ctx.fillStyle = '#7a5230';
    rr(ctx, x, y, 76, 34, 3); ctx.fill();
    ctx.strokeStyle = 'rgba(40,22,8,0.6)';
    ctx.lineWidth = 2;
    line(ctx, x, y + 12, x + 76, y + 12, 'rgba(40,22,8,0.6)', 2);
    line(ctx, x, y + 23, x + 76, y + 23, 'rgba(40,22,8,0.6)', 2);
    for (let i = 0; i < 4; i++) {
      circle(ctx, x + 13 + i * 18, y - 2, 10, fruit);
      if (leaf) ellipse(ctx, x + 16 + i * 18, y - 13, 5, 2.6, '#3f7a4e');
    }
    for (let i = 0; i < 3; i++) circle(ctx, x + 22 + i * 18, y - 16, 10, fruit);
  };
  crate(92, 322, v === 1 ? '#f08a1e' : '#d63a2e', v === 0);
  crate(176, 322, '#8ec63f', true);
  // right stall goods: bread + jars
  for (let i = 0; i < 3; i++) {
    ellipse(ctx, 428 + i * 44, 344, 20, 11, '#d9a45e');
    ctx.strokeStyle = 'rgba(120,70,20,0.7)';
    ctx.lineWidth = 2;
    line(ctx, 418 + i * 44, 338, 426 + i * 44, 344, 'rgba(120,70,20,0.7)', 2);
    line(ctx, 430 + i * 44, 338, 438 + i * 44, 344, 'rgba(120,70,20,0.7)', 2);
  }
  for (const [jx, col] of [[540, '#c23c5e'], [566, '#f0b34e']]) {
    ctx.fillStyle = col;
    rr(ctx, jx, 316, 22, 40, 5); ctx.fill();
    ctx.fillStyle = '#e8dcc0';
    rr(ctx, jx + 2, 310, 18, 8, 3); ctx.fill();
  }
  // sacks + barrel beside stalls
  ellipse(ctx, 70, 440, 26, 24, '#9a8462');
  ellipse(ctx, 70, 420, 15, 9, '#85704f');
  barrel(ctx, 596, 462, 52, 70);

  // cat sheltering under the right stall (gone in the twin)
  if (v === 0) cat(ctx, 512, 440, 0.95, '#2c2c34');

  // Teek in the middle of the street (cap turns green in the twin)
  frog(ctx, 320, 468, 212, {
    holdLantern: true,
    capColor: v === 1 ? '#2e6e46' : '#6b4a2f',
  });

  // rain
  ctx.strokeStyle = 'rgba(190,215,235,0.5)';
  ctx.lineWidth = 1.8;
  ctx.lineCap = 'round';
  let seed = 12345;
  const rand = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  ctx.beginPath();
  for (let i = 0; i < 130; i++) {
    const rx = rand() * W;
    const ry = rand() * H;
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 5, ry + 15);
  }
  ctx.stroke();
}

// ---------------------------------------------------------------- Level 3
function drawHarbor(ctx, v) {
  // dusk sky
  const sky = ctx.createLinearGradient(0, 0, 0, 330);
  sky.addColorStop(0, '#3a2e5e');
  sky.addColorStop(0.45, '#8a4a6e');
  sky.addColorStop(0.8, '#e87a4a');
  sky.addColorStop(1, '#f5a54e');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 332);
  // low sun + clouds
  const sg = ctx.createRadialGradient(250, 318, 6, 250, 318, 110);
  sg.addColorStop(0, 'rgba(255,220,150,0.95)');
  sg.addColorStop(0.35, 'rgba(255,170,90,0.55)');
  sg.addColorStop(1, 'rgba(255,150,80,0)');
  ctx.fillStyle = sg;
  ctx.beginPath(); ctx.arc(250, 318, 110, 0, Math.PI * 2); ctx.fill();
  circle(ctx, 250, 318, 34, '#ffd98a');
  for (const [cx, cy, s, col] of [[110, 84, 1, 'rgba(70,44,84,0.85)'], [420, 60, 1.3, 'rgba(70,44,84,0.8)'], [300, 128, 0.8, 'rgba(120,64,92,0.8)'], [90, 168, 0.7, 'rgba(140,74,96,0.75)']]) {
    ellipse(ctx, cx, cy, 52 * s, 15 * s, col);
    ellipse(ctx, cx - 30 * s, cy + 6 * s, 34 * s, 11 * s, col);
    ellipse(ctx, cx + 32 * s, cy + 5 * s, 36 * s, 12 * s, col);
  }
  // gulls (the big one is gone in the twin)
  if (v === 0) gull(ctx, 150, 96, 1.25);
  gull(ctx, 216, 66, 0.85);
  gull(ctx, 472, 104, 0.95);
  gull(ctx, 528, 70, 0.7);

  // distant headland + lighthouse (light + beam off in the twin)
  ctx.fillStyle = '#4a3350';
  ctx.beginPath();
  ctx.moveTo(452, 332); ctx.quadraticCurveTo(520, 272, 640, 292);
  ctx.lineTo(640, 332); ctx.closePath(); ctx.fill();
  const lx = 556;
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = i % 2 ? '#f3ead8' : '#c23c2e';
    const wTop = 17 - i * 1.6;
    const wBot = 19 - i * 1.6;
    const yTop = 128 + i * 40;
    ctx.beginPath();
    ctx.moveTo(lx - wTop, yTop);
    ctx.lineTo(lx + wTop, yTop);
    ctx.lineTo(lx + wBot, yTop + 40);
    ctx.lineTo(lx - wBot, yTop + 40);
    ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = '#33243a';
  rr(ctx, lx - 15, 108, 30, 22, 3); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(lx - 19, 110); ctx.lineTo(lx, 88); ctx.lineTo(lx + 19, 110); ctx.closePath(); ctx.fill();
  if (v === 0) {
    circle(ctx, lx, 119, 8, '#ffeeb8');
    const beam = ctx.createLinearGradient(lx, 119, lx - 250, 84);
    beam.addColorStop(0, 'rgba(255,238,184,0.55)');
    beam.addColorStop(1, 'rgba(255,238,184,0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(lx - 6, 113);
    ctx.lineTo(lx - 252, 66);
    ctx.lineTo(lx - 252, 116);
    ctx.lineTo(lx - 6, 126);
    ctx.closePath(); ctx.fill();
  } else {
    circle(ctx, lx, 119, 8, '#4a3a4e');
  }
  // rocks
  ctx.fillStyle = '#3a2a40';
  ellipse(ctx, 540, 330, 52, 16, '#3a2a40');
  ellipse(ctx, 600, 334, 46, 13, '#44304a');

  // sea
  const sea = ctx.createLinearGradient(0, 332, 0, 480);
  sea.addColorStop(0, '#7a4a5e');
  sea.addColorStop(0.25, '#4e3a5e');
  sea.addColorStop(1, '#2c2a4a');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 332, W, 148);
  // sun glitter path
  let seed = 777;
  const rand = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  for (let i = 0; i < 46; i++) {
    const gy = 340 + rand() * 96;
    const spread = 26 + (gy - 332) * 0.85;
    const gx = 250 + (rand() - 0.5) * 2 * spread;
    const gw = 12 + rand() * 30;
    ctx.fillStyle = `rgba(255,${170 + Math.floor(rand() * 60)},90,${0.35 + rand() * 0.4})`;
    rr(ctx, gx - gw / 2, gy, gw, 3.4, 1.7); ctx.fill();
  }
  ctx.strokeStyle = 'rgba(220,190,220,0.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 22; i++) {
    const wy = 344 + rand() * 110;
    const wx = rand() * W;
    line(ctx, wx, wy, wx + 22 + rand() * 26, wy, 'rgba(220,190,220,0.30)', 2);
  }

  // boats
  const boat = (bx, by, s, hull, sailStripe, flag) => {
    ctx.save();
    ctx.translate(bx, by);
    ctx.scale(s, s);
    // mast + rigging
    line(ctx, 0, -8, 0, -118, '#3a2a1c', 4);
    line(ctx, 0, -112, -52, -14, 'rgba(40,28,36,0.65)', 1.8);
    line(ctx, 0, -112, 54, -14, 'rgba(40,28,36,0.65)', 1.8);
    // mainsail with a coloured stripe
    ctx.fillStyle = '#f3ead8';
    ctx.beginPath();
    ctx.moveTo(4, -112); ctx.lineTo(4, -18); ctx.lineTo(50, -18);
    ctx.quadraticCurveTo(26, -66, 4, -112);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = sailStripe;
    ctx.beginPath();
    ctx.moveTo(4, -78); ctx.lineTo(4, -56); ctx.lineTo(34, -56);
    ctx.quadraticCurveTo(20, -68, 4, -78);
    ctx.closePath(); ctx.fill();
    // jib
    ctx.fillStyle = '#e8dcc0';
    ctx.beginPath();
    ctx.moveTo(-4, -104); ctx.lineTo(-4, -18); ctx.lineTo(-44, -18);
    ctx.quadraticCurveTo(-26, -62, -4, -104);
    ctx.closePath(); ctx.fill();
    // flag at the masthead
    ctx.fillStyle = flag;
    ctx.beginPath();
    ctx.moveTo(0, -118); ctx.lineTo(26, -111); ctx.lineTo(0, -104);
    ctx.closePath(); ctx.fill();
    // hull
    ctx.fillStyle = hull;
    ctx.beginPath();
    ctx.moveTo(-58, -16); ctx.lineTo(58, -16); ctx.lineTo(40, 12); ctx.lineTo(-40, 12);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,240,210,0.85)';
    ctx.fillRect(-58, -16, 116, 5);
    // reflection
    ctx.fillStyle = 'rgba(30,22,44,0.45)';
    ellipse(ctx, 0, 24, 52, 7, 'rgba(30,22,44,0.45)');
    ctx.restore();
  };
  boat(138, 356, 0.92, '#5e3a5e', '#3f9e8e', v === 1 ? '#e83a3a' : '#f0b34e');
  boat(392, 366, 1.08, '#7a3a2e', v === 1 ? '#2e6ec2' : '#c23c2e', '#3f9e8e');

  // dock foreground
  ctx.fillStyle = '#4a3420';
  ctx.beginPath();
  ctx.moveTo(0, 480); ctx.lineTo(0, 428); ctx.lineTo(300, 410); ctx.lineTo(640, 424);
  ctx.lineTo(640, 480); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(24,14,6,0.55)';
  ctx.lineWidth = 2.5;
  for (let i = 0; i < 9; i++) {
    const px = 30 + i * 74;
    line(ctx, px, 424 - Math.abs(i - 4) * 1.5, px - 14, 480, 'rgba(24,14,6,0.55)', 2.5);
  }
  line(ctx, 0, 446, 640, 440, 'rgba(24,14,6,0.45)', 2.5);
  // dock posts + rope
  for (const px of [36, 612]) {
    ctx.fillStyle = '#3a2814';
    rr(ctx, px - 7, 392, 14, 52, 4); ctx.fill();
    ellipse(ctx, px, 392, 8, 4, '#54391c');
  }

  // harbour hut (window goes dark in the twin)
  ctx.fillStyle = '#5e4630';
  rr(ctx, 30, 300, 112, 118, 4); ctx.fill();
  ctx.strokeStyle = 'rgba(30,18,8,0.45)';
  ctx.lineWidth = 2;
  for (let i = 1; i < 5; i++) line(ctx, 30, 300 + i * 24, 142, 300 + i * 24, 'rgba(30,18,8,0.45)', 2);
  ctx.fillStyle = '#3d2c3a';
  ctx.beginPath();
  ctx.moveTo(18, 304); ctx.lineTo(86, 258); ctx.lineTo(154, 304); ctx.closePath(); ctx.fill();
  ctx.fillStyle = v === 1 ? '#241c2c' : '#ffcf7a';
  rr(ctx, 66, 322, 40, 44, 4); ctx.fill();
  ctx.strokeStyle = '#2e1c0c';
  ctx.lineWidth = 3;
  rr(ctx, 66, 322, 40, 44, 4); ctx.stroke();
  line(ctx, 86, 322, 86, 366, '#2e1c0c', 3);
  line(ctx, 66, 344, 106, 344, '#2e1c0c', 3);
  ctx.fillStyle = '#3a2814';
  rr(ctx, 44, 380, 30, 38, 3); ctx.fill();
  circle(ctx, 68, 400, 2.6, '#e8b34e');

  // crates, coiled rope, barrels (extra barrel appears in the twin)
  ctx.fillStyle = '#7a5230';
  rr(ctx, 168, 416, 52, 44, 3); ctx.fill();
  rr(ctx, 180, 378, 44, 40, 3); ctx.fill();
  ctx.strokeStyle = 'rgba(40,22,8,0.6)';
  ctx.lineWidth = 2.5;
  rr(ctx, 168, 416, 52, 44, 3); ctx.stroke();
  rr(ctx, 180, 378, 44, 40, 3); ctx.stroke();
  line(ctx, 168, 416, 220, 460, 'rgba(40,22,8,0.6)', 2.5);
  line(ctx, 220, 416, 168, 460, 'rgba(40,22,8,0.6)', 2.5);
  ctx.strokeStyle = '#c8a86a';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.ellipse(262, 456, 30, 10, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(262, 452, 20, 7, 0, 0, Math.PI * 2); ctx.stroke();
  barrel(ctx, 540, 466, 56, 76);
  if (v === 1) barrel(ctx, 472, 462, 50, 66, '#6e4525');

  // string of dock lights
  ctx.strokeStyle = 'rgba(40,26,30,0.8)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(142, 292);
  ctx.quadraticCurveTo(360, 344, 606, 386);
  ctx.stroke();
  for (let i = 0; i < 9; i++) {
    const t = (i + 0.5) / 9;
    const bx = 142 + t * 464;
    const by = 292 + t * 94 + Math.sin(t * Math.PI) * 26;
    const cols = ['#ffb340', '#e8563a', '#3f9e8e', '#f0d34e'];
    const g = ctx.createRadialGradient(bx, by + 8, 1, bx, by + 8, 20);
    g.addColorStop(0, 'rgba(255,200,110,0.55)');
    g.addColorStop(1, 'rgba(255,200,110,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(bx, by + 8, 20, 0, Math.PI * 2); ctx.fill();
    circle(ctx, bx, by + 8, 5.5, cols[i % 4]);
  }

  // Teek on the dock (lantern glow turns blue in the twin)
  frog(ctx, 352, 472, 204, {
    holdLantern: true,
    lanternGlow: v === 1 ? '90,160,255' : '255,176,64',
    lanternBody: v === 1 ? '#3a6ec2' : '#e8563a',
  });
}

// ---------------------------------------------------------------- Levels
export const LEVELS = [
  {
    id: 'tavern',
    name: 'The Lantern Tavern',
    sub: 'Level 1 · a warm inn, a quiet cat',
    draw: drawTavern,
    diffs: [
      { x: 320, y: 152, r: 56, label: 'the inn sign' },
      { x: 320, y: 94, r: 42, label: 'the middle lantern' },
      { x: 66, y: 352, r: 44, label: 'the cat on the barrel' },
      { x: 542, y: 262, r: 38, label: 'the wall clock' },
      { x: 514, y: 166, r: 40, label: 'a bottle on the shelf' },
      { x: 118, y: 188, r: 40, label: 'the moon in the window' },
      { x: 196, y: 330, r: 44, label: "Teek's scarf" },
    ],
  },
  {
    id: 'market',
    name: 'Rainy Market Street',
    sub: 'Level 2 · puddles, stalls and bunting',
    draw: drawMarket,
    diffs: [
      { x: 320, y: 142, r: 54, label: 'the market sign' },
      { x: 168, y: 240, r: 52, label: 'the left awning' },
      { x: 130, y: 312, r: 46, label: 'the crate of fruit' },
      { x: 569, y: 133, r: 40, label: 'a lit window' },
      { x: 512, y: 408, r: 44, label: 'the cat under the stall' },
      { x: 320, y: 216, r: 46, label: 'the big bunting flag' },
      { x: 320, y: 282, r: 44, label: "Teek's cap" },
    ],
  },
  {
    id: 'harbor',
    name: 'Harbour at Dusk',
    sub: 'Level 3 · boats, gulls and the lighthouse',
    draw: drawHarbor,
    diffs: [
      { x: 556, y: 119, r: 46, label: 'the lighthouse light' },
      { x: 420, y: 296, r: 48, label: 'the boat sail stripe' },
      { x: 150, y: 96, r: 44, label: 'the big gull' },
      { x: 86, y: 344, r: 42, label: 'the hut window' },
      { x: 150, y: 247, r: 42, label: 'the boat flag' },
      { x: 472, y: 424, r: 46, label: 'a barrel on the dock' },
      { x: 419, y: 412, r: 46, label: "Teek's lantern glow" },
    ],
  },
];
