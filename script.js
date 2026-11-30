(function initIntro() {
  const overlay = document.getElementById('intro-overlay');
  if (!overlay) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced || document.documentElement.classList.contains('intro-skipped')) {
    overlay.hidden = true;
    document.body.classList.remove('intro-active');
    return;
  }

  document.body.classList.add('intro-active');

  const HOLD_COMPLETE_MS = 4600; // Scenes 1-5 (~3.56s) + ~1s hold with Scene 6 sweep
  const FADE_DURATION_MS = 720;

  window.setTimeout(() => {
    overlay.classList.add('is-hidden');
    document.body.classList.remove('intro-active');

    window.setTimeout(() => {
      overlay.hidden = true;
    }, FADE_DURATION_MS);
  }, HOLD_COMPLETE_MS);
})();

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');

function closeMobileNav() {
  if (nav && nav.classList.contains('open')) {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  }
}

menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', closeMobileNav);
});

window.addEventListener('scroll', closeMobileNav, { passive: true });

document.getElementById('year').textContent = new Date().getFullYear();

// Responsive hero video (mobile-hero-video.mp4 <= 760px, win-hero-video.mp4 > 760px)
(function initHeroVideo() {
  const video = document.getElementById('hero-video');
  if (!video) return;

  const mq = window.matchMedia('(max-width: 760px)');
  const applySource = () => {
    const targetSrc = mq.matches ? 'assets/mobile-hero-video.mp4' : 'assets/win-hero-video.mp4';
    if (video.getAttribute('src') !== targetSrc) {
      video.setAttribute('src', targetSrc);
      video.load();
      video.play().catch(() => {});
    }
  };

  applySource();
  if (mq.addEventListener) {
    mq.addEventListener('change', applySource);
  }
})();

// Transparent header over hero -> solid sage header on scroll
(function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const updateHeader = () => {
    const scrolled = window.scrollY > 40;
    header.classList.toggle('scrolled', scrolled);
    document.body.classList.toggle('has-scrolled', scrolled);
  };

  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
})();

// Smooth bidirectional directional scroll reveal animations (scroll down & scroll up)
(function initScrollReveals() {
  const items = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-down, .reveal-scale');
  if (!items.length) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced || !('IntersectionObserver' in window)) {
    items.forEach(el => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        } else {
          entry.target.classList.remove('is-visible');
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  items.forEach(el => observer.observe(el));
})();

// Contact inquiry form (Name, Phone/Email, Subject, Message) -> WhatsApp handoff + confirmation
(function initContactForm() {
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if (!form || !status) return;

  // Pre-select subject when arriving from service.html "Book a Service"
  try {
    const params = new URLSearchParams(window.location.search);
    const preSubject = params.get('subject');
    if (preSubject && form.elements.subject) {
      const match = Array.from(form.elements.subject.options).find(opt => opt.value === preSubject);
      if (match) form.elements.subject.value = preSubject;
    }
  } catch {
    // Ignore URLSearchParams issues
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = form.elements.name.value.trim();
    const contact = form.elements.contact.value.trim();
    const subject = form.elements.subject.value.trim();
    const message = form.elements.message.value.trim();

    if (!name || !contact || !subject || !message) {
      status.textContent = 'Please complete all fields before sending your inquiry.';
      return;
    }

    const text = `Hello DJ Interiors,%0A*Name:* ${encodeURIComponent(name)}%0A*Contact:* ${encodeURIComponent(contact)}%0A*Subject:* ${encodeURIComponent(subject)}%0A*Message:* ${encodeURIComponent(message)}`;
    status.textContent = 'Thank you! Opening WhatsApp to send your inquiry directly to our team.';
    window.open(`https://wa.me/919505665222?text=${text}`, '_blank', 'noopener');
    form.reset();
  });
})();
