const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const store = {
  get: k => { try { return sessionStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { sessionStorage.setItem(k, v); } catch { /* private mode */ } },
};
const clamp01 = n => Math.min(1, Math.max(0, n));

/* ---------- Your name and links, from ME in data.js ---------- */
const me = { ...ME, initial: ME.first[0] };
$$('[data-me]').forEach(el => { el.textContent = me[el.dataset.me]; });
$$('[data-link]').forEach(el => {
  const url = ME[el.dataset.link];
  if (url) el.href = el.dataset.link === 'email' ? `mailto:${url}` : url;
  else el.remove();
});
$('#nSeasons').textContent = `${SEASONS.filter(s => !s.cta).length} seasons`;
$('#nOriginals').textContent = `${ORIGINALS.length} originals`;

/* ---------- Render content from data.js ---------- */
const face = (p, tag = 'span') => p.photo
  ? `<${tag} class="face me"></${tag}>`
  : `<${tag} class="face ${p.color}">${p.icon.replace('<', '&lt;')}</${tag}>`;

$('#profiles').innerHTML = PROFILES.map(p =>
  `<button data-id="${p.id}">${face(p)}<b>${p.name}</b><span>${p.note}</span></button>`).join('');

const LAUREL = '<svg viewBox="0 0 22 50" aria-hidden="true"><path d="M20 49C8 44 2 34 3 20l2 0c0 12 5 21 16 27zM3 21C-1 17 0 12 2 9c3 4 4 8 1 12zM5 11C4 6 7 2 11 0c0 5-2 9-6 11zM6 31c-5-1-6-6-6-9 4 1 7 4 6 9zM6 22c0-5 3-8 7-9 0 5-3 8-7 9zM10 40c-5 1-8-3-9-6 4-1 8 1 9 6zM9 32c1-5 4-7 8-7-1 5-4 7-8 7zM16 47c-4 3-8 0-10-2 3-3 7-2 10 2zM15 41c0-4 3-7 6-7 0 4-2 7-6 7z"/></svg>';
$('#awards').innerHTML = MOMENTS.map(m =>
  `<article class="award"><div class="laurel">${LAUREL}<span>${m.tag}</span>${LAUREL}</div><h3>${m.title}</h3><b>${m.by}</b><p>${m.text}</p></article>`).join('');
$('#extras').innerHTML = EXTRAS.map(([n, t]) => `<li><b>${n}</b>${t}</li>`).join('');

const ART = {
  portal: '<rect x="70" y="30" width="230" height="170" rx="12"/><path d="M70 66h230M145 66v134"/><rect x="162" y="84" width="52" height="42" rx="6"/><rect x="230" y="84" width="52" height="42" rx="6"/><path d="M162 148h120M162 168h84M88 88h38M88 108h38M88 128h38"/><path d="M256 95v20M246 105h20"/>',
  field: '<rect x="196" y="22" width="104" height="178" rx="16"/><path d="M234 36h28"/><rect x="212" y="52" width="72" height="66" rx="6"/><path d="M212 104l20-22 16 14 12-12 24 24"/><circle cx="264" cy="68" r="6"/><path d="M212 136h72M212 152h44"/><circle cx="248" cy="178" r="11"/><path d="M243 178l4 4 7-8"/><path d="M110 60c-24 0-38 17-38 37 0 28 38 61 38 61s38-33 38-61c0-20-14-37-38-37z"/><circle cx="110" cy="97" r="14"/><path d="M50 176q60 26 122-6" stroke-dasharray="6 7"/>',
  blocks: '<rect x="60" y="40" width="70" height="70" rx="10"/><rect x="146" y="40" width="150" height="30" rx="15"/><rect x="146" y="82" width="68" height="28" rx="6"/><circle cx="262" cy="96" r="14"/><rect x="60" y="126" width="110" height="80" rx="10"/><rect x="186" y="126" width="110" height="80" rx="10"/><path d="M76 146h78M76 164h50M204 186l22-28 20 16 32-34"/>',
  cricket: '<ellipse cx="190" cy="120" rx="150" ry="96"/><ellipse cx="190" cy="120" rx="84" ry="52"/><path d="M178 84h24v72h-24zM190 66V52M182 66V52M198 66V52M180 52h20"/><circle cx="276" cy="66" r="13"/><path d="M268 56q8 10 0 20M284 56q-8 10 0 20M262 78Q236 104 206 118"/>',
  rows: '<rect x="50" y="26" width="90" height="54" rx="6"/><rect x="152" y="26" width="90" height="54" rx="6"/><rect x="254" y="26" width="90" height="54" rx="6"/><rect x="82" y="92" width="150" height="88" rx="8"/><path d="M146 116v40l34-20z"/><rect x="246" y="98" width="98" height="76" rx="6"/><path d="M82 194h150"/><path d="M82 194h64" stroke-width="5"/>',
  map: '<path d="M40 160q50-60 100-30t90-40 100-20M40 190q60-40 110-22t90-36 90-14M50 120q40-50 84-36t80-34 110-10"/><circle cx="140" cy="118" r="30"/><circle cx="140" cy="118" r="6"/><circle cx="238" cy="88" r="44"/><circle cx="238" cy="88" r="7"/><circle cx="296" cy="142" r="18"/>',
  graph: '<circle cx="190" cy="106" r="30"/><circle cx="92" cy="62" r="20"/><circle cx="290" cy="54" r="22"/><circle cx="104" cy="176" r="18"/><circle cx="282" cy="172" r="24"/><path d="M110 71l53 23M218 93l52-28M120 167l45-36M214 125l48 32M112 58l156-6M286 76l-3 72"/><circle cx="190" cy="99" r="9"/><path d="M174 124q16-18 32 0"/>',
};
$('#reel').innerHTML = ORIGINALS.map(o => `
  <article class="orig ${o.color}${o.shot ? ' feature' : ''}">${o.shot ? `<img src="${o.shot}" alt="">` : `<svg viewBox="0 0 350 215" preserveAspectRatio="xMaxYMin meet" aria-hidden="true">${ART[o.art]}</svg>`}
    <small>${o.kind}</small><h3>${o.title}</h3><p>${o.text}</p>
    <ul>${o.stack.map(s => `<li>${s}</li>`).join('')}</ul>
    <div class="actions">${o.live ? `<a class="btn light" href="${o.live}" target="_blank" rel="noopener">Open live site<span class="sr">: ${o.title}</span></a>` : ''}${o.code ? `<a class="btn dark" href="${o.code}" target="_blank" rel="noopener">View code<span class="sr">: ${o.title}</span></a>` : ''}${o.note ? `<span class="note">${o.note}</span>` : ''}</div>
  </article>`).join('') + `<article class="orig more"><h3>More on GitHub</h3><p>Games, experiments and early work.</p><br><a class="btn light" href="${ME.github}" target="_blank" rel="noopener">Browse all</a></article>`;

$('#top10').innerHTML = PICKS.map((p, i) =>
  `<li><em aria-hidden="true">${i + 1}</em><div class="pick ${p.color}"><small>${p.kind}</small><h3>${p.title}</h3>${p.text}</div></li>`).join('');

let n = 0;
$('#tbc').innerHTML = ['To', 'be', 'continued'].map(w => `<span>${[...w].map(c => `<i style="--i:${n++ - 6}">${c}</i>`).join('')}</span>`).join('');
$('#introTitle').innerHTML = [...ME.first].map((c, i, all) => `<span style="--i:${i - (all.length - 1) / 2}">${c}</span>`).join('');

/* ---------- Tabs: skills and seasons ---------- */
function tabs(list, panel, count, render) {
  const btns = $$('button', list);
  const select = (i, focus) => {
    btns.forEach((b, j) => { b.setAttribute('aria-selected', i === j); b.tabIndex = i === j ? 0 : -1; });
    panel.setAttribute('aria-labelledby', btns[i].id);
    render(i);
    list.scrollLeft = btns[i].offsetLeft - list.offsetLeft - 20;
    if (focus) { btns[i].focus({ preventScroll: true }); btns[i].scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
  };
  btns.forEach((b, i) => {
    b.addEventListener('click', () => select(i));
    b.addEventListener('keydown', e => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      const to = step ? (i + step + count) % count : { Home: 0, End: count - 1 }[e.key];
      if (to !== undefined) { e.preventDefault(); select(to, true); }
    });
  });
  return select;
}
$('#genres').innerHTML = SKILLS.map((s, i) => `<button role="tab" id="g${i}" aria-controls="cast" style="--c:${s.color}"><b>${s.name}</b>${s.items.length} skills. ${s.note}</button>`).join('');
tabs($('#genres'), $('#cast'), SKILLS.length, i => {
  $('#cast').innerHTML = SKILLS[i].items.map((t, j) => `<div class="chip" style="--i:${j};--c:${SKILLS[i].color}">${t}</div>`).join('');
})(0);

$('#seasons').innerHTML = SEASONS.map((s, i) => `<button role="tab" id="s${i}" aria-controls="season"><small>Season ${i + 1}</small>${s.tab}</button>`).join('');
tabs($('#seasons'), $('#season'), SEASONS.length, i => {
  const s = SEASONS[i];
  $('#season').innerHTML = `<em aria-hidden="true">S${i + 1}</em><p class="when">${s.when}</p><h3>${s.title}</h3><p>${s.place}</p><p class="txt">${s.text}</p>` +
    (s.cta ? '<div><a class="btn light" href="#contact">Get in touch</a></div>' : `<ul class="tags">${s.tags.map(t => `<li>${t}</li>`).join('')}</ul>`);
})(OPEN_SEASON);

/* ---------- Row arrows ---------- */
$$('.arrows').forEach(a => {
  const row = $('#' + a.dataset.for);
  a.innerHTML = '<button aria-label="Previous"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><button aria-label="Next"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button>';
  $$('button', a).forEach((b, i) => b.addEventListener('click', () =>
    row.scrollBy({ left: (i ? 1 : -1) * row.clientWidth * .7, behavior: calm ? 'auto' : 'smooth' })));
});

/* ---------- Profiles reorder the show ---------- */
let order = [];
function setProfile(id) {
  const p = PROFILES.find(x => x.id === id) || PROFILES[0];
  order = p.order;
  order.forEach(s => $('#sections').append($('#' + s)));
  $('#navlinks').innerHTML = '<a href="#home">Home</a>' + order.map(s => `<a href="#${s}">${EPISODES[s].nav}</a>`).join('');
  $('#episodes').innerHTML = order.map((s, i) => {
    const e = EPISODES[s];
    return `<a class="ep ${e.color}" href="#${s}" data-s="${s}"><em aria-hidden="true">${e.glyph}</em><small>Episode ${i + 1}</small><strong>${e.title}</strong><u></u></a>`;
  }).join('');
  $('#episodes').scrollLeft = 0;
  $('#whoName').textContent = p.name;
  $('#whoIcon').innerHTML = face(p);
  layout();
}

/* ---------- Scroll: nav, watch progress, pinned originals ---------- */
const pin = $('#originals'), reel = $('#reel');
const seen = {};
const travel = () => reel.scrollWidth - reel.clientWidth;
function layout() {
  const on = !calm && innerWidth > 900 && innerHeight > 640;
  pin.classList.toggle('on', on);
  pin.style.height = on ? `${innerHeight + travel() + 40}px` : '';
  const tab = $('#seasons [aria-selected=true]');
  $('#seasons').scrollLeft = tab.offsetLeft - $('#seasons').offsetLeft - 20;
  onScroll();
}
function reelBar() { $('#reelbar').style.width = `${clamp01(reel.scrollLeft / Math.max(1, travel())) * 100}%`; }
function onScroll() {
  $('#nav').classList.toggle('solid', scrollY > 30);
  if (pin.classList.contains('on')) reel.scrollLeft = clamp01((scrollY - pin.offsetTop - 40) / travel()) * travel();
  let now = 'home';
  for (const s of order) {
    const r = $('#' + s).getBoundingClientRect();
    if (r.top < innerHeight * .45) now = s;
    // The red bar on each episode card is how much of that section has really been watched
    seen[s] = Math.max(seen[s] || 0, clamp01((innerHeight * .8 - r.top) / r.height) * 100);
    $(`.ep[data-s=${s}]`).style.setProperty('--p', seen[s]);
  }
  $$('#navlinks a').forEach(a => a.hash === '#' + now ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
}
let queued = false;
addEventListener('scroll', () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => { queued = false; onScroll(); });
}, { passive: true });
reel.addEventListener('scroll', reelBar, { passive: true });
addEventListener('resize', layout);
addEventListener('load', layout);
document.fonts?.ready.then(layout);
// Tabbing to a project, or arrow keys on the row, moves the page so the pinned row follows
reel.addEventListener('focusin', e => {
  const card = e.target.closest('.orig');
  if (!card || !pin.classList.contains('on') || !e.target.matches(':focus-visible')) return;
  scrollTo({ top: pin.offsetTop + 40 + clamp01((card.offsetLeft - 60) / travel()) * travel() });
});
reel.addEventListener('keydown', e => {
  const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
  if (!d) return;
  e.preventDefault();
  if (pin.classList.contains('on')) scrollBy({ top: d * 500 }); else reel.scrollBy({ left: d * 300 });
});

