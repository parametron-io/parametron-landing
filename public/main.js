const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.topbar nav');
const themeButton = document.querySelector('.theme-button');
const themeColorMeta = document.querySelector('meta[name="theme-color"]');

const syncThemeButton = () => {
  const isDark = document.documentElement.dataset.theme !== 'light';
  themeButton?.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
  themeColorMeta?.setAttribute('content', isDark ? '#07100d' : '#f3f3ed');
};

syncThemeButton();

themeButton?.addEventListener('click', () => {
  const nextTheme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  document.documentElement.dataset.theme = nextTheme;
  try {
    localStorage.setItem('parametron-theme', nextTheme);
  } catch (e) {
    // Ignore storage access errors in restricted browser contexts.
  }
  syncThemeButton();
});

menuButton?.addEventListener('click', () => {
  const isOpen = nav?.classList.toggle('open') ?? false;
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });
});

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealElements = document.querySelectorAll('.reveal');

if (prefersReducedMotion || !('IntersectionObserver' in window)) {
  revealElements.forEach((element) => element.classList.add('visible'));
} else {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  revealElements.forEach((element) => observer.observe(element));
}
