/* MAIN JS - Aluko Realty */
document.addEventListener('DOMContentLoaded', () => {

  // Preloader
  try {
    const preloader = document.getElementById('preloader');
    if (preloader) {
      setTimeout(() => {
        preloader.classList.add('hidden');
        setTimeout(() => { preloader.style.display = 'none'; }, 800);
      }, 2000);
    }
  } catch (e) {
    console.warn('Preloader error:', e);
  }

  // Navbar scroll
  const nav = document.getElementById('mainNav');
  function updateNav() {
    if (!nav) return;
    if (window.scrollY > 80) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  }
  window.addEventListener('scroll', debounce(updateNav, 10), { passive: true });
  updateNav();

  // Scroll progress
  const progressBar = document.querySelector('.scroll-progress-bar');
  function updateProgress() {
    if (!progressBar) return;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const p = h > 0 ? (window.scrollY / h) * 100 : 0;
    progressBar.style.height = p + '%';
  }
  window.addEventListener('scroll', debounce(updateProgress, 10), { passive: true });

  // Fade-in
  try {
    const fadeEls = document.querySelectorAll('.fade-in-up');
    if (fadeEls.length && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
      }, { threshold: 0.1 });
      fadeEls.forEach(el => observer.observe(el));
    }
  } catch (e) {
    console.warn('Fade observer error:', e);
  }

  // Counters
  try {
    const counters = document.querySelectorAll('[data-count]');
    if (counters.length && 'IntersectionObserver' in window) {
      const countObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseInt(el.getAttribute('data-count'), 10) || 0;
          const isPercent = el.closest('.stat-glass')?.querySelector('.stat-label')?.textContent.includes('%');
          const suffix = isPercent ? '%' : '+';
          let current = 0;
          const steps = 60;
          const inc = target / steps;
          const timer = setInterval(() => {
            current += inc;
            if (current >= target) {
              current = target;
              clearInterval(timer);
            }
            el.textContent = Math.floor(current) + suffix;
          }, 30);
          countObserver.unobserve(el);
        });
      }, { threshold: 0.5 });
      counters.forEach(c => countObserver.observe(c));
    }
  } catch (e) {
    console.warn('Counter error:', e);
  }

  // Tilt (desktop only)
  const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  if (!isTouch) {
    document.querySelectorAll('[data-tilt]').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const cx = rect.width / 2;
        const cy = rect.height / 2;
        const rx = ((y - cy) / cy) * -4;
        const ry = ((x - cx) / cx) * 4;
        card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.02,1.02,1.02)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale3d(1,1,1)';
      });
    });
  }

  // Property search form validation
  const searchForm = document.getElementById('propertySearchForm');
  if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const location = document.getElementById('location');
      const type = document.getElementById('propertyType');
      const budget = document.getElementById('budget');
      const locField = document.getElementById('locationField');
      const typeField = document.getElementById('typeField');
      const budgetField = document.getElementById('budgetField');
      const locErr = document.getElementById('locationError');
      const typeErr = document.getElementById('typeError');
      const budgetErr = document.getElementById('budgetError');

      // Reset
      [locField, typeField, budgetField].forEach(f => f && f.classList.remove('error'));
      [locErr, typeErr, budgetErr].forEach(el => { if (el) el.textContent = ''; });

      if (!location.value.trim()) {
        locField?.classList.add('error');
        if (locErr) locErr.textContent = 'Please enter a location';
        valid = false;
      }
      if (!type.value.trim()) {
        typeField?.classList.add('error');
        if (typeErr) typeErr.textContent = 'Please enter a property type';
        valid = false;
      }
      if (!budget.value.trim()) {
        budgetField?.classList.add('error');
        if (budgetErr) budgetErr.textContent = 'Please enter a budget';
        valid = false;
      }

      if (valid) {
        // Demo success feedback
        const btn = searchForm.querySelector('.btn-search');
        const orig = btn.textContent;
        btn.textContent = 'Searching...';
        btn.disabled = true;
        setTimeout(() => {
          btn.textContent = 'Results Ready';
          setTimeout(() => {
            btn.textContent = orig;
            btn.disabled = false;
          }, 1500);
        }, 800);
      }
    });
  }

  // Newsletter validation
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('newsletterEmail');
      const errEl = document.getElementById('newsletterError');
      const email = emailInput?.value.trim() || '';
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (errEl) errEl.textContent = '';

      if (!email) {
        if (errEl) errEl.textContent = 'Email is required';
        return;
      }
      if (!re.test(email)) {
        if (errEl) errEl.textContent = 'Please enter a valid email';
        return;
      }

      // Success
      if (errEl) {
        errEl.style.color = '#6b8e7b';
        errEl.textContent = 'Subscribed!';
      }
      emailInput.value = '';
      setTimeout(() => {
        if (errEl) {
          errEl.textContent = '';
          errEl.style.color = '#e74c3c';
        }
      }, 2500);
    });
  }

  // Contact form (if present)
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('.btn-submit');
      if (!btn) return;
      const orig = btn.textContent;
      btn.textContent = 'Message Sent!';
      btn.style.background = 'var(--champagne)';
      setTimeout(() => {
        btn.textContent = orig;
        btn.style.background = '';
        contactForm.reset();
      }, 2500);
    });
  }

  // Smooth anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Debounce helper
  function debounce(fn, wait) {
    let t;
    return function (...args) {
      clearTimeout(t);
      t = setTimeout(() => fn.apply(this, args), wait);
    };
  }
});
// Newsletter form – prevent page reload + show "Subscribed"
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();           // ← this stops the page from navigating
    e.stopPropagation();

    const emailInput = document.getElementById('newsletterEmail');
    const errEl = document.getElementById('newsletterError');
    const email = (emailInput?.value || '').trim();
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // reset
    if (errEl) {
      errEl.textContent = '';
      errEl.style.color = '#e74c3c';
    }

    if (!email) {
      if (errEl) errEl.textContent = 'Email is required';
      return;
    }
    if (!re.test(email)) {
      if (errEl) errEl.textContent = 'Please enter a valid email';
      return;
    }

    // Success highlight
    if (errEl) {
      errEl.style.color = '#6b8e7b';
      errEl.style.fontWeight = '600';
      errEl.textContent = '✓ Subscribed!';
    }

    emailInput.value = '';

    // clear message after 3 seconds
    setTimeout(() => {
      if (errEl) {
        errEl.textContent = '';
        errEl.style.color = '#e74c3c';
        errEl.style.fontWeight = '';
      }
    }, 3000);
  });
}