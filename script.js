/* Macklin Plumbing & Gas — interactions
 * Kept intentionally tiny: no framework, no dependencies.
 */
(() => {
  'use strict';

  /* Year in footer */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* Mobile menu */
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.getElementById('mobile-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      if (open) {
        menu.hidden = true;
        menu.style.display = '';
      } else {
        menu.hidden = false;
        menu.style.display = 'flex';
      }
    });
    menu.addEventListener('click', (e) => {
      if (e.target.tagName === 'A') {
        toggle.setAttribute('aria-expanded', 'false');
        menu.hidden = true;
        menu.style.display = '';
      }
    });
  }

  /* FAQ — close siblings when one opens (accordion behaviour) */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (item.open) {
        faqItems.forEach((other) => {
          if (other !== item && other.open) other.open = false;
        });
      }
    });
  });

  /* Scroll reveal — only mark elements we want animated */
  const revealSelectors = [
    '.hero__copy',
    '.hero__visual',
    '.section-head',
    '.service',
    '.why-card',
    '.process-step',
    '.review',
    '.faq-item',
    '.areas__copy',
    '.areas__map',
    '.contact__copy',
    '.quote-form',
  ];
  const revealEls = document.querySelectorAll(revealSelectors.join(','));
  revealEls.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${Math.min(i % 6, 5) * 60}ms`;
  });

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* Parallax — subtle scroll depth, disabled for reduced motion */
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!reduceMotion.matches) {
    // 1. Generic parallax for elements with data-plx
    const plxEls = document.querySelectorAll('[data-plx]');
    // 2. Specific hero parallax
    const hero = document.querySelector('.hero');
    
    if (plxEls.length > 0 || hero) {
      let ticking = false;

      const updateParallax = () => {
        const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
        
        // Hero logic
        if (hero) {
          const hRect = hero.getBoundingClientRect();
          if (hRect.top <= viewportHeight + 100 && hRect.bottom >= -100) {
            const hTotal = viewportHeight + hRect.height;
            const hRaw = (viewportHeight - hRect.top) / hTotal;
            const hProgress = Math.max(0, Math.min(1, hRaw));
            const hOffset = hProgress - 0.5;
            
            hero.style.setProperty('--hero-bg-y', `${hOffset * 156}px`);
            hero.style.setProperty('--hero-pipe-x', `${hOffset * -66}px`);
            hero.style.setProperty('--hero-pipe-y', `${hOffset * -126}px`);
            hero.style.setProperty('--hero-copy-y', `${hOffset * -60}px`);
            hero.style.setProperty('--hero-video-y', `${hOffset * 96}px`);
            hero.style.setProperty('--hero-stat-y', `${hOffset * -90}px`);
          }
        }
        
        // Generic logic
        plxEls.forEach(el => {
          const rect = el.getBoundingClientRect();
          if (rect.top <= viewportHeight + 100 && rect.bottom >= -100) {
            const total = viewportHeight + rect.height;
            const raw = (viewportHeight - rect.top) / total;
            const progress = Math.max(0, Math.min(1, raw));
            // offset goes from -0.5 (entering bottom) to +0.5 (leaving top)
            // Reverse so positive intensity = element moves UP faster than scroll
            const offset = (0.5 - progress);
            
            // Increase the base intensity multiplier so the parallax is much more perceptible
            const intensity = (parseFloat(el.getAttribute('data-plx')) || 20) * 3;
            el.style.setProperty('--py', `${offset * intensity}px`);
          }
        });
        
        ticking = false;
      };

      const requestParallax = () => {
        if (!ticking) {
          window.requestAnimationFrame(updateParallax);
          ticking = true;
        }
      };

      window.addEventListener('scroll', requestParallax, { passive: true });
      window.addEventListener('resize', requestParallax);
      updateParallax();
    }
  }


  /* Quote form — graceful client-side handling
   * In production this should POST to a server endpoint (Formspree, Netlify Forms,
   * a custom handler, etc). For now we validate, honeypot, and acknowledge.
   */
  const form = document.querySelector('.quote-form');
  if (form) {
    const status = form.querySelector('.form-status');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      status.className = 'form-status';
      status.textContent = '';

      // honeypot
      const hp = form.querySelector('input[name="website"]');
      if (hp && hp.value) return;

      const name = form.querySelector('#f-name');
      const phone = form.querySelector('#f-phone');

      if (!name.value.trim()) {
        status.textContent = 'Please tell us your name.';
        status.classList.add('is-err');
        name.focus();
        return;
      }
      if (!phone.value.trim() || phone.value.replace(/\D/g, '').length < 7) {
        status.textContent = 'We\'ll need a phone number to call you back.';
        status.classList.add('is-err');
        phone.focus();
        return;
      }

      // Simulated success — replace with real POST to backend.
      status.textContent = 'Thanks — we\'ve got it and will come back to you today.';
      status.classList.add('is-ok');
      form.reset();
    });
  }

  /* Header shadow on scroll */
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => {
      if (window.scrollY > 8) header.style.boxShadow = '0 1px 0 rgba(14,26,38,0.06), 0 10px 30px -20px rgba(14,26,38,0.25)';
      else header.style.boxShadow = '';
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
})();
