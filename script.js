// Isi jika ingin ditampilkan di bagian Contact (kosong = disembunyikan).
const LINKS = { LinkedIn: 'https://www.linkedin.com/in/rayhand-pratama-251288453', 'Instagram @raypraa': 'https://www.instagram.com/raypraa/', GitHub: '', WhatsApp: '' };

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

Object.entries(LINKS).filter(([, url]) => url).forEach(([name, url]) => {
  const a = Object.assign(document.createElement('a'), { className: 'btn', textContent: name, href: url, target: '_blank', rel: 'noopener' });
  $('#links').append(a);
});

// Menu mobile
const menu = $('#menu'), menuBtn = $('#menuBtn');
const setMenu = open => { menu.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', open); };
menuBtn.onclick = () => setMenu(!menu.classList.contains('open'));
menu.onclick = e => { if (e.target.tagName === 'A') setMenu(false); };
addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// Tema gelap / terang
const themeBtn = $('#themeBtn');
function setTheme(t) {
  document.documentElement.dataset.theme = t;
  themeBtn.textContent = t === 'light' ? 'Mode navy' : 'Mode cream';
  try { localStorage.setItem('theme', t); } catch {}
}
let saved; try { saved = localStorage.getItem('theme'); } catch {}
setTheme(saved || 'light');
themeBtn.onclick = () => setTheme(document.documentElement.dataset.theme === 'light' ? 'dark' : 'light');

// Filter skill & sertifikat
$$('.filters').forEach(group => group.addEventListener('click', e => {
  const f = e.target.dataset.f;
  if (!f) return;
  group.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b === e.target));
  $$(group.dataset.target + ' > li').forEach(li => li.hidden = f !== 'all' && li.dataset.c !== f);
}));

// Salin email
$('#copyBtn').onclick = async () => {
  try { await navigator.clipboard.writeText('iraypraa@gmail.com'); $('#status').textContent = 'Email tersalin.'; }
  catch { $('#status').textContent = 'Gagal menyalin, silakan salin manual.'; }
};

// Kalau halaman dicetak lewat browser, buka semua rincian dulu
addEventListener('beforeprint', () => {
  $$('details').forEach(d => d.open = true);
  $$('img').forEach(img => img.loading = 'eager');
  $('#typed').textContent = 'RF Engineer';
});

// Progres scroll & menu aktif
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  $('#progress').style.width = (max ? scrollY / max * 100 : 0) + '%';
  const current = $$('main section').filter(s => s.getBoundingClientRect().top < innerHeight / 2).pop();
  $$('nav a').forEach(a => a.classList.toggle('active', current && a.hash === '#' + current.id));
  $('#toTop').hidden = scrollY < 600;
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Animasi muncul saat di-scroll
if (!reduced && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const io = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }));
  $$('main section:not(.hero)').forEach(s => { s.classList.add('reveal'); io.observe(s); });
}

// Efek ketik
const roles = ['RF Engineer', 'Network Operations Center', 'Teknisi Telekomunikasi', 'Mahasiswa Teknik Telekomunikasi', 'Desain Antena'];
if (!reduced) {
  let r = 0, i = roles[0].length, dir = -1;
  (function type() {
    i += dir;
    $('#typed').textContent = roles[r].slice(0, i);
    let wait = dir > 0 ? 70 : 35;
    if (dir > 0 && i === roles[r].length) { dir = -1; wait = 1800; }
    else if (dir < 0 && i === 0) { dir = 1; r = (r + 1) % roles.length; }
    setTimeout(type, wait);
  })();
}

// Spectrum analyzer: puncak sinyal mengikuti kursor / sentuhan
const canvas = $('#spectrum'), ctx = canvas.getContext('2d'), hero = $('.hero');
let peak = .7, t = 0, visible = true;
function resize() { canvas.width = hero.clientWidth; canvas.height = hero.clientHeight; draw(); }
function draw() {
  const w = canvas.width, h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--accent');
  ctx.beginPath();
  for (let x = 0; x <= w; x += 4) {
    const n = x / w;
    const carrier = Math.exp(-(((n - peak) * 22) ** 2)) * h * .5;
    const side = (Math.exp(-(((n - .2) * 30) ** 2)) + Math.exp(-(((n - .48) * 40) ** 2))) * h * .18;
    const noise = (Math.sin(x * .13 + t) + Math.sin(x * .37 - t * 1.7)) * 5;
    ctx.lineTo(x, h * .85 - carrier - side - noise);
  }
  ctx.stroke();
}
hero.addEventListener('pointermove', e => { peak = e.clientX / innerWidth; if (reduced) draw(); });
addEventListener('resize', resize);
resize();
if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => visible = e.isIntersecting).observe(hero);
if (!reduced) (function loop() { if (visible) { t += .06; draw(); } requestAnimationFrame(loop); })();

