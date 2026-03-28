/* ============================================================
   APEX STRATEGY GROUP — Main JavaScript
   ============================================================ */

(function () {
  'use strict';

  /* ──────────────────────────────────────────────────────────
     STICKY NAV — add shadow class on scroll
  ────────────────────────────────────────────────────────── */
  const nav = document.querySelector('.nav');

  if (nav) {
    const handleNavScroll = () => {
      if (window.scrollY > 40) {
        nav.classList.add('nav--scrolled');
      } else {
        nav.classList.remove('nav--scrolled');
      }
    };

    window.addEventListener('scroll', handleNavScroll, { passive: true });
    handleNavScroll(); // run once on load
  }

  /* ──────────────────────────────────────────────────────────
     HAMBURGER NAV TOGGLE
  ────────────────────────────────────────────────────────── */
  const hamburger = document.querySelector('.nav__hamburger');
  const drawer    = document.querySelector('.nav__drawer');

  if (hamburger && drawer) {
    hamburger.addEventListener('click', () => {
      const isOpen = hamburger.classList.toggle('is-open');
      drawer.classList.toggle('is-open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close drawer when a link inside is clicked
    drawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('is-open');
        drawer.classList.remove('is-open');
        document.body.style.overflow = '';
      });
    });

    // Close on Escape
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        hamburger.classList.remove('is-open');
        drawer.classList.remove('is-open');
        document.body.style.overflow = '';
      }
    });
  }

  /* ──────────────────────────────────────────────────────────
     SMOOTH SCROLL for anchor links
  ────────────────────────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const navHeight = nav ? nav.offsetHeight : 0;
        const targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;

        window.scrollTo({
          top: targetPos,
          behavior: 'smooth'
        });
      }
    });
  });

  /* ──────────────────────────────────────────────────────────
     SCROLL REVEAL — IntersectionObserver
  ────────────────────────────────────────────────────────── */
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window && revealElements.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target); // animate only once
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback: show all immediately
    revealElements.forEach(el => el.classList.add('is-visible'));
  }

  /* ──────────────────────────────────────────────────────────
     STATS COUNTER ANIMATION
     Counts up numbers when stats strip enters viewport
  ────────────────────────────────────────────────────────── */
  const statNumbers = document.querySelectorAll('[data-count]');

  if ('IntersectionObserver' in window && statNumbers.length > 0) {
    const countObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            countObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    statNumbers.forEach(el => countObserver.observe(el));
  }

  function animateCounter(el) {
    const target    = parseFloat(el.getAttribute('data-count'));
    const prefix    = el.getAttribute('data-prefix') || '';
    const suffix    = el.getAttribute('data-suffix') || '';
    const isDecimal = el.getAttribute('data-decimal') === 'true';
    const duration  = 1800; // ms
    const startTime = performance.now();

    function easeOutCubic(t) {
      return 1 - Math.pow(1 - t, 3);
    }

    function step(currentTime) {
      const elapsed  = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased    = easeOutCubic(progress);
      const current  = isDecimal
        ? (eased * target).toFixed(1)
        : Math.round(eased * target);

      el.textContent = prefix + current + suffix;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = prefix + (isDecimal ? target.toFixed(1) : target) + suffix;
      }
    }

    requestAnimationFrame(step);
  }

  /* ──────────────────────────────────────────────────────────
     CASE STUDY EXPAND TOGGLE
  ────────────────────────────────────────────────────────── */
  document.querySelectorAll('.case-card__toggle').forEach(btn => {
    btn.addEventListener('click', function () {
      const card = this.closest('.case-card--expandable');
      if (!card) return;

      const isExpanded = card.classList.toggle('is-expanded');
      this.textContent = isExpanded ? 'Close ↑' : 'Read Full Case Study →';
      this.setAttribute('aria-expanded', isExpanded);
    });
  });

  /* ──────────────────────────────────────────────────────────
     FILTER TABS (case studies page)
  ────────────────────────────────────────────────────────── */
  const filterTabs = document.querySelectorAll('.filter-tab');

  if (filterTabs.length > 0) {
    filterTabs.forEach(tab => {
      tab.addEventListener('click', function () {
        // Update active state
        filterTabs.forEach(t => t.classList.remove('active'));
        this.classList.add('active');

        const filter = this.getAttribute('data-filter');
        const cards  = document.querySelectorAll('.case-card[data-industry]');

        cards.forEach(card => {
          if (filter === 'all' || card.getAttribute('data-industry') === filter) {
            card.style.display = '';
            card.style.opacity = '0';
            card.style.transform = 'translateY(12px)';
            // Trigger reflow
            card.offsetHeight; // eslint-disable-line no-unused-expressions
            card.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  /* ──────────────────────────────────────────────────────────
     ACTIVE NAV LINK — highlight current page
  ────────────────────────────────────────────────────────── */
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__link').forEach(link => {
    const linkPath = link.getAttribute('href');
    if (linkPath === currentPath || (currentPath === '' && linkPath === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ──────────────────────────────────────────────────────────
     CONTACT FORM — Basic client-side validation feedback
  ────────────────────────────────────────────────────────── */
  const contactForm = document.querySelector('.contact-form');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const requiredFields = contactForm.querySelectorAll('[required]');
      let valid = true;

      requiredFields.forEach(field => {
        field.style.borderColor = '';
        if (!field.value.trim()) {
          field.style.borderColor = '#c0392b';
          valid = false;
        }
      });

      if (!valid) {
        const firstInvalid = contactForm.querySelector('[required]:invalid, [style*="c0392b"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      // Success state
      const submitBtn = contactForm.querySelector('[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Inquiry Sent — Thank You';
      submitBtn.disabled = true;
      submitBtn.style.background = '#2d5a43';

      // In a real implementation, you would POST to a form handler here
      setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        submitBtn.style.background = '';
        contactForm.reset();
      }, 4000);
    });
  }

  /* ──────────────────────────────────────────────────────────
     UTILITY — Debounce
  ────────────────────────────────────────────────────────── */
  function debounce(fn, delay) {
    let timer;
    return function (...args) {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, args), delay);
    };
  }

})();
