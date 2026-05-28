/**
 * PORTFOLIO — SHARED JAVASCRIPT
 * Handles: Theme, Navbar, Animations, Ripple, Scroll
 */

'use strict';

// ── Theme ──────────────────────────────────────────────
const initTheme = () => {
  const saved = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  updateThemeIcon(saved);
};

const toggleTheme = () => {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  updateThemeIcon(next);
};

const updateThemeIcon = (theme) => {
  document.querySelectorAll('.theme-toggle').forEach(btn => {
    btn.innerHTML = theme === 'dark' ? '☀️' : '🌙';
    btn.title = `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`;
  });
};

// ── Navbar ─────────────────────────────────────────────
const initNavbar = () => {
  const navbar = document.querySelector('.navbar');
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');

  // Scroll shadow
  window.addEventListener('scroll', () => {
    navbar?.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });

  // Hamburger
  hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileNav?.classList.toggle('open');
    document.body.style.overflow = hamburger.classList.contains('open') ? 'hidden' : '';
  });

  // Close mobile nav on link click
  document.querySelectorAll('.mobile-nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger?.classList.remove('open');
      mobileNav?.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Mark active page
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === currentPage || (currentPage === 'index.html' && href === 'index.html') ||
        (currentPage === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
};

// ── Scroll Reveal ──────────────────────────────────────
const initScrollReveal = () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal').forEach((el, i) => {
    // Stagger siblings that share a parent with stagger-delay
    if (el.parentElement?.classList.contains('stagger-delay')) {
      const siblings = [...el.parentElement.children];
      el.style.setProperty('--i', siblings.indexOf(el));
    }
    observer.observe(el);
  });
};

// ── Ripple Effect ──────────────────────────────────────
const initRipple = () => {
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      const rect = this.getBoundingClientRect();
      ripple.style.left = (e.clientX - rect.left) + 'px';
      ripple.style.top  = (e.clientY - rect.top)  + 'px';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
    });
  });
};

// ── Page transition ─────────────────────────────────────
const initPageTransition = () => {
  // In-transition element already in HTML
  // Handle link clicks for out-transition
  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto') || href.startsWith('tel')) return;

    link.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey) return;
      e.preventDefault();
      const overlay = document.createElement('div');
      overlay.style.cssText = `
        position:fixed;inset:0;z-index:9999;
        background:var(--bg-primary);
        transform:scaleY(0);transform-origin:bottom;
        transition:transform 0.4s cubic-bezier(0.77,0,0.18,1);
      `;
      document.body.appendChild(overlay);
      requestAnimationFrame(() => {
        overlay.style.transform = 'scaleY(1)';
      });
      setTimeout(() => { location.href = href; }, 420);
    });
  });
};

// ── Init All ───────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Page in-animation
  const pt = document.createElement('div');
  pt.classList.add('page-transition');
  document.body.prepend(pt);
  setTimeout(() => pt.remove(), 600);

  initTheme();
  initNavbar();
  initScrollReveal();
  initRipple();
  initPageTransition();

  // Theme toggle buttons
  document.querySelectorAll('.theme-toggle').forEach(btn => {
    btn.addEventListener('click', toggleTheme);
  });
});