// Kartu ID: bisa ditarik (berayun seperti pendulum) dan diklik untuk dibalik
const lanyard = $('#lanyard'), card = $('#idcard');
let angle = reduced ? 0 : 14, speed = 0, dragging = false, startX = 0, moved = false, swinging = false;
const tilt = () => lanyard.style.transform = `rotate(${angle}deg)`;
function swing() {
  if (dragging) { swinging = false; return; }
  speed = (speed - angle * .012) * .975; // gaya pegas + redaman
  angle += speed;
  tilt();
  swinging = Math.abs(angle) > .05 || Math.abs(speed) > .05;
  if (swinging) requestAnimationFrame(swing);
}
const startSwing = () => { if (!swinging && !reduced) { swinging = true; requestAnimationFrame(swing); } };
card.addEventListener('pointerdown', e => { dragging = true; moved = false; startX = e.clientX; card.setPointerCapture(e.pointerId); });
card.addEventListener('pointermove', e => {
  if (!dragging) return;
  if (Math.abs(e.clientX - startX) > 6) moved = true;
  if (!moved) return;
  const box = lanyard.parentElement.getBoundingClientRect();
  const deg = -Math.atan2(e.clientX - (box.left + box.width / 2), Math.max(e.clientY - box.top, 80)) * 180 / Math.PI;
  angle = Math.max(-30, Math.min(30, deg));
  tilt();
});
const release = () => { if (!dragging) return; dragging = false; speed = 0; if (reduced) { angle = 0; tilt(); } else startSwing(); };
card.addEventListener('pointerup', release);
card.addEventListener('pointercancel', release);
card.addEventListener('click', () => {
  if (moved) { moved = false; return; }
  card.setAttribute('aria-pressed', card.getAttribute('aria-pressed') !== 'true');
});
tilt();
startSwing();

// Angka statistik berhitung naik
if (!reduced) $$('[data-count]').forEach(el => {
  const end = +el.dataset.count, dec = +(el.dataset.dec || 0), start = performance.now();
  (function step(now) {
    const k = Math.min(Math.max((now - start) / 1400, 0), 1);
    el.textContent = (end * (1 - (1 - k) ** 3)).toFixed(dec).replace('.', ',');
    if (k < 1) requestAnimationFrame(step);
  })(start);
});

// Lightbox foto kegiatan
const box = $('#lightbox'), shots = $$('.gallery figure');
let current = 0;
function show(n) {
  current = (n + shots.length) % shots.length;
  const img = shots[current].querySelector('img');
  Object.assign(box.querySelector('img'), { src: img.src, alt: img.alt });
  box.querySelector('figcaption').textContent = [...shots[current].querySelector('figcaption').children].map(c => c.textContent).join(' · ');
}
shots.forEach((fig, n) => {
  const img = fig.querySelector('img'), btn = document.createElement('button');
  btn.type = 'button';
  btn.setAttribute('aria-label', 'Perbesar: ' + img.alt);
  img.replaceWith(btn);
  btn.append(img);
  btn.onclick = () => { show(n); box.showModal(); };
});
box.addEventListener('click', e => {
  if (e.target === box || e.target.hasAttribute('data-close')) box.close();
  else if (e.target.dataset.step) show(current + +e.target.dataset.step);
});
box.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') show(current + 1);
  if (e.key === 'ArrowLeft') show(current - 1);
});

// Kartu proyek miring mengikuti kursor (hanya perangkat dengan mouse)
if (!reduced && matchMedia('(hover: hover)').matches) $$('.project').forEach(el => {
  el.addEventListener('pointermove', e => {
    const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    el.style.transform = `perspective(700px) rotateX(${-y * 7}deg) rotateY(${x * 7}deg)`;
  });
  el.addEventListener('pointerleave', () => el.style.transform = '');
});

// Tombol kembali ke atas
$('#toTop').onclick = () => scrollTo({ top: 0 });

// Mini NOC: peta ilustrasi lima site, datanya diambil dari galeri foto
const sites = $$('#noc button.node'), wires = $$('#noc .wires path[data-site]'), panel = $('.noc-panel');
let picked = 0, tour = null, manual = false, nocVisible = false;
function pick(n) {
  picked = (n + sites.length) % sites.length;
  const img = shots[picked].querySelector('img');
  const [name, date, kind] = [...shots[picked].querySelector('figcaption').children].map(c => c.textContent);
  sites.forEach((b, i) => b.setAttribute('aria-pressed', i === picked));
  wires.forEach(w => w.classList.toggle('on', +w.dataset.site === picked));
  Object.assign(panel.querySelector('img'), { src: img.src, alt: img.alt });
  panel.querySelector('h4').textContent = name;
  panel.querySelector('.date').textContent = date;
  panel.querySelector('.work').textContent = kind === 'PM' ? 'Preventive Maintenance' : 'Preventive & Corrective Maintenance';
}
// Berpindah site otomatis sampai pengunjung memilih sendiri
function runTour() {
  clearInterval(tour);
  if (nocVisible && !manual && !reduced) tour = setInterval(() => pick(picked + 1), 2800);
}
const takeOver = () => { manual = true; runTour(); panel.setAttribute('aria-live', 'polite'); };
sites.forEach((b, i) => b.onclick = () => { takeOver(); pick(i); });
$('#nocZoom').onclick = () => { takeOver(); show(picked); box.showModal(); };
if ('IntersectionObserver' in window)
  new IntersectionObserver(([e]) => { nocVisible = e.isIntersecting; runTour(); }, { threshold: .4 }).observe($('#noc'));
pick(0);
