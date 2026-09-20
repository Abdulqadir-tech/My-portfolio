const themeToggle = document.getElementById('theme-toggle');
const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
const savedTheme = localStorage.getItem('theme');
const currentTheme = savedTheme || (prefersDarkScheme.matches ? 'dark' : 'light');

document.documentElement.setAttribute('data-theme', currentTheme);

if (themeToggle) {
  themeToggle.addEventListener('click', function () {
    const activeTheme = document.documentElement.getAttribute('data-theme');
    const nextTheme = activeTheme === 'dark' ? 'light' : 'dark';

    document.documentElement.setAttribute('data-theme', nextTheme);
    localStorage.setItem('theme', nextTheme);
  });
}

const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');

    const filter = button.getAttribute('data-filter');
    projectCards.forEach((card) => {
      const categories = card.getAttribute('data-category') || '';
      const matches = filter === 'all' || categories.includes(filter);
      card.classList.toggle('hidden', !matches);
    });
  });
});

// Mobile navigation logic
const navToggle = document.getElementById('nav-toggle');
const mainNav = document.getElementById('main-nav');
const navBackdrop = document.getElementById('nav-backdrop');

function openMenu() {
  if (!navToggle || !mainNav) return;
  navToggle.classList.add('is-active');
  mainNav.classList.add('is-open');
  if (navBackdrop) navBackdrop.classList.add('is-active');
  navToggle.setAttribute('aria-expanded', 'true');
  document.body.classList.add('menu-open');
}

function closeMenu() {
  if (!navToggle || !mainNav) return;
  navToggle.classList.remove('is-active');
  mainNav.classList.remove('is-open');
  if (navBackdrop) navBackdrop.classList.remove('is-active');
  navToggle.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('menu-open');
}

if (navToggle) {
  navToggle.addEventListener('click', function () {
    const isOpen = mainNav && mainNav.classList.contains('is-open');
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });
}

if (navBackdrop) {
  navBackdrop.addEventListener('click', closeMenu);
}

window.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') {
    closeMenu();
  }
});

window.addEventListener('resize', function () {
  if (window.innerWidth > 820) {
    closeMenu();
  }
});

document.querySelectorAll('.main-nav a, .brand').forEach((anchor) => {
  anchor.addEventListener('click', function (event) {
    const href = this.getAttribute('href');
    if (!href || !href.startsWith('#')) return;

    const target = document.querySelector(href);
    if (!target) return;

    event.preventDefault();
    closeMenu();

    const headerOffset = window.innerWidth <= 820 ? 74 : 90;
    const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

window.addEventListener('scroll', function () {
  const header = document.querySelector('.site-header');
  if (!header) return;

  if (window.scrollY > 20) {
    header.style.boxShadow = '0 8px 24px rgba(15, 23, 42, 0.1)';
  } else {
    header.style.boxShadow = 'none';
  }
});
