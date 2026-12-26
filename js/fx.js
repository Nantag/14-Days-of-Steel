const calm = matchMedia('(prefers-reduced-motion: reduce)');

/** Embers over the page, and a cut with sparks wherever somebody clicks. Nothing at all for whoever asked for less motion. */
let burst = () => {};
export function sparks(canvas) {
  const g = canvas.getContext('2d');
  let w, h, embers = [], bits = [], cuts = [], last = 0, on = false;
  const born = anywhere => ({ x: Math.random() * w, y: anywhere ? Math.random() * h : h + 10, r: .7 + Math.random() * 1.5, v: 22 + Math.random() * 46, s: Math.random() * 6.3, hot: Math.random() });
  const size = () => {
    const k = Math.min(devicePixelRatio || 1, 2);
    w = innerWidth; h = innerHeight;
    canvas.width = w * k; canvas.height = h * k;
    g.setTransform(k, 0, 0, k, 0, 0);
    const n = Math.round(Math.min(34, w / 38));
    while (embers.length < n) embers.push(born(true));
    embers.length = n;
  };
  burst = (x, y, count, way) => {
    if (!on) return;
    for (let i = 0; i < count; i++) {
      const a = way + (Math.random() - .5) * 1.1 + (Math.random() < .3 ? Math.PI : 0), v = 240 + Math.random() * 620;
      bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, life: .22 + Math.random() * .4 });
    }
  };
  const frame = now => {
    if (!on) return;
    const d = Math.min(.05, (now - last) / 1000 || 0);
    last = now;
    g.clearRect(0, 0, w, h);
    for (const p of embers) {
      p.s += d * 2; p.y -= p.v * d; p.x += Math.sin(p.s) * 14 * d;
      if (p.y < -10) Object.assign(p, born(false));
      g.globalAlpha = .35 + .4 * Math.abs(Math.sin(p.s * 1.7));
      g.fillStyle = p.hot > .6 ? '#ffb05a' : '#ff3a2e';
      g.fillRect(p.x, p.y, p.r, p.r * 2.2);
    }
    g.lineCap = 'round';
    bits = bits.filter(p => (p.t += d) < p.life);
    for (const p of bits) {
      const k = 1 - p.t / p.life;
      p.vy += 900 * d; p.x += p.vx * d; p.y += p.vy * d;
      g.globalAlpha = k; g.strokeStyle = k > .55 ? '#fff3d0' : '#ff8a35'; g.lineWidth = 1.6;
      g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x - p.vx * .022, p.y - p.vy * .022); g.stroke();
    }
    cuts = cuts.filter(c => (c.t += d) < .28);
    for (const c of cuts) {                                 // there at once, then it thins out from behind
      const k = c.t / .28, a = -c.long + 2 * c.long * Math.max(0, k * 1.5 - .5), b = -c.long + 2 * c.long * Math.min(1, k * 4), wide = 5 * (1 - k);
      g.save(); g.translate(c.x, c.y); g.rotate(c.way);
      g.globalAlpha = 1; g.fillStyle = '#fff'; g.shadowColor = '#ff2030'; g.shadowBlur = 14;
      g.beginPath(); g.moveTo(a, 0); g.quadraticCurveTo((a + b) / 2, -wide, b, 0); g.quadraticCurveTo((a + b) / 2, wide, a, 0); g.fill();
      g.restore();
    }
    g.globalAlpha = 1;
    requestAnimationFrame(frame);
  };
  const go = () => {
    const should = !calm.matches && !document.hidden;
    if (should && !on) { on = true; last = performance.now(); requestAnimationFrame(frame); }
    if (!should) { on = false; g.clearRect(0, 0, w, h); }
  };
  size(); go();
  addEventListener('resize', size);
  document.addEventListener('visibilitychange', go);
  calm.addEventListener('change', go);
  let side = 1;
  addEventListener('pointerdown', e => {
    if (!on) return;
    side = -side;                                           // one from the right, one from the left
    const way = side * (.35 + Math.random() * .5);
    cuts.push({ x: e.clientX, y: e.clientY, way, long: 95 + Math.random() * 45, t: 0 });
    burst(e.clientX, e.clientY, 12, way);
  }, { passive: true });
  if (!location.hash.replace(/^#\/?/, '')) setTimeout(() => on && scrollY < 200 && burst(w * .52, h * .4, 60, -.12), 520);
}

let watching;
/** What comes into view gets the class "in". */
export function reveal() {
  watching?.disconnect();
  const all = document.querySelectorAll('.rv');
  if (calm.matches || !('IntersectionObserver' in window)) return all.forEach(e => e.classList.add('in'));
  watching = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); watching.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  all.forEach(e => watching.observe(e));
}

