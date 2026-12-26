// Sometimes two of the event's bosses meet on the front page's giant sword, and only one walks off with a head.
// Their pictures (img/duel) are only loaded when that happens. Add ?fight to the address to see it for sure, ?fight=end for only the last blow.
const CHANCE = .4, FIRST = 2600, AGAIN = 20000;             // how likely, how long after the page opens, and how long until the next try (ms)
const V = '?v=3';
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const asked = new URLSearchParams(location.search), sure = asked.has('fight');
const rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.floor(Math.random() * a.length)];
const out = k => 1 - (1 - k) ** 3, both = k => (k < .5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2), line = k => k;

let art, timer = 0, stop = null;
const picture = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
const load = () => art ??= Promise.all([fetch('img/duel/duel.json' + V).then(r => r.json()), picture('img/duel/fire.webp' + V), picture('img/duel/steel.webp' + V)])
  .then(([book, fire, steel]) => ({ book, sheet: { fire, steel } })).catch(e => { art = undefined; throw e; });

/** The front page is there (its giant sword), or it no longer is (nothing). */
export function duel(sword) {
  clearTimeout(timer); stop?.(); stop = null;
  if (!sword || calm.matches || navigator.connection?.saveData) return;
  const roll = again => {
    timer = setTimeout(async () => {
      if (!sword.isConnected) return;
      if (!document.hidden && scrollY < innerHeight * .4 && (sure || Math.random() < CHANCE)) {
        try { await fight(sword, await load()); } catch { /* the page changed in the middle of it, or no picture came */ }
      }
      if (sword.isConnected) roll(true);
    }, again ? AGAIN : FIRST);
  };
  roll(false);
}

