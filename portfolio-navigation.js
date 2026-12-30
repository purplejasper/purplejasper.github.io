(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const navigationLinks = 'header nav a[href^="#"], .case-nav a[href^="#"], footer a[href^="#"]';
  let frame = 0;

  const stop = () => {
    window.cancelAnimationFrame(frame);
    frame = 0;
  };

  for (const event of ['pointerdown', 'wheel', 'touchstart', 'keydown', 'popstate']) {
    window.addEventListener(event, stop, { passive: true });
  }
  reducedMotion.addEventListener('change', stop);

  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
        event.shiftKey || event.altKey || reducedMotion.matches) return;
    const link = event.target.closest(navigationLinks);
    if (!link || link.hash.length < 2) return;
    const target = document.getElementById(link.hash.slice(1));
    if (!target) return;

    event.preventDefault();
    stop();
    if (window.location.hash !== link.hash) window.history.pushState(null, '', link.hash);

    const start = window.scrollY;
    const margin = parseFloat(window.getComputedStyle(target).scrollMarginTop) || 0;
    const startTime = performance.now();

    const animate = (time) => {
      const elapsed = Math.min(1, (time - startTime) / 300);
      const destination = Math.max(0, window.scrollY + target.getBoundingClientRect().top - margin);
      window.scrollTo(0, start + (destination - start) * (1 - (1 - elapsed) ** 3));

      if (elapsed < 1) {
        frame = window.requestAnimationFrame(animate);
      } else {
        frame = 0;
        if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
    };
    frame = window.requestAnimationFrame(animate);
  });
})();
