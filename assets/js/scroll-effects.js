(function () {
  const script = document.currentScript;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (script && !document.querySelector('link[data-scroll-effects-styles]')) {
    const styles = document.createElement('link');
    styles.rel = 'stylesheet';
    styles.href = new URL('../css/scroll-effects.css?v=21', script.src).href;
    styles.dataset.scrollEffectsStyles = '';
    document.head.appendChild(styles);
  }

  function initialiseEffects() {
    const revealSelector = [
      '.about-hero-copy',
      '.about-intro-grid > *',
      '.mission-card',
      '.principles-heading',
      '.principles-list article',
      '.about-cta .container',
      '.sector-intro-grid > *',
      '.sector-focus-card',
      '.sector-jobs-heading',
      '.sector-job',
      '.sector-cta .container',
      '#sectors .section-head',
      '#sectors .sector',
      '.page-hero .container',
      '.placeholder-card',
      '.footer-grid > div',
      '.copyright'
    ].join(',');

    const revealItems = Array.from(document.querySelectorAll(revealSelector))
      .filter(function (item) { return !item.classList.contains('reveal'); });

    revealItems.forEach(function (item, index) {
      item.classList.add('site-reveal');
      item.style.setProperty('--reveal-delay', (index % 4) * 55 + 'ms');
    });

    if (reducedMotion || !('IntersectionObserver' in window)) {
      revealItems.forEach(function (item) { item.classList.add('site-reveal-visible'); });
      return;
    }

    const revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        entry.target.classList.toggle('site-reveal-visible', entry.isIntersecting);
      });
    }, { threshold: .12, rootMargin: '0px 0px -30px 0px' });

    revealItems.forEach(function (item) { revealObserver.observe(item); });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialiseEffects);
  } else {
    initialiseEffects();
  }
})();
