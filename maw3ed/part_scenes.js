// ===== full-body figure =====
const dirv = a => [Math.sin(a * Math.PI / 180), Math.cos(a * Math.PI / 180)];
const rotp = (px, py, d) => { const r = d * Math.PI / 180; return [px * Math.cos(r) - py * Math.sin(r), px * Math.sin(r) + py * Math.cos(r)]; };
const f1 = v => v.toFixed(1);
function limb(pts, w, col) {
  const d = 'M' + pts.map(p => f1(p[0]) + ',' + f1(p[1])).join(' L');
  return `<path d="${d}" stroke="${C.line}" stroke-width="${w + 7}" fill="none"/><path d="${d}" stroke="${col}" stroke-width="${w}" fill="none"/>`;
}
function runPose(ph, dir = 1) {
  const a = Math.sin(ph), b = Math.sin(ph + Math.PI);
  const sh = p => -38 * (1 + Math.sin(p + 1.3)) / 2;
  return { lL: [42 * a * dir, 42 * a * dir + sh(ph) * dir], lR: [42 * b * dir, 42 * b * dir + sh(ph + Math.PI) * dir], aL: [-30 + 45 * b * dir, -90 + 30 * b * dir], aR: [30 + 45 * a * dir, 90 + 30 * a * dir], bob: -Math.abs(Math.sin(ph)) * 16, lean: 8 * dir };
}
function fig(o) {
  const { x = 270, y = 900, s = 1, lean = 0, tilt = 0, aL = [-12, -8], aR = [12, 8], lL = [-3, 0], lR = [3, 0], outfit = 'pj', stain = 0, flip = 1, bob = 0, emo = 'neutral', ei = 1, mouth = 0, t = 0, lx = 0, ly = 0, hL = 0, hR = 0, wet = 0, foam = 0, props = null, shadow = 1, sweat, blinkOn = true } = o;
  const P = [0, -255 + bob];
  const rt = (px, py) => { const r = rotp(px, py, lean); return [P[0] + r[0], P[1] + r[1]]; };
  const N = rt(0, -150), SL = rt(-44, -138), SR = rt(44, -138);
  const arm = (S, a) => { const d1 = dirv(a[0]), d2 = dirv(a[1]); const E = [S[0] + d1[0] * 78, S[1] + d1[1] * 78]; return [S, E, [E[0] + d2[0] * 72, E[1] + d2[1] * 72]]; };
  const AL = arm(SL, aL), AR = arm(SR, aR);
  const leg = (H, a) => { const d1 = dirv(a[0]), d2 = dirv(a[1]); const K = [H[0] + d1[0] * 122, H[1] + d1[1] * 122]; return [H, K, [K[0] + d2[0] * 118, K[1] + d2[1] * 118]]; };
  const LL = leg([-24, P[1] + 6], lL), LR = leg([24, P[1] + 6], lR);
  const skin = C.skin;
  let g = `<g transform="translate(${x},${y}) scale(${s * flip},${s})" stroke-linejoin="round" stroke-linecap="round">`;
  if (shadow) g += `<ellipse cx="0" cy="4" rx="${110}" ry="16" fill="#000" opacity=".22"/>`;
  const pantsC = outfit === 'pj' ? '#59647a' : outfit === 'shorts' ? '#2c3a5a' : skin;
  const robe = outfit === 'thawb';
  // legs
  if (!robe) {
    for (const L of [LL, LR]) {
      g += limb(L, 40, outfit === 'pj' ? pantsC : skin);
      if (outfit === 'shorts') { const m2 = [L[0][0] + (L[1][0] - L[0][0]) * .6, L[0][1] + (L[1][1] - L[0][1]) * .6]; g += limb([L[0], m2], 44, pantsC); }
    }
  }
  const shoeC = robe ? '#6b4a2f' : outfit === 'pj' ? '#d9d9e4' : skin;
  for (const L of [LL, LR]) g += `<ellipse cx="${f1(L[2][0])}" cy="${f1(L[2][1] + 9)}" rx="26" ry="12" fill="${shoeC}" stroke="${C.line}" stroke-width="4"/>`;
  // torso
  if (robe) {
    const hemY = Math.max(LL[2][1], LR[2][1]) - 2, hl = Math.min(LL[2][0], LR[2][0]) - 40, hr = Math.max(LL[2][0], LR[2][0]) + 40;
    const a = rt(-52, -146), b = rt(52, -146), c = rt(50, -40), d = rt(-50, -40);
    g += `<path d="M${f1(a[0])},${f1(a[1])} L${f1(b[0])},${f1(b[1])} L${f1(c[0])},${f1(c[1])} L${f1(hr)},${f1(hemY)} Q${f1((hl + hr) / 2)},${f1(hemY + 14)} ${f1(hl)},${f1(hemY)} L${f1(d[0])},${f1(d[1])}Z" fill="url(#thawbG)" stroke="${C.line}" stroke-width="4"/>`;
    const mt = rt(0, -130), mb = [(hl + hr) / 2, hemY + 8];
    g += `<path d="M${f1(mt[0])},${f1(mt[1])} L${f1(mb[0])},${f1(mb[1])}" stroke="${C.thawbD}" stroke-width="3"/>`;
    for (const fx of [-26, 22]) g += `<path d="M${f1(P[0] + fx)},${f1(P[1] + 30)} Q${f1(P[0] + fx * 1.6)},${f1((P[1] + hemY) / 2)} ${f1(P[0] + fx * 2)},${f1(hemY - 6)}" stroke="${C.thawbD}" stroke-width="5" fill="none" opacity=".8"/>`;
    const tp = rt(-8, -118);
    g += `<rect x="${f1(tp[0] - 7)}" y="${f1(tp[1])}" width="14" height="38" rx="6" fill="#fff" stroke="${C.line}" stroke-width="3"/><path d="M${f1(tp[0] - 11)},${f1(tp[1] + 38)} L${f1(tp[0] + 11)},${f1(tp[1] + 38)} L${f1(tp[0] + 13)},${f1(tp[1] + 80)} L${f1(tp[0] - 13)},${f1(tp[1] + 80)}Z" fill="#fff" stroke="${C.line}" stroke-width="3"/>`;
    if (stain) { const sp = rt(22, -30); g += `<path d="M${f1(sp[0] - 14)},${f1(sp[1])} C${f1(sp[0])},${f1(sp[1] - 18)} ${f1(sp[0] + 34)},${f1(sp[1] - 8)} ${f1(sp[0] + 28)},${f1(sp[1] + 24)} C${f1(sp[0] + 20)},${f1(sp[1] + 40)} ${f1(sp[0] - 8)},${f1(sp[1] + 36)} ${f1(sp[0] - 14)},${f1(sp[1])}Z" fill="#5a3418" opacity="${stain}"/>`; }
  } else {
    const A = rt(-50, -146), B = rt(50, -146), Cc = rt(42, -50), D = rt(44, 36), E = rt(-44, 36), F = rt(-42, -50);
    const tc = outfit === 'pj' ? '#7b8494' : 'url(#skinG)';
    g += `<path d="M${f1(A[0])},${f1(A[1])} L${f1(B[0])},${f1(B[1])} L${f1(Cc[0])},${f1(Cc[1])} L${f1(D[0])},${f1(D[1])} L${f1(E[0])},${f1(E[1])} L${f1(F[0])},${f1(F[1])}Z" fill="${tc}" stroke="${C.line}" stroke-width="4"/>`;
    if (outfit !== 'pj') {
      const c1 = rt(-18, -100), c2 = rt(18, -100), c3 = rt(0, -50);
      g += `<path d="M${f1(c1[0] - 12)},${f1(c1[1])} q12,16 24,0 M${f1(c2[0] - 12)},${f1(c2[1])} q12,16 24,0" stroke="#b9774c" stroke-width="3" fill="none"/><circle cx="${f1(c3[0])}" cy="${f1(c3[1])}" r="3" fill="#b9774c"/>`;
    } else { const nk = rt(0, -146); g += `<path d="M${f1(nk[0] - 26)},${f1(nk[1])} q26,34 52,0" fill="${skin}" stroke="${C.line}" stroke-width="3"/>`; }
    const pb = [rt(-46, 20), rt(46, 20), rt(48, 80), rt(-48, 80)];
    if (outfit === 'pj' || outfit === 'shorts') g += `<path d="M${pb.map(p => f1(p[0]) + ',' + f1(p[1])).join(' L')}Z" fill="${pantsC}" stroke="${C.line}" stroke-width="4"/>`;
    if (outfit === 'towel') { const tw = [rt(-50, 10), rt(50, 10), rt(56, 150), rt(-56, 150)]; g += `<path d="M${tw.map(p => f1(p[0]) + ',' + f1(p[1])).join(' L')}Z" fill="#e9dff2" stroke="${C.line}" stroke-width="4"/><path d="M${f1(tw[0][0] + 30)},${f1(tw[0][1] + 20)} L${f1(tw[3][0] + 30)},${f1(tw[3][1] - 10)}" stroke="#cbbfe0" stroke-width="4"/>`; }
  }
  // neck + head
  const HD = rt(0, -150); const hc = rotp(0, -52, lean + tilt); const H = [HD[0] + hc[0], HD[1] + hc[1]];
  g += `<path d="M${f1(HD[0])},${f1(HD[1] + 4)} L${f1(H[0])},${f1(H[1] + 30)}" stroke="${C.line}" stroke-width="42" fill="none"/><path d="M${f1(HD[0])},${f1(HD[1] + 4)} L${f1(H[0])},${f1(H[1] + 30)}" stroke="${C.skinD}" stroke-width="35" fill="none"/>`;
  g += man({ x: H[0], y: H[1], s: .31, rot: lean + tilt, bodyOn: false, emo, ei, mouth, t, lx, ly, wet, foam, sweat });
  // arms
  const sleeveC = robe ? C.thawb : outfit === 'pj' ? '#7b8494' : skin;
  const w = robe ? 36 : 28;
  for (const [A, hh] of [[AL, hL], [AR, hR]]) {
    const E = A[1], Wp = A[2];
    g += limb([A[0], E], w, sleeveC);
    g += limb([E, Wp], robe ? 34 : 24, robe ? C.thawb : skin);
    const fd = Math.atan2(Wp[0] - E[0], Wp[1] - E[1]) * 180 / Math.PI;
    const dv = dirv(fd);
    g += hand(Wp[0] + dv[0] * 12, Wp[1] + dv[1] * 12, .55, 180 - fd, hh);
  }
  const pts = { AL, AR, N, H, LL, LR, P };
  if (props) g += props(pts);
  return g + '</g>';
}

