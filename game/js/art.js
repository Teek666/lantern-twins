// Shared hand-drawn-in-code art helpers for Lantern Twins.
// Everything is drawn with canvas paths at runtime — no image files.
//
// The protagonist, Teek the lantern frog, always wears his fixed outfit:
// round yellow face, two large round green eyes with black pupils on the
// face, thin smile, brown newsboy cap, white collared shirt, grey buttoned
// waistcoat and a long brown herringbone overcoat.

export function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function circle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function ellipse(ctx, x, y, rx, ry, fill) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function line(ctx, x1, y1, x2, y2, stroke, width) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width || 2;
  ctx.lineCap = 'round';
  ctx.stroke();
}

// A paper lantern with a warm (or cool) glow. `lit=false` draws it dark.
export function lantern(ctx, x, y, s, opts = {}) {
  const lit = opts.lit !== false;
  const glow = opts.glow || '255,176,64';
  const body = opts.body || '#e8563a';
  if (lit) {
    const g = ctx.createRadialGradient(x, y, 2, x, y, 62 * s);
    g.addColorStop(0, `rgba(${glow},0.55)`);
    g.addColorStop(1, `rgba(${glow},0)`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, 62 * s, 0, Math.PI * 2);
    ctx.fill();
  }
  // caps
  ctx.fillStyle = '#7a4a1e';
  rr(ctx, x - 11 * s, y - 24 * s, 22 * s, 7 * s, 2 * s); ctx.fill();
  rr(ctx, x - 11 * s, y + 17 * s, 22 * s, 7 * s, 2 * s); ctx.fill();
  // body
  const bg = ctx.createLinearGradient(x, y - 18 * s, x, y + 18 * s);
  if (lit) {
    bg.addColorStop(0, '#ffb340');
    bg.addColorStop(0.5, body);
    bg.addColorStop(1, '#c23c22');
  } else {
    bg.addColorStop(0, '#8d7a68');
    bg.addColorStop(1, '#5f5044');
  }
  ellipse(ctx, x, y, 19 * s, 18 * s, null);
  ctx.fillStyle = bg;
  ctx.fill();
  // ribs
  ctx.strokeStyle = lit ? 'rgba(120,40,10,0.45)' : 'rgba(40,30,20,0.5)';
  ctx.lineWidth = 1.4 * s;
  for (const k of [-0.66, -0.33, 0, 0.33, 0.66]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.abs(19 * k) * s + 0.1, 18 * s, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  if (lit) circle(ctx, x, y, 5.5 * s, '#fff3c4');
  // tassel
  line(ctx, x, y + 24 * s, x, y + 34 * s, '#c98f3d', 2 * s);
  circle(ctx, x, y + 37 * s, 3 * s, '#e8b34e');
}

// Teek the lantern frog in his fixed outfit. (x, feetY) is the ground point,
// h is total height. opts: capColor, scarf (bool), lanternGlow, holdLantern.
export function frog(ctx, x, feetY, h, opts = {}) {
  const u = h / 200; // unit scale, design height 200
  const capColor = opts.capColor || '#6b4a2f';
  const coat = '#5a4230';
  const coatDark = '#463322';
  const skin = '#f7c948';
  const skinShade = '#e8a93c';

  ctx.save();
  ctx.translate(x, feetY);
  ctx.scale(u, u);

  // ground shadow
  ellipse(ctx, 0, -2, 52, 9, 'rgba(0,0,0,0.30)');

  // legs + feet (yellow, olive toes)
  for (const side of [-1, 1]) {
    ctx.fillStyle = skinShade;
    rr(ctx, side * 26 - 11, -52, 22, 46, 9); ctx.fill();
    ctx.fillStyle = '#8a7a3a';
    ellipse(ctx, side * 27, -4, 20, 7, '#8a7a3a');
    for (const toe of [-12, 0, 12]) circle(ctx, side * 27 + toe, -3, 5, '#8a7a3a');
  }

  // overcoat body (long, to the knees), open at the front
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.moveTo(-46, -128);
  ctx.quadraticCurveTo(-54, -70, -50, -34);
  ctx.lineTo(-16, -34);
  ctx.lineTo(-13, -118);
  ctx.lineTo(13, -118);
  ctx.lineTo(16, -34);
  ctx.lineTo(50, -34);
  ctx.quadraticCurveTo(54, -70, 46, -128);
  ctx.quadraticCurveTo(0, -142, -46, -128);
  ctx.closePath();
  ctx.fill();
  // herringbone hint
  ctx.strokeStyle = 'rgba(30,18,8,0.28)';
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 5; i++) {
    const yy = -112 + i * 17;
    line(ctx, -48, yy, -18, yy + 9, 'rgba(30,18,8,0.28)', 1.6);
    line(ctx, 48, yy, 18, yy + 9, 'rgba(30,18,8,0.28)', 1.6);
  }
  // coat pockets + buttons
  ctx.fillStyle = coatDark;
  rr(ctx, -46, -62, 20, 6, 2); ctx.fill();
  rr(ctx, 26, -62, 20, 6, 2); ctx.fill();
  circle(ctx, -17, -96, 3.4, '#2e2015');
  circle(ctx, -17, -76, 3.4, '#2e2015');

  // shirt + waistcoat in the opening
  ctx.fillStyle = '#f3ead8';
  ctx.beginPath();
  ctx.moveTo(-14, -126); ctx.lineTo(14, -126); ctx.lineTo(15, -36); ctx.lineTo(-15, -36);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#6b6f72';
  ctx.beginPath();
  ctx.moveTo(-15, -128); ctx.lineTo(0, -104); ctx.lineTo(15, -128);
  ctx.lineTo(16, -58); ctx.lineTo(0, -48); ctx.lineTo(-16, -58);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(20,20,22,0.35)';
  ctx.lineWidth = 1.4;
  line(ctx, 0, -104, 0, -52, 'rgba(20,20,22,0.35)', 1.4);
  for (const by of [-94, -79, -64]) circle(ctx, 0, by, 3, '#33363a');
  // shirt collar
  ctx.fillStyle = '#fbf6ea';
  ctx.beginPath();
  ctx.moveTo(-15, -132); ctx.lineTo(0, -116); ctx.lineTo(-3, -134); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(15, -132); ctx.lineTo(0, -116); ctx.lineTo(3, -134); ctx.closePath(); ctx.fill();

  // yellow belly below the waistcoat, between the coat panels
  ctx.fillStyle = skin;
  rr(ctx, -15, -58, 30, 26, 8); ctx.fill();

  // arms: coat sleeves, olive hands. Right arm raised when holding a lantern.
  const arm = (side, raised) => {
    ctx.strokeStyle = coat;
    ctx.lineWidth = 19;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(side * 42, -122);
    if (raised) ctx.quadraticCurveTo(side * 62, -104, side * 66, -82);
    else ctx.quadraticCurveTo(side * 56, -92, side * 52, -58);
    ctx.stroke();
    const hx = raised ? side * 66 : side * 52;
    const hy = raised ? -80 : -54;
    circle(ctx, hx, hy, 9, '#8a7a3a');
    return [hx, hy];
  };
  arm(-1, false);
  const hand = arm(1, !!opts.holdLantern);

  // head: round yellow face
  const headY = -158;
  const hg = ctx.createRadialGradient(-8, headY - 14, 6, 0, headY, 46);
  hg.addColorStop(0, '#ffd968');
  hg.addColorStop(1, skin);
  ellipse(ctx, 0, headY, 37, 35, null);
  ctx.fillStyle = hg;
  ctx.fill();
  // cheeks
  ellipse(ctx, -24, headY + 13, 8, 5, 'rgba(240,140,60,0.35)');
  ellipse(ctx, 24, headY + 13, 8, 5, 'rgba(240,140,60,0.35)');
  // large round green eyes with black pupils, on the face
  for (const side of [-1, 1]) {
    circle(ctx, side * 16, headY - 6, 10.5, '#58b368');
    ctx.strokeStyle = 'rgba(30,90,40,0.55)';
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(side * 16, headY - 6, 10.5, 0, Math.PI * 2); ctx.stroke();
    circle(ctx, side * 16, headY - 6, 5.6, '#141414');
    circle(ctx, side * 16 - 2, headY - 9, 1.9, '#ffffff');
  }
  // thin smile
  ctx.strokeStyle = '#8a5a1e';
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(0, headY + 6, 15, Math.PI * 0.18, Math.PI * 0.82);
  ctx.stroke();

  // optional scarf (a difference in one level)
  if (opts.scarf) {
    ctx.fillStyle = '#c23c2e';
    rr(ctx, -24, -130, 48, 15, 7); ctx.fill();
    ctx.fillStyle = '#a82f23';
    rr(ctx, 10, -118, 13, 34, 5); ctx.fill();
    ctx.strokeStyle = 'rgba(255,220,180,0.6)';
    ctx.lineWidth = 2;
    line(ctx, 12, -92, 21, -92, 'rgba(255,220,180,0.6)', 2);
    line(ctx, 12, -86, 21, -86, 'rgba(255,220,180,0.6)', 2);
  }

  // brown newsboy cap
  ctx.fillStyle = capColor;
  ctx.beginPath();
  ctx.ellipse(0, headY - 26, 36, 17, 0, Math.PI, Math.PI * 2);
  ctx.quadraticCurveTo(36, headY - 16, 30, headY - 14);
  ctx.lineTo(-30, headY - 14);
  ctx.quadraticCurveTo(-36, headY - 16, -36, headY - 26);
  ctx.closePath();
  ctx.fill();
  // cap panels + button + brim
  ctx.strokeStyle = 'rgba(30,18,8,0.35)';
  ctx.lineWidth = 1.6;
  line(ctx, 0, headY - 43, 0, headY - 16, 'rgba(30,18,8,0.35)', 1.6);
  line(ctx, -20, headY - 38, -14, headY - 15, 'rgba(30,18,8,0.35)', 1.6);
  line(ctx, 20, headY - 38, 14, headY - 15, 'rgba(30,18,8,0.35)', 1.6);
  circle(ctx, 0, headY - 43, 4, capColor);
  ctx.fillStyle = capColor;
  ellipse(ctx, 0, headY - 13, 34, 6.5, capColor);
  ctx.fillStyle = 'rgba(0,0,0,0.18)';
  ellipse(ctx, 0, headY - 11.5, 34, 4.5, 'rgba(0,0,0,0.18)');

  ctx.restore();

  // lantern in the raised right hand, drawn unscaled-ish on top
  if (opts.holdLantern) {
    const hx = x + hand[0] * u;
    const hy = feetY + hand[1] * u;
    line(ctx, hx, hy, hx, hy + 16 * u, '#7a4a1e', 2.4 * u);
    lantern(ctx, hx, hy + 40 * u, 0.95 * u, {
      glow: opts.lanternGlow || '255,176,64',
      body: opts.lanternBody || '#e8563a',
    });
  }
}

