/* ============================================================
   ATELIER STILOSOPHIE COUTURE — Main JavaScript
   ============================================================ */

/* ── Navigation ─────────────────────────────────────────────── */
const nav = document.querySelector('.nav');
const navToggle = document.querySelector('.nav__toggle');
const navMobile = document.querySelector('.nav__mobile');

// Scroll-based nav styling
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    nav?.classList.add('scrolled');
  } else {
    nav?.classList.remove('scrolled');
  }
}, { passive: true });

// Mobile menu toggle
navToggle?.addEventListener('click', () => {
  navToggle.classList.toggle('open');
  navMobile?.classList.toggle('open');
  document.body.style.overflow = navMobile?.classList.contains('open') ? 'hidden' : '';
});

// Close mobile menu on link click
document.querySelectorAll('.nav__mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    navToggle?.classList.remove('open');
    navMobile?.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* ── Hero Background Animation ──────────────────────────────── */
const heroBg = document.querySelector('.hero__bg');
if (heroBg) {
  setTimeout(() => heroBg.classList.add('loaded'), 100);
}

/* ── Intersection Observer — Fade Animations ─────────────────── */
const animatedEls = document.querySelectorAll('.fade-up, .fade-in');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

animatedEls.forEach(el => observer.observe(el));

/* Stagger children with data-delay */
document.querySelectorAll('[data-stagger]').forEach(parent => {
  const children = parent.querySelectorAll('.fade-up, .fade-in');
  children.forEach((child, i) => {
    child.style.transitionDelay = `${i * 0.12}s`;
  });
});

/* ── Testimonials Slider ─────────────────────────────────────── */
const testimonialTrack = document.querySelector('.testimonials__track');
const prevBtn = document.querySelector('.testimonials__btn--prev');
const nextBtn = document.querySelector('.testimonials__btn--next');

if (testimonialTrack) {
  let currentIndex = 0;
  const cards = testimonialTrack.querySelectorAll('.testimonial-card');
  const total = cards.length;
  const visible = window.innerWidth > 900 ? 3 : window.innerWidth > 600 ? 2 : 1;
  const maxIndex = Math.max(0, total - visible);

  function slideTestimonials(dir) {
    currentIndex = Math.max(0, Math.min(maxIndex, currentIndex + dir));
    const cardWidth = cards[0].offsetWidth + 32; // gap
    testimonialTrack.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
  }

  prevBtn?.addEventListener('click', () => slideTestimonials(-1));
  nextBtn?.addEventListener('click', () => slideTestimonials(1));

  // Auto-play
  let autoplay = setInterval(() => {
    if (currentIndex < maxIndex) {
      slideTestimonials(1);
    } else {
      currentIndex = -1;
      slideTestimonials(1);
    }
  }, 5000);

  testimonialTrack.addEventListener('mouseenter', () => clearInterval(autoplay));
  testimonialTrack.addEventListener('mouseleave', () => {
    autoplay = setInterval(() => {
      if (currentIndex < maxIndex) {
        slideTestimonials(1);
      } else {
        currentIndex = -1;
        slideTestimonials(1);
      }
    }, 5000);
  });
}

/* ── Gallery Slider (Collection Details) ────────────────────── */
const galleryMain = document.querySelector('.detail-hero__gallery-main img');
const thumbs = document.querySelectorAll('.gallery-thumb');

thumbs.forEach((thumb, i) => {
  thumb.addEventListener('click', () => {
    thumbs.forEach(t => t.classList.remove('active'));
    thumb.classList.add('active');
    if (galleryMain) {
      const newSrc = thumb.querySelector('img').src;
      galleryMain.style.opacity = '0';
      setTimeout(() => {
        galleryMain.src = newSrc;
        galleryMain.style.opacity = '1';
      }, 300);
    }
  });
});

/* ── Smooth Scroll for anchor links ─────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ── Active nav link based on current page ───────────────────── */
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav__link').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    link.classList.add('active');
  }
});

/* ── Form Validation & Submission ───────────────────────────── */
const contactForm = document.querySelector('.contact-form');
contactForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = contactForm.querySelector('[type="submit"]');
  btn.textContent = 'Sending...';
  btn.disabled = true;

  setTimeout(() => {
    btn.textContent = 'Message Sent ✓';
    btn.style.background = 'var(--gold-dark)';
    btn.style.borderColor = 'var(--gold-dark)';
    btn.style.color = 'var(--ivory)';
    contactForm.reset();

    setTimeout(() => {
      btn.textContent = 'Send Message';
      btn.disabled = false;
      btn.style.background = '';
      btn.style.borderColor = '';
      btn.style.color = '';
    }, 4000);
  }, 1800);
});

/* ── Newsletter Form ─────────────────────────────────────────── */
const newsletterForms = document.querySelectorAll('.newsletter-form, .footer__newsletter-form');
newsletterForms.forEach(form => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button');
    const input = form.querySelector('input');
    const originalText = btn.textContent;
    btn.textContent = '✓';
    input.value = '';
    setTimeout(() => { btn.textContent = originalText; }, 3000);
  });
});

/* ── Image lazy loading with fade ───────────────────────────── */
const images = document.querySelectorAll('img[data-src]');
const imgObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;
      img.src = img.dataset.src;
      img.removeAttribute('data-src');
      imgObserver.unobserve(img);
    }
  });
}, { rootMargin: '200px' });

images.forEach(img => imgObserver.observe(img));

/* ── Cursor effect (desktop only) ───────────────────────────── */
if (window.innerWidth > 1024) {
  const cursor = document.createElement('div');
  cursor.style.cssText = `
    position: fixed; width: 10px; height: 10px; border-radius: 50%;
    background: var(--gold-dark); pointer-events: none; z-index: 9999;
    transform: translate(-50%, -50%); transition: transform 0.15s ease, opacity 0.3s ease;
    mix-blend-mode: multiply; opacity: 0;
  `;
  document.body.appendChild(cursor);

  const cursorRing = document.createElement('div');
  cursorRing.style.cssText = `
    position: fixed; width: 36px; height: 36px; border-radius: 50%;
    border: 1px solid var(--gold-dark); pointer-events: none; z-index: 9999;
    transform: translate(-50%, -50%); transition: transform 0.35s ease, width 0.3s ease, height 0.3s ease, opacity 0.3s ease;
    opacity: 0;
  `;
  document.body.appendChild(cursorRing);

  let mouseX = 0, mouseY = 0;
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX; mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
    cursor.style.opacity = '1';
    cursorRing.style.opacity = '1';
  });

  // Delayed ring
  function animateRing() {
    cursorRing.style.left = mouseX + 'px';
    cursorRing.style.top = mouseY + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Expand ring on hoverable elements
  document.querySelectorAll('a, button, .collection-card, .collection-item, .instagram__item').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursorRing.style.width = '60px';
      cursorRing.style.height = '60px';
      cursor.style.transform = 'translate(-50%, -50%) scale(0.5)';
    });
    el.addEventListener('mouseleave', () => {
      cursorRing.style.width = '36px';
      cursorRing.style.height = '36px';
      cursor.style.transform = 'translate(-50%, -50%) scale(1)';
    });
  });
}