/* ---------- a katana goes through, and what was there is gone ---------- */
const SWORDS = ['hero', 'kagutsuchi', 'takemikazuchi', 'mikaboshi', 'hero', 'konohana', 'watatsumi'];
let next = 1;
const file = n => `img/blades/${n}.webp`;
const flyer = (blade, cls) => { const i = new Image(); i.src = file(blade); i.alt = ''; i.className = cls; i.setAttribute('aria-hidden', 'true'); return i; };
setTimeout(() => { new Image().src = file(SWORDS[next]); }, 900);
const another = () => { const now = SWORDS[next++ % SWORDS.length]; new Image().src = file(SWORDS[next % SWORDS.length]); return now; };

/** What is on the screen, once more: only the parts that can be seen, the rest is empty space as high as it was. */
function copy() {
  const box = document.createElement('div');
  box.className = 'cut-page';
  box.style.top = `${-scrollY}px`;
  box.style.width = `${document.documentElement.clientWidth}px`;
  const seen = e => { const r = e.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; };
  const app = document.getElementById('app'), main = app.cloneNode(false);
  for (const e of app.children) {
    if (e.classList.contains('flyer')) continue;
    if (seen(e)) main.append(e.cloneNode(true));
    else { const d = document.createElement('div'); d.style.height = `${e.offsetHeight}px`; main.append(d); }
  }
  box.append(main);
  const foot = document.getElementById('footer');
  if (seen(foot)) box.append(foot.cloneNode(true));
  const all = document.createElement('div');
  all.append(box, document.querySelector('.topbar').cloneNode(true));
  all.querySelectorAll('[id]').forEach(e => e.removeAttribute('id'));
  all.querySelectorAll('canvas').forEach(e => e.remove());
  return all;
}

/** Another page (or language): change() puts it there, and what was on the screen is cut in two by a katana that flies through and falls apart. */
export function cut(change, first) {
  document.querySelector('.cut')?.remove();
  if (calm.matches) return change();
  const c = document.createElement('div'), a = document.createElement('div'), b = document.createElement('div'), edge = document.createElement('i');
  c.className = 'cut'; a.className = 'half up'; b.className = 'half down';
  c.setAttribute('aria-hidden', 'true'); c.inert = true;
  if (!first) { const was = copy(); a.append(was); b.append(was.cloneNode(true)); }
  const w = innerWidth, h = innerHeight, way = -Math.atan2(h * .32, w), long = Math.hypot(w, h * .32), size = long * 1.12;
  const sword = flyer(first ? 'hero' : another(), 'cut-sword');
  sword.style.width = `${size}px`;
  edge.style.width = `${long * 1.1}px`;
  c.append(a, b, edge, sword);
  document.body.append(c);
  change();
  const at = x => `translate(-50%, -50%) rotate(${way}rad) translateX(${x}px) rotate(6.3deg) translateY(${-size * .04}px)`;
  const fly = sword.animate({ transform: [at(-long * 1.12), at(long * 1.2)] }, { duration: 620, easing: 'cubic-bezier(.3, .1, .75, 1)', fill: 'both' });
  edge.animate({ clipPath: ['inset(-9px 100% -9px 0)', 'inset(-9px 0 -9px 0)', 'inset(-9px 0 -9px 100%)'], offset: [0, .42, 1] }, { duration: 640, easing: 'linear', fill: 'both' });
  const part = (e, x, y, r) => e.animate({ transform: ['none', `translate(${x}vw, ${y}vh) rotate(${r}deg)`] }, { duration: 460, delay: 290, easing: 'cubic-bezier(.65, 0, .5, 1)', fill: 'both' });
  part(a, 7, -78, 3);
  part(b, -7, 78, 3);
  for (let i = 0; i < 5; i++) setTimeout(() => burst(w * (.1 + i * .2), h * (.63 - i * .064), 9, way), 90 + i * 45);
  setTimeout(() => c.remove(), 780);
  return fly;
}