// A sitting cat silhouette with tail and ear tufts.
export function cat(ctx, x, y, s, color = '#57463c') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = color;
  ellipse(ctx, 0, -16, 17, 19, color);          // body
  circle(ctx, 0, -40, 13, color);               // head
  for (const side of [-1, 1]) {                  // ears
    ctx.beginPath();
    ctx.moveTo(side * 11, -46);
    ctx.lineTo(side * 13, -60);
    ctx.lineTo(side * 3, -51);
    ctx.closePath();
    ctx.fill();
  }
  // tail curling round the front
  ctx.strokeStyle = color;
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(14, -4);
  ctx.quadraticCurveTo(30, -2, 26, -18);
  ctx.stroke();
  // eyes
  circle(ctx, -5, -41, 1.9, '#ffd968');
  circle(ctx, 5, -41, 1.9, '#ffd968');
  ctx.restore();
}

export function barrel(ctx, x, y, w, h, tone = '#7a5230') {
  ctx.fillStyle = tone;
  rr(ctx, x - w / 2, y - h, w, h, 8); ctx.fill();
  ctx.strokeStyle = 'rgba(40,22,8,0.5)';
  ctx.lineWidth = 2;
  for (const k of [-0.25, 0, 0.25]) line(ctx, x + k * w, y - h + 3, x + k * w, y - 3, 'rgba(40,22,8,0.5)', 2);
  ctx.fillStyle = '#4a3a28';
  rr(ctx, x - w / 2 - 1, y - h + 8, w + 2, 6, 3); ctx.fill();
  rr(ctx, x - w / 2 - 1, y - 16, w + 2, 6, 3); ctx.fill();
  ellipse(ctx, x, y - h, w / 2, 6, '#96683c');
}

