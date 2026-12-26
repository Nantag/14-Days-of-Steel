import * as D from './data.js?v=3';
import { duel } from './duel.js?v=3';
import { sparks, reveal, cut, pass, scenes } from './fx.js?v=3';

const LANGS = ['en', 'it', 'ru'];
const PAGES = ['days', 'dojos', 'blades', 'steel', 'miyako', 'help'];
const $ = (s, r = document) => r.querySelector(s);
let lang = LANGS.includes(document.documentElement.lang) ? document.documentElement.lang : 'en';
let picked = 0;                                             // which day's plaque is turned over
let ticking = 0;

const t = x => (x && typeof x === 'object' && 'en' in x ? x[lang] : x ?? '');
const ja = (s, c = '') => `<span lang="ja" translate="no" class="ja ${c}">${s}</span>`;
const img = (src, alt = '', c = '', more = 'loading="lazy"') => `<img src="img/${src}.webp" alt="${alt}" class="${c}" decoding="async" ${more}>`;
const esc = s => s.replace(/</g, '&lt;');

/* ---------- dates: all of them come from SITE.launch ---------- */
const launch = D.SITE.launch ? new Date(D.SITE.launch) : null;
const dayDate = n => launch && new Date(launch.getFullYear(), launch.getMonth(), launch.getDate() + n - 1, launch.getHours(), launch.getMinutes());
const stamp = (big = false) => `<span class="stamp${big ? ' big' : ''}" translate="no"><span lang="ja" aria-hidden="true">未定</span><b>TBA</b></span>`;
const written = (d, long) => d.toLocaleDateString(lang, long ? { weekday: 'long', day: 'numeric', month: 'long' } : { day: 'numeric', month: 'short' });
const when = (n, long = true) => (launch ? `<time datetime="${dayDate(n).toISOString()}">${written(dayDate(n), long)}</time>` : stamp());

function countdown() {
  clearInterval(ticking);
  const box = $('[data-count]');
  if (!box || !launch) return;
  const tick = () => {
    const now = Date.now(), start = launch.getTime(), war = dayDate(15).getTime();
    const goal = now < start ? start : now < war ? war : 0;
    if (!goal) { box.innerHTML = `<p class="count-label">${t(D.UI.over)}</p>`; clearInterval(ticking); return; }
    let s = Math.floor((goal - now) / 1000);
    const v = [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60];
    box.innerHTML = `<p class="count-label">${t(goal === start ? D.UI.starts : D.UI.ends)}</p><div class="count">${v.map((n, i) => `<div><b>${String(n).padStart(2, '0')}</b><span>${t(D.UI.units[i])}</span></div>`).join('')}</div>`;
  };
  tick();
  ticking = setInterval(tick, 1000);
}

/* ---------- pieces ---------- */
const head = (title, text, c = '') => `<div class="head ${c}"><h2>${t(title)}</h2>${text ? `<p>${t(text)}</p>` : ''}</div>`;
const more = (page, label) => `<a class="more" href="#/${page}">${t(label)}</a>`;
const discord = () => `<a class="btn" href="${D.SITE.discord}" target="_blank" rel="noopener">${t(D.UI.discord)}</a>`;

const plaque = (d, i) => `<button type="button" class="ema k-${d.kind || 'day'}" data-day="${i}" aria-pressed="${i === picked}" aria-label="${t(D.UI.day)} ${i + 1}: ${t(d.name)}">
  ${ja(D.NUMERALS[i])}<small>${launch ? written(dayDate(i + 1)) : 'TBA'}</small></button>`;
const dayCard = i => {
  const d = D.DAYS[i];
  return `<div class="daycard-in"><p class="daycard-no">${t(D.UI.day)} ${i + 1}</p><div><h3>${t(d.name)}</h3><p>${t(d.text)}</p></div>${when(i + 1)}</div>`;
};
const rack = () => `<div class="rack rv">
  <div class="rack-sword">${img('blades/plain')}</div>
  <div class="emas">${D.DAYS.map(plaque).join('')}</div>
  <div class="daycard" id="daycard" aria-live="polite">${dayCard(picked)}</div></div>`;

const noren = d => `<a class="noren rv" href="#/dojos" style="--c:${d.color};--l:${d.light}">
  <div class="cloth">${img(`crests/${d.id}`, '', 'crest')}${ja(d.kanji)}</div>
  <h3 translate="no">${d.name}</h3><p class="sign">${t(d.sign)}</p><p>${t(d.text)}</p></a>`;

const bladeRow = b => `<li class="rv"><a class="blade" href="#/blades/${b.id}" style="--c:${b.color}">
  <span class="blade-img">${img(`blades/${b.id}`)}</span>
  <span class="blade-name">${ja(b.kanji)}<b translate="no">${b.name}</b><em>${t(b.kind)}</em></span></a></li>`;