/** A katana flies along the top of something, and it is there from then on. */
export function pass(e, { blade, back = false, y = 0, time = 640, wide = 1 } = {}) {
  if (calm.matches) return;
  const app = document.getElementById('app'), r = e.getBoundingClientRect(), o = app.getBoundingClientRect(), slab = e.classList.contains('washi');
  const size = Math.max(r.width * .62, Math.min(r.width * 1.15, 460)) * wide, sword = flyer(blade ?? another(), 'flyer'), side = back ? -1 : 1;
  sword.style.cssText = `width:${size}px;left:${r.left - o.left + r.width / 2}px;top:${r.top - o.top + (slab ? r.width * .0275 : y)}px`;
  app.append(sword);
  const far = r.width / 2 + size / 2, at = x => `translate(-50%, -50%) rotate(-3.15deg) translateX(${x}px) scaleX(${side}) rotate(6.3deg) translateY(${-size * .03}px)`;
  sword.animate({ transform: [at(-far * side), at(far * side)] }, { duration: time, easing: 'linear', fill: 'both' }).finished.then(() => sword.remove(), () => sword.remove());
  // its point is at the far end after this much of the way
  const until = time * r.width / (r.width + size);
  const E = '5.5vw', full = slab ? `polygon(0 ${E}, 100% 0, 100% calc(100% - ${E}), 0 100%)` : 'polygon(-40% -9rem, 140% -9rem, 100% 110%, -40% 110%)';
  const none = slab ? (back ? `polygon(100% 0, 100% 0, 100% calc(100% - ${E}), 100% calc(100% - ${E}))` : `polygon(0 ${E}, 0 ${E}, 0 100%, 0 100%)`)
    : back ? 'polygon(140% -9rem, 140% -9rem, 100% 110%, 100% 110%)' : 'polygon(-40% -9rem, 0% -9rem, -40% 110%, -40% 110%)';
  e.animate({ clipPath: [none, full] }, { duration: until, easing: 'linear' });
  for (let i = 1; i < 5; i++) setTimeout(() => { const q = back ? 1 - i / 5 : i / 5; burst(r.left + r.width * q, e.getBoundingClientRect().top + (slab ? r.width * .055 * (1 - q) : y), 5, back ? Math.PI : 0); }, until * i / 5);
}

let guard;
/** Every part of the page further down waits for its katana. */
export function scenes() {
  guard?.disconnect();
  if (calm.matches || !('IntersectionObserver' in window)) return;
  const all = [...document.querySelectorAll('#app > section')].slice(1).filter(e => e.getBoundingClientRect().top > innerHeight * .8);
  let n = 0;
  guard = new IntersectionObserver(list => list.forEach(x => {
    if (!x.isIntersecting) return;
    const e = x.target;
    guard.unobserve(e);
    e.classList.remove('waits');
    if (x.boundingClientRect.bottom < innerHeight * .25) return;              // somebody jumped past it
    pass(e, { blade: e.dataset.blade, back: n++ % 2 === 1, y: Math.min(e.offsetHeight * .4, innerHeight * .2) });
  }), { rootMargin: '0px 0px -16% 0px' });
  all.forEach(e => { e.classList.add('waits'); guard.observe(e); });
}
