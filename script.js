gsap.registerPlugin(ScrollTrigger);

/* ── Navbar scroll ── */
const nav = document.getElementById('navbar');
window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 60));

/* ── Hero entrance ── */
gsap.timeline({ defaults:{ ease:'power3.out' } })
  .to('#hEye',   { opacity:1, y:0, duration:.7, delay:.25 })
  .to('#hTitle', { opacity:1, y:0, duration:.9 }, '-=.35')
  .to('#hSub',   { opacity:1, y:0, duration:.8 }, '-=.45')
  .to('#hCta',   { opacity:1, y:0, duration:.7 }, '-=.4')
  .to('#hStats', { opacity:1, x:0, duration:.8 }, '-=.5')
  .to('#hScroll',{ opacity:1, duration:.6 }, '-=.3');

/* hero title line reveal */
gsap.from('#hTitle .inner', {
  yPercent:105, duration:1.1, stagger:.13, ease:'power4.out', delay:.35
});

/* ── Parallax hero bg ── */
window.addEventListener('scroll', () => {
  document.getElementById('heroBg').style.transform =
    `scale(1.08) translateY(${window.scrollY * .22}px)`;
});

/* ── Scroll reveals ── */
const rCfg = { ease:'power3.out', duration:.85 };
gsap.utils.toArray('.rv').forEach((el, i) => {
  gsap.to(el, { ...rCfg, opacity:1, y:0, delay: (i % 3) * .07,
    scrollTrigger:{ trigger:el, start:'top 88%', once:true } });
});
gsap.utils.toArray('.rvl').forEach(el => {
  gsap.to(el, { ...rCfg, opacity:1, x:0, duration:1,
    scrollTrigger:{ trigger:el, start:'top 88%', once:true } });
});
gsap.utils.toArray('.rvr').forEach(el => {
  gsap.to(el, { ...rCfg, opacity:1, x:0, duration:1,
    scrollTrigger:{ trigger:el, start:'top 88%', once:true } });
});

/* ── Counter animation ── */
document.querySelectorAll('.stat-num').forEach(el => {
  const raw = el.textContent.trim();
  const suf = raw.replace(/[0-9]/g,'');
  const num = parseInt(raw);
  gsap.to({ v:0 }, {
    v:num, duration:2.4, ease:'power2.out',
    onUpdate: function(){ el.textContent = Math.floor(this.targets()[0].v) + suf; },
    scrollTrigger:{ trigger:el, start:'top 85%', once:true }
  });
});

/* ── Contact form ── */
const msgEl = document.getElementById('cMsg');
const ctEl  = document.getElementById('cCt');
msgEl.addEventListener('input', () => ctEl.textContent = msgEl.value.length);

document.getElementById('cForm').addEventListener('submit', async e => {
  e.preventDefault();
  const fields = ['cName','cEmail','cSvc','cMsg'];
  let ok = true;
  fields.forEach(id => {
    const f = document.getElementById(id);
    if (!f.value.trim()) {
      ok = false;
      f.style.borderColor = '#ef4444';
      gsap.fromTo(f, { x:-7 }, { x:0, duration:.5, ease:'elastic.out(1,.4)' });
      setTimeout(() => f.style.borderColor='', 1800);
    }
  });
  if (!ok) return;
  const btn = document.getElementById('cBtn');
  const ico = document.getElementById('cIco');
  btn.disabled = true;
  btn.firstChild.textContent = 'Sending… ';
  ico.className = 'fas fa-spinner fa-spin';
  await new Promise(r => setTimeout(r, 1700));
  document.getElementById('cForm').style.display = 'none';
  const formOk = document.getElementById('formOk');
  formOk.style.display = 'block';
  gsap.from(formOk, { opacity:0, y:20, duration:.6, ease:'power3.out' });
});

/* ── Smooth anchor ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (!t) return;
    e.preventDefault();
    window.scrollTo({ top: t.offsetTop - nav.offsetHeight - 10, behavior:'smooth' });
    const col = bootstrap.Collapse.getInstance(document.getElementById('navMenu'));
    if (col) col.hide();
  });
});