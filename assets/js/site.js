(() => {
  'use strict';

  const {t} = window.SpicI18n;
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.site-nav');
  const closeMenu = () => {
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', t('menuOpen'));
    navigation?.classList.remove('is-open');
    document.body.classList.remove('menu-open');
  };

  menuButton?.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? t('menuClose') : t('menuOpen'));
    navigation?.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
  });

  navigation?.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu();
  });
  document.addEventListener('click', event => {
    if (navigation?.classList.contains('is-open') && !event.target.closest('.site-header')) closeMenu();
  });
  window.matchMedia('(min-width: 1161px)').addEventListener('change', e => {
    if (e.matches) closeMenu();
  });

  // Preserve calculator query parameters when switching language.
  for (const a of document.querySelectorAll('[data-language]')) {
    a.addEventListener('click', () => {
      if (!location.search) return;
      const target = new URL(a.href, location.href);
      const current = new URLSearchParams(location.search);
      for (const [key, value] of current) {
        if (!target.searchParams.has(key)) target.searchParams.set(key, value);
      }
      a.href = target.href;
    });
  }

  document.querySelectorAll('.copyright-year').forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  // Original prototype references hosted pictures. The local SVG keeps the layout
  // legible even if a third-party image URL is unavailable.
  document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', () => {
      if (!img.src.includes('/assets/img/')) {
        img.src = (document.documentElement.lang === 'uk' ? 'assets/' : '../assets/') + 'img/photo-fallback.svg';
        img.classList.add('image-fallback');
      }
    });
    if (img.complete && img.naturalWidth === 0) {
      img.dispatchEvent(new Event('error'));
    }
  });
  // Progressive enhancement: content stays visible if JavaScript or IntersectionObserver fails.
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const main = document.querySelector('main');
    if (main) {
      const items = [...main.querySelectorAll('[data-animate]')];
      for (const card of main.querySelectorAll('.review-card, .grid > div, .grid > article')) {
        if (card.classList.contains('hidden')) continue;
        const cardLike = card.classList.contains('review-card') ||
          (card.querySelector('h3') && card.className.includes('rounded-')) ||
          (card.className.includes('rounded-xl') && card.className.includes('shadow-'));
        if (!cardLike || card.querySelectorAll('h1,h2').length) continue;
        if (!card.dataset.animate) card.dataset.animate = 'card';
        items.push(card);
      }
      const observed = [...new Set(items)];
      const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }, {threshold: 0.08, rootMargin: '0px 0px -22px 0px'});
      observed.forEach((el, index) => {
        el.classList.add('motion-pending');
        el.style.setProperty('--reveal-delay', `${Math.min(index % 3, 2) * 75}ms`);
        observer.observe(el);
      });
      const hero = main.querySelector('[class~="lg:col-span-5"].relative');
      if (hero && document.documentElement.dataset.page === 'index') hero.classList.add('hero-photo-motion');
    }
  }
})();
