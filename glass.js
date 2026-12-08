// Liquid Glass: блик за курсором, преломление фона, упрощение на слабых устройствах,
// мягкий переход между страницами для браузеров без View Transitions.
(function () {
  const html = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lite = html.classList.contains('lite');

  // Преломление: backdrop-filter с SVG-фильтром понимает только Chromium
  if (!lite && navigator.userAgentData && navigator.userAgentData.brands.some((b) => b.brand === 'Chromium')) {
    document.body.insertAdjacentHTML('beforeend', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="lg-bend" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".008 .012" numOctaves="1" seed="7" result="n"/><feGaussianBlur in="n" stdDeviation="2" result="m"/><feDisplacementMap in="SourceGraphic" in2="m" scale="38" xChannelSelector="R" yChannelSelector="G"/></filter></svg>`);
    html.classList.add('lg-bend');
  }

  if (!reduce && matchMedia('(pointer: fine)').matches) {
    const SEL = '.glass,.lg,.plan,.card,.extras,.bonus,.table-box,.btn,.lang,.switch,.quiz,.opt,.ab-c,.done-grid>div,.results>div,.quote,.next';
    document.addEventListener('pointermove', (e) => {
      let el = e.target.closest && e.target.closest(SEL);
      for (let n = 0; el && n < 2; n++) { // и сам элемент, и стекло под ним
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', (e.clientX - r.left).toFixed(0) + 'px');
        el.style.setProperty('--my', (e.clientY - r.top).toFixed(0) + 'px');
        el = el.parentElement && el.parentElement.closest(SEL);
      }
    }, { passive: true });
  }

  // Переход на страницу проекта: в новых браузерах его рисует CSS (@view-transition), в остальных — затухание
  if (!reduce && !('onpagereveal' in window)) {
    html.classList.add('page-in');
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href]');
      if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === '_blank') return;
      const u = new URL(a.href, location.href);
      if (u.origin !== location.origin || (u.pathname === location.pathname && u.search === location.search)) return;
      e.preventDefault(); html.classList.add('page-out'); setTimeout(() => { location.href = a.href; }, 260);
    });
    addEventListener('pageshow', () => html.classList.remove('page-out'));
  }
  // вернулись «Назад» из кэша браузера — снять метку с карточки
  addEventListener('pageshow', () => setTimeout(() => document.querySelectorAll('.card .shot').forEach((s) => { s.style.viewTransitionName = ''; }), 800));
})();