/* ---------- pages ---------- */
const home = () => `
<section class="hero">
  <div class="sun" aria-hidden="true"><i></i><i></i></div>
  <div class="hero-text">
    <h1 class="title" translate="no" aria-label="14 Days of Steel"><span class="l1" aria-hidden="true">14 Days</span><span class="l2" aria-hidden="true">of Steel</span><b class="hero-sword" aria-hidden="true">${img('blades/hero', '', '', 'fetchpriority="high" width="2539" height="491"')}</b></h1>
    <p class="tag">${t(D.UI.tagline)}</p>
    <div data-count>${launch ? '' : `<p class="starts"><span>${t(D.UI.starts)}</span>${stamp(true)}</p>`}</div>
    <div class="cta">${discord()}<a class="btn ghost" href="#/days">${t(D.UI.nav.days)}</a></div>
  </div>
  ${ja('十四日の鋼', 'hero-ja')}
  <div class="hero-city">${img('town/miyako', '', '', 'fetchpriority="high" width="1425" height="595"')}</div>
</section>

<section class="wrap days-sec">${head(D.HOME.days, D.HOME.daysText)}${rack()}${more('days', D.HOME.more.days)}</section>

<section class="washi"><div class="wrap">
  ${head(D.HOME.story)}
  <div class="acts">${D.ACTS.map(a => `<article class="act rv">${ja(a.kanji, 'act-ja')}<div><p class="act-when">${t(a.when)}</p><h3>${t(a.name)}</h3><p>${t(a.text)}</p></div></article>`).join('')}</div>
  <p class="oath rv">${t(D.UI.permadeath)}</p>
</div></section>

<section class="wrap">${head(D.HOME.dojos, D.HOME.dojosText)}
  <div class="norens"><div class="rod" aria-hidden="true"></div>${D.DOJOS.map(noren).join('')}</div>${more('dojos', D.HOME.more.dojos)}</section>

<section class="wrap wide">${head(D.HOME.blades, D.HOME.bladesText)}
  <ul class="blades">${D.BLADES.map(bladeRow).join('')}</ul>${more('blades', D.HOME.more.blades)}</section>

<section class="wrap split">
  <div>${head(D.HOME.city, D.HOME.cityText)}${more('miyako', D.HOME.more.city)}</div>
  <div class="rv">${img('town/city', t(D.CITY_PAGE.title), 'float')}</div></section>

<section class="end"><div class="sun small" aria-hidden="true"><i></i><i></i></div>
  <h2>${t(D.HOME.end)}</h2>${launch ? `<p class="end-date">${when(1)}</p>` : stamp(true)}<p>${t(launch ? D.UI.tagline : D.HOME.endText)}</p>${discord()}</section>`;

const top = (title, intro, kanji) => `<section class="top"><div class="wrap">${ja(kanji, 'top-ja')}<h1>${t(title)}</h1><p>${t(intro)}</p></div></section>`;

const days = () => `${top(D.HOME.days, L3.daysIntro, '暦')}
<section class="wrap days-page">${[0, 7, 14].map((from, w) => `<div class="week"><h2>${t(D.UI.week[w])}</h2><ol start="${from + 1}">${D.DAYS.slice(from, w === 2 ? 15 : from + 7).map((d, i) => `
  <li class="dayrow rv k-${d.kind || 'day'}">${ja(D.NUMERALS[from + i], 'dayrow-ja')}<div><p class="dayrow-no">${t(D.UI.day)} ${from + i + 1}</p><h3>${t(d.name)}</h3><p>${t(d.text)}</p></div>${when(from + i + 1)}</li>`).join('')}</ol></div>`).join('')}</section>`;

const dojos = () => `${top(D.DOJO_PAGE.title, D.DOJO_PAGE.intro, '道')}
<section class="wrap"><div class="norens"><div class="rod" aria-hidden="true"></div>${D.DOJOS.map(noren).join('')}</div></section>
<section class="washi"><div class="wrap"><dl class="facts">${D.DOJO_PAGE.rules.map(([a, b]) => `<div class="rv"><dt>${t(a)}</dt><dd>${t(b)}</dd></div>`).join('')}</dl></div></section>
<section class="wrap split"><div>${head(D.DOJO_PAGE.shrines, D.DOJO_PAGE.shrinesText)}<p class="line-tba">${t(D.DOJO_PAGE.hours)} ${stamp()}</p></div><div class="rv">${img('town/shrine', t(D.WILD[0][1]), 'float')}</div></section>
<section class="wrap narrow">${head(D.DOJO_PAGE.points)}<table class="points"><tbody>${D.POINTS.map(([a, n]) => `<tr><th scope="row">${t(a)}</th><td>${n}</td></tr>`).join('')}</tbody></table><p class="note">${t(D.DOJO_PAGE.pointsNote)}</p></section>`;

