// ===== Part 2 =====
function dining(u) {
  let g = `<rect x="-300" y="-300" width="1140" height="1700" fill="#d9bb91"/><rect x="-300" y="-300" width="1140" height="500" fill="#c9a679"/>`;
  g += `<rect x="60" y="120" width="170" height="260" fill="#f5d9a0" stroke="${C.line}" stroke-width="6"/><path d="M145,120 V380 M60,250 H230" stroke="${C.line}" stroke-width="5"/>`;
  g += `<rect x="330" y="150" width="150" height="110" fill="#7a1f2e" stroke="#e8c547" stroke-width="5"/><text x="405" y="215" font-family="DejaVu Sans" font-weight="bold" font-size="40" fill="#e8c547" text-anchor="middle" direction="rtl">مطعم</text>`;
  g += `<rect x="-300" y="700" width="1140" height="500" fill="#7a5a3c"/>`;
  return g;
}
function tableFront() {
  return `<rect x="-60" y="720" width="660" height="40" fill="#f4efe6" stroke="${C.line}" stroke-width="5"/><rect x="-60" y="760" width="660" height="500" fill="#efe7d8"/><text x="270" y="716" font-size="46" text-anchor="middle">🕯️</text><text x="120" y="716" font-size="40">☕</text><text x="400" y="716" font-size="40">🍽️</text>`;
}
function twoShot(u, who, o = {}) {
  const manF = fig({ x: 150, y: 1000, s: .8, outfit: 'thawb', stain: 1, emo: o.me || 'worry', mouth: who === 'm' ? o.m : 0, t: u, aL: [-15, 30], aR: [15, -30], hL: 1, hR: 1, shadow: 0, lx: .8 });
  const wom = woman({ x: 400, y: 520, s: .62, eye: blink(u + 1), brow: o.wb || -.8, ly: .1, lx: -.9, smile: o.ws !== undefined ? o.ws : -1, mouth: who === 'w' ? o.m : 0, happy: o.happy });
  return dining(u) + wom + manF + tableFront();
}
function womanClose(u, m, o = {}) {
  return `<rect x="-300" y="-300" width="1140" height="1700" fill="#2d1f2f"/><circle cx="270" cy="470" r="440" fill="url(#spot)" opacity=".8"/>` + woman({ x: 270, y: 560, s: 1.55, eye: o.eye !== undefined ? o.eye : 1, brow: o.brow || 0, browL: o.browL || 0, ly: o.ly || 0, lx: o.lx || 0, smile: o.smile || 0, mouth: m, happy: o.happy });
}
const SCENES2 = {
  p01(u, k, m) {
    return shotAt(u, [
      [0, 1.8, (v, kk) => cam(twoShot(u, 'm', { me: 'worry', m: m * 0 }), { z0: 1, z1: 1.18, x0: 0, x1: -60, sh: 1.5 }, kk, v)],
      [1.8, 9, (v, kk) => cam(`<rect x="-300" y="-300" width="1140" height="1700" fill="#2a1d2a"/>` + man({ x: 270, y: 500, s: 2.3, emo: 'worry', mouth: m * .6, t: u, bodyOn: false, lx: .9, sweat: 1 }), { z0: 1, z1: 1.15, sh: 2 }, kk, v)]]);
  },
  p02(u, k, m) {
    return shotAt(u, [
      [0, 1.8, (v, kk) => cam(womanClose(u, m, { brow: -.8, eye: .85, smile: -1 }), { z0: 1, z1: 1.14, sh: 2 }, kk, v)],
      [1.8, 9, (v, kk) => {
        let g = dining(u) + man({ x: 270, y: 560, s: 1.2, emo: 'fear', mouth: 0, t: u, outfit: 'thawb', stain: 1, lx: .3, ly: .6, sweat: 1 });
        g += hand(lerp(500, 360, ease(pulse(v, 0, .3))), 700, 1.8, -60) + `<g transform="translate(360,720)"><circle r="${70 + Math.sin(v * 14) * 6}" fill="none" stroke="#ff4d4d" stroke-width="8" stroke-dasharray="14 10"/></g>`;
        return cam(g, { z0: 1, z1: 1.3, y0: 0, y1: 120 }, kk, v);
      }]]);
  },
  p03(u, k, m) {
    return shotAt(u, [
      [0, 1.9, (v, kk) => cam(`<rect x="-300" y="-300" width="1140" height="1700" fill="#2a1d2a"/>` + man({ x: 270, y: 500, s: 2.4, emo: 'fear', mouth: m, t: u, bodyOn: false, lx: Math.sin(v * 8) * .6, sweat: 1 }), { z0: 1, z1: 1.15, sh: 5 }, kk, v)],
      [1.9, 9, (v, kk) => {
        let g = `<rect x="-300" y="-300" width="1140" height="1700" fill="#e8dcc6"/>` + thawbFlat(270, 430, 1.1, Math.sin(v * 8) * 3, 1);
        for (let i = 0; i < 6; i++) g += `<text x="${100 + i * 70}" y="${160 + (i % 2) * 60 + Math.sin(v * 8 + i) * 8}" font-size="46">✨</text>`;
        return cam(g, { z0: 1.1, z1: 1.5, x0: 0, x1: 80, y1: 40 }, kk, v);
      }]]);
  },
  p04(u, k, m) {
    return shotAt(u, [
      [0, 1.5, (v, kk) => cam(womanClose(u, 0, { brow: .5, browL: 1.1, eye: 1, ly: 0, smile: -.3 }), { z0: 1, z1: 1.18 }, kk, v)],
      [1.5, 9, (v, kk) => cam(`<rect x="-300" y="-300" width="1140" height="1700" fill="#e9e1d1"/><g transform="translate(270,480)"><circle r="190" fill="#fff" stroke="${C.line}" stroke-width="10"/><path d="M0,0 L0,-120" stroke="${C.line}" stroke-width="10" transform="rotate(${v * 400})"/><path d="M0,0 L80,0" stroke="${C.line}" stroke-width="12"/><circle r="12" fill="${C.line}"/></g><text x="270" y="780" font-family="DejaVu Sans Mono" font-weight="bold" font-size="90" fill="#ff4d4d" text-anchor="middle" opacity="0">10:25</text>`, { z0: 1, z1: 1.1, sh: 2 }, kk, v)]]);
  },
  p05(u, k, m) {
    const g = womanClose(u, m, { brow: .6, browL: .9, eye: .85, smile: ease(pulse(u, .3, 1.2)) * 1.1, ly: 0 });
    return cam(g, { z0: 1, z1: 1.2 }, k, u);
  },
  p06(u, k, m) {
    let g = `<rect x="-300" y="-300" width="1140" height="1700" fill="#2a1d2a"/><rect x="-300" y="-300" width="1140" height="1700" fill="#ffe27a" opacity="${.25 * Math.exp(-u * 6)}"/>` + man({ x: 270, y: 500, s: 2.4, emo: 'shock', mouth: m, t: u, bodyOn: false, sweat: 1 });
    g += `<text x="${430 + Math.sin(u * 20) * 4}" y="190" font-family="DejaVu Sans" font-weight="bold" font-size="150" fill="#ffe27a" stroke="#000" stroke-width="10" style="paint-order:stroke" text-anchor="middle">?!</text>`;
    return cam(g, { z0: 1, z1: 1.18, sh: 6 }, k, u);
  },
  p07(u, k, m) {
    return shotAt(u, [
      [0, 2.3, (v, kk) => cam(womanClose(u, m, { happy: 1, smile: 1.4, brow: .5, eye: 1 }), { z0: 1, z1: 1.15, sh: 2 }, kk, v)],
      [2.3, 9, (v, kk) => cam(`<rect x="-300" y="-300" width="1140" height="1700" fill="#10131f"/>` + phone(270, 470, 1.2, Math.sin(v * 10) * 3, `<g opacity="${Math.sin(v * 12) > 0 ? 1 : .3}"><rect x="-34" y="-30" width="68" height="40" rx="6" fill="none" stroke="#ff4d4d" stroke-width="6"/><rect x="34" y="-18" width="8" height="16" fill="#ff4d4d"/></g><text x="0" y="60" font-family="DejaVu Sans Mono" font-weight="bold" font-size="40" fill="#ff4d4d" text-anchor="middle">0%</text>`) + `<text x="270" y="860" font-size="90" text-anchor="middle">😴</text>`, { z0: 1, z1: 1.1 }, kk, v)]]);
  },
  p08(u, k, m) {
    let g = `<rect x="-300" y="-300" width="1140" height="1700" fill="#ffe9a8"/><circle cx="270" cy="470" r="440" fill="#fff" opacity=".5"/>` + man({ x: 270, y: 500, s: 2.3, emo: 'joy', mouth: m, t: u, bodyOn: false });
    for (let i = 0; i < 5; i++) g += `<text x="${70 + i * 100}" y="${130 + (i % 2) * 50 + Math.sin(u * 6 + i) * 8}" font-size="44">✨</text>`;
    return cam(g, { z0: 1, z1: 1.14, sh: 2 }, k, u);
  },
  p09(u, k, m) {
    let g = twoShot(u, 'w', { me: 'joy', m: m, wb: .4, ws: 1.3, happy: 1 });
    g += `<g>` + [0, 1, 2, 3, 4].map(i => `<text x="${130 + i * 70}" y="${300 - ((u * 120 + i * 40) % 160)}" font-size="46" opacity="${.9}">${i % 2 ? '❤' : '🔑'}</text>`).join('') + `</g>`;
    return cam(g, { z0: 1, z1: 1.12, sh: 2 }, k, u);
  },
  p10(u, k, m) {
    return shotAt(u, [
      [0, 1.7, (v, kk) => cam(twoShot(u, 'm', { me: 'joy', m: m, wb: .4, ws: 1.3, happy: 1 }), { z0: 1, z1: 1.1 }, kk, v)],
      [1.7, 9, (v, kk) => {
        const a = ease(pulse(v, 0, .3)), b = ease(pulse(v, .15, .5));
        return cam(`<rect x="-300" y="-300" width="1140" height="1700" fill="#0f0f14"/><g transform="translate(270,${470 - (1 - a) * 30})" opacity="${a}"><text x="0" y="0" font-size="150" text-anchor="middle">🔑</text></g><text x="270" y="${660 + (1 - b) * 20}" font-family="DejaVu Sans" font-weight="bold" font-size="52" fill="#fff" text-anchor="middle" direction="rtl" opacity="${b}">النهاية ❤</text><text x="270" y="740" font-family="DejaVu Sans" font-size="28" fill="#ffe27a" text-anchor="middle" direction="rtl" opacity="${pulse(v, .5, .8)}">رسلها لصاحبك اللي ينسى المفاتيح</text>`, { z0: 1, z1: 1.04 }, kk, v);
      }]]);
  }
};
Object.assign(SCENES, SCENES2);
