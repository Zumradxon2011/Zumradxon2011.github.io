// ===== Mobile menu =====
const toggle = document.querySelector('.nav__toggle');
const links = document.querySelector('.nav__links');
toggle.addEventListener('click', () => links.classList.toggle('open'));
links.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => links.classList.remove('open'))
);

// ===== Reveal sections on scroll =====
const revealEls = document.querySelectorAll('.section, .hero__text, .hero__card');
revealEls.forEach(el => el.classList.add('reveal'));
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('is-visible');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
revealEls.forEach(el => io.observe(el));

// ===== Highlight the nav link of the section in view =====
const navLinks = [...links.querySelectorAll('a')];
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    navLinks.forEach(a => a.classList.toggle('is-current', a.getAttribute('href') === '#' + e.target.id));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('section[id]').forEach(s => spy.observe(s));

// ===== Project filter =====
const filterBtns = document.querySelectorAll('.filters button');
const projects = document.querySelectorAll('.project');
filterBtns.forEach(btn => btn.addEventListener('click', () => {
  filterBtns.forEach(b => b.classList.toggle('is-active', b === btn));
  const f = btn.dataset.filter;
  projects.forEach(p => {
    const cats = p.dataset.cat.split(' ');
    p.classList.toggle('is-hidden', f !== 'all' && !cats.includes(f));
  });
}));

// ===== Language switch (UZ / EN) =====
const i18nEls = document.querySelectorAll('[data-i18n]');
i18nEls.forEach(el => { el.dataset.uz = el.innerHTML; }); // remember original Uzbek

function setLang(lang) {
  if (lang !== 'uz' && !I18N[lang]) lang = 'uz';   // unknown saved value → fall back
  const dict = I18N[lang] || {};
  i18nEls.forEach(el => {
    el.innerHTML = dict[el.dataset.i18n] ?? el.dataset.uz;
  });
  document.documentElement.lang = lang;
  document.querySelectorAll('.lang button').forEach(b =>
    b.classList.toggle('is-active', b.dataset.lang === lang)
  );
  localStorage.setItem('lang', lang);
}
document.querySelectorAll('.lang button').forEach(b =>
  b.addEventListener('click', () => setLang(b.dataset.lang))
);
setLang(localStorage.getItem('lang') || 'uz');