const blades = () => `${top(D.BLADE_PAGE.title, D.BLADE_PAGE.intro, '刀')}
${D.BLADES.map((b, i) => `<section class="keeper ${i % 2 ? 'flip' : ''}" id="${b.id}" data-blade="${b.id}" style="--c:${b.color}"><div class="wrap wide">
  ${ja(b.kanji, 'keeper-ja')}
  <div class="keeper-fig rv">${img(`keepers/${b.keeper}`, `${b.who}, ${t(b.title)}`)}</div>
  <div class="keeper-text rv"><p class="keeper-kind">${t(b.kind)}</p><h2 translate="no">${b.name}</h2><p class="keeper-line">${t(b.line)}</p><p>${t(b.text)}</p>
    <dl><div><dt>${t(D.BLADE_PAGE.keeper)}</dt><dd><span translate="no">${b.who}</span> ${ja(b.whoKanji)}, ${t(b.title)}</dd></div><div><dt>${t(D.BLADE_PAGE.night)}</dt><dd>${stamp()}</dd></div></dl></div>
  <div class="keeper-sword rv">${img(`blades/${b.id}`)}</div></div></section>`).join('')}
<section class="washi"><div class="wrap">${head(D.BLADE_PAGE.how)}<ol class="steps">${D.BLADE_PAGE.steps.map(([a, b]) => `<li class="rv"><h3>${t(a)}</h3><p>${t(b)}</p></li>`).join('')}</ol></div></section>`;

const steel = () => `${top(D.STEEL_PAGE.title, D.STEEL_PAGE.intro, '鋼')}
<section class="wrap"><ol class="making">${D.STEEL_PAGE.steps.map(s => `<li class="rv"><div class="making-img">${s.img ? img(`items/${s.img}`) : img('blades/plain', '', 'made')}</div><h3>${t(s.name)}</h3><p>${t(s.text)}</p></li>`).join('')}</ol></section>
<section class="washi"><div class="wrap">${head(D.STEEL_PAGE.moves, D.STEEL_PAGE.movesText)}
  <div class="moves" role="table"><div class="moves-head" role="row"><span role="columnheader"></span><span role="columnheader">${t(D.STEEL_PAGE.sheathed)}</span><span role="columnheader">${t(D.STEEL_PAGE.drawn)}</span></div>
  ${D.MOVES.map(([k, a, b]) => `<div class="move" role="row"><span role="rowheader"><kbd>${t(k)}</kbd></span><span role="cell" data-l="${t(D.STEEL_PAGE.sheathed)}">${t(a) || '·'}</span><span role="cell" data-l="${t(D.STEEL_PAGE.drawn)}">${t(b) || '·'}</span></div>`).join('')}</div></div></section>
<section class="wrap">${head(D.STEEL_PAGE.houses, D.STEEL_PAGE.housesText)}<div class="houses">${D.HOUSES.map(h => `<div class="house rv" style="--c:${h.color}"><h3>${t(h.tier)}</h3><ul>${h.names.map(([k, n]) => `<li>${ja(k)}<span translate="no">${n}</span></li>`).join('')}</ul></div>`).join('')}</div></section>
<section class="wrap narrow lose rv">${head(D.STEEL_PAGE.lose, D.STEEL_PAGE.loseText)}</section>`;

const miyako = () => `${top(D.CITY_PAGE.title, D.CITY_PAGE.intro, '都')}
<section class="wrap wide city-pic rv">${img('town/city', t(D.CITY_PAGE.title), 'float')}</section>
<section class="washi"><div class="wrap">${head(D.CITY_PAGE.people)}<dl class="facts">${D.PEOPLE.map(([a, b]) => `<div class="rv"><dt>${t(a)}</dt><dd>${t(b)}</dd></div>`).join('')}</dl></div></section>
<section class="wrap wide">${head(D.CITY_PAGE.wild, D.CITY_PAGE.wildText)}<ul class="wild">${D.WILD.map(([f, n]) => `<li class="rv">${img(`town/${f}`)}<span>${t(n)}</span></li>`).join('')}</ul></section>`;

const help = () => `${top(D.HELP_PAGE.title, L3.helpIntro, '問')}
<section class="wrap narrow"><div class="where"><p><span>${t(D.UI.starts)}</span>${when(1)}</p><p><span>${t(D.UI.address)}</span>${D.SITE.ip ? `<button type="button" class="copy" data-copy="${D.SITE.ip}">${D.SITE.ip}</button>` : stamp()}</p><p><span>Minecraft</span><b>${D.SITE.version}</b></p></div>
  ${head(D.HELP_PAGE.faq)}<div class="faq">${D.FAQ.map(([q, a], i) => `<details ${i ? '' : 'open'}><summary>${t(q)}</summary><p>${t(a)}</p></details>`).join('')}</div></section>
<section class="washi"><div class="wrap narrow">${head(D.HELP_PAGE.commands)}<dl class="cmds">${D.COMMANDS.map(([c, d]) => `<div><dt><code>${esc(c)}</code></dt><dd>${t(d)}</dd></div>`).join('')}</dl></div></section>
<section class="wrap narrow">${head(D.HELP_PAGE.rules, D.HELP_PAGE.rulesText)}<ul class="rules">${D.RULES.map(r => `<li>${t(r)}</li>`).join('')}</ul></section>`;

