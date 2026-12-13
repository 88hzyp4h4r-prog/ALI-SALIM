// ===== helpers =====
const W = 540, H = 960;
const lerp = (a, b, k) => a + (b - a) * k;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = k => (k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);
const rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const pulse = (t, a, b) => clamp((t - a) / (b - a));
const C = { skin: '#e2a877', skinD: '#c98d5b', hair: '#15110f', line: '#1a1a22', thawb: '#f5f5fc', thawbD: '#d3d6e8' };

// ===== character =====
function hand(x, y, s = 1, rot = 0, fist = 0) {
  let g = `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})" stroke="${C.line}" stroke-width="3" fill="${C.skin}">`;
  g += `<ellipse cx="0" cy="0" rx="26" ry="30"/>`;
  if (!fist) {
    for (let i = 0; i < 4; i++) g += `<rect x="${-24 + i * 13}" y="-62" width="12" height="42" rx="6"/>`;
    g += `<ellipse cx="-30" cy="-6" rx="9" ry="20" transform="rotate(-30 -30 -6)"/>`;
  } else {
    for (let i = 0; i < 4; i++) g += `<circle cx="${-18 + i * 12}" cy="-24" r="8"/>`;
  }
  return g + '</g>';
}

function hairCurls(wet, foam) {
  let g = '';
  if (wet) {
    g += `<path d="M-100,-20 C-110,-120 -40,-150 10,-148 C70,-146 112,-100 100,-20 C90,-70 40,-100 0,-96 C-50,-94 -90,-70 -100,-20Z" fill="${C.hair}" stroke="${C.line}" stroke-width="4"/>`;
    g += `<path d="M-60,-110 C-20,-130 40,-128 80,-100" stroke="#3a3a48" stroke-width="4" fill="none"/>`;
  } else {
    g += `<ellipse cx="0" cy="-78" rx="108" ry="64" fill="${C.hair}"/>`;
    for (let i = 0; i < 26; i++) {
      const a = Math.PI * (1.02 + 0.96 * i / 25);
      const rr = 108 + (rnd(i) * 14 - 4);
      const cx = Math.cos(a) * rr, cy = -30 + Math.sin(a) * (rr * 0.98);
      g += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(24 + rnd(i + 9) * 14).toFixed(1)}" fill="${C.hair}" stroke="${C.line}" stroke-width="3"/>`;
    }
    for (let i = 0; i < 14; i++) {
      const cx = -80 + i * 12 + rnd(i + 40) * 8, cy = -118 + rnd(i + 3) * 40;
      g += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(16 + rnd(i + 5) * 12).toFixed(1)}" fill="${C.hair}"/>`;
    }
  }
  if (foam) {
    for (let i = 0; i < 16; i++) {
      const a = Math.PI * (1.05 + 0.9 * i / 15);
      g += `<circle cx="${(Math.cos(a) * 100 + rnd(i) * 20 - 10).toFixed(1)}" cy="${(-40 + Math.sin(a) * 105 - rnd(i + 2) * 14).toFixed(1)}" r="${(16 + rnd(i + 7) * 14).toFixed(1)}" fill="#fff" stroke="#cfe6f5" stroke-width="2"/>`;
    }
  }
  return g;
}

function body(outfit, stain) {
  const sh = 'M-190,420 C-190,240 -150,178 -60,160 L60,160 C150,178 190,240 190,420Z';
  let g = '';
  if (outfit === 'thawb') {
    g += `<path d="${sh}" fill="${C.thawb}" stroke="${C.line}" stroke-width="4"/>`;
    g += `<path d="M-50,150 C-40,190 40,190 50,150" fill="${C.skin}" stroke="${C.line}" stroke-width="3"/>`;
    g += `<path d="M-60,160 C-40,205 40,205 60,160" fill="none" stroke="${C.thawbD}" stroke-width="5"/>`;
    g += `<path d="M0,196 L0,420" stroke="${C.thawbD}" stroke-width="3"/>`;
    g += `<path d="M-90,250 C-60,300 -70,360 -80,420 M90,250 C60,300 70,360 80,420" stroke="${C.thawbD}" stroke-width="6" fill="none"/>`;
    // tassel
    g += `<rect x="-20" y="196" width="14" height="40" rx="6" fill="#fff" stroke="${C.line}" stroke-width="3"/><path d="M-26,236 L-0,236 L2,282 L-28,282Z" fill="#fff" stroke="${C.line}" stroke-width="3"/>`;
    if (stain) g += `<path d="M52,300 C80,280 120,300 112,336 C108,362 70,368 56,346 C40,330 40,310 52,300Z" fill="#5a3418" opacity="${stain}"/><path d="M80,360 L82,392" stroke="#5a3418" stroke-width="6" opacity="${stain}"/>`;
  } else if (outfit === 'blue') {
    g += `<path d="${sh}" fill="#3d62a8" stroke="${C.line}" stroke-width="4"/>`;
    g += `<path d="M-60,160 L0,230 L60,160 L30,150 L0,180 L-30,150Z" fill="#4a73c0" stroke="${C.line}" stroke-width="3"/>`;
    for (let i = 0; i < 9; i++) g += `<path d="M${-120 + i * 30},${260 + (i % 3) * 30} l${14},${10} l${-8},${14}" stroke="#2c477f" stroke-width="3" fill="none"/>`;
  } else if (outfit === 'towel') {
    g += `<path d="${sh}" fill="${C.skin}" stroke="${C.line}" stroke-width="4"/>`;
    g += `<path d="M-190,330 C-150,200 -90,170 -20,170 L-20,420 L-190,420Z" fill="#e9dff2" stroke="${C.line}" stroke-width="4"/>`;
    g += `<path d="M-130,260 L-130,420 M-80,230 L-80,420" stroke="#cbbfe0" stroke-width="4"/>`;
  } else { // tee
    g += `<path d="${sh}" fill="#7b8494" stroke="${C.line}" stroke-width="4"/>`;
    g += `<path d="M-52,160 C-30,206 30,206 52,160" fill="${C.skin}" stroke="${C.line}" stroke-width="3"/>`;
  }
  return g;
}

function man(o) {
  const { x = 270, y = 600, s = 1, eye = 1, lx = 0, ly = 0, brow = 0, browL = 0, mouth = 0, smile = 0, sweat = 0, outfit = 'tee', wet = 0, foam = 0, rot = 0, flip = 1, stain = 0, bodyOn = true, t = 0 } = o;
  let g = `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s * flip},${s})" stroke-linejoin="round" stroke-linecap="round">`;
  if (bodyOn) {
    g += `<rect x="-38" y="80" width="76" height="100" fill="${C.skinD}" stroke="${C.line}" stroke-width="4"/>`;
    g += body(outfit, stain);
  }
  g += `<ellipse cx="-98" cy="8" rx="16" ry="26" fill="${C.skin}" stroke="${C.line}" stroke-width="4"/><ellipse cx="98" cy="8" rx="16" ry="26" fill="${C.skin}" stroke="${C.line}" stroke-width="4"/>`;
  g += `<path d="M-95,-20 C-95,-110 -50,-130 0,-130 C50,-130 95,-110 95,-20 C95,60 60,115 0,125 C-60,115 -95,60 -95,-20Z" fill="${C.skin}" stroke="${C.line}" stroke-width="4"/>`;
  g += `<path d="M-93,15 C-90,80 -60,125 0,128 C60,125 90,80 93,15 C80,60 50,92 0,94 C-50,92 -80,60 -93,15Z" fill="#2a1d18" opacity=".55"/>`;
  g += hairCurls(wet, foam);
  // eyes
  const eo = clamp(eye, 0, 1.4);
  for (const ex of [-40, 40]) {
    if (eo < 0.12) {
      g += `<path d="M${ex - 18},-6 Q${ex},${4} ${ex + 18},-6" stroke="${C.line}" stroke-width="5" fill="none"/>`;
    } else {
      const ry = 15 * eo;
      g += `<ellipse cx="${ex}" cy="-6" rx="21" ry="${ry.toFixed(1)}" fill="#fff" stroke="${C.line}" stroke-width="3"/>`;
      g += `<circle cx="${(ex + lx * 8).toFixed(1)}" cy="${(-6 + ly * Math.min(6, ry * .4)).toFixed(1)}" r="${(9 * Math.min(1, .6 + eo * .4)).toFixed(1)}" fill="#2a1a12"/><circle cx="${(ex + lx * 8 + 3).toFixed(1)}" cy="${(-9 + ly * 3).toFixed(1)}" r="2.6" fill="#fff"/>`;
      g += `<path d="M${ex - 22},${(-6 - ry * .55).toFixed(1)} Q${ex},${(-6 - ry * 1.25).toFixed(1)} ${ex + 22},${(-6 - ry * .55).toFixed(1)}" stroke="${C.line}" stroke-width="4" fill="none"/>`;
    }
  }
  // brows (viewer-left, viewer-right)
  const bw = 13;
  g += `<path d="M-68,${-40 + brow * 4 - browL * 0} Q-45,${-52 - browL * 8} -16,${-40 - brow * 14}" stroke="${C.hair}" stroke-width="${bw}" fill="none"/>`;
  g += `<path d="M68,${-40 + brow * 4} Q45,${-52 - browL * 18} 16,${-40 - brow * 14 - browL * 16}" stroke="${C.hair}" stroke-width="${bw}" fill="none"/>`;
  // nose
  g += `<path d="M-7,14 C-16,34 -12,42 0,42 C12,42 16,34 7,14" fill="${C.skinD}" opacity=".5" stroke="${C.line}" stroke-width="2.5"/>`;
  // goatee
  g += `<path d="M-13,92 C-13,122 13,122 13,92 C6,98 -6,98 -13,92Z" fill="${C.hair}"/>`;
  // mouth
  const m = clamp(mouth);
  const my = 76;
  if (m > 0.06) {
    const mh = 4 + m * 24, mw = 20 + m * 8;
    g += `<ellipse cx="0" cy="${(my + mh * .35).toFixed(1)}" rx="${mw.toFixed(1)}" ry="${mh.toFixed(1)}" fill="#3a1418" stroke="${C.line}" stroke-width="3"/>`;
    if (m > .35) g += `<ellipse cx="0" cy="${(my + mh * .35 + mh * .45).toFixed(1)}" rx="${(mw * .6).toFixed(1)}" ry="${(mh * .35).toFixed(1)}" fill="#c9606a"/>`;
    if (m > .2) g += `<rect x="${-mw * .7}" y="${(my + mh * .35 - mh * .9).toFixed(1)}" width="${(mw * 1.4).toFixed(1)}" height="6" rx="2" fill="#fff"/>`;
  } else {
    g += `<path d="M-22,${my} Q0,${my + 4 + smile * 14} 22,${my - (smile > 0 ? smile * 6 : 0)}" stroke="#a85a4a" stroke-width="6" fill="none"/>`;
  }
  // mustache
  g += `<path d="M-50,58 C-32,38 -8,46 0,52 C8,46 32,38 50,58 C32,66 10,62 0,59 C-10,62 -32,66 -50,58Z" fill="${C.hair}" stroke="${C.line}" stroke-width="2"/>`;
  if (sweat) {
    const dy = (t * 40) % 40;
    g += `<g transform="translate(100,${-60 + dy * .5})" opacity="${sweat}"><path d="M0,-20 C12,0 16,12 0,20 C-16,12 -12,0 0,-20Z" fill="#8fd0ff" stroke="${C.line}" stroke-width="3"/></g>`;
    g += `<g transform="translate(-104,${-40 + ((t * 40 + 20) % 40) * .5})" opacity="${sweat}"><path d="M0,-14 C9,0 12,9 0,14 C-12,9 -9,0 0,-14Z" fill="#8fd0ff" stroke="${C.line}" stroke-width="3"/></g>`;
  }
  return g + '</g>';
}

function woman(o) {
  const { x = 270, y = 600, s = 1, eye = 1, lx = 0, ly = 0, brow = 0, browL = 0, smile = 0, mouth = 0, top = '#e87a9d' } = o;
  let g = `<g transform="translate(${x},${y}) scale(${s})" stroke-linejoin="round" stroke-linecap="round">`;
  g += `<path d="M-120,300 C-130,100 -120,-120 0,-140 C120,-120 130,100 120,300Z" fill="#17120f" stroke="${C.line}" stroke-width="4"/>`;
  g += `<path d="M-190,420 C-190,240 -150,178 -60,160 L60,160 C150,178 190,240 190,420Z" fill="${top}" stroke="${C.line}" stroke-width="4"/>`;
  g += `<rect x="-30" y="85" width="60" height="90" fill="#dba377" stroke="${C.line}" stroke-width="4"/>`;
  g += `<path d="M-88,-20 C-88,-100 -45,-120 0,-120 C45,-120 88,-100 88,-20 C88,55 55,108 0,118 C-55,108 -88,55 -88,-20Z" fill="#efb98d" stroke="${C.line}" stroke-width="4"/>`;
  g += `<path d="M-92,-30 C-92,-130 -20,-140 10,-136 C70,-130 96,-90 92,-30 C80,-80 40,-92 -10,-92 C-50,-90 -80,-70 -92,-30Z" fill="#17120f" stroke="${C.line}" stroke-width="3"/>`;
  const eo = clamp(eye, 0, 1.4);
  for (const ex of [-36, 36]) {
    if (eo < .12) g += `<path d="M${ex - 17},-4 Q${ex},6 ${ex + 17},-4" stroke="${C.line}" stroke-width="4" fill="none"/>`;
    else {
      const ry = 14 * eo;
      g += `<ellipse cx="${ex}" cy="-4" rx="19" ry="${ry.toFixed(1)}" fill="#fff" stroke="${C.line}" stroke-width="3"/><circle cx="${(ex + lx * 7).toFixed(1)}" cy="${(-4 + ly * 5).toFixed(1)}" r="9" fill="#3a2418"/><circle cx="${(ex + lx * 7 + 3).toFixed(1)}" cy="${(-7 + ly * 3).toFixed(1)}" r="2.5" fill="#fff"/>`;
      g += `<path d="M${ex - 21},${(-4 - ry * .5).toFixed(1)} Q${ex},${(-4 - ry * 1.3).toFixed(1)} ${ex + 21},${(-4 - ry * .5).toFixed(1)}" stroke="${C.line}" stroke-width="5" fill="none"/>`;
    }
  }
  g += `<path d="M-60,${-34 + brow * 4} Q-38,${-46} -14,${-34 - brow * 10}" stroke="#17120f" stroke-width="7" fill="none"/>`;
  g += `<path d="M60,${-34 + brow * 4} Q38,${-46 - browL * 14} 14,${-34 - brow * 10 - browL * 14}" stroke="#17120f" stroke-width="7" fill="none"/>`;
  g += `<path d="M-5,18 C-10,32 -6,36 0,36 C6,36 10,32 5,18" fill="none" stroke="#b9785a" stroke-width="3"/>`;
  const m = clamp(mouth);
  if (m > .08) g += `<ellipse cx="0" cy="${(66 + m * 4).toFixed(1)}" rx="${(14 + m * 4).toFixed(1)}" ry="${(3 + m * 12).toFixed(1)}" fill="#7a1f2e" stroke="#c23a55" stroke-width="3"/>`;
  else g += `<path d="M-18,66 Q0,${66 + 6 + smile * 10} 18,${66 - smile * 4}" stroke="#c23a55" stroke-width="7" fill="none"/>`;
  return g + '</g>';
}

