const EMO = {
  neutral: { eye: 1, brow: 0, mw: 20, curve: .1, minOpen: 0, pr: 1 },
  fear:    { eye: 1.45, brow: 1.3, mw: 30, curve: -.5, minOpen: .38, pr: .6, sweat: 1, tint: ['#9fc79a', .22] },
  joy:     { eye: .2, eyeSmile: 1, brow: .5, mw: 36, curve: 1, minOpen: .3, pr: 1, blush: 1 },
  anger:   { eye: .7, brow: -1.3, mw: 28, curve: -.7, minOpen: .3, pr: 1, tint: ['#e0503a', .2] },
  shock:   { eye: 1.5, brow: 1.2, mw: 16, curve: 0, minOpen: .55, pr: .55, sweat: .6 },
  sly:     { eye: .72, brow: -.3, browL: 1, mw: 24, curve: .8, minOpen: 0, pr: 1 },
  worry:   { eye: 1.15, brow: 1, mw: 22, curve: -.4, minOpen: 0, pr: .85, sweat: 1 },
  relief:  { eye: .55, brow: .6, mw: 26, curve: .6, minOpen: .12, pr: 1 },
  sad:     { eye: .9, brow: 1, mw: 20, curve: -.9, minOpen: 0, pr: 1 }
};
let _uid = 0;
function man(o) {
  const { x = 270, y = 600, s = 1, emo = 'neutral', ei = 1, lx = 0, ly = 0, mouth = 0, outfit = 'tee', wet = 0, foam = 0, rot = 0, flip = 1, stain = 0, bodyOn = true, t = 0, blinkOn = true } = o;
  const E0 = EMO[emo] || EMO.neutral;
  const mix = (a, b) => a + (b - a) * ei;
  const eyeV = o.eye !== undefined ? o.eye : mix(1, E0.eye);
  const brow = o.brow !== undefined ? o.brow : (E0.brow || 0) * ei, browL = o.browL !== undefined ? o.browL : (E0.browL || 0) * ei;
  const pr = E0.pr !== undefined ? mix(1, E0.pr) : 1;
  const sweat = o.sweat !== undefined ? o.sweat : (E0.sweat || 0) * ei;
  const bl = blinkOn ? blink(t) : 1;
  let g = `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s * flip},${s})" stroke-linejoin="round" stroke-linecap="round">`;
  if (bodyOn) { g += `<rect x="-38" y="80" width="76" height="100" fill="${C.skinD}" stroke="${C.line}" stroke-width="4"/>`; g += body(outfit, stain); }
  g += `<ellipse cx="-98" cy="8" rx="16" ry="26" fill="url(#skinG)" stroke="${C.line}" stroke-width="4"/><ellipse cx="98" cy="8" rx="16" ry="26" fill="url(#skinG)" stroke="${C.line}" stroke-width="4"/>`;
  const face = 'M-95,-20 C-95,-110 -50,-130 0,-130 C50,-130 95,-110 95,-20 C95,60 60,115 0,125 C-60,115 -95,60 -95,-20Z';
  g += `<path d="${face}" fill="url(#skinG)" stroke="${C.line}" stroke-width="4"/>`;
  if (E0.tint) g += `<path d="${face}" fill="${E0.tint[0]}" opacity="${E0.tint[1] * ei}"/>`;
  g += `<path d="M-93,15 C-90,80 -60,125 0,128 C60,125 90,80 93,15 C80,60 50,92 0,94 C-50,92 -80,60 -93,15Z" fill="#2a1d18" opacity=".5"/>`;
  g += `<ellipse cx="-62" cy="40" rx="24" ry="14" fill="${E0.blush ? '#e8707a' : '#d98c6a'}" opacity="${E0.blush ? .45 : .18}"/><ellipse cx="62" cy="40" rx="24" ry="14" fill="${E0.blush ? '#e8707a' : '#d98c6a'}" opacity="${E0.blush ? .45 : .18}"/>`;
  g += hairCurls(wet, foam);
  // hair highlights
  if (!wet) for (let i = 0; i < 7; i++) g += `<path d="M${-70 + i * 22},${-112 + (i % 2) * 8} q${8},${-8} ${16},${-2}" stroke="#4a4a58" stroke-width="3" fill="none" opacity=".7"/>`;
  // eyes
  const eo = clamp(eyeV * bl, 0, 1.5);
  for (const ex of [-40, 40]) {
    if (E0.eyeSmile && ei > .5) {
      g += `<path d="M${ex - 19},-2 Q${ex},-22 ${ex + 19},-2" stroke="${C.line}" stroke-width="6" fill="none"/>`;
    } else if (eo < .12) {
      g += `<path d="M${ex - 18},-6 Q${ex},4 ${ex + 18},-6" stroke="${C.line}" stroke-width="5" fill="none"/>`;
    } else {
      const ry = 15 * eo;
      g += `<ellipse cx="${ex}" cy="-6" rx="21" ry="${ry.toFixed(1)}" fill="#fff" stroke="${C.line}" stroke-width="3"/>`;
      if (emo === 'fear' || emo === 'shock') g += `<path d="M${ex - 18},-6 q${18},${ry * .6} ${36},0" stroke="#e08a8a" stroke-width="2" fill="none" opacity=".6"/>`;
      const prr = 9 * pr * Math.min(1, .6 + eo * .4);
      g += `<circle cx="${(ex + lx * 8).toFixed(1)}" cy="${(-6 + ly * Math.min(6, ry * .4)).toFixed(1)}" r="${prr.toFixed(1)}" fill="#2a1a12"/><circle cx="${(ex + lx * 8 + 3).toFixed(1)}" cy="${(-9 + ly * 3).toFixed(1)}" r="2.6" fill="#fff"/>`;
      g += `<path d="M${ex - 22},${(-6 - ry * .55).toFixed(1)} Q${ex},${(-6 - ry * 1.25).toFixed(1)} ${ex + 22},${(-6 - ry * .55).toFixed(1)}" stroke="${C.line}" stroke-width="4" fill="none"/>`;
    }
  }
  // brows
  g += `<path d="M-68,${-40 + brow * 4} Q-45,${-52 - browL * 8} -16,${-40 - brow * 15}" stroke="${C.hair}" stroke-width="13" fill="none"/>`;
  g += `<path d="M68,${-40 + brow * 4} Q45,${-52 - browL * 18} 16,${-40 - brow * 15 - browL * 16}" stroke="${C.hair}" stroke-width="13" fill="none"/>`;
  // nose
  g += `<path d="M-7,14 C-16,34 -12,42 0,42 C12,42 16,34 7,14" fill="${C.skinD}" opacity=".5" stroke="${C.line}" stroke-width="2.5"/>`;
  g += `<path d="M-13,92 C-13,122 13,122 13,92 C6,98 -6,98 -13,92Z" fill="${C.hair}"/>`;
  // mouth
  const my = 78, mw = mix(20, E0.mw), cv = mix(.1, E0.curve);
  const open = clamp(Math.max(mouth, mix(0, E0.minOpen)));
  if (open > .08) {
    const h = 6 + open * 34;
    const cy = my - cv * 9;
    g += `<path d="M${-mw},${cy.toFixed(1)} Q0,${(my - 6 - open * 3).toFixed(1)} ${mw},${cy.toFixed(1)} Q0,${(my + h * 1.5 + cv * 10).toFixed(1)} ${-mw},${cy.toFixed(1)}Z" fill="#3a1418" stroke="${C.line}" stroke-width="3"/>`;
    if (open > .15) g += `<path d="M${-mw * .8},${(cy + 2).toFixed(1)} Q0,${(my - 4).toFixed(1)} ${mw * .8},${(cy + 2).toFixed(1)} L${mw * .7},${(cy + 11).toFixed(1)} Q0,${(my + 4).toFixed(1)} ${-mw * .7},${(cy + 11).toFixed(1)}Z" fill="#fff"/>`;
    if (open > .3) g += `<ellipse cx="0" cy="${(my + h * .7).toFixed(1)}" rx="${(mw * .55).toFixed(1)}" ry="${(h * .3).toFixed(1)}" fill="#c9606a"/>`;
  } else {
    g += `<path d="M${-mw},${(my - cv * 7).toFixed(1)} Q0,${(my + 4 + cv * 12).toFixed(1)} ${mw},${(my - cv * 7).toFixed(1)}" stroke="#a85a4a" stroke-width="6" fill="none"/>`;
  }
  g += `<path d="M-50,58 C-32,38 -8,46 0,52 C8,46 32,38 50,58 C32,66 10,62 0,59 C-10,62 -32,66 -50,58Z" fill="${C.hair}" stroke="${C.line}" stroke-width="2"/>`;
  if (sweat) {
    const dy = (t * 40) % 40;
    g += `<g transform="translate(100,${-60 + dy * .5})" opacity="${Math.min(1, sweat)}"><path d="M0,-20 C12,0 16,12 0,20 C-16,12 -12,0 0,-20Z" fill="#8fd0ff" stroke="${C.line}" stroke-width="3"/></g>`;
    g += `<g transform="translate(-104,${-40 + ((t * 40 + 20) % 40) * .5})" opacity="${Math.min(1, sweat)}"><path d="M0,-14 C9,0 12,9 0,14 C-12,9 -9,0 0,-14Z" fill="#8fd0ff" stroke="${C.line}" stroke-width="3"/></g>`;
  }
  return g + '</g>';
}
