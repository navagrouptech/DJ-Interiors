(function initIntro() {
  const overlay = document.getElementById('intro-overlay');
  if (!overlay) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const alreadyPlayed = (() => {
    try {
      return sessionStorage.getItem('dj_intro_played') === '1';
    } catch {
      return false;
    }
  })();

  if (prefersReduced || alreadyPlayed || document.documentElement.classList.contains('intro-skipped')) {
    overlay.hidden = true;
    document.body.classList.remove('intro-active');
    return;
  }

  document.body.classList.add('intro-active');

  const HOLD_COMPLETE_MS = 4600; // Scenes 1-5 (~3.56s) + ~1s hold with Scene 6 sweep
  const FADE_DURATION_MS = 720;

  window.setTimeout(() => {
    try {
      sessionStorage.setItem('dj_intro_played', '1');
    } catch {
      // Ignore storage restrictions in private browsing
    }
    overlay.classList.add('is-hidden');
    document.body.classList.remove('intro-active');

    window.setTimeout(() => {
      overlay.hidden = true;
    }, FADE_DURATION_MS);
  }, HOLD_COMPLETE_MS);
})();

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');

menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

document.getElementById('year').textContent = new Date().getFullYear();