// ===== props =====
function instaGlyph(x, y, s = 1, col = '#fff') {
  return `<g transform="translate(${x},${y}) scale(${s})" fill="none" stroke="${col}" stroke-width="3"><rect x="-14" y="-14" width="28" height="28" rx="8"/><circle cx="0" cy="0" r="7"/><circle cx="9" cy="-9" r="1.6" fill="${col}"/></g>`;
}
function phone(x, y, s, rot, screenInner, glow = '#7cc7ff') {
  return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">
    <rect x="-110" y="-215" width="220" height="430" rx="34" fill="#0c0d14" stroke="#3a3d4e" stroke-width="5"/>
    <rect x="-98" y="-203" width="196" height="406" rx="24" fill="#0a0e1e"/>
    <circle cx="0" cy="-190" r="5" fill="#222"/>${screenInner}</g>`;
}
function clockChip(x, y, txt, col = '#ff5a5a', size = 54) {
  return `<g transform="translate(${x},${y})"><rect x="-${size * 1.6}" y="-${size * .75}" width="${size * 3.2}" height="${size * 1.5}" rx="18" fill="#0d1020" stroke="${col}" stroke-width="4"/><text x="0" y="${size * .38}" font-family="DejaVu Sans Mono, monospace" font-weight="bold" font-size="${size}" fill="${col}" text-anchor="middle">${txt}</text></g>`;
}
function roomBg(dim = 1) {
  let g = `<rect x="-300" y="-300" width="1140" height="1700" fill="#2c3158"/>`;
  g += `<rect x="-300" y="-300" width="1140" height="1700" fill="url(#wallG)"/>`;
  g += `<rect x="-300" y="770" width="1140" height="500" fill="#3a2c4a"/>`;
  // window
  g += `<rect x="40" y="130" width="150" height="220" fill="#f4c98a" stroke="#1a1a22" stroke-width="6"/><path d="M115,130 L115,350 M40,240 L190,240" stroke="#1a1a22" stroke-width="5"/>`;
  g += `<path d="M40,350 L190,350 L330,820 L-60,820Z" fill="#f4c98a" opacity=".14"/>`;
  // poster
  g += `<rect x="360" y="150" width="130" height="170" fill="#0e0e14" stroke="#555" stroke-width="3"/><ellipse cx="425" cy="215" rx="36" ry="16" fill="none" stroke="#b9b9c9" stroke-width="5"/><path d="M405,226 L425,196 L445,226" fill="none" stroke="#b9b9c9" stroke-width="4"/><text x="425" y="296" font-family="DejaVu Sans" font-size="34" font-weight="bold" fill="#c9c9d9" text-anchor="middle">Q50</text>`;
  // neon controller
  g += `<g filter="url(#glow)" stroke="#4aa3ff" stroke-width="5" fill="none"><rect x="400" y="400" width="86" height="46" rx="20"/><path d="M420,413 v20 M410,423 h20"/><circle cx="462" cy="418" r="4"/><circle cx="472" cy="428" r="4"/></g>`;
  return g;
}
function thawbFlat(x, y, s, rot, stainK = 1, inside = 0) {
  return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})" stroke="${C.line}" stroke-width="4" stroke-linejoin="round">
    <path d="M-30,-250 C-20,-275 20,-275 30,-250" fill="none" stroke="#888" stroke-width="5"/>
    <path d="M-130,-220 L-30,-240 C-12,-206 12,-206 30,-240 L130,-220 L215,10 L150,40 L120,-70 L120,260 L-120,260 L-120,-70 L-150,40 L-215,10Z" fill="${inside ? '#e8e8ee' : '#f5f5fc'}"/>
    <path d="M0,-210 L0,260" stroke="${C.thawbD}" stroke-width="3"/>
    <rect x="-22" y="-196" width="14" height="46" rx="6" fill="#fff"/><path d="M-28,-150 L-2,-150 L0,-98 L-30,-98Z" fill="#fff"/>
    <path d="M30,20 C70,0 110,20 104,60 C100,92 62,98 44,76 C26,60 20,36 30,20Z" fill="#5a3418" opacity="${stainK}" stroke="none"/>
    <path d="M70,96 L72,134" stroke="#5a3418" stroke-width="7" opacity="${stainK}"/></g>`;
}
function car(x, y, s) {
  return `<g transform="translate(${x},${y}) scale(${s})" stroke="${C.line}" stroke-width="4" stroke-linejoin="round">
    <path d="M-200,40 C-200,0 -170,-10 -120,-14 C-80,-60 -20,-70 40,-66 C100,-62 140,-30 170,-12 C210,-4 230,10 230,40 L230,70 L-200,70Z" fill="#1d1f2b"/>
    <path d="M-100,-14 C-70,-48 -20,-56 30,-54 L30,-14Z M46,-54 C90,-52 120,-28 140,-14 L46,-14Z" fill="#6f87a6"/>
    <circle cx="-120" cy="72" r="38" fill="#0d0e14"/><circle cx="-120" cy="72" r="20" fill="#9aa0b4"/><circle cx="130" cy="72" r="38" fill="#0d0e14"/><circle cx="130" cy="72" r="20" fill="#9aa0b4"/>
    <rect x="212" y="20" width="22" height="12" rx="4" fill="#ffe08a"/></g>`;
}

// ===== captions =====
function wrapText(t, max = 22) {
  const w = t.split(' '); const lines = []; let cur = '';
  for (const x of w) { if ((cur + ' ' + x).trim().length > max && cur) { lines.push(cur); cur = x; } else cur = (cur + ' ' + x).trim(); }
  if (cur) lines.push(cur); return lines;
}
function captionSvg(sc, u) {
  const segs = sc.cap.split(/(?<=(?:\.\.\.|؟|!|:))\s*/).filter(s => s.trim());
  const voiced = sc.dur - sc.lead - 0.3;
  const totalChars = segs.reduce((a, s) => a + s.length, 0);
  let tt = sc.lead, active = null, st = 0;
  for (const s of segs) {
    const d = voiced * s.length / totalChars;
    if (u >= tt && u < tt + d + 0.01) { active = s; st = tt; break; }
    tt += d;
  }
  if (!active && u >= tt - 0.02) active = segs[segs.length - 1], st = tt - 0.3;
  if (!active) return '';
  const pop = 1 + .12 * Math.exp(-(u - st) * 14) * Math.cos((u - st) * 30);
  const lines = wrapText(active.replace(/\.\.\./g, '…').trim(), 20);
  let g = `<g transform="translate(270,${820 - (lines.length - 1) * 24}) scale(${pop.toFixed(3)})" font-family="DejaVu Sans, sans-serif" font-weight="bold" font-size="42" text-anchor="middle" direction="rtl" style="paint-order:stroke" stroke="#000" stroke-width="10" stroke-linejoin="round" fill="#fff">`;
  lines.forEach((l, i) => { g += `<text x="0" y="${i * 54}">${l}</text>`; });
  return g + '</g>';
}

