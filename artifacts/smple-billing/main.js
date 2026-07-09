/* ============================================================
   SMPLE BILLING — MAIN JS
   ============================================================ */

/* ---- Navbar: Hamburger & Mobile Menu ---- */
(function initNav() {
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobileMenu");
  const mobileDropdownToggle = document.querySelector(".mobile-dropdown-toggle");
  const mobileSubmenu = document.getElementById("mobileSubmenu");

  if (hamburger && mobileMenu) {
    hamburger.addEventListener("click", () => {
      const isOpen = hamburger.classList.toggle("open");
      mobileMenu.classList.toggle("open", isOpen);
      document.body.style.overflow = isOpen ? "hidden" : "";
    });
  }

  if (mobileDropdownToggle && mobileSubmenu) {
    mobileDropdownToggle.addEventListener("click", () => {
      mobileSubmenu.classList.toggle("open");
      const arrow = mobileDropdownToggle.querySelector(".arrow");
      if (arrow) arrow.style.transform = mobileSubmenu.classList.contains("open") ? "rotate(180deg)" : "";
    });
  }

  // Close mobile menu when a link is clicked
  if (mobileMenu) {
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        hamburger.classList.remove("open");
        mobileMenu.classList.remove("open");
        document.body.style.overflow = "";
      });
    });
  }

  // Mark active nav link based on current page
  const path = window.location.pathname;
  document.querySelectorAll(".nav-links a, .mobile-menu-links a").forEach((link) => {
    const href = link.getAttribute("href");
    if (!href) return;
    // Normalize: strip base path if present
    const normalized = href.replace(/^.*\/([^/]*)$/, "$1") || "index.html";
    const currentFile = path.replace(/^.*\/([^/]*)$/, "$1") || "index.html";
    if (normalized === currentFile || (normalized === "index.html" && (currentFile === "" || currentFile === "/"))) {
      link.classList.add("active");
    }
  });
})();

/* ---- Scroll Animations (IntersectionObserver) ---- */
(function initScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".fade-up").forEach((el) => observer.observe(el));
})();

/* ---- Counter Animation ---- */
(function initCounters() {
  const counters = document.querySelectorAll("[data-count]");
  if (!counters.length) return;

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        counterObserver.unobserve(entry.target);

        const el = entry.target;
        const target = parseFloat(el.getAttribute("data-count"));
        const suffix = el.getAttribute("data-suffix") || "";
        const prefix = el.getAttribute("data-prefix") || "";
        const duration = 1800;
        const start = performance.now();
        const isDecimal = target % 1 !== 0;

        function update(now) {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          // Ease out cubic
          const eased = 1 - Math.pow(1 - progress, 3);
          const value = target * eased;
          el.textContent = prefix + (isDecimal ? value.toFixed(1) : Math.floor(value).toLocaleString("en-IN")) + suffix;
          if (progress < 1) requestAnimationFrame(update);
        }

        requestAnimationFrame(update);
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((el) => counterObserver.observe(el));
})();

/* ---- Sticky navbar shadow on scroll ---- */
(function initNavbarScroll() {
  const navbar = document.querySelector(".navbar");
  if (!navbar) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 10) {
      navbar.style.boxShadow = "0 2px 16px rgba(27,43,107,0.10)";
    } else {
      navbar.style.boxShadow = "none";
    }
  }, { passive: true });
})();