export function bottle(ctx, x, y, h, color) {
  ctx.fillStyle = color;
  rr(ctx, x - 7, y - h * 0.72, 14, h * 0.72, 4); ctx.fill();
  rr(ctx, x - 3, y - h, 6, h * 0.34, 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  rr(ctx, x - 5, y - h * 0.66, 3.4, h * 0.5, 1.7); ctx.fill();
  ctx.fillStyle = '#e8dcc0';
  rr(ctx, x - 6, y - h * 0.42, 12, h * 0.24, 2); ctx.fill();
}

export function mug(ctx, x, y, color = '#b8c4cc') {
  ctx.fillStyle = color;
  rr(ctx, x - 10, y - 20, 20, 20, 3); ctx.fill();
  ctx.strokeStyle = color;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(x + 13, y - 10, 6.5, -Math.PI / 2, Math.PI / 2);
  ctx.stroke();
  ellipse(ctx, x, y - 20, 10, 3.4, '#f3e2b8'); // foam
}

export function signBoard(ctx, x, y, w, h, text, opts = {}) {
  ctx.fillStyle = opts.board || '#4a2f16';
  rr(ctx, x - w / 2, y - h / 2, w, h, 8); ctx.fill();
  ctx.strokeStyle = opts.trim || '#c98f3d';
  ctx.lineWidth = 2.5;
  rr(ctx, x - w / 2 + 4, y - h / 2 + 4, w - 8, h - 8, 6); ctx.stroke();
  ctx.fillStyle = opts.ink || '#ffd98a';
  ctx.font = `bold ${opts.size || 26}px Georgia, serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y + 1);
}

export function gull(ctx, x, y, s, color = '#f2ede2') {
  ctx.strokeStyle = color;
  ctx.lineWidth = 3.4 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x - 13 * s, y, 13 * s, Math.PI * 1.08, Math.PI * 1.92);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + 13 * s, y, 13 * s, Math.PI * 1.08, Math.PI * 1.92);
  ctx.stroke();
}
