(function () {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const loader = document.querySelector('.site-loader');

  if (!window.gsap || reduceMotion) {
    if (loader) {
      loader.style.display = 'none';
    }
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  gsap.set('[data-animate="fade-up"]', { autoAlpha: 0, y: 34 });
  gsap.set('[data-animate="scale-in"]', { autoAlpha: 0, y: 26, scale: 0.96 });
  gsap.set('[data-animate="card"]', { autoAlpha: 0, y: 40, rotateX: 6 });
  gsap.set('[data-animate="timeline"]', { autoAlpha: 0, x: 42 });
  gsap.set('.hero-shot-main', { y: 32, rotate: -5, scale: 0.98 });
  gsap.set('.hero-shot-alt', { y: 80, rotate: 6, scale: 0.92 });

  const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
  intro
    .to('.loader-brand', { autoAlpha: 1, y: 0, duration: 0.45 })
    .to('.loader-panel', { scaleY: 0, transformOrigin: 'top', duration: 0.82, ease: 'power4.inOut' }, '+=0.12')
    .to(loader, { autoAlpha: 0, duration: 0.25, onComplete: () => loader && (loader.style.display = 'none') }, '-=0.08')
    .from('.site-header', { autoAlpha: 0, y: -22, duration: 0.55 }, '-=0.2')
    .from('#hero-title span', { autoAlpha: 0, yPercent: 110, stagger: 0.1, duration: 0.8 }, '-=0.32')
    .to('[data-hero] [data-animate="fade-up"]', { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.65 }, '-=0.5')
    .to('.mobile-hero-preview', { autoAlpha: 1, y: 0, scale: 1, duration: 0.7 }, '-=0.5')
    .to('.hero-shot-main', { autoAlpha: 1, y: 0, rotate: -3, scale: 1, duration: 0.9 }, '-=0.75')
    .to('.hero-shot-alt', { autoAlpha: 0.85, y: 0, rotate: 4, scale: 1, duration: 0.9 }, '-=0.82');

  gsap.utils.toArray('[data-animate="fade-up"]').forEach((el) => {
    if (el.closest('[data-hero]')) return;
    gsap.to(el, {
      autoAlpha: 1,
      y: 0,
      duration: 0.72,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 82%' },
    });
  });

  gsap.utils.toArray('[data-animate="scale-in"]').forEach((el) => {
    if (el.classList.contains('mobile-hero-preview')) return;
    gsap.to(el, {
      autoAlpha: 1,
      y: 0,
      scale: 1,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 78%' },
    });
  });

  gsap.utils.toArray('[data-animate="card"]').forEach((el, index) => {
    gsap.to(el, {
      autoAlpha: 1,
      y: 0,
      rotateX: 0,
      duration: 0.72,
      delay: (index % 4) * 0.06,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 84%' },
    });
  });

  gsap.utils.toArray('[data-animate="timeline"]').forEach((el, index) => {
    gsap.to(el, {
      autoAlpha: 1,
      x: 0,
      duration: 0.68,
      delay: index * 0.08,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 86%' },
    });
  });

  gsap.to('.ambient-lines span', {
    xPercent: -18,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    },
  });

  gsap.to('.hero-shot-main', {
    y: -90,
    rotate: -1,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    },
  });

  gsap.to('.hero-shot-alt', {
    y: -150,
    rotate: 1,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    },
  });

  const screensRow = document.querySelector('[data-screens-row]');
  if (screensRow && window.innerWidth >= 900) {
    const distance = () => Math.min(280, Math.max(0, screensRow.scrollWidth - screensRow.clientWidth + 120));
    gsap.to(screensRow, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: {
        trigger: '.screens-stage',
        start: 'top 76%',
        end: 'bottom 24%',
        scrub: 0.9,
        invalidateOnRefresh: true,
      },
    });
  }

  document.querySelectorAll('.feature-card, .screen-card, .trust-links a, .store-button').forEach((el) => {
    el.addEventListener('pointermove', (event) => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${event.clientX - rect.left}px`);
      el.style.setProperty('--my', `${event.clientY - rect.top}px`);
    });
  });
})();
