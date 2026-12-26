const calm = matchMedia('(prefers-reduced-motion: reduce)');

/** Embers over the page, and a cut with sparks wherever somebody clicks. Nothing at all for whoever asked for less motion. */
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
  const burst = (x, y, count, way) => {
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

/** A new page: the dark in front of it is cut in two. The front page has its own sword for that. */
export function cut(front) {
  document.querySelector('.cut')?.remove();
  if (calm.matches || front) return;
  const c = document.createElement('div');
  c.className = 'cut';
  c.setAttribute('aria-hidden', 'true');
  c.append(document.createElement('i'));
  document.body.append(c);
  setTimeout(() => c.remove(), 640);
}
