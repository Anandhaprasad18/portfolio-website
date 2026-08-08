/* =========================================================
   ANANDHA PRASAD S — PORTFOLIO SCRIPT
   Vanilla JS only. No dependencies.
   Sections:
   1. Utility: reduced-motion check
   2. Navbar blur on scroll + scroll progress bar
   3. Mobile menu toggle
   4. Scrollspy / active nav link highlighting
   5. Hero typing / rotating text animation
   6. Intersection Observer reveal animations
   7. Animated counters (About stats)
   8. Back to top button
   9. Footer current year
   ========================================================= */

(function () {
  'use strict';

  /* ---------- 1. Respect prefers-reduced-motion ---------- */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 2. Navbar blur on scroll + scroll progress bar ---------- */
  const navbar = document.getElementById('navbar');
  const scrollProgress = document.getElementById('scrollProgress');

  function handleScrollEffects() {
    const scrollY = window.scrollY || window.pageYOffset;

    // Navbar background once scrolled past hero start
    navbar.classList.toggle('scrolled', scrollY > 40);

    // Scroll progress bar
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
    scrollProgress.style.width = progress + '%';
    scrollProgress.setAttribute('aria-valuenow', Math.round(progress));

    // Back to top visibility
    backToTop.classList.toggle('visible', scrollY > 480);
  }

  window.addEventListener('scroll', handleScrollEffects, { passive: true });

  /* ---------- 3. Mobile menu toggle ---------- */
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');

  function closeMobileMenu() {
    mobileNav.classList.remove('open');
    menuToggle.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }

  menuToggle.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    menuToggle.classList.toggle('open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });

  // Close mobile menu on Escape key for keyboard accessibility
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
      closeMobileMenu();
      menuToggle.focus();
    }
  });

  /* ---------- 4. Scrollspy: highlight active nav link ---------- */
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('[data-nav]');

  const spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            const match = link.getAttribute('href') === `#${id}`;
            link.classList.toggle('active', match);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
  );

  sections.forEach((section) => spyObserver.observe(section));

  /* ---------- 5. Hero typing / rotating text animation ---------- */
  const typingText = document.getElementById('typingText');
  const phrases = [
    'Building Computer Vision Systems',
    'Training YOLO Models',
    'Developing LLM Applications',
    'Building Agentic RAG Systems',
    'Deep Learning Research',
    'FastAPI Backend Engineering'
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeLoop() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      charIndex--;
    } else {
      charIndex++;
    }

    typingText.textContent = currentPhrase.substring(0, charIndex);

    let delay = isDeleting ? 35 : 65;

    if (!isDeleting && charIndex === currentPhrase.length) {
      delay = 1400; // pause at full phrase
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 300;
    }

    setTimeout(typeLoop, delay);
  }

  if (prefersReducedMotion) {
    // Show first phrase statically, no animation loop
    typingText.textContent = phrases[0];
  } else {
    typeLoop();
  }

  /* ---------- 6. Intersection Observer reveal animations ---------- */
  const revealEls = document.querySelectorAll('.reveal');

  if (prefersReducedMotion) {
    revealEls.forEach((el) => el.classList.add('in-view'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ---------- 7. Animated counters (About stats) ---------- */
  const statNums = document.querySelectorAll('.stat-num');

  function animateCount(el) {
    const target = parseFloat(el.getAttribute('data-count'));
    const isDecimal = el.getAttribute('data-decimal') === 'true';
    const duration = 1200;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const value = target * eased;
      el.textContent = isDecimal ? value.toFixed(2) : Math.round(value);
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = isDecimal ? target.toFixed(2) : target;
      }
    }
    requestAnimationFrame(step);
  }

  if (prefersReducedMotion) {
    statNums.forEach((el) => {
      const target = parseFloat(el.getAttribute('data-count'));
      const isDecimal = el.getAttribute('data-decimal') === 'true';
      el.textContent = isDecimal ? target.toFixed(2) : target;
    });
  } else {
    const countObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            countObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    statNums.forEach((el) => countObserver.observe(el));
  }

  /* ---------- 8. Back to top button ---------- */
  const backToTop = document.getElementById('backToTop');
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });

  /* ---------- 9. Footer current year ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------- Initial call ---------- */
  handleScrollEffects();
})();