async function fight(sword, { book, sheet }) {
  if (!sword.isConnected) return;
  const B = book.blade, canvas = document.createElement('canvas'), g = canvas.getContext('2d');
  canvas.className = 'duel';
  sword.append(canvas);

  /* the sword is the ground: its back, as high as it is at every point */
  let W, k, z, up, H, dpr, from, to;
  const guard = [54, 56], top = B.top.map((y, i) => (i < 2 ? B.top[2] : i > B.top.length - 2 ? B.top[B.top.length - 2] : i >= guard[0] && i <= guard[1] ? 304 : y));
  const flat = top.map((_, i) => { const a = top.slice(Math.max(0, i - 3), i + 4); return a.reduce((x, y) => x + y) / a.length; });
  const size = () => {
    const r = sword.parentElement.getBoundingClientRect();
    W = sword.offsetWidth; k = W / B.w; z = Math.max(.52, Math.min(1.15, W / 1800)); up = 230 * z; H = B.h * k + up + 160 * z;
    dpr = Math.min(devicePixelRatio || 1, 1.75);
    canvas.width = W * dpr; canvas.height = H * dpr;
    canvas.style.cssText = `top:${-up}px;width:${W}px;height:${H}px;transform-origin:50% ${up + B.h * k / 2}px`;
    const left = r.left + sword.offsetLeft - W / 2;         // what of it is on the screen
    from = Math.max(0, -left); to = Math.min(W, innerWidth - left);
  };
  size();
  const ground = x => { const i = Math.max(0, Math.min(flat.length - 1.001, x / k / B.every)), n = Math.floor(i); return up + k * (flat[n] + (flat[n + 1] - flat[n]) * (i - n)); };
  const slope = x => Math.atan2(ground(x + 14) - ground(x - 14), 28);
  const gx = 55 * B.every * k, over = x => { const d = Math.abs(x - gx) / (70 * z); return d < 1 ? (1 - d * d) * (62 * k + 34 * z) : 0; };      // they jump over the guard

  /* time, which a deadly blow slows down */
  let now = 0, speed = 1, last = performance.now(), alive = true, raf = 0, waits = [], tweens = [], shake = 0;
  const wait = s => new Promise((ok, no) => waits.push({ at: now + s, ok, no }));
  const move = (o, key, end, s, ease = both) => { tweens = tweens.filter(t => t.o !== o || t.key !== key); tweens.push({ o, key, a: o[key], b: end, t0: now, s, ease }); return wait(s); };

  const names = Math.random() < .5 ? ['fire', 'steel'] : ['steel', 'fire'];
  const edge = 110 * z, mid = () => { const a = Math.max(from, gx + 60 * z), b = to; return a + (b - a) * .46; };
  const men = names.map((who, i) => ({ who, face: i ? -1 : 1, x: i ? to + edge : from - edge, y: 0, turn: 0, fade: 1, act: 'run_drawn', t0: 0, rate: 1.2, loop: true }));
  const [L, R] = men;
  const LOOPS = { ready: 1, run_drawn: 1, stalk: 1, stroll: 1, lock: 1 };
  const play = (m, act, rate = 1, t0 = now) => Object.assign(m, { act, rate, t0, loop: !!LOOPS[act] });
  const frame = m => {
    const a = book[m.who][m.act], n = a.at.length, tick = (now - m.t0) * 20 * m.rate / a.every;
    if (m.loop) return a.at[Math.floor(tick) % n];
    if (tick >= n && m.act !== 'beheaded' && m.act !== 'sheathe' && !m.hold) { play(m, 'ready'); return frame(m); }
    return a.at[Math.min(n - 1, Math.floor(tick))];
  };

  /* what flies around */
  let bits = [], arcs = [], stars = [], stains = [], head = null;
  const HOT = { fire: '#ff7a24', steel: '#8fc4ff' };
  const spark = (x, y, n = 16, way = 0) => {
    stars.push({ x, y, t: 0 });
    for (let i = 0; i < n; i++) { const a = way + rnd(-1.5, 1.5) - (Math.random() < .5 ? Math.PI : 0), v = rnd(90, 520) * z; bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 90 * z, t: 0, life: rnd(.15, .5), hot: true }); }
  };
  const bleed = (x, y, n, way, wide = .7, v0 = 420) => {
    for (let i = 0; i < n; i++) { const a = way + rnd(-wide, wide) / 2, v = rnd(.25, 1) * v0 * z; bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, life: 1.6, r: rnd(1.2, 3.4) * z }); }
  };
  const ARC = { cut1: [-2.1, .7], cut2: [.8, -1.9], cut3: [-1.5, 1.2], cut4: [-2.6, .55] };
  const swing = (m, act, rate = 1.25) => { play(m, act, rate); arcs.push({ m, act, t: -.1 }); };

  const draw = m => {
    const [sx, sy, w, h, bx, by] = frame(m), x = m.x, y = ground(x) - over(x) * (m.act === 'beheaded' ? 0 : 1) - m.y;
    g.save(); g.globalAlpha = m.fade; g.translate(x, y + 2 * z); g.rotate(slope(x) * .4 + m.turn); g.scale(m.face * z, z);
    g.drawImage(sheet[m.who], sx, sy, w, h, bx - book.cell / 2, by - book.foot, w, h);
    g.restore();
  };
  const crest = c => {                                      // the light a cut leaves behind
    const q = Math.min(1, c.t / .17); if (q <= 0) return;
    const { m } = c, x = m.x, y = ground(x) - 74 * z;
    g.save(); g.translate(x, y); g.scale(m.face * z, z); g.globalAlpha = 1 - q * q; g.fillStyle = '#fff'; g.shadowColor = HOT[m.who]; g.shadowBlur = 16;
    g.beginPath();
    if (c.act === 'cut_thrust') { g.moveTo(30, -4); g.lineTo(60 + 120 * out(q), 0); g.lineTo(30, 5); } else {
      const [a, b] = ARC[c.act], e = a + (b - a) * out(Math.min(1, q * 1.7)), s = a + (b - a) * Math.max(0, q * 1.5 - .6), way = b < a, flatten = c.act === 'cut3' ? .34 : 1;
      g.ellipse(14, 0, 112, 112 * flatten, 0, s, e, way);
      g.ellipse(4, 3, 96, 96 * flatten, 0, e, s, !way);
    }
    g.fill(); g.shadowBlur = 0; g.lineWidth = 2; g.strokeStyle = HOT[m.who]; g.stroke(); g.restore();
  };

  const tick = t => {
    if (!alive) return;
    raf = requestAnimationFrame(tick);
    const real = Math.max(0, Math.min(.05, (t - last) / 1000)); last = t;
    const d = real * speed; now += d;
    for (const w of tweens) { const q = Math.min(1, (now - w.t0) / w.s); w.o[w.key] = w.a + (w.b - w.a) * w.ease(q); w.done = q === 1; }
    tweens = tweens.filter(w => !w.done);
    const due = waits.filter(w => w.at <= now); waits = waits.filter(w => w.at > now); due.forEach(w => w.ok());
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    if (shake > .2) { g.translate(rnd(-shake, shake), rnd(-shake, shake)); shake *= .86; }
    for (const s of stains) { s.t += d; g.globalAlpha = Math.max(0, Math.min(1, (6 - s.t) / 2)); g.fillStyle = '#8d0710'; g.beginPath(); g.ellipse(s.x, s.y + Math.min(9 * z, s.t * 7 * z) / 2, s.r, s.r * .6 + Math.min(9 * z, s.t * 7 * z) / 2, 0, 0, 7); g.fill(); }
    g.globalAlpha = 1;
    men.forEach(draw);
    if (head) {
      const h = head, a = book[h.who].head.at[0];
      if (h.free) {
        h.vy += 1500 * z * d; h.x += h.vx * d; h.y += h.vy * d; h.turn += h.spin * d;
        const f = ground(h.x) - 13 * z;
        if (h.x > from - 40 && h.y > f && !h.gone) {
          h.y = f; h.vy = h.vy > 130 * z ? -h.vy * .36 : 0;
          h.vx += Math.sin(slope(h.x)) * 900 * z * d; h.vx *= 1 - .9 * d; h.spin = h.vx / (13 * z);
          if (h.x < gx + 26 * z && h.x > gx - 5 && h.vx < 0) h.vx *= -.3;                 // the guard is in the way
        }
      }
      g.save(); g.globalAlpha = h.fade; g.translate(h.x, h.y); g.rotate(h.turn); g.scale(h.face * z, z); g.drawImage(sheet[h.who], a[0], a[1], a[2], a[3], -a[2] / 2, -a[3] / 2, a[2], a[3]); g.restore();
    }
    arcs = arcs.filter(c => (c.t += d) < .17); arcs.forEach(crest);
    bits = bits.filter(p => (p.t += d) < p.life);
    for (const p of bits) {
      p.vy += (p.hot ? 700 : 1100) * z * d; p.x += p.vx * d; p.y += p.vy * d;
      if (p.hot) { const q = 1 - p.t / p.life; g.globalAlpha = q; g.strokeStyle = q > .5 ? '#fff6d8' : '#ff9238'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x - p.vx * .03, p.y - p.vy * .03); g.stroke(); continue; }
      if (p.vy > 0 && p.y > ground(p.x) + 3 && p.y < ground(p.x) + 22 * z) { p.t = 9; if (stains.length < 70) stains.push({ x: p.x, y: p.y + rnd(0, 26) * k, r: p.r * 1.3, t: 0 }); continue; }
      g.globalAlpha = 1; g.strokeStyle = '#c00a16'; g.lineWidth = p.r * 1.5; g.lineCap = 'round'; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x - p.vx * .018, p.y - p.vy * .018); g.stroke();
    }
    stars = stars.filter(s => (s.t += d) < .12);
    for (const s of stars) { const q = s.t / .12, r = (16 + 34 * q) * z; g.save(); g.translate(s.x, s.y); g.rotate(.5); g.globalAlpha = 1 - q; g.fillStyle = '#fff'; g.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, l = i % 2 ? r * .16 : r; g.lineTo(Math.cos(a) * l, Math.sin(a) * l); } g.fill(); g.restore(); }
    g.globalAlpha = 1;
  };
  const resized = () => { stop?.(); };                      // another size of screen: another fight, some other time
  let wide = innerWidth;
  const watch = () => innerWidth !== wide && resized();
  addEventListener('resize', watch);
  const end = () => { if (!alive) return; alive = false; cancelAnimationFrame(raf); removeEventListener('resize', watch); canvas.remove(); waits.forEach(w => w.no(new Error('over'))); stop = null; };
  stop = end;
  raf = requestAnimationFrame(tick);

  const reach = 92 * z;
  const between = () => { const a = men[0], b = men[1], x = (a.x + b.x) / 2; return [x, ground(x) - 80 * z]; };
  const clang = (n = 16) => { spark(...between(), n); shake = 2.4 * z; };
  const step = (m, x, s, act = 'stalk') => { play(m, act, 1.3); return move(m, 'x', x, s); };

  try {
    /* they come from both ends of the sword */
    const c = mid(), run = 400 * z;
    const t1 = (c - 150 * z - L.x) / run, t2 = (R.x - c - 150 * z) / run, late = Math.max(t1, t2);
    const come = async (m, x, s) => { await wait(late - s + .001); await move(m, 'x', x, s, line); play(m, 'ready'); };
    await Promise.all([come(L, c - 150 * z, t1), come(R, c + 150 * z, t2)]);
    await wait(rnd(.5, .9));
    await Promise.all([step(L, c - reach, .8), step(R, c + reach, .8)]);
    play(L, 'ready'); play(R, 'ready');
    await wait(.25);

    /* and trade blows */
    const cuts = ['cut1', 'cut2', 'cut3', 'cut4', 'cut_thrust'], kinds = ['parry', 'dodge', 'combo', 'lock', 'parry', 'combo'].sort(() => Math.random() - .5).slice(0, asked.get('fight') === 'end' ? 0 : 4 + (Math.random() < .5));
    let a = pick(men);
    for (const kind of kinds) {
      const d = a === L ? R : L, f = a.face;
      const strike = async act => {
        swing(a, act); move(a, 'x', d.x - f * reach * 1.25, .13, out);
        await wait(.12);
      };
      if (kind === 'parry' || kind === 'combo') {
        for (let i = 0; i < (kind === 'combo' ? 3 : 1); i++) {
          await strike(pick(cuts));
          play(d, Math.random() < .5 ? 'deflect' : 'parry', 1.3); clang();
          move(d, 'x', d.x + f * 26 * z, .2, out);
          await wait(kind === 'combo' ? .3 : .42);
        }
      } else if (kind === 'dodge') {
        play(d, 'dodge', .9); move(d, 'x', d.x + f * 80 * z, .26, out); move(d, 'y', 26 * z, .13, out).then(() => move(d, 'y', 0, .15, k => k * k), () => {});
        await wait(.05); await strike(pick(cuts));
        await wait(.16);
        swing(d, pick(['cut1', 'cut4'])); move(d, 'x', a.x + f * reach * 1.25, .13, out); await wait(.12);
        play(a, 'deflect', 1.3); clang(20); move(a, 'x', a.x - f * 34 * z, .22, out);
        await wait(.4);
      } else {
        swing(a, 'cut4'); swing(d, 'cut4'); move(a, 'x', d.x - f * reach * 1.3, .13, out); await wait(.13);
        clang(26); play(a, 'lock', 1.4); play(d, 'lock', 1.4);
        const push = pick([1, -1]) * rnd(20, 46) * z;
        move(a, 'x', a.x + push, .9); move(d, 'x', d.x + push, .9);
        for (let i = 0; i < 6; i++) { await wait(.15); spark(...between(), 4); shake = 1.2 * z; }
        clang(24); play(a, 'dodge', .9); play(d, 'dodge', .9);
        await Promise.all([move(a, 'x', a.x - f * 60 * z, .3, out), move(d, 'x', d.x + f * 60 * z, .3, out)]);
        await wait(.25);
      }
      const x = (L.x + R.x) / 2, back = c + (x - c) * .35;                                 // back to the middle, a step at a time
      if (Math.abs(L.x - back + reach) > 8 * z || Math.abs(R.x - back - reach) > 8 * z) { await Promise.all([step(L, back - reach, .45), step(R, back + reach, .45)]); play(L, 'ready'); play(R, 'ready'); }
      await wait(rnd(.1, .35));
      if (Math.random() < .7) a = d;
    }

    /* the last one: apart, one breath, through each other */
    play(L, 'dodge', .8); play(R, 'dodge', .8);
    await Promise.all([move(L, 'x', c - 200 * z, .4, out), move(R, 'x', c + 200 * z, .4, out)]);
    play(L, 'ready'); play(R, 'ready');
    await wait(1);
    const wins = pick(men), dies = wins === L ? R : L;
    if (men[1] !== wins) men.reverse();                                                    // whoever wins is in front
    play(L, 'run_drawn', 1.8); play(R, 'run_drawn', 1.8);
    move(L, 'x', c - 52 * z, .26, q => q * q); await move(R, 'x', c + 52 * z, .26, q => q * q);
    speed = .3; shake = 5 * z;
    swing(wins, 'cut3', 1); play(dies, 'cut1', 1); wins.hold = dies.hold = true;
    move(L, 'x', c + 96 * z, .3, out); move(R, 'x', c - 96 * z, .3, out);
    await wait(.05);
    const cutAt = ground(c) - 104 * z;
    arcs.push({ m: { x: c, face: wins.face, who: wins.who }, act: 'cut3', t: 0 });
    stars.push({ x: c, y: cutAt, t: 0 });
    await wait(.28);
    speed = 1;
    await wait(.85);                                                                       // nobody moves
    const look = book[dies.who].head.at[0], f = dies.face;
    play(dies, 'beheaded', .0001);
    head = { who: dies.who, face: f, turn: 0, spin: 0, fade: 1, x: dies.x + f * (look[4] + look[2] / 2 - book.cell / 2) * z, y: ground(dies.x) + (look[5] + look[3] / 2 - book.foot) * z, vx: 0, vy: 0 };
    await Promise.all([move(head, 'x', head.x + f * 9 * z, .35, q => q * q), move(head, 'y', head.y + 3 * z, .35, q => q * q)]);
    const neck = () => [dies.x, ground(dies.x) - 92 * z];
    head.free = true; head.vx = f * 120 * z; head.vy = -330 * z; head.spin = f * 9;
    shake = 3 * z; bleed(...neck(), 46, -Math.PI / 2 + f * .25, .9, 560);
    play(dies, 'beheaded', .75);
    for (let i = 0; i < 7; i++) { await wait(.09); bleed(...neck(), 7 - i, -Math.PI / 2 + rnd(-.3, .3), .6, 380 - i * 35); }
    await move(dies, 'turn', f * 1.35, .5, q => q * q);
    shake = 2 * z; bleed(dies.x + f * 80 * z, ground(dies.x) - 10 * z, 12, -Math.PI / 2, 2.4, 200);
    wins.hold = false;
    await wait(.35);
    play(wins, 'sheathe', .8); await wait(1.15);

    /* one walks, the other falls off */
    const gone = async () => { move(dies, 'fade', 0, .7, line); await move(dies, 'y', -150 * z, .7, q => q * q); };
    const way = wins.x > c ? 1 : -1; wins.face = way;
    play(wins, 'stroll', 1.3);
    const far = way > 0 ? to + edge : from - edge;
    const leave = move(wins, 'x', far, Math.abs(far - wins.x) / (120 * z), line);
    await wait(.9); await gone();
    await wait(1.2); if (head) { head.gone = true; head.vy = 0; await move(head, 'fade', 0, .5, line); head = null; }
    await leave;
  } finally { end(); }
}
