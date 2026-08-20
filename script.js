/* Donato Barbearia – script.js */
(function () {
  'use strict';

  /* ── Ano no footer ── */
  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ── Header sticky ── */
  const header = document.getElementById('site-header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  /* ── Hamburger / menu mobile ── */
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', isOpen);
    mobileMenu.setAttribute('aria-hidden', !isOpen);
  });

  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      mobileMenu.setAttribute('aria-hidden', 'true');
    });
  });

  /* ── Smooth scroll ── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = header.offsetHeight + 8;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ── Scroll reveal ── */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (!entry.isIntersecting) return;
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => entry.target.classList.add('visible'), +delay);
        io.unobserve(entry.target);
      });
    }, { threshold: 0.1 });

    revealEls.forEach((el, i) => {
      el.dataset.delay = (i % 4) * 80; // stagger dentro do grupo visível
      io.observe(el);
    });
  } else {
    revealEls.forEach(el => el.classList.add('visible'));
  }

  /* ── Lightbox da galeria ── */
  const lightbox  = document.getElementById('lightbox');
  const lbContent = document.getElementById('lb-content');
  const lbClose   = document.getElementById('lb-close');

  const galItems = document.querySelectorAll('.gal-item');

  galItems.forEach(item => {
    const open = () => {
      lbContent.innerHTML = '';
      const imgSrc = item.dataset.img || null;
      if (imgSrc) {
        const img = document.createElement('img');
        img.src = imgSrc;
        img.alt = item.getAttribute('aria-label') || 'Galeria Donato Barbearia';
        img.style.cssText = 'max-width:90vw;max-height:82vh;object-fit:contain;border:1px solid rgba(201,162,39,.35);display:block;';
        lbContent.appendChild(img);
      } else {
        const div = document.createElement('div');
        div.style.cssText = 'width:560px;max-width:90vw;height:360px;display:flex;align-items:center;justify-content:center;color:#C9A227;font-family:Inter,sans-serif;font-size:13px;letter-spacing:2px;background:#111;border:1px solid rgba(201,162,39,.3);';
        div.textContent = 'Imagem em breve';
        lbContent.appendChild(div);
      }
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    };

    item.addEventListener('click', open);
    item.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') open(); });
  });

  const closeLightbox = () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lbContent.innerHTML = '';
  };

  lbClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

  /* ── Active nav link on scroll ── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-links a');

  const activateNavLink = () => {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - header.offsetHeight - 40) {
        current = sec.id;
      }
    });
    navLinks.forEach(a => {
      const href = a.getAttribute('href').replace('#', '');
      a.style.color = href === current ? 'var(--gold-light)' : '';
    });
  };

  window.addEventListener('scroll', activateNavLink, { passive: true });

})();
