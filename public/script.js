(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#primary-nav');
  const year = document.querySelector('#current-year');

  if (year) year.textContent = String(new Date().getFullYear());

  if (menuButton && nav) {
    const closeMenu = () => {
      menuButton.setAttribute('aria-expanded', 'false');
      nav.classList.remove('is-open');
    };

    menuButton.addEventListener('click', () => {
      const open = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
    });

    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 860) closeMenu();
    });
  }

  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!reduceMotion && 'IntersectionObserver' in window) {
    const revealTargets = document.querySelectorAll(
      '.section-heading, .intro-content, .purpose-card, .program-card, .story-art, .story-copy, .gallery-item, .contact-card'
    );

    if (revealTargets.length) {
      const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.14, rootMargin: '0px 0px -32px 0px' });

      revealTargets.forEach((element) => {
        element.classList.add('motion-reveal');
        revealObserver.observe(element);
      });
    }
  }

  const heroWrap = document.querySelector('.hero-art-wrap');
  const heroArt = document.querySelector('.hero-art');
  const finePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;

  if (!reduceMotion && finePointer && heroWrap && heroArt) {
    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;

    heroWrap.addEventListener('pointermove', (event) => {
      const rect = heroWrap.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerX = ((event.clientX - rect.left) / rect.width - 0.5) * 14;
      pointerY = ((event.clientY - rect.top) / rect.height - 0.5) * 10;
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        heroArt.style.setProperty('--parallax-x', `${pointerX.toFixed(1)}px`);
        heroArt.style.setProperty('--parallax-y', `${pointerY.toFixed(1)}px`);
        frame = 0;
      });
    }, { passive: true });

    heroWrap.addEventListener('pointerleave', () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      heroArt.style.setProperty('--parallax-x', '0px');
      heroArt.style.setProperty('--parallax-y', '0px');
    }, { passive: true });
  }
})();
