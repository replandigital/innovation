/* Innovation site behaviour. Plain JS, no dependencies. */
{
document.documentElement.classList.add('js');
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- services ---------- */
const SVC = [
  ['i-tab', 'الجامعات الحكومية', 'التقديم في الجامعات الحكومية المصرية وتنسيق الوافدين والمعادلات، ومتابعة الأوراق حتى ظهور النتيجة.'],
  ['i-cap', 'الجامعات الخاصة', 'نساعدك تقارن بين الجامعات الخاصة والأهلية من حيث المصاريف والتنسيق والكليات المتاحة، ونقدم لك.'],
  ['i-doc', 'المنح الدراسية', 'البحث عن المنح المناسبة لمؤهلك، وتجهيز خطاب الدافع والتوصيات وكل أوراق التقديم.'],
  ['i-plane', 'الدراسة في الخارج', 'اختيار الدولة والجامعة، القبول، التأشيرة، والسكن. معاك من أول خطوة لحد ما توصل.'],
];
$('#svcGrid').innerHTML = SVC.map(([ic, t], i) =>
  `<article class="svc-card rv"><svg class="ic"><use href="#${ic}"/></svg><h3>${t}</h3><button class="btn btn-pri btn-sm" data-svc="${i}">تعرف أكثر</button></article>`).join('');

/* ---------- universities (initials badges, no official logos) ---------- */
const UNI = [
  ['BUE', 'الجامعة البريطانية في مصر'], ['AUC', 'الجامعة الأمريكية بالقاهرة'],
  ['MU', 'جامعة المنصورة'], ['ASU', 'جامعة عين شمس'], ['CU', 'جامعة القاهرة'],
  ['AU', 'جامعة الإسكندرية'], ['GUC', 'الجامعة الألمانية بالقاهرة'], ['NU', 'جامعة النيل'],
  ['MIU', 'جامعة مصر الدولية'], ['HU', 'جامعة حلوان'],
];
$('#uniRail').innerHTML = UNI.map(([a, n]) =>
  `<div class="uni"><span class="uni-badge">${a}</span><b>${n}</b><small>مصر</small></div>`).join('');
const rail = $('#uniRail');
$$('[data-rail]').forEach(b => b.addEventListener('click', () =>
  rail.scrollBy({left: Number(b.dataset.rail) * rail.clientWidth * .6, behavior: 'smooth'})));

/* ---------- news ---------- */
const NEWS = [
  ['https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80', '28 يوليو 2024', 'ندوة تعريفية حول الدراسة في كندا'],
  ['https://images.unsplash.com/photo-1576495199011-eb94736d05d6?auto=format&fit=crop&w=800&q=80', '5 أغسطس 2024', 'منح دراسية جديدة للطلاب المصريين في الخارج'],
  ['https://images.unsplash.com/photo-1741637335289-c99652d3155f?auto=format&fit=crop&w=800&q=80', '12 أغسطس 2024', 'فتح باب التقديم للجامعات الخاصة للعام 2024 - 2025'],
];
$('#newsGrid').innerHTML = NEWS.map(([img, d, t]) =>
  `<article class="nw rv"><div class="nw-img"><img src="${img}" alt="" loading="lazy"></div><div class="nw-b"><time>${d}</time><h3>${t}</h3><a href="#news" class="lnk">اقرأ المزيد<svg class="ic"><use href="#i-arrow"/></svg></a></div></article>`).join('');

/* ---------- service modal ---------- */
const modal = $('#modal');
document.addEventListener('click', e => {
  const b = e.target.closest('[data-svc]'); if (!b) return;
  const [ic, t, d] = SVC[+b.dataset.svc];
  modal.innerHTML = `<button class="m-x" aria-label="إغلاق"><svg class="ic"><use href="#i-x"/></svg></button>
    <svg class="ic m-ic"><use href="#${ic}"/></svg><h3>${t}</h3><p>${d}</p>
    <a href="#apply" class="btn btn-pri btn-full" data-pick="${t}">سجل اهتمامك<svg class="ic"><use href="#i-arrow"/></svg></a>`;
  $('.m-x', modal).onclick = () => modal.close();
  $('[data-pick]', modal).onclick = () => { $('#aSvc').value = t; modal.close(); };
  modal.showModal ? modal.showModal() : modal.setAttribute('open', '');
});
modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });

/* ---------- hero slider ---------- */
const slides = $$('.slide');
addEventListener('load', () => setTimeout(() => slides.forEach(s => s.classList.add('rdy')), 1500));
let cur = 0, timer;
const go = i => {
  cur = (i + slides.length) % slides.length;
  slides.forEach((s, k) => s.classList.toggle('is-on', k === cur));
  $('#cur').textContent = String(cur + 1).padStart(2, '0');
  clearInterval(timer);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setInterval(() => go(cur + 1), 7000);
};
$('#next').onclick = () => go(cur + 1);
$('#prev').onclick = () => go(cur - 1);
go(0);

/* ---------- counters ---------- */
const cObs = new IntersectionObserver(es => es.forEach(en => {
  if (!en.isIntersecting) return;
  const el = en.target, to = +el.dataset.count, suf = el.dataset.suf || '', t0 = performance.now();
  const step = t => {
    const p = Math.min(1, (t - t0) / 1400), v = Math.round(to * (1 - Math.pow(1 - p, 3)));
    el.textContent = '+' + v.toLocaleString('en-US') + suf;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step); cObs.unobserve(el);
}), {threshold: .5});
$$('[data-count]').forEach(el => cObs.observe(el));

/* ---------- search ---------- */
$('#srchBtn').onclick = () => { $('#srch').classList.toggle('is-open'); $('#srch input').focus(); };
$('#srch').onsubmit = e => { e.preventDefault(); location.hash = 'unis'; $('#srch').classList.remove('is-open'); };

/* ---------- mobile menu ---------- */
$('#mnav').innerHTML = $('#nav').innerHTML;
const drawer = $('#drawer'), ovl = $('#ovl');
const setMenu = on => { drawer.classList.toggle('is-open', on); ovl.classList.toggle('is-open', on); drawer.setAttribute('aria-hidden', !on); document.body.style.overflow = on ? 'hidden' : ''; };
$('#burger').onclick = () => setMenu(true);
ovl.onclick = () => setMenu(false);
drawer.addEventListener('click', e => { if (e.target.closest('a,[data-close]')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

/* ---------- apply form (demo: nothing is sent) ---------- */
$('#applyForm').addEventListener('submit', e => {
  e.preventDefault();
  const m = $('#aMsg'), name = $('#aName').value.trim(), ph = $('#aPhone').value.replace(/\D/g, ''), svc = $('#aSvc').value;
  const err = name.length < 3 ? 'اكتب الاسم بالكامل' : !/^01[0125]\d{8}$/.test(ph) ? 'رقم الموبايل لازم يكون 11 رقم ويبدأ بـ 01' : !svc ? 'اختر نوع الخدمة' : '';
  m.className = 'msg ' + (err ? 'is-err' : 'is-ok');
  m.textContent = err || `شكراً ${name.split(' ')[0]}! تم استلام طلبك وهيتواصل معاك مستشار قريباً.`;
  if (!err) e.target.reset();
});

/* ---------- header, nav highlight, reveal, top ---------- */
const hd = $('#hd'), top = $('#totop');
addEventListener('scroll', () => { hd.classList.toggle('is-stuck', scrollY > 40); top.classList.toggle('is-show', scrollY > 700); }, {passive: true});
top.onclick = () => scrollTo({top: 0, behavior: 'smooth'});
const rvObs = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); rvObs.unobserve(en.target); } }), {threshold: .12});
$$('.rv').forEach(el => rvObs.observe(el));
$('#yr').textContent = new Date().getFullYear();
}