// ===== backgrounds =====
function bgSolid(c1, c2) { return `<rect x="-300" y="-300" width="1140" height="1700" fill="${c1}"/><rect x="-300" y="560" width="1140" height="700" fill="${c2}"/>`; }
function bedroom() {
  return roomBg() + `<rect x="-300" y="760" width="1140" height="500" fill="#2a2038"/><rect x="-300" y="750" width="1140" height="14" fill="#1a1426"/>`;
}
function bedFront(a = 1) {
  return `<g opacity="${a}"><rect x="40" y="560" width="460" height="330" rx="28" fill="#3b2a24" stroke="${C.line}" stroke-width="5"/><path d="M10,720 C80,660 460,650 530,720 L530,1100 L10,1100Z" fill="#3a78b8" stroke="${C.line}" stroke-width="5"/><path d="M50,780 C200,740 340,770 490,760" stroke="#2c5f96" stroke-width="6" fill="none"/><path d="M40,860 C200,830 340,850 500,840" stroke="#2c5f96" stroke-width="5" fill="none"/></g>`;
}
function pillow() { return `<rect x="130" y="560" width="280" height="130" rx="46" fill="#f2f2fa" stroke="${C.line}" stroke-width="5"/>`; }
function nightPhone(txt = '9:40') {
  return `<g transform="translate(70,690)">${phone(0, 0, .38, -8, `<text x="0" y="20" font-family="DejaVu Sans Mono" font-weight="bold" font-size="54" fill="#6ce8ff" text-anchor="middle">${txt}</text>`)}</g>`;
}
function bathroom(u) {
  let g = `<rect x="-300" y="-300" width="1140" height="1700" fill="#bfe6e8"/>`;
  for (let i = -2; i < 12; i++) g += `<path d="M-300,${i * 110} L840,${i * 110}" stroke="#9cd0d4" stroke-width="3"/><path d="M${i * 100},-300 L${i * 100},1300" stroke="#9cd0d4" stroke-width="3"/>`;
  g += `<rect x="-300" y="880" width="1140" height="400" fill="#8fb6c0"/>`;
  g += `<g transform="translate(270,80)"><rect x="-12" y="-140" width="24" height="120" fill="#b8bcc8" stroke="${C.line}" stroke-width="4"/><path d="M-80,-20 L80,-20 L52,30 L-52,30Z" fill="#d8dce8" stroke="${C.line}" stroke-width="4"/></g>`;
  for (let i = 0; i < 50; i++) { const x = 270 - 70 + rnd(i) * 140, sp = 800 + rnd(i + 5) * 500, y = 110 + ((u * sp + rnd(i + 9) * 900) % 800); g += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="4" height="${(26 + rnd(i) * 30).toFixed(0)}" rx="2" fill="#4aa3ff" opacity=".75"/>`; }
  return g;
}
function wardrobeBg(u) {
  let g = `<rect x="-300" y="-300" width="1140" height="1700" fill="#d9c7a8"/><rect x="-300" y="860" width="1140" height="400" fill="#a98a62"/>`;
  g += `<rect x="30" y="100" width="480" height="780" fill="#6b4a2f" stroke="${C.line}" stroke-width="6"/><rect x="50" y="120" width="440" height="740" fill="#3b2a1c"/><rect x="50" y="280" width="440" height="8" fill="#8a6a46"/><path d="M50,210 H490" stroke="#999" stroke-width="5"/>`;
  ['#c0504d', '#4f81bd', '#9bbb59', '#8064a2', '#f79646', '#4bacc6', '#d9d9d9', '#e8c547'].forEach((c, i) => { const x = 80 + i * 52; g += `<path d="M${x - 16},222 h46 l8,90 h-62Z" fill="${c}" stroke="${C.line}" stroke-width="3" transform="rotate(${Math.sin(u * 4 + i) * 3} ${x} 210)"/>`; });
  g += `<path d="M30,100 L-110,160 L-110,880 L30,880Z" fill="#7a5636" stroke="${C.line}" stroke-width="6"/><path d="M510,100 L650,160 L650,880 L510,880Z" fill="#7a5636" stroke="${C.line}" stroke-width="6"/>`;
  return g;
}
function outsideBg() {
  let g = `<rect x="-300" y="-300" width="1140" height="1700" fill="#bfe3ff"/><rect x="-300" y="720" width="1140" height="600" fill="#6d7078"/><rect x="-300" y="680" width="1140" height="40" fill="#a9acb6"/>`;
  g += `<rect x="-60" y="120" width="240" height="560" fill="#d9cdb8" stroke="${C.line}" stroke-width="5"/>`;
  for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) g += `<rect x="${-30 + i * 70}" y="${160 + j * 120}" width="46" height="80" fill="#8fb6d9" stroke="${C.line}" stroke-width="3"/>`;
  g += car(420, 720, 1);
  return g;
}
function kitchenBg() { return `<rect x="-300" y="-300" width="1140" height="1700" fill="#c9d3c0"/><rect x="-300" y="880" width="1140" height="400" fill="#8e7a62"/>`; }
function roadView(u, jam = 1) {
  let g = `<rect x="-300" y="-300" width="1140" height="1700" fill="#bfe3ff"/><rect x="-300" y="300" width="1140" height="420" fill="#555864"/><path d="M-300,480 H840" stroke="#e8e8e8" stroke-width="8" stroke-dasharray="40 30"/>`;
  g += `<rect x="430" y="40" width="24" height="300" fill="#444"/><rect x="390" y="10" width="100" height="150" rx="24" fill="#222" stroke="${C.line}" stroke-width="4"/><circle cx="440" cy="52" r="${26 + Math.sin(u * 8) * 3}" fill="#ff3b3b"/><circle cx="440" cy="120" r="22" fill="#2a2a2a"/>`;
  const cols = ['#c0504d', '#4f81bd', '#d9d9d9', '#e8c547', '#3d3d4a', '#8064a2'];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const sx = 40 + c * 160 + (r % 2) * 40, sy = 330 + r * 80, s = 1 - r * .12; g += `<g transform="translate(${sx},${sy + Math.sin(u * 16 + c * 2 + r) * 2}) scale(${s})"><rect x="0" y="0" width="130" height="90" rx="14" fill="${cols[(r * 3 + c) % 6]}" stroke="${C.line}" stroke-width="4"/><rect x="14" y="14" width="102" height="26" rx="6" fill="#789"/><rect x="8" y="62" width="26" height="14" rx="4" fill="#ff3b3b"/><rect x="96" y="62" width="26" height="14" rx="4" fill="#ff3b3b"/></g>`; }
  return g;
}
function dashboard(hk) {
  return `<rect x="-300" y="720" width="1140" height="500" fill="#1a1c26"/><rect x="-300" y="700" width="1140" height="30" fill="#2a2d3a"/><g transform="translate(270,1000)"><ellipse cx="0" cy="0" rx="180" ry="${150 - hk * 8}" fill="none" stroke="#0b0c12" stroke-width="40"/><circle cx="0" cy="0" r="50" fill="#0b0c12"/></g>`;
}
function restaurant(u) {
  let g = `<rect x="-300" y="-300" width="1140" height="1700" fill="#8fc2f0"/><rect x="-300" y="720" width="1140" height="500" fill="#b9bcc6"/>`;
  g += `<rect x="-100" y="140" width="740" height="600" fill="#d9c8a8" stroke="${C.line}" stroke-width="6"/><rect x="130" y="170" width="280" height="64" rx="14" fill="#7a1f2e" stroke="#e8c547" stroke-width="5"/><text x="270" y="216" font-family="DejaVu Sans" font-weight="bold" font-size="42" fill="#e8c547" text-anchor="middle" direction="rtl">مطعم</text>`;
  g += `<rect x="40" y="260" width="460" height="420" fill="#fff4dc" stroke="${C.line}" stroke-width="8"/>`;
  g += `<rect x="190" y="560" width="180" height="16" fill="#6b4a2f"/><rect x="270" y="576" width="20" height="104" fill="#6b4a2f"/><text x="280" y="548" font-size="36" text-anchor="middle">🕯️</text>`;
  g += woman({ x: 280, y: 430, s: .62, eye: blink(u + 1), brow: -.5, ly: .4, lx: Math.sin(u * 1.5) * .3, smile: -1 });
  g += `<rect x="560" y="300" width="130" height="440" fill="#c9b690" stroke="${C.line}" stroke-width="5"/><rect x="580" y="320" width="90" height="420" fill="#5a3a22" stroke="${C.line}" stroke-width="4"/><circle cx="650" cy="540" r="6" fill="#e8c547"/>`;
  return g;
}

const blink = t => { const m = t % 2.7; return m < .11 ? Math.abs(m - .055) / .055 : 1; };
const shotAt = (u, list) => { for (const [a, b, fn] of list) if (u >= a && u < b) return fn(u - a, (u - a) / (b - a)); const l = list[list.length - 1]; return l[2](u - l[0], 1); };
const punch = (u) => 1 + .07 * Math.exp(-u * 9) * Math.cos(u * 24);

// ===== scenes =====
const SCENES = {
  s01(u, k, m) {
    return shotAt(u, [
      [0, .5, (v, kk) => cam(bedroom() + pillow() + man({ x: 270, y: 640, s: 1.0, eye: 0, blinkOn: false, bodyOn: false, outfit: 'pj' }) + bedFront() + nightPhone(), { z0: 1, z1: 1.05 }, kk, v)],
      [.5, 1.35, (v, kk) => {
        const pp = ease(pulse(v, .1, .3));
        let g = `<rect x="-300" y="-300" width="1140" height="1700" fill="#2c3158"/>` + man({ x: 270, y: 500, s: 3.2, emo: 'fear', ei: Math.min(1, v * 8), mouth: .2, t: v, bodyOn: false, sweat: 1 });
        g += `<g transform="translate(270,820) scale(${(.4 + .8 * pp + .05 * Math.sin(v * 26)).toFixed(3)})" opacity="${pp}"><text font-family="DejaVu Sans Mono" font-weight="bold" font-size="170" fill="#ff4d4d" stroke="#000" stroke-width="14" style="paint-order:stroke" text-anchor="middle">9:40</text></g>`;
        return cam(g, { z0: 1.0, z1: 1.12, sh: 7 }, kk, v);
      }],
      [1.35, 9, (v, kk) => {
        let g = bedroom() + nightPhone() + fig({ x: 270, y: 1030, s: 1.32, emo: 'fear', mouth: m, t: u, aL: [-120, -240], aR: [120, 240], hL: 1, hR: 1, lean: Math.sin(v * 30) * 2, shadow: 0 });
        g += `<path d="M0,690 C80,660 460,650 540,690 L540,1100 L0,1100Z" fill="#3a78b8" stroke="${C.line}" stroke-width="5"/><path d="M40,780 C200,750 340,770 500,760" stroke="#2c5f96" stroke-width="6" fill="none"/>`;
        return cam(g, { z0: 1.0, z1: 1.2, y0: 0, y1: -70, sh: v < .6 ? 6 : 2 }, kk, v);
      }]]);
  },
  s02(u, k, m) {
    return shotAt(u, [
      [0, 1.15, (v, kk) => {
        let g = `<rect x="-300" y="-300" width="1140" height="1700" fill="#3b2a24"/>`;
        for (let i = 0; i < 8; i++) g += `<rect x="-300" y="${-300 + i * 220}" width="1140" height="6" fill="#2a1c17"/>`;
        const tap = [.35, .7].map(a => Math.exp(-Math.pow((v - a) * 9, 2))).reduce((a, b) => a + b, 0);
        g += phone(280, 470, 1.3, -4, `<g opacity="${Math.sin(v * 14) > 0 ? 1 : .25}"><rect x="-34" y="-30" width="68" height="40" rx="6" fill="none" stroke="#ff4d4d" stroke-width="6"/><rect x="34" y="-18" width="8" height="16" fill="#ff4d4d"/><rect x="-28" y="-24" width="8" height="28" fill="#ff4d4d"/></g><text x="0" y="60" font-family="DejaVu Sans Mono" font-weight="bold" font-size="40" fill="#ff4d4d" text-anchor="middle">0%</text>`);
        const hp = ease(pulse(v, 0, .25));
        g += `<g transform="translate(${lerp(700, 430, hp) - tap * 10},${lerp(900, 560, hp) + tap * 14}) rotate(-35)"><rect x="-26" y="40" width="64" height="360" rx="30" fill="#7b8494" stroke="${C.line}" stroke-width="4"/></g>` + hand(lerp(700, 420, hp) - tap * 10, lerp(900, 540, hp) + tap * 14, 1.6, -40 + tap * 6);
        return cam(g, { z0: 1.05, z1: 1.0, sh: tap * 5 }, kk, v);
      }],
      [1.15, 2.2, (v, kk) => {
        let g = `<rect x="-300" y="-300" width="1140" height="1700" fill="#cbbfa8"/><rect x="-300" y="600" width="1140" height="700" fill="#a8977a"/>`;
        g += `<rect x="220" y="200" width="180" height="180" rx="30" fill="#f1f1f1" stroke="${C.line}" stroke-width="6"/><rect x="270" y="250" width="16" height="50" fill="#333"/><rect x="330" y="250" width="16" height="50" fill="#333"/>`;
        const sw = Math.sin(v * 7) * 12, fall = ease(pulse(v, 0, .3));
        g += `<path d="M320,380 C300,520 ${240 + sw},620 ${230 + sw},${760 + fall * 40}" stroke="#eee" stroke-width="16" fill="none"/><g transform="translate(${230 + sw},${780 + fall * 40}) rotate(${-20 + sw})"><rect x="-34" y="-24" width="68" height="48" rx="10" fill="#ddd" stroke="${C.line}" stroke-width="5"/><rect x="-14" y="24" width="8" height="26" fill="#aaa"/><rect x="8" y="24" width="8" height="26" fill="#aaa"/></g>`;
        g += `<text x="420" y="330" font-size="${90 + Math.sin(v * 20) * 8}">❗</text>`;
        return cam(g, { z0: 1.0, z1: 1.2, y0: 0, y1: 160, sh: 3 }, kk, v);
      }],
      [2.2, 9, (v, kk) => {
        let g = bedroom() + nightPhone('0:00') + fig({ x: 270, y: 1030, s: 1.32, emo: 'anger', mouth: m, t: u, aL: [-30, -60], aR: [60, 200], hL: 1, hR: 1, tilt: Math.sin(v * 12) * 3, shadow: 0 });
        g += `<path d="M0,690 C80,660 460,650 540,690 L540,1100 L0,1100Z" fill="#3a78b8" stroke="${C.line}" stroke-width="5"/>`;
        return cam(g, { z0: 1.05, z1: 1.2, y0: 0, y1: -60, sh: 3 }, kk, v);
      }]]);
  },
  s03(u, k, m) {
    return shotAt(u, [
      [0, 1.7, (v, kk) => {
        let g = `<rect x="-300" y="-300" width="1140" height="1700" fill="#eef1f6"/><rect x="-300" y="-300" width="1140" height="540" fill="#fff"/><rect x="-300" y="240" width="1140" height="4" fill="#d9dde6"/>`;
        g += `<circle cx="470" cy="150" r="36" fill="#f6a8c0" stroke="#e86a96" stroke-width="4"/><text x="470" y="164" font-size="36" text-anchor="middle">👩</text><text x="420" y="145" font-family="DejaVu Sans" font-weight="bold" font-size="32" fill="#222" text-anchor="start" direction="rtl">هي ❤</text>`;
        const b1 = ease(pulse(v, .1, .35)), b2 = ease(pulse(v, .75, 1.0));
        const bub = (y, l1, l2, a, col, big) => `<g transform="translate(500,${y + (1 - a) * 50}) scale(${(.6 + .4 * a).toFixed(3)})" opacity="${a}"><rect x="-440" y="0" width="440" height="${l2 ? 140 : 90}" rx="30" fill="${col}"/><text x="-26" y="${l2 ? 56 : 58}" font-family="DejaVu Sans" font-weight="bold" font-size="${big}" fill="#fff" text-anchor="start" direction="rtl">${l1}</text>${l2 ? `<text x="-26" y="110" font-family="DejaVu Sans" font-weight="bold" font-size="${big}" fill="#fff" text-anchor="start" direction="rtl">${l2}</text>` : ''}</g>`;
        g += bub(300, 'بكرة الساعة 10 لا تتأخر ❤', '', b1, '#e86a96', 30);
        g += bub(450, 'إذا تأخرت هالمرة...', 'لا تكلمني.', b2, '#c92f5e', 34);
        return cam(g, { z0: 1, z1: 1.05, sh: v > .75 && v < 1.05 ? 6 : 0 }, kk, v);
      }],
      [1.7, 9, (v, kk) => {
        const g = `<rect x="-300" y="-300" width="1140" height="1700" fill="#1b1220"/><circle cx="270" cy="470" r="440" fill="url(#spot)"/>` + man({ x: 270, y: 470, s: 1.9 + v * .25, emo: 'fear', mouth: m, t: u, bodyOn: false, lx: Math.sin(v * 5) * .6, ly: -.3 });
        return cam(g, { z0: 1, z1: 1.1, sh: 2.5 }, kk, v);
      }]]);
  },
  s04(u, k, m) {
    return shotAt(u, [
      [0, 1.05, (v, kk) => {
        const run = ease(pulse(v, .25, 1.0)), ph = v * 17;
        const rp = v > .25 ? runPose(ph, 1) : { lL: [-3, 0], lR: [3, 0], aL: [-12, -8], aR: [12, 8], bob: 0, lean: -8 };
        let g = bedroom() + `<rect x="440" y="260" width="130" height="500" fill="#bfe6e8" stroke="${C.line}" stroke-width="6"/><rect x="450" y="270" width="110" height="480" fill="#e9fbff"/>`;
        g += `<rect x="40" y="560" width="400" height="260" rx="28" fill="#3b2a24" stroke="${C.line}" stroke-width="5"/><path d="M10,720 C80,680 400,670 450,720 L450,830 L10,830Z" fill="#3a78b8" stroke="${C.line}" stroke-width="5"/>`;
        const fx = lerp(210, 640, run);
        g += fig({ x: fx, y: 900, s: .95, emo: 'fear', mouth: m, t: u, ...rp, lean: rp.lean * (v > .25 ? 1 : 0), shadow: 1 });
        if (v > .25) for (let i = 0; i < 5; i++) g += `<rect x="${fx - 190 - i * 28}" y="${520 + i * 50}" width="${70 + rnd(i) * 30}" height="6" rx="3" fill="#fff" opacity=".6"/>`;
        return cam(g, { z0: 1, z1: 1.1, x0: 0, x1: 70 }, kk, v);
      }],
      [1.05, 9, (v, kk) => {
        let g = bathroom(v);
        const flail = Math.sin(v * 22);
        g += fig({ x: 270, y: 930, s: 1.05, outfit: 'shorts', emo: 'shock', ei: 1, eye: .12, mouth: .55 + m * .4, t: u, foam: 1, wet: 1, aL: [-150 + flail * 30, -200 + flail * 40], aR: [150 - flail * 30, 200 - flail * 40], hL: 1, hR: 1, lean: flail * 3, lL: [-8, -4], lR: [8, 4] });
        for (let i = 0; i < 5; i++) { const q = (v * .9 + i * .2) % 1; g += `<text x="${90 + i * 85}" y="${500 - q * 160}" font-size="42" opacity="${1 - q}">❄</text>`; }
        g += `<rect x="-300" y="-300" width="1140" height="1700" fill="#3a8cff" opacity=".1"/>`;
        return cam(g, { z0: 1, z1: 1.1, sh: 3 + Math.abs(flail) * 2 }, kk, v);
      }]]);
  },
  s05(u, k, m) {
    return shotAt(u, [
      [0, 1.5, (v, kk) => {
        let g = wardrobeBg(u) + clockChip(270, 50, '9:52', '#ff5a5a', 44);
        g += fig({ x: 270, y: 930, s: 1.0, outfit: 'towel', emo: 'worry', mouth: m * .8, t: u, lx: Math.sin(v * 7), ly: -.3, tilt: Math.sin(v * 5) * 5, aL: [-130, -230], aR: [130, 230], hL: 1, hR: 1 });
        for (let i = 0; i < 4; i++) { const q = (v * .8 + i * .25) % 1; g += `<text x="${130 + i * 90}" y="${420 - q * 200}" font-family="DejaVu Sans" font-weight="bold" font-size="${50 + i * 8}" fill="#fff" stroke="#000" stroke-width="5" style="paint-order:stroke" opacity="${Math.sin(q * Math.PI)}" text-anchor="middle">؟</text>`; }
        return cam(g, { z0: 1, z1: 1.12 }, kk, v);
      }],
      [1.5, 2.6, (v, kk) => {
        let g = `<rect x="-300" y="-300" width="1140" height="1700" fill="#e8dcc6"/><path d="M-300,140 H840" stroke="#8a8a96" stroke-width="10"/>` + thawbFlat(270, 450, 1.1, Math.sin(v * 8) * 3, 1);
        g += `<text x="${440}" y="${lerp(160, 520, ease(pulse(v, 0, .3)))}" font-size="90" opacity="${v < .3 ? 1 : 0}">☕</text>`;
        g += `<g transform="translate(360,540)"><circle r="${70 + Math.sin(v * 14) * 6}" fill="none" stroke="#ff4d4d" stroke-width="8" stroke-dasharray="14 10"/></g>`;
        return cam(g, { z0: 1, z1: 1.6, x0: 0, x1: 80, y1: 40 }, pulse(v, 0, 1) * 1, v);
      }],
      [2.6, 3.5, (v, kk) => {
        let g = `<rect x="-300" y="-300" width="1140" height="1700" fill="#e1d8c6"/>`;
        g += `<g transform="translate(270,${480}) rotate(${Math.sin(v * 9) * 2})" stroke="${C.line}" stroke-width="4" stroke-linejoin="round"><path d="M-140,-180 L-40,-205 L0,-150 L40,-205 L140,-180 L220,20 L150,70 L110,-30 L110,250 L-110,250 L-110,-30 L-150,70 L-220,20Z" fill="#3d62a8"/>`;
        for (let i = 0; i < 18; i++) g += `<path d="M${-100 + rnd(i) * 200},${-120 + rnd(i + 4) * 340} l${20 + rnd(i) * 20},8 l-14,16" stroke="#1f3a72" stroke-width="4" fill="none"/>`;
        g += `</g><text x="270" y="520" font-size="${220}" text-anchor="middle" opacity=".85" transform="scale(1)">❌</text>`;
        return cam(g, { z0: 1, z1: 1.12, sh: 4 }, kk, v);
      }],
      [3.5, 9, (v, kk) => cam(wardrobeBg(u) + fig({ x: 270, y: 930, s: 1.0, outfit: 'towel', emo: 'worry', mouth: m * .8, t: u, lx: 1, aL: [-160, -240], aR: [160, 240], hL: 1, hR: 1 }), { z0: 1.1, z1: 1.3 }, kk, v)]
    ]);
  },
  s06(u, k, m) {
    return shotAt(u, [
      [0, 1.0, (v, kk) => {
        const on = Math.sin(v * 28) > -0.3 || v > .6;
        let g = `<rect x="-300" y="-300" width="1140" height="1700" fill="#2a1d3a"/><circle cx="270" cy="400" r="${430 + Math.sin(v * 6) * 8}" fill="url(#spot)"/>`;
        g += `<g transform="translate(270,110)" opacity="${on ? 1 : .35}"><circle r="130" fill="#ffe27a" opacity=".28"/><path d="M-44,-40 C-70,-110 70,-110 44,-40 C34,-20 30,0 30,20 L-30,20 C-30,0 -34,-20 -44,-40Z" fill="#ffe27a" stroke="${C.line}" stroke-width="5"/><rect x="-26" y="20" width="52" height="30" rx="6" fill="#aaa" stroke="${C.line}" stroke-width="4"/></g>`;
        g += man({ x: 270, y: 560, s: 2.1, emo: 'sly', ei: ease(pulse(v, .3, .7)), mouth: m * .5, t: u, bodyOn: false, lx: -.7 });
        return cam(g, { z0: 1, z1: 1.18 }, kk, v);
      }],
      [1.0, 9, (v, kk) => {
        let g = bedroom() + `<rect x="-300" y="-300" width="1140" height="1700" fill="#2a1d3a" opacity=".35"/>`;
        g += fig({ x: 270, y: 930, s: 1.05, outfit: 'thawb', stain: 1, emo: 'joy', ei: .8, mouth: m, t: u, aL: [-30, 40], aR: [30, -40], lean: Math.sin(v * 9) * 3, hL: 1, hR: 1 });
        g += `<text x="${400 + Math.sin(v * 8) * 6}" y="190" font-size="90">💡</text>`;
        return cam(g, { z0: 1.0, z1: 1.18, y0: 0, y1: -90 }, kk, v);
      }]]);
  },
  s07(u, k, m) {
    return shotAt(u, [
      [0, 1.55, (v, kk) => {
        const pat = Math.sin(v * 22);
        let g = outsideBg();
        g += fig({ x: 190, y: 960, s: 1.0, outfit: 'thawb', stain: 1, emo: 'fear', mouth: m, t: u, lx: Math.sin(v * 5) * .6, aL: [-18 - pat * 8, 20], aR: [18 + pat * 8, -20], hL: 1, hR: 1, lean: pat * 2 });
        g += `<g transform="translate(360,280) scale(${(.9 + Math.sin(v * 10) * .05).toFixed(3)})"><ellipse rx="100" ry="70" fill="#fff" stroke="${C.line}" stroke-width="4"/><text y="22" font-size="64" text-anchor="middle">🔑❓</text></g>`;
        return cam(g, { z0: 1, z1: 1.22, x0: 0, x1: -20, sh: 2 }, kk, v);
      }],
      [1.55, 9, (v, kk) => cam(`<rect x="-300" y="-300" width="1140" height="1700" fill="#bfe3ff"/><circle cx="270" cy="470" r="420" fill="#fff" opacity=".3"/>` + man({ x: 270, y: 470, s: 2.5, emo: 'fear', mouth: m, t: u, bodyOn: false, lx: Math.sin(v * 9), sweat: 1 }) + `<text x="430" y="200" font-size="100">🔑❓</text>`, { z0: 1, z1: 1.12, sh: 4 }, kk, v)]
    ]);
  },
  s08(u, k, m) {
    return shotAt(u, [
      [0, 1.1, (v, kk) => {
        let g = kitchenBg();
        g += `<rect x="150" y="60" width="300" height="840" fill="#e8eef4" stroke="${C.line}" stroke-width="6"/><rect x="170" y="90" width="260" height="780" fill="#fffbe6" stroke="${C.line}" stroke-width="4"/>`;
        for (let i = 0; i < 4; i++) g += `<rect x="170" y="${230 + i * 160}" width="260" height="8" fill="#b8c4d0"/>`;
        g += `<text x="213" y="210" font-size="40" text-anchor="middle">🥛</text><g transform="translate(340,${320 + Math.sin(v * 8) * 4})"><circle r="${56 + Math.sin(v * 10) * 8}" fill="#ffe27a" opacity=".4"/><text font-size="76" text-anchor="middle" y="24">🔑</text></g>`;
        g += `<path d="M150,60 L30,100 L30,860 L150,900Z" fill="#dfe6ee" stroke="${C.line}" stroke-width="6"/>`;
        g += fig({ x: 440, y: 1010, s: .9, outfit: 'thawb', stain: 1, emo: v < .55 ? 'shock' : 'joy', mouth: m, t: u, aL: [-60, -150], aR: [20, 10], hL: 1, lean: -6 });
        return cam(g, { z0: 1, z1: 1.2, x0: 0, x1: -30 }, kk, v);
      }],
      [1.1, 9, (v, kk) => {
        let g = `<rect x="-300" y="-300" width="1140" height="1700" fill="#ffe9a8"/><circle cx="270" cy="470" r="440" fill="#fff" opacity=".5"/>` + man({ x: 270, y: 500, s: 2.2, emo: 'joy', mouth: m, t: u, bodyOn: false });
        g += `<text x="${110 + Math.sin(v * 8) * 6}" y="280" font-size="${130}" transform="rotate(${-20 + Math.sin(v * 8) * 6} 110 280)">🔑</text>`;
        for (let i = 0; i < 6; i++) g += `<text x="${60 + i * 90}" y="${120 + (i % 2) * 40 + Math.sin(v * 6 + i) * 8}" font-size="40" opacity="${.8}">✨</text>`;
        return cam(g, { z0: 1, z1: 1.14, sh: 2 }, kk, v);
      }]]);
  },
  s09(u, k, m) {
    return shotAt(u, [
      [0, 1.35, (v, kk) => {
        let g = `<rect x="-300" y="-300" width="1140" height="1700" fill="#10131f"/>` + clockChip(270, 130, '10:05', '#ff5a5a', 78);
        const sh = Math.sin(v * 24) * 3;
        g += phone(270 + sh, 560, 1.05, 0, `<rect x="-86" y="-150" width="172" height="40" rx="14" fill="#1d2233"/><text x="0" y="-122" font-family="DejaVu Sans" font-weight="bold" font-size="20" fill="#fff" text-anchor="middle">هي ❤</text><g transform="translate(86,-70) scale(${ease(pulse(v, .15, .4))})"><rect x="-160" y="0" width="160" height="60" rx="20" fill="#c92f5e"/><text x="-80" y="42" font-family="DejaVu Sans" font-weight="bold" font-size="34" fill="#fff" text-anchor="middle" direction="rtl">وينك؟</text></g><g transform="translate(86,10) scale(${ease(pulse(v, .75, 1.0))})"><rect x="-160" y="0" width="160" height="60" rx="20" fill="#c92f5e"/><text x="-80" y="42" font-family="DejaVu Sans" font-weight="bold" font-size="34" fill="#fff" text-anchor="middle" direction="rtl">؟؟؟</text></g>`);
        return cam(g, { z0: 1, z1: 1.1, sh: v > .75 ? 5 : 0 }, kk, v);
      }],
      [1.35, 9, (v, kk) => {
        let g = roadView(u) + dashboard(0);
        g += fig({ x: 270, y: 1260, s: 1.2, outfit: 'thawb', stain: 1, emo: 'fear', mouth: m, t: u, aL: [-40, 10], aR: [40, -10], hL: 1, hR: 1, lean: Math.sin(v * 20) * 1.5, shadow: 0 });
        g += `<g transform="translate(270,1000)"><ellipse cx="0" cy="0" rx="180" ry="150" fill="none" stroke="#0b0c12" stroke-width="40"/><circle cx="0" cy="0" r="50" fill="#0b0c12"/></g>`;
        g += clockChip(110, 60, '10:06', '#ff5a5a', 30);
        return cam(g, { z0: 1.0, z1: 1.14, sh: 3 }, kk, v);
      }]]);
  },
  s10(u, k, m) {
    return shotAt(u, [
      [0, 1.4, (v, kk) => {
        const hk = Math.exp(-Math.pow((v % .5 - .08) * 14, 2));
        let g = roadView(u) + dashboard(hk);
        g += fig({ x: 270, y: 1240, s: 1.25, outfit: 'thawb', stain: 1, emo: 'anger', mouth: m, t: u, aL: [-30 + hk * 15, 20], aR: [30 - hk * 15, -20], hL: 1, hR: 1, tilt: Math.sin(v * 25) * 3, shadow: 0 });
        g += `<g transform="translate(270,1000)"><ellipse cx="0" cy="0" rx="180" ry="${150 - hk * 8}" fill="none" stroke="#0b0c12" stroke-width="40"/><circle cx="0" cy="0" r="50" fill="#0b0c12"/></g>`;
        for (let i = 0; i < 3; i++) { const p = (v * 1.6 + i * .33) % 1; g += `<text x="${90 + i * 120}" y="${230 - p * 70}" font-family="DejaVu Sans" font-weight="bold" font-size="${48 + i * 10}" fill="#ffe27a" stroke="#000" stroke-width="6" style="paint-order:stroke" text-anchor="middle" opacity="${Math.sin(p * Math.PI)}" direction="rtl">بيييب!</text>`; }
        return cam(g, { z0: 1, z1: 1.12, sh: 4 }, kk, v);
      }],
      [1.4, 9, (v, kk) => {
        let g = roadView(u * 2) + `<rect x="-300" y="-300" width="1140" height="1700" fill="#ff2a2a" opacity="${.08 + .08 * Math.sin(v * 20)}"/>`;
        g += man({ x: 270, y: 560, s: 2.3, emo: 'anger', mouth: m, t: u, bodyOn: false, sweat: 1 });
        return cam(g, { z0: 1, z1: 1.14, sh: 5 }, kk, v);
      }]]);
  },
  s11(u, k, m) {
    return shotAt(u, [
      [0, 1.05, (v, kk) => {
        const run = ease(pulse(v, 0, .9));
        let g = restaurant(u);
        const rp = v < .9 ? runPose(v * 16, 1) : { lL: [-3, 0], lR: [3, 0], aL: [-12, -8], aR: [12, 8], bob: 0, lean: 0 };
        g += fig({ x: lerp(-60, 330, run), y: 1000, s: .9, outfit: 'thawb', stain: 1, emo: v < .9 ? 'fear' : 'relief', mouth: m, t: u, ...rp });
        return cam(g, { z0: 1, z1: 1.1 }, kk, v);
      }],
      [1.05, 2.1, (v, kk) => {
        let g = `<rect x="-300" y="-300" width="1140" height="1700" fill="#2d1f2f"/><circle cx="270" cy="470" r="420" fill="url(#spot)" opacity=".8"/>` + woman({ x: 270, y: 560, s: 1.55, eye: 1.05, brow: -.3, ly: .3, lx: Math.sin(v * 3) * .4, smile: -.6 });
        g += `<g transform="translate(150,720)"><rect x="-30" y="-14" width="60" height="30" rx="8" fill="#e8c547" stroke="${C.line}" stroke-width="3"/></g>`;
        return cam(g, { z0: 1, z1: 1.12 }, kk, v);
      }],
      [2.1, 9, (v, kk) => {
        const dn = ease(pulse(v, 0, .25));
        let g = `<rect x="-300" y="-300" width="1140" height="1700" fill="#2d1f2f"/><circle cx="270" cy="470" r="420" fill="url(#spot)" opacity=".8"/>` + woman({ x: 270, y: 560, s: 1.55, eye: 1.2, brow: .6, browL: .9, ly: dn, lx: 0, smile: -.3, mouth: .12 });
        g += `<text x="440" y="300" font-family="DejaVu Sans" font-weight="bold" font-size="130" fill="#ff5a8a" stroke="#000" stroke-width="8" style="paint-order:stroke" opacity="${pulse(v, .25, .45)}" text-anchor="middle">؟!</text>`;
        return cam(g, { z0: 1.05, z1: 1.2, sh: 2 }, kk, v);
      }]]);
  },
  s12(u, k, m) {
    return shotAt(u, [
      [0, 1.75, (v, kk) => {
        const hb = Math.exp(-Math.pow((v % .7 - .1) * 10, 2));
        let g = `<rect x="-300" y="-300" width="1140" height="1700" fill="#08080c"/><circle cx="270" cy="470" r="${300 + hb * 40}" fill="#ff2a4a" opacity="${.12 + hb * .2}"/>`;
        g += man({ x: 270, y: 500, s: 2.3, emo: 'worry', ei: 1, mouth: m * .5, t: u, bodyOn: false, lx: Math.sin(v * 7) * .8, ly: -.3 });
        return cam(g, { z0: 1, z1: 1.15, sh: 1.5 }, kk, v);
      }],
      [1.75, 9, (v, kk) => {
        let g = `<rect x="-300" y="-300" width="1140" height="1700" fill="#0f0f14"/>`;
        const a = ease(pulse(v, 0, .3));
        g += `<g transform="translate(270,${470 - (1 - a) * 30})" opacity="${a}">${instaGlyph(0, -120, 4.2, '#e1306c')}<text x="0" y="40" font-family="DejaVu Sans" font-weight="bold" font-size="46" fill="#fff" text-anchor="middle">@SHK.ESS</text></g>`;
        const b = ease(pulse(v, .15, .5));
        g += `<text x="270" y="${690 + (1 - b) * 20}" font-family="DejaVu Sans" font-weight="bold" font-size="46" fill="#fff" text-anchor="middle" direction="rtl" opacity="${b}">يتبع... الجزء الثاني</text>`;
        g += `<text x="270" y="780" font-family="DejaVu Sans" font-size="28" fill="#ffe27a" text-anchor="middle" direction="rtl" opacity="${pulse(v, .5, .8)}">⏰ رسلها لصاحبك اللي دايم متأخر</text>`;
        return cam(g, { z0: 1, z1: 1.04 }, kk, v);
      }]]);
  }
};