new IntersectionObserver(es => es.forEach(e => e.isIntersecting && $('.end').classList.remove('wait')), { threshold: .35 }).observe($('.end h2'));
if (!calm) $('.end').classList.add('wait');

/* ---------- Music ---------- */
const score = $('#score'), sound = $('#sound');
const muted = () => { try { return localStorage.getItem('muted') === '1'; } catch { return false; } };
let fade;
function music(on) {
  clearInterval(fade);
  if (on && score.paused) { score.volume = 0; score.play().catch(() => {}); } // blocked: the button stays on "off"
  const to = on ? .45 : 0;
  fade = setInterval(() => {
    const v = score.volume + Math.sign(to - score.volume) * .03;
    score.volume = clamp01(Math.abs(to - v) < .03 ? to : v);
    if (score.volume === to) { clearInterval(fade); if (!on) score.pause(); }
  }, 50);
}
sound.addEventListener('click', () => {
  const on = score.paused || sound.getAttribute('aria-pressed') === 'false';
  try { localStorage.setItem('muted', on ? '0' : '1'); } catch { /* private mode */ }
  music(on);
  sound.setAttribute('aria-pressed', on);
});
score.addEventListener('playing', () => sound.setAttribute('aria-pressed', true));
score.addEventListener('pause', () => sound.setAttribute('aria-pressed', false));
let resume = false; // quiet while the tab is in the background
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { resume = !score.paused; score.pause(); } else if (resume) music(true);
});

/* ---------- Title sequence, then the profile picker ---------- */
const intro = $('#intro'), gate = $('#gate'), skip = $('#skip'), app = $('#app');
let timer;
function lock(on) { document.body.classList.toggle('locked', on); app.inert = on; }
function playIntro() {
  lock(true);
  gate.hidden = true;
  intro.hidden = false; skip.hidden = false;
  intro.classList.remove('out');
  intro.replaceWith(intro); // restart the CSS animations
  skip.focus({ preventScroll: true });
  timer = setTimeout(openGate, 4600);
}
function openGate() {
  clearTimeout(timer);
  lock(true);
  gate.hidden = false;
  gate.classList.remove('out');
  intro.classList.add('out');
  skip.hidden = true;
  setTimeout(() => { intro.hidden = true; }, 600);
  $('button', gate).focus({ preventScroll: true });
}
function start(id) {
  setProfile(id);
  store.set('profile', id);
  scrollTo({ top: 0, behavior: 'instant' });
  if (!muted()) music(true); // browsers only allow sound after a click, and picking a profile is one
  gate.classList.add('out');
  lock(false);
  setTimeout(() => { gate.hidden = true; }, calm ? 0 : 450);
}
skip.addEventListener('click', openGate);
$('#replay').addEventListener('click', playIntro);
$('#who').addEventListener('click', openGate);
$('#profiles').addEventListener('click', e => { const b = e.target.closest('button'); if (b) start(b.dataset.id); });
addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (!skip.hidden) openGate(); else if (!gate.hidden) start(store.get('profile') || 'main');
});

setProfile(store.get('profile') || 'main');
if (store.get('profile') || location.hash.length > 1) { // already chose this visit, or followed a deep link
  intro.hidden = skip.hidden = true;
  lock(false);
  if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView();
} else if (calm) openGate();
else playIntro();

/* ---------- Cursor ring ---------- */
const cur = $('#cursor');
if (!calm) addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse') return;
  cur.style.opacity = 1;
  cur.style.translate = `${e.clientX}px ${e.clientY}px`;
  cur.classList.toggle('hot', !!e.target.closest?.('a, button'));
}, { passive: true });