// ===== camera =====
function cam(inner, p, k, u) {
  const { z0 = 1, z1 = 1, x0 = 0, y0 = 0, x1 = 0, y1 = 0, sh = 0 } = p;
  const z = lerp(z0, z1, ease(k)), px = lerp(x0, x1, ease(k)), py = lerp(y0, y1, ease(k));
  const sx = sh * Math.sin(u * 47), sy = sh * Math.cos(u * 53);
  return `<g transform="translate(${(270 + sx).toFixed(2)},${(480 + sy).toFixed(2)}) scale(${z.toFixed(4)}) translate(${(-270 - px).toFixed(2)},${(-480 - py).toFixed(2)})">${inner}</g>`;
}

// ===== scenes =====
const blink = t => { const m = t % 2.9; return m < .12 ? Math.abs(m - .06) / .06 : 1; };

const SCENES = {
  s01(u, k, m) {
    const open = u > .75;
    const eye = open ? Math.min(1.35, 0.3 + (u - .75) * 8) : 0;
    let g = roomBg();
    g += `<rect x="-300" y="720" width="1140" height="300" fill="#2a2038"/>`;
    g += `<rect x="60" y="500" width="420" height="300" rx="24" fill="#3b2a24" stroke="${C.line}" stroke-width="5"/>`;
    g += `<rect x="150" y="560" width="250" height="110" rx="40" fill="#f2f2fa" stroke="${C.line}" stroke-width="5"/>`;
    g += man({ x: 270, y: 540, s: 1.05, eye, brow: open ? 1 : 0, mouth: open ? m : 0, sweat: open ? 1 : 0, lx: open ? Math.sin(u * 6) * .4 : 0, t: u });
    g += `<path d="M20,760 C80,660 460,650 520,760 L520,1000 L20,1000Z" fill="#3a78b8" stroke="${C.line}" stroke-width="5"/><path d="M60,800 C200,760 340,790 480,780" stroke="#2c5f96" stroke-width="5" fill="none"/>`;
    // phone on side
    g += `<g transform="translate(60,640)">${phone(0, 0, .35, -8, `<text x="0" y="20" font-family="DejaVu Sans Mono" font-weight="bold" font-size="54" fill="#6ce8ff" text-anchor="middle">9:40</text>`)}</g>`;
    if (open) {
      const pp = pulse(u, .85, 1.1);
      g += `<g transform="translate(330,300) scale(${(.5 + .4 * pp + .06 * Math.sin(u * 22)).toFixed(3)})" opacity="${pp}"><text font-family="DejaVu Sans Mono" font-weight="bold" font-size="120" fill="#ff4d4d" stroke="#000" stroke-width="10" style="paint-order:stroke" text-anchor="middle">9:40</text></g>`;
    }
    return cam(g, { z0: 1, z1: 1.18, y0: 0, y1: 80, sh: open && u < 1.6 ? 5 : 0 }, k, u);
  },
  s02(u, k, m) {
    let g = `<rect x="-300" y="-300" width="1140" height="1700" fill="#3b2a24"/>`;
    for (let i = 0; i < 8; i++) g += `<rect x="-300" y="${-300 + i * 220}" width="1140" height="6" fill="#2a1c17"/>`;
    const tap = [.5, 1.0, 1.5].map(a => Math.exp(-Math.pow((u - a) * 7, 2))).reduce((a, b) => a + b, 0);
    const bl = Math.sin(u * 9) > 0;
    g += phone(300, 380, 1, -4, `<g opacity="${bl ? 1 : .25}"><rect x="-34" y="-30" width="68" height="40" rx="6" fill="none" stroke="#ff4d4d" stroke-width="6"/><rect x="34" y="-18" width="8" height="16" fill="#ff4d4d"/><rect x="-28" y="-24" width="8" height="28" fill="#ff4d4d"/></g><text x="0" y="60" font-family="DejaVu Sans Mono" font-weight="bold" font-size="40" fill="#ff4d4d" text-anchor="middle">0%</text>`);
    const hp = ease(pulse(u, .1, .45));
    g += hand(lerp(560, 400, hp) - tap * 6, lerp(560, 380, hp) + tap * 6, 1.5, -40 + tap * 4);
    // socket & plug
    g += `<rect x="-10" y="720" width="120" height="120" rx="20" fill="#e8e8e8" stroke="${C.line}" stroke-width="5"/><rect x="32" y="760" width="12" height="40" fill="#333"/><rect x="62" y="760" width="12" height="40" fill="#333"/>`;
    const sw = u > 1.6 ? pulse(u, 1.6, 2.2) : 0;
    g += `<path d="M300,600 C330,740 260,800 ${230 - sw * 70},${900 - sw * 120}" stroke="#e8e8e8" stroke-width="10" fill="none"/><rect x="${200 - sw * 70}" y="${880 - sw * 120}" width="60" height="44" rx="8" fill="#ddd" stroke="${C.line}" stroke-width="4" transform="rotate(-20 ${230 - sw * 70} ${900 - sw * 120})"/>`;
    if (u > 1.6) g += `<text x="${100 + sw * 20}" y="700" font-size="64">❗</text>`;
    g += man({ x: 270, y: 905, s: .6, eye: blink(u), brow: 1, mouth: m, lx: Math.sin(u * 3), ly: -.6, sweat: 1, t: u });
    return cam(g, { z0: 1, z1: 1.08 }, k, u);
  },
  s03(u, k, m) {
    let g = `<rect x="-300" y="-300" width="1140" height="1700" fill="#eef1f6"/>`;
    g += `<rect x="-300" y="-300" width="1140" height="540" fill="#fff"/><rect x="-300" y="210" width="1140" height="4" fill="#d9dde6"/>`;
    g += `<circle cx="470" cy="150" r="36" fill="#f6a8c0" stroke="#e86a96" stroke-width="4"/><text x="470" y="164" font-size="36" text-anchor="middle">👩</text>`;
    g += `<text x="420" y="145" font-family="DejaVu Sans" font-weight="bold" font-size="32" fill="#222" text-anchor="start" direction="rtl">هي ❤</text><text x="420" y="176" font-family="DejaVu Sans" font-size="20" fill="#3bb26b" text-anchor="start" direction="rtl">متصلة الحين</text>`;
    const b1 = ease(pulse(u, .3, .6)), b2 = ease(pulse(u, 1.5, 1.8));
    const bub = (y, txt, a, col, wob) => `<g transform="translate(${500},${y + (1 - a) * 40}) scale(${(.7 + .3 * a).toFixed(3)})" opacity="${a}" style="transform-origin:right"><rect x="-440" y="0" width="440" height="${txt.length > 26 ? 130 : 84}" rx="30" fill="${col}"/><text x="-24" y="${txt.length > 26 ? 52 : 52}" font-family="DejaVu Sans" font-weight="bold" font-size="30" fill="#fff" text-anchor="start" direction="rtl">${txt.split('|')[0]}</text>${txt.includes('|') ? `<text x="-24" y="98" font-family="DejaVu Sans" font-weight="bold" font-size="30" fill="#fff" text-anchor="start" direction="rtl">${txt.split('|')[1]}</text>` : ''}</g>`;
    g += bub(290, 'بكرة الساعة 10 لا تتأخر ❤', b1, '#e86a96');
    g += bub(440, 'إذا تأخرت هالمرة...|لا تكلمني.', b2, '#c92f5e');
    if (u > 1.5 && u < 2.0) g += `<rect x="-300" y="-300" width="1140" height="1700" fill="#fff" opacity="${.5 * (1 - pulse(u, 1.5, 2.0))}"/>`;
    const mp = ease(pulse(u, 2.4, 3.0));
    g += man({ x: 270, y: lerp(1200, 880, mp), s: .9, eye: blink(u), brow: 1, mouth: m, sweat: 1, lx: Math.sin(u * 4) * .5, ly: -.4, t: u, outfit: 'tee' });
    return cam(g, { z0: 1, z1: 1.05, sh: u > 1.5 && u < 2 ? 5 : 0 }, k, u);
  },
  s04(u, k, m) {
    let g = roomBg();
    g += `<rect x="-300" y="720" width="1140" height="300" fill="#2a2038"/>`;
    // bathroom door right
    g += `<rect x="440" y="260" width="130" height="470" fill="#bfe6e8" stroke="${C.line}" stroke-width="6"/><rect x="450" y="270" width="110" height="450" fill="#e9fbff"/>`;
    g += `<rect x="60" y="520" width="360" height="260" rx="24" fill="#3b2a24" stroke="${C.line}" stroke-width="5"/>`;
    const jump = pulse(u, .25, .6), run = ease(pulse(u, 1.0, 2.3));
    const mx = lerp(250, 620, run), my = lerp(640, 570, jump) - Math.abs(Math.sin(u * 14)) * 30 * (u > 1 ? 1 : 0);
    const rot = u < .25 ? 0 : u < 1 ? lerp(0, -18, jump) : -10 + Math.sin(u * 14) * 6;
    g += man({ x: mx, y: my, s: .8, eye: 1.3, brow: 1, mouth: m, rot, t: u, sweat: 1 });
    const bl = pulse(u, .3, 1.0);
    g += `<path d="M${lerp(40, 360, bl)},${lerp(760, 100, bl)} C100,700 400,700 480,780 L480,1000 L20,1000Z" fill="#3a78b8" stroke="${C.line}" stroke-width="5" opacity="${u < .3 ? 1 : 1 - bl}" transform="rotate(${bl * 120} 250 760)"/>`;
    if (u > 1.0) for (let i = 0; i < 6; i++) g += `<rect x="${mx - 160 - i * 30}" y="${my - 60 + i * 28}" width="${60 + rnd(i) * 40}" height="6" rx="3" fill="#fff" opacity=".6"/>`;
    return cam(g, { z0: 1.0, z1: 1.2, x0: 0, x1: 120 }, k, u);
  },
  s05(u, k, m) {
    let g = `<rect x="-300" y="-300" width="1140" height="1700" fill="#bfe6e8"/>`;
    for (let i = -2; i < 12; i++) { g += `<path d="M${-300},${i * 110} L840,${i * 110}" stroke="#9cd0d4" stroke-width="3"/><path d="M${i * 100},-300 L${i * 100},1300" stroke="#9cd0d4" stroke-width="3"/>`; }
    g += `<rect x="320" y="-60" width="260" height="1100" fill="#7a9ad8" opacity=".85" stroke="${C.line}" stroke-width="5"/>`;
    g += `<g transform="translate(270,70)"><rect x="-12" y="-140" width="24" height="120" fill="#b8bcc8" stroke="${C.line}" stroke-width="4"/><path d="M-80,-20 L80,-20 L52,30 L-52,30Z" fill="#d8dce8" stroke="${C.line}" stroke-width="4"/></g>`;
    for (let i = 0; i < 40; i++) {
      const x = 270 - 56 + rnd(i) * 112, sp = 700 + rnd(i + 5) * 500, y = 100 + ((u * sp + rnd(i + 9) * 900) % 900);
      g += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="4" height="${(26 + rnd(i) * 30).toFixed(0)}" rx="2" fill="#4aa3ff" opacity=".7"/>`;
    }
    const shake = Math.sin(u * 40) * 5;
    g += man({ x: 270 + shake, y: 580, s: 1.2, eye: 0, brow: 1, mouth: .5 + .5 * m, wet: 1, foam: 1, outfit: 'towel', t: u });
    for (let i = 0; i < 5; i++) { const q = (u * .8 + i * .2) % 1; g += `<text x="${100 + i * 85}" y="${420 - q * 160}" font-size="40" opacity="${1 - q}">❄</text>`; }
    g += `<rect x="-300" y="-300" width="1140" height="1700" fill="#3a8cff" opacity=".12"/>`;
    return cam(g, { z0: 1, z1: 1.12, sh: 2 }, k, u);
  },
  s06(u, k, m) {
    let g = `<rect x="-300" y="-300" width="1140" height="1700" fill="#d9c7a8"/><rect x="-300" y="800" width="1140" height="400" fill="#a98a62"/>`;
    g += `<rect x="30" y="90" width="480" height="720" fill="#6b4a2f" stroke="${C.line}" stroke-width="6"/><rect x="50" y="110" width="440" height="680" fill="#3b2a1c"/>`;
    g += `<rect x="50" y="260" width="440" height="8" fill="#8a6a46"/><rect x="50" y="540" width="440" height="8" fill="#8a6a46"/><path d="M50,200 H490" stroke="#999" stroke-width="5"/>`;
    const cols = ['#c0504d', '#4f81bd', '#9bbb59', '#8064a2', '#f79646', '#4bacc6', '#d9d9d9', '#e8c547'];
    cols.forEach((c, i) => { const x = 80 + i * 52; g += `<path d="M${x},200 l-10,10 h30 l-10,-10" stroke="#aaa" stroke-width="3" fill="none"/><path d="M${x - 16},212 h46 l8,90 h-62Z" fill="${c}" stroke="${C.line}" stroke-width="3" transform="rotate(${Math.sin(u * 3 + i) * 2} ${x} 200)"/>`; });
    g += `<path d="M30,90 L-110,150 L-110,810 L30,810Z" fill="#7a5636" stroke="${C.line}" stroke-width="6"/><path d="M510,90 L650,150 L650,810 L510,810Z" fill="#7a5636" stroke="${C.line}" stroke-width="6"/>`;
    g += clockChip(270, 40, '9:52', '#ff5a5a', 46);
    g += man({ x: 270, y: 700, s: 1.1, eye: blink(u), brow: 1, browL: Math.sin(u * 3) > 0 ? .8 : 0, mouth: m, lx: Math.sin(u * 3.2), ly: Math.cos(u * 2) * .5, sweat: 1, outfit: 'towel', t: u });
    for (let i = 0; i < 4; i++) { const q = (u * .7 + i * .25) % 1; g += `<text x="${150 + i * 80}" y="${520 - q * 200}" font-family="DejaVu Sans" font-weight="bold" font-size="${50 + i * 8}" fill="#fff" stroke="#000" stroke-width="5" style="paint-order:stroke" opacity="${Math.sin(q * Math.PI)}" text-anchor="middle">؟</text>`; }
    return cam(g, { z0: 1, z1: 1.15, x0: -30, x1: 30 }, k, u);
  },
  s07(u, k, m) {
    let g = `<rect x="-300" y="-300" width="1140" height="1700" fill="#e8dcc6"/><rect x="-300" y="-300" width="1140" height="1700" fill="url(#vig)"/>`;
    g += `<path d="M-300,120 H840" stroke="#8a8a96" stroke-width="10"/>`;
    const sw = Math.sin(u * 3) * 3;
    const st = ease(pulse(u, .2, .8));
    g += thawbFlat(270, 430, 1, sw, st);
    const z = ease(pulse(u, 1.2, 2.4));
    g += `<g transform="translate(${lerp(480, 330, z)},${lerp(120, 450, z)})"><g transform="translate(0,${-Math.min(1, pulse(u, .1, .5)) * 0}) "><text font-size="${80}" text-anchor="middle" transform="translate(0,${lerp(-60, 180, pulse(u, .1, .7))}) rotate(${u * 200 % 360 * (u < .7 ? 1 : 0)})" opacity="${u < .7 ? 1 : 0}">☕</text></g></g>`;
    g += man({ x: 120, y: 890, s: .5, eye: blink(u), brow: 1, mouth: m, smile: -1, lx: .5, ly: -.5, outfit: 'towel', t: u, sweat: 1 });
    return cam(g, { z0: 1, z1: 1.55, x0: 0, y0: 0, x1: 70, y1: -10 }, ease(pulse(u, 1.2, 3)) * 1, u);
  },
  s08(u, k, m) {
    let g = `<rect x="-300" y="-300" width="1140" height="1700" fill="#e1d8c6"/><rect x="-300" y="820" width="1140" height="400" fill="#bda982"/>`;
    g += `<rect x="60" y="560" width="420" height="40" rx="10" fill="#6b4a2f" stroke="${C.line}" stroke-width="5"/><rect x="80" y="600" width="20" height="260" fill="#6b4a2f"/><rect x="440" y="600" width="20" height="260" fill="#6b4a2f"/><rect x="60" y="260" width="30" height="320" fill="#6b4a2f"/>`;
    const lift = ease(pulse(u, .3, 1.0));
    g += `<g transform="translate(270,${lerp(520, 400, lift)}) rotate(${Math.sin(u * 5) * 2})" stroke="${C.line}" stroke-width="4" stroke-linejoin="round"><path d="M-140,-180 L-40,-205 L0,-150 L40,-205 L140,-180 L220,20 L150,70 L110,-30 L110,250 L-110,250 L-110,-30 L-150,70 L-220,20Z" fill="#3d62a8"/>`;
    for (let i = 0; i < 16; i++) g += `<path d="M${-100 + rnd(i) * 200},${-120 + rnd(i + 4) * 340} l${20 + rnd(i) * 20},${8} l${-14},${16}" stroke="#1f3a72" stroke-width="4" fill="none"/>`;
    g += `</g>`;
    g += hand(190, lerp(700, 300, lift), 1.4, 10, 1) + hand(350, lerp(700, 300, lift), 1.4, -10, 1);
    g += man({ x: 270, y: 900, s: .6, eye: blink(u), brow: 1, mouth: m, smile: -1, lx: 0, ly: -.5, outfit: 'towel', t: u, sweat: 1 });
    return cam(g, { z0: 1, z1: 1.12 }, k, u);
  },
  s09(u, k, m) {
    let g = `<rect x="-300" y="-300" width="1140" height="1700" fill="#2a1d3a"/><circle cx="270" cy="380" r="${420 + Math.sin(u * 6) * 8}" fill="url(#spot)"/>`;
    const on = Math.sin(u * 26) > -0.3 || u > 1.0;
    g += `<g transform="translate(270,110)" opacity="${on ? 1 : .35}"><circle r="${130}" fill="#ffe27a" opacity=".25"/><path d="M-44,-40 C-70,-110 70,-110 44,-40 C34,-20 30,0 30,20 L-30,20 C-30,0 -34,-20 -44,-40Z" fill="#ffe27a" stroke="${C.line}" stroke-width="5"/><rect x="-26" y="20" width="52" height="30" rx="6" fill="#aaa" stroke="${C.line}" stroke-width="4"/>`;
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; g += `<path d="M${Math.cos(a) * 80},${-50 + Math.sin(a) * 80} L${Math.cos(a) * 110},${-50 + Math.sin(a) * 110}" stroke="#ffe27a" stroke-width="6"/>`; }
    g += `</g>`;
    const sl = ease(pulse(u, .6, 1.3));
    g += man({ x: 270, y: 640, s: 1.25, eye: .8 - sl * .25, brow: -.6 * sl, browL: sl, mouth: m * .6, smile: sl, lx: sl * -.8, ly: 0, outfit: 'towel', t: u });
    return cam(g, { z0: 1, z1: 1.2, y0: 0, y1: 60 }, k, u);
  },
  s10(u, k, m) {
    let g = `<rect x="-300" y="-300" width="1140" height="1700" fill="#bfe3ff"/><rect x="-300" y="640" width="1140" height="600" fill="#6d7078"/><rect x="-300" y="600" width="1140" height="40" fill="#a9acb6"/>`;
    g += `<rect x="40" y="150" width="200" height="450" fill="#d9cdb8" stroke="${C.line}" stroke-width="5"/>`;
    g += car(400, 650, .85);
    const pat = Math.sin(u * 9) * .5 + .5;
    const ph = pulse(u, .3, 3.5);
    g += man({ x: 190, y: 480, s: .75, eye: 1.2, brow: 1, mouth: m, sweat: 1, outfit: 'thawb', stain: 1, lx: Math.sin(u * 4) * .4, t: u });
    g += hand(110 + pat * 14, 770, .9, 160 * 0, 1) + hand(270 - pat * 14, 770, .9, 0, 1);
    if (ph > 0.1) g += `<g transform="translate(330,300) scale(${(.9 + Math.sin(u * 10) * .04).toFixed(3)})"><ellipse cx="0" cy="0" rx="90" ry="64" fill="#fff" stroke="${C.line}" stroke-width="4"/><text x="0" y="22" font-size="62" text-anchor="middle">🔑❓</text></g>`;
    return cam(g, { z0: 1.1, z1: 1.28, x0: 20, x1: -10, y0: 40, y1: 60 }, k, u);
  },
  s11(u, k, m) {
    let g = `<rect x="-300" y="-300" width="1140" height="1700" fill="#c9d3c0"/><rect x="-300" y="860" width="1140" height="400" fill="#8e7a62"/>`;
    g += `<rect x="150" y="60" width="300" height="800" fill="#e8eef4" stroke="${C.line}" stroke-width="6"/><rect x="170" y="90" width="260" height="740" fill="#fffbe6" stroke="${C.line}" stroke-width="4"/>`;
    for (let i = 0; i < 4; i++) g += `<rect x="170" y="${220 + i * 150}" width="260" height="8" fill="#b8c4d0"/>`;
    g += `<rect x="190" y="150" width="46" height="70" rx="6" fill="#fff" stroke="${C.line}" stroke-width="4"/><text x="213" y="198" font-size="26" text-anchor="middle" fill="#3a78b8" font-family="DejaVu Sans" font-weight="bold">🥛</text>`;
    g += `<g transform="translate(330,${340 + Math.sin(u * 5) * 3})"><text x="0" y="0" font-size="70" text-anchor="middle">🔑</text><circle r="${50 + Math.sin(u * 8) * 6}" fill="#ffe27a" opacity=".35"/></g>`;
    for (let i = 0; i < 6; i++) { const q = (u * .5 + i * .17) % 1; g += `<ellipse cx="${200 + rnd(i) * 200}" cy="${700 - q * 500}" rx="${40 + rnd(i + 3) * 30}" ry="${14}" fill="#dff3ff" opacity="${.5 * (1 - q)}"/>`; }
    g += `<path d="M150,60 L40,100 L40,820 L150,860Z" fill="#dfe6ee" stroke="${C.line}" stroke-width="6" transform="rotate(${Math.sin(u * 2) * 1} 150 400)"/><rect x="60" y="360" width="14" height="140" rx="6" fill="#9aa0b4"/>`;
    g += man({ x: 410, y: 880, s: .65, eye: 1.4, brow: 1, mouth: m, sweat: 1, outfit: 'thawb', stain: 1, lx: -.8, ly: -.3, t: u });
    return cam(g, { z0: 1, z1: 1.18, x0: 0, y0: 40, x1: -40, y1: 0 }, k, u);
  },
  s12(u, k, m) {
    let g = `<rect x="-300" y="-300" width="1140" height="1700" fill="#10131f"/>`;
    g += clockChip(270, 130, '10:05', '#ff5a5a', 78);
    const sh = Math.sin(u * 20) * (u > .6 ? 3 : 0);
    g += phone(270 + sh, 540, 1, 0, `<rect x="-86" y="-150" width="172" height="40" rx="14" fill="#1d2233"/><text x="0" y="-122" font-family="DejaVu Sans" font-weight="bold" font-size="20" fill="#fff" text-anchor="middle">هي ❤</text>`
      + (u > .3 ? `<g transform="translate(86,-70) scale(${ease(pulse(u, .3, .6))})"><rect x="-150" y="0" width="150" height="54" rx="20" fill="#c92f5e"/><text x="-75" y="38" font-family="DejaVu Sans" font-weight="bold" font-size="30" fill="#fff" text-anchor="middle" direction="rtl">وينك؟</text></g>` : '')
      + (u > 1.5 ? `<g transform="translate(86,0) scale(${ease(pulse(u, 1.5, 1.8))})"><rect x="-150" y="0" width="150" height="54" rx="20" fill="#c92f5e"/><text x="-75" y="38" font-family="DejaVu Sans" font-weight="bold" font-size="30" fill="#fff" text-anchor="middle" direction="rtl">؟؟؟</text></g>` : ''));
    g += man({ x: 270, y: 1090, s: .65, eye: blink(u), brow: 1, mouth: m, sweat: 1, outfit: 'thawb', stain: 1, lx: 0, ly: -.8, t: u });
    return cam(g, { z0: 1, z1: 1.1 }, k, u);
  },
  s13(u, k, m) {
    let g = `<rect x="-300" y="-300" width="1140" height="1700" fill="#bfe3ff"/><rect x="-300" y="320" width="1140" height="400" fill="#555864"/><path d="M-300,500 H840" stroke="#e8e8e8" stroke-width="8" stroke-dasharray="40 30"/>`;
    g += `<rect x="420" y="40" width="24" height="320" fill="#444"/><rect x="380" y="20" width="100" height="150" rx="24" fill="#222" stroke="${C.line}" stroke-width="4"/><circle cx="430" cy="62" r="${26 + Math.sin(u * 8) * 3}" fill="#ff3b3b"/><circle cx="430" cy="130" r="22" fill="#2a2a2a"/>`;
    const cols = ['#c0504d', '#4f81bd', '#d9d9d9', '#e8c547', '#3d3d4a', '#8064a2'];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
      const sx = 60 + c * 160 + (r % 2) * 40, sy = 340 + r * 80, s = 1 - r * .12;
      g += `<g transform="translate(${sx + Math.sin(u * 20 + c + r) * 1.2},${sy + (u > .6 ? Math.sin(u * 14 + c * 2) * 2 : 0)}) scale(${s})"><rect x="0" y="0" width="130" height="90" rx="14" fill="${cols[(r * 3 + c) % 6]}" stroke="${C.line}" stroke-width="4"/><rect x="14" y="14" width="102" height="26" rx="6" fill="#789"/><rect x="8" y="62" width="26" height="14" rx="4" fill="#ff3b3b"/><rect x="96" y="62" width="26" height="14" rx="4" fill="#ff3b3b"/></g>`;
    }
    g += `<rect x="-300" y="720" width="1140" height="500" fill="#1a1c26"/><rect x="-300" y="700" width="1140" height="30" fill="#2a2d3a"/>`;
    g += clockChip(110, 60, '10:12', '#ff5a5a', 32);
    g += man({ x: 270, y: 640, s: .9, eye: 1.3, brow: 1, mouth: m, sweat: 1, outfit: 'thawb', stain: 1, lx: Math.sin(u * 3) * .5, t: u });
    const hk = Math.exp(-Math.pow((u % .9 - .1) * 8, 2));
    g += `<g transform="translate(270,1010)"><ellipse cx="0" cy="0" rx="170" ry="${150 - hk * 8}" fill="none" stroke="#0b0c12" stroke-width="40"/><circle cx="0" cy="0" r="50" fill="#0b0c12"/></g>`;
    g += hand(130, 900 + hk * 10, 1.1, 20, 1) + hand(410, 900 + hk * 10, 1.1, -20, 1);
    for (let i = 0; i < 3; i++) { const p = (u * 1.4 + i * .33) % 1; g += `<text x="${90 + i * 110}" y="${210 - p * 60}" font-family="DejaVu Sans" font-weight="bold" font-size="${44 + i * 10}" fill="#ffe27a" stroke="#000" stroke-width="6" style="paint-order:stroke" text-anchor="middle" opacity="${u > .5 ? Math.sin(p * Math.PI) : 0}" direction="rtl">بيييب!</text>`; }
    return cam(g, { z0: 1, z1: 1.1, sh: 3 }, k, u);
  },
  s14(u, k, m) {
    let g = `<rect x="-300" y="-300" width="1140" height="1700" fill="#8fc2f0"/><rect x="-300" y="700" width="1140" height="500" fill="#b9bcc6"/>`;
    g += `<rect x="-100" y="140" width="740" height="580" fill="#d9c8a8" stroke="${C.line}" stroke-width="6"/><rect x="40" y="260" width="460" height="400" fill="#fff4dc" stroke="${C.line}" stroke-width="8"/><path d="M40,260 L500,260 L420,660 L110,660Z" fill="#fff" opacity=".18"/>`;
    g += `<rect x="130" y="170" width="280" height="64" rx="14" fill="#7a1f2e" stroke="#e8c547" stroke-width="5"/><text x="270" y="216" font-family="DejaVu Sans" font-weight="bold" font-size="42" fill="#e8c547" text-anchor="middle" direction="rtl">مطعم</text>`;
    g += `<rect x="190" y="520" width="180" height="16" fill="#6b4a2f"/><rect x="270" y="536" width="20" height="124" fill="#6b4a2f"/><text x="280" y="508" font-size="36" text-anchor="middle">🕯️</text>`;
    const look = Math.sin(u * 1.5) * .3;
    g += woman({ x: 280, y: 400, s: .62, eye: blink(u + 1), brow: -.5, ly: .4, lx: look, smile: -1 });
    g += hand(360, 512, .6, 0, 1) + `<g transform="translate(360,500)"><rect x="-14" y="-6" width="28" height="22" rx="6" fill="#e8c547" stroke="${C.line}" stroke-width="3"/></g>`;
    g += clockChip(110, 60, '10:25', '#ff5a5a', 32);
    g += man({ x: 120 + Math.min(u, 1.2) * 10, y: 870, s: .5, eye: 1.2, brow: 1, mouth: m, sweat: 1, outfit: 'thawb', stain: 1, lx: .6, ly: -.3, t: u, rot: Math.sin(u * 12) * 2 });
    return cam(g, { z0: 1, z1: 1.2, x0: 0, y0: 0, x1: 20, y1: -80 }, k, u);
  },
  s15(u, k, m) {
    const cut = u > 2.2;
    let g = '';
    if (!cut) {
      g = `<rect x="-300" y="-300" width="1140" height="1700" fill="#2d1f2f"/><circle cx="270" cy="460" r="420" fill="url(#spot)" opacity=".8"/>`;
      const dn = ease(pulse(u, .6, 1.2));
      g += woman({ x: 270, y: 560, s: 1.5, eye: 1.1, brow: .6, browL: .8, ly: dn * 1, lx: 0, smile: -.4, mouth: .15 });
      g += `<text x="440" y="300" font-family="DejaVu Sans" font-weight="bold" font-size="120" fill="#ff5a8a" stroke="#000" stroke-width="8" style="paint-order:stroke" opacity="${pulse(u, 1.2, 1.5)}" text-anchor="middle">؟!</text>`;
    } else {
      g = `<rect x="-300" y="-300" width="1140" height="1700" fill="#e9e1d1"/>`;
      g += man({ x: 270, y: 330, s: 1.7, eye: 1.2, brow: 1, mouth: m * .5, smile: -.6, sweat: 1, outfit: 'thawb', stain: 1, lx: 0, ly: .8, t: u });
      g += `<g transform="translate(400,620)"><circle r="84" fill="none" stroke="#ff4d4d" stroke-width="8" stroke-dasharray="14 10" transform="rotate(${u * 60})"/></g>`;
    }
    return cam(g, { z0: 1, z1: 1.14 }, k, u);
  },
  s16(u, k, m) {
    let g = `<rect x="-300" y="-300" width="1140" height="1700" fill="#08080c"/>`;
    const hb = Math.exp(-Math.pow((u % .9 - .1) * 9, 2));
    g += `<circle cx="270" cy="480" r="${300 + hb * 40}" fill="#ff2a4a" opacity="${.12 + hb * .2}"/>`;
    g += `<g opacity=".55">${woman({ x: 270, y: 480, s: 1.2, eye: 1, brow: .4, ly: .5, smile: -.3 })}</g>`;
    g += `<text x="270" y="${560 + Math.sin(u * 8) * 4}" font-family="DejaVu Sans" font-weight="bold" font-size="${220 + hb * 30}" fill="#fff" stroke="#000" stroke-width="12" style="paint-order:stroke" text-anchor="middle" opacity="${ease(pulse(u, .3, .8))}">؟؟</text>`;
    return cam(g, { z0: 1, z1: 1.15 }, k, u);
  },
  s17(u, k, m) {
    let g = `<rect x="-300" y="-300" width="1140" height="1700" fill="#0f0f14"/>`;
    const a = ease(pulse(u, .2, .9));
    g += `<g transform="translate(270,${470 - (1 - a) * 30})" opacity="${a}"><g transform="scale(1)" >${instaGlyph(0, -120, 4.2, '#e1306c')}</g><text x="0" y="40" font-family="DejaVu Sans" font-weight="bold" font-size="46" fill="#fff" text-anchor="middle">@SHK.ESS</text></g>`;
    const b = ease(pulse(u, 1.0, 1.7));
    g += `<text x="270" y="${700 + (1 - b) * 20}" font-family="DejaVu Sans" font-weight="bold" font-size="46" fill="#fff" text-anchor="middle" direction="rtl" opacity="${b}">يتبع... الجزء الثاني</text>`;
    return cam(g, { z0: 1, z1: 1.04 }, k, u);
  }
};

function sceneIdx(t) { let i = 0; for (let j = 0; j < TL.scenes.length; j++) if (t >= TL.scenes[j].start) i = j; return i; }
function frameSvg(t) {
  const i = sceneIdx(t), sc = TL.scenes[i];
  const u = t - sc.start, k = clamp(u / sc.dur);
  const fi = Math.floor((u - sc.lead) * TL.fps);
  let m = 0;
  if (fi >= 0) { const e = sc.env, a = e[Math.min(e.length - 1, fi)] || 0, b = e[Math.max(0, fi - 1)] || 0, c = e[Math.min(e.length - 1, fi + 1)] || 0; m = Math.min(1, (a * .6 + b * .2 + c * .2) * 1.05); }
  let inner = SCENES[sc.id](u, k, m);
  let out = inner;
  if (sc.id !== 's17') out += `<g opacity=".9">${instaGlyph(486, 66, 1.05)}<text x="486" y="102" font-family="DejaVu Sans" font-weight="bold" font-size="14" fill="#fff" text-anchor="middle" style="paint-order:stroke" stroke="#000" stroke-width="3">@SHK.ESS</text></g>`;
  if (sc.id !== 's17') out += captionSvg(sc, u);
  if (i === 0 && u < 3.4) {
    const ha = u < .2 ? u / .2 : 1;
    out += `<g opacity="${ha}" transform="translate(270,120)" font-family="DejaVu Sans" font-weight="bold" text-anchor="middle" direction="rtl"><rect x="-250" y="-46" width="500" height="92" rx="20" fill="#000" opacity=".6"/><text x="0" y="12" font-size="29" fill="#ffe27a">موعد 10:00... والساعة 9:40</text></g>`;
  }
  // fade in/out between scenes
  const f = Math.min(u / .08, (sc.dur - u) / .08, 1);
  const fade = f < 1 ? `<rect width="${W}" height="${H}" fill="#000" opacity="${(1 - clamp(f)) * .6}"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
   <linearGradient id="wallG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b3f73" stop-opacity=".0"/><stop offset="1" stop-color="#1c1630" stop-opacity=".5"/></linearGradient>
   <radialGradient id="spot"><stop offset="0" stop-color="#7a4bd6" stop-opacity=".55"/><stop offset="1" stop-color="#7a4bd6" stop-opacity="0"/></radialGradient>
   <radialGradient id="vig"><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#6b5a3a" stop-opacity=".35"/></radialGradient>
   <filter id="glow"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
   <clipPath id="vp"><rect width="${W}" height="${H}"/></clipPath>
  </defs><g clip-path="url(#vp)">${out}${fade}</g></svg>`;
}
window.frameSvg = frameSvg;
