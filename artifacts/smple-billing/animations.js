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
        const eased   = 1 - Math.pow(1 - t, 3);
        const current = target * eased;
        const raw     = isFloat ? current.toFixed(1) : Math.floor(current).toLocaleString('en-IN');
        e.target.textContent = prefix + raw + suffix;
        if (t < 1) requestAnimationFrame(tick);
        else {
          /* For the 1 Cr+ stat, show "1 Cr+" as final display text */
          if (target === 100000) e.target.textContent = '1 Cr+';
        }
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

  const subToggle = document.getElementById('mobile-industries-toggle');
  const subMenu   = document.getElementById('mobile-industries-submenu');
  if (subToggle && subMenu) {
    subToggle.addEventListener('click', () => subMenu.classList.toggle('open'));
  }

  menu.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => menu.classList.remove('open'))
  );
}

/* 4b. Desktop dropdown — click-toggle for the Industries button.
   CSS :hover handles the primary UX; this adds click support
   and ensures links inside navigate correctly before close. */
function initDesktopDropdown() {
  const dropdown = document.querySelector('.nav-dropdown');
  const toggle   = document.querySelector('.nav-dropdown-toggle');
  if (!dropdown || !toggle) return;

  /* Click toggle — opens/closes on button click */
  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdown.classList.toggle('open');
  });

  /* Links inside: navigate first, then close (no timing fight) */
  dropdown.querySelectorAll('.nav-dropdown-menu a').forEach(link => {
    link.addEventListener('click', () => {
      /* Remove open class after a short tick so navigation fires first */
      setTimeout(() => dropdown.classList.remove('open'), 50);
    });
  });

  /* Close on any outside click */
  document.addEventListener('click', (e) => {
    if (!dropdown.contains(e.target)) {
      dropdown.classList.remove('open');
    }
  });
}

/* 4c. Active nav link — highlight the link matching the current page */
function initActiveNav() {
  const path = window.location.pathname;
  /* Determine the current page filename */
  const page = path.split('/').pop() || 'index.html';

  document.querySelectorAll('.nav-links > a').forEach(link => {
    const linkPage = link.getAttribute('href').split('/').pop().split('#')[0];
    if (linkPage === page || (page === '' && linkPage === 'index.html')) {
      link.classList.add('active');
    }
  });
}

/* 5. Global qty adjust (called from item card inline onclick) */
window.adjQty = function(id, delta) {
  const el = document.getElementById(id + '-q');
  if (!el) return;
  el.textContent = Math.max(0, (parseInt(el.textContent) || 0) + delta);
};

/* 6. Industry tab switcher */
function initIndustryTabs() {
  const tabs = document.querySelectorAll('.ind-tab');
  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const panel = tab.dataset.panel;
      document.querySelectorAll('.menu-panel').forEach(p => { p.style.display = 'none'; });
      const target = document.getElementById('panel-' + panel);
      if (target) target.style.display = 'flex';

      stopTapSequence();
      if (panel === 'food') startTapSequence();
    });
  });
}

/* 7. Animated tap simulation (Food panel) */
const _tapTimers = [];

function stopTapSequence() {
  _tapTimers.forEach(t => clearTimeout(t));
  _tapTimers.length = 0;
  ['fc-1', 'fc-2', 'fc-4'].forEach(id => {
    const q = document.getElementById(id + '-q');
    if (q) q.textContent = '0';
    const r = document.getElementById(id + '-r');
    if (r) r.classList.remove('tapping');
  });
  const receipt = document.getElementById('mockup-receipt');
  if (receipt) receipt.style.opacity = '0';
}

function tapCard(id) {
  const ring = document.getElementById(id + '-r');
  const qty  = document.getElementById(id + '-q');
  if (ring) {
    ring.classList.remove('tapping');
    void ring.offsetWidth; /* force reflow so animation restarts */
    ring.classList.add('tapping');
    _tapTimers.push(setTimeout(() => ring.classList.remove('tapping'), 700));
  }
  if (qty) qty.textContent = String((parseInt(qty.textContent) || 0) + 1);
}

function startTapSequence() {
  function sched(fn, delay) { _tapTimers.push(setTimeout(fn, delay)); }

  sched(() => tapCard('fc-1'), 400);
  sched(() => tapCard('fc-2'), 1900);
  sched(() => tapCard('fc-4'), 3400);
  sched(() => {
    const btn = document.getElementById('food-bill-btn');
    if (btn) {
      btn.classList.add('pulsing');
      setTimeout(() => btn.classList.remove('pulsing'), 900);
    }
    const r = document.getElementById('mockup-receipt');
    if (r) r.style.opacity = '1';
  }, 4900);
  sched(() => {
    ['fc-1','fc-2','fc-4'].forEach(id => {
      const q = document.getElementById(id + '-q');
      if (q) q.textContent = '0';
    });
    const r = document.getElementById('mockup-receipt');
    if (r) r.style.opacity = '0';
    _tapTimers.push(setTimeout(startTapSequence, 700));
  }, 6600);
}

function initTapSimulation() {
  if (!document.getElementById('panel-food')) return;
  startTapSequence();
}

/* Init everything on DOM ready */
document.addEventListener('DOMContentLoaded', () => {
  initNavScroll();
  initReveal();
  initCounters();
  initMobileMenu();
  initDesktopDropdown();
  initActiveNav();
  initIndustryTabs();
  initTapSimulation();
});