const L3 = {
  daysIntro: D.L('Day 1 is a Saturday. Which Saturday? Good question.', 'Il giorno 1 è un sabato. Quale sabato? Bella domanda.', 'Первый день — суббота. Какая суббота? Хороший вопрос.'),
  helpIntro: D.L('Short answers. Several of them are "TBA".', 'Risposte brevi. Parecchie sono "TBA".', 'Короткие ответы. Многие из них — «TBA».'),
};

/* ---------- running ---------- */
const VIEWS = { '': home, days, dojos, blades, steel, miyako, help };
/** What the address says, or with keep the same place again in another language. A katana goes through what was there. */
let opened = false;
function show(keep) {
  const front = !location.hash.replace(/^#\/?/, '');
  if (!opened && front) draw(keep);                          // the front page has a sword of its own for this
  else cut(() => draw(keep), !opened);
  document.body.classList.toggle('came', opened);
  opened = true;
}
function draw(keep) {
  const [page = '', at] = location.hash.replace(/^#\/?/, '').split('/');
  const view = VIEWS[page] ? page : '';
  document.documentElement.lang = lang;
  document.title = view ? `${t(D.UI.nav[view])} | ${D.SITE.name}` : D.SITE.name;
  document.body.dataset.page = view || 'home';
  $('#nav').innerHTML = PAGES.map(p => `<a href="#/${p}" ${p === view ? 'aria-current="page"' : ''}>${t(D.UI.nav[p])}</a>`).join('');
  $('#langs').innerHTML = LANGS.map(l => `<button type="button" data-lang="${l}" aria-pressed="${l === lang}">${l.toUpperCase()}</button>`).join('');
  $('#menu').setAttribute('aria-label', t(D.UI.menu));
  $('#skip').textContent = t(D.UI.skip);
  $('#footer').innerHTML = `<div class="wrap"><p class="foot-name" translate="no">14 Days of Steel ${ja('十四日の鋼')}</p><p>${t(D.UI.art)}</p><p>${t(D.UI.footer)}</p><a href="${D.SITE.discord}" target="_blank" rel="noopener">Discord</a></div>`;
  $('#app').innerHTML = VIEWS[view]();
  menu(false);
  countdown();
  reveal();
  duel($('.hero-sword'));
  if (keep) return scenes();
  const spot = at && document.getElementById(at);
  if (spot) requestAnimationFrame(() => spot.scrollIntoView({ block: 'start', behavior: 'instant' }));
  else scrollTo({ top: 0, behavior: 'instant' });
  requestAnimationFrame(scenes);
}
function menu(open) {
  document.body.classList.toggle('menu-open', open);
  $('#menu').setAttribute('aria-expanded', open);
}
let gone = 0;
function toast(text) {
  $('#toast').textContent = text;
  $('#toast').classList.add('on');
  clearTimeout(gone);
  gone = setTimeout(() => $('#toast').classList.remove('on'), 1800);
}

document.addEventListener('click', e => {
  const b = e.target.closest('button,a');
  if (!b) return;
  if (b.id === 'menu') menu(!document.body.classList.contains('menu-open'));
  else if (b.id === 'skip') { e.preventDefault(); $('#app').focus(); }
  else if (b.dataset.lang) {
    lang = b.dataset.lang;
    try { localStorage.setItem('steel-lang', lang); } catch { /* storage blocked */ }
    show(true);
    $(`#langs [data-lang="${lang}"]`).focus();
  } else if (b.dataset.day) {
    picked = +b.dataset.day;
    document.querySelectorAll('[data-day]').forEach(x => x.setAttribute('aria-pressed', x === b));
    const card = $('#daycard');
    card.innerHTML = dayCard(picked);
    pass(card, { time: 420, y: card.offsetHeight * .35, back: picked % 2 === 1 });
  } else if (b.dataset.copy) navigator.clipboard?.writeText(b.dataset.copy).then(() => toast(t(D.UI.copied)));
  else if (b.closest('#nav')) menu(false);
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); });
addEventListener('hashchange', () => { show(); $('#app').focus({ preventScroll: true }); });
addEventListener('scroll', () => document.body.classList.toggle('scrolled', scrollY > 30), { passive: true });
show();
sparks($('#sparks'));
