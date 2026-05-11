(function () {
  'use strict';

  const SITE_PASSWORD = "mydemo";

  /* -------- Password gate -------- */
  const gate = document.getElementById('gate');
  const gateForm = document.getElementById('gateForm');
  const gateInput = document.getElementById('gatePassword');

  function unlock() {
    document.body.classList.remove('gated');
    if (gate) {
      gate.classList.remove('is-visible');
      gate.setAttribute('aria-hidden', 'true');
    }
  }

  function lockAndShow() {
    document.body.classList.add('gated');
    if (gate) {
      gate.classList.add('is-visible');
      gate.setAttribute('aria-hidden', 'false');
      setTimeout(() => gateInput && gateInput.focus(), 80);
    }
  }

  if (sessionStorage.getItem('fn-unlocked') === '1') {
    unlock();
  } else {
    lockAndShow();
  }

  if (gateForm) {
    gateForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const value = (gateInput.value || '').trim();
      if (value === SITE_PASSWORD) {
        sessionStorage.setItem('fn-unlocked', '1');
        unlock();
      } else {
        gateInput.classList.remove('shake');
        // force reflow so animation restarts
        void gateInput.offsetWidth;
        gateInput.classList.add('shake');
        gateInput.value = '';
      }
    });
  }

  /* -------- Footer year -------- */
  const yearEl = document.getElementById('footerYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* -------- Header scroll state -------- */
  const header = document.getElementById('siteHeader');
  function onScroll() {
    if (!header) return;
    if (window.scrollY > 4) header.classList.add('is-scrolled');
    else header.classList.remove('is-scrolled');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* -------- Mobile nav toggle -------- */
  const navToggle = document.getElementById('navToggle');
  const mobileNav = document.getElementById('primary-nav-mobile');
  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', function () {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      if (!expanded) {
        mobileNav.hidden = false;
        requestAnimationFrame(() => mobileNav.classList.add('is-open'));
      } else {
        mobileNav.classList.remove('is-open');
        mobileNav.hidden = true;
      }
    });
    mobileNav.addEventListener('click', function (e) {
      const target = e.target;
      if (target && target.tagName === 'A') {
        navToggle.setAttribute('aria-expanded', 'false');
        mobileNav.classList.remove('is-open');
        mobileNav.hidden = true;
      }
    });
  }

  /* -------- Logo swap if image exists -------- */
  const logoImg = document.getElementById('brandLogo');
  const brand = document.querySelector('.brand');
  function markLogoReady() {
    if (logoImg && logoImg.naturalWidth > 0 && brand) {
      brand.classList.add('brand--has-logo');
    }
  }
  if (logoImg) {
    if (logoImg.complete) {
      markLogoReady();
    } else {
      logoImg.addEventListener('load', markLogoReady);
    }
  }

  /* -------- Scroll reveal -------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  /* -------- Smooth scroll for in-page anchors (offset for sticky header) -------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      const href = link.getAttribute('href');
      if (!href || href === '#' || href.length < 2) return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const headerH = header ? header.offsetHeight : 0;
      const top = target.getBoundingClientRect().top + window.pageYOffset - headerH - 8;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

})();
