/* ============================================================
   SMPLE BILLING — ANIMATIONS
   ============================================================ */

/* 1. Nav scroll — adds .scrolled when scrollY > 40 */
function initNavScroll() {
  const nav = document.querySelector('.navbar');
  if (!nav) return;
  const update = () => nav.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* 2. Reveal on scroll — IntersectionObserver on .reveal */
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  els.forEach(el => io.observe(el));
}

/* 3. Counter animation — data-count, data-suffix, data-prefix */
function initCounters() {
  const els = document.querySelectorAll('[data-count]');
  if (!els.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      const target   = parseFloat(e.target.dataset.count);
      const suffix   = e.target.dataset.suffix  || '';
      const prefix   = e.target.dataset.prefix  || '';
      const isFloat  = String(e.target.dataset.count).includes('.');
      const duration = 2000;
      const start    = performance.now();
      const tick = (now) => {
        const t       = Math.min((now - start) / duration, 1);
        const eased   = 1 - Math.pow(1 - t, 3);       // ease-out cubic
        const current = target * eased;
        const display = isFloat
          ? current.toFixed(1)
          : Math.floor(current).toLocaleString('en-IN');
        e.target.textContent = prefix + display + suffix;
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.5 });
  els.forEach(el => io.observe(el));
}

/* 4. Mobile menu — hamburger toggle */
function initMobileMenu() {
  const hamburger = document.getElementById('nav-hamburger');
  const menu      = document.getElementById('mobile-menu');
  if (!hamburger || !menu) return;

  hamburger.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', open);
  });

  /* Industries sub-toggle */
  const subToggle = document.getElementById('mobile-industries-toggle');
  const subMenu   = document.getElementById('mobile-industries-submenu');
  if (subToggle && subMenu) {
    subToggle.addEventListener('click', () => {
      subMenu.classList.toggle('open');
    });
  }

  /* Close on any link click */
  menu.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => menu.classList.remove('open'))
  );
}

/* Init everything on DOM ready */
document.addEventListener('DOMContentLoaded', () => {
  initNavScroll();
  initReveal();
  initCounters();
  initMobileMenu();
});
