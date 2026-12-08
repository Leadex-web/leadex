// Плавный скролл (Lenis) и анимации прокрутки (GSAP + ScrollTrigger):
// текст-манифест загорается по словам, работы едут вбок, шаги прорисовываются линией.
// Библиотеки грузятся сами; если интернет их не отдал — сайт работает и без них.
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const load = (src) => new Promise((ok, fail) => {
    const s = document.createElement('script'); s.src = src; s.async = false;
    s.onload = ok; s.onerror = fail; document.head.appendChild(s);
  });

  Promise.all([
    load('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js'),
    load('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js'),
    load('https://unpkg.com/lenis@1.1.13/dist/lenis.min.js')
  ]).then(init).catch(() => {});

  function init() {
    const { gsap, ScrollTrigger, Lenis } = window;
    if (!gsap || !ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);
    document.documentElement.classList.add('fx-gsap');

    // ---- Плавный скролл ----
    let lenis = null;
    if (Lenis) {
      lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
      document.documentElement.style.scrollBehavior = 'auto';
      document.addEventListener('click', (e) => {
        const a = e.target.closest('a[href^="#"]');
        if (!a || a.getAttribute('href').length < 2) return;
        const el = document.querySelector(a.getAttribute('href'));
        if (el) { e.preventDefault(); lenis.scrollTo(el, { offset: -70 }); }
      });
      addEventListener('lx:quiz-open', () => lenis.stop());
      addEventListener('lx:quiz-close', () => lenis.start());
      if (location.hash && location.hash.length > 1 && location.hash !== '#quiz') {
        const el = document.querySelector(location.hash);
        if (el) setTimeout(() => lenis.scrollTo(el, { offset: -70, immediate: true }), 50);
      }
    }

    // ---- Манифест: слова загораются при прокрутке ----
    let mfTween = null;
    function manifesto() {
      const p = document.querySelector('.mf');
      if (!p) return;
      if (mfTween) { mfTween.scrollTrigger && mfTween.scrollTrigger.kill(); mfTween.kill(); }
      const walk = (node) => [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const f = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((w) => {
            if (!w) return;
            if (/^\s+$/.test(w)) f.appendChild(document.createTextNode(w));
            else { const s = document.createElement('span'); s.className = 'mf-w'; s.textContent = w; f.appendChild(s); }
          });
          n.replaceWith(f);
        } else if (n.nodeType === 1 && !n.classList.contains('mf-w')) walk(n);
      });
      walk(p);
      const words = p.querySelectorAll('.mf-w');
      gsap.set(words, { opacity: 0.12, y: 0 });
      mfTween = gsap.to(words, {
        opacity: 1, ease: 'none', stagger: 0.1,
        scrollTrigger: { trigger: p, start: 'top 80%', end: 'bottom 45%', scrub: 0.6 }
      });
    }

    // ---- Работы едут вбок (только на компьютере) ----
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px)', () => {
      const sec = document.getElementById('works');
      const track = document.getElementById('works-grid');
      if (!sec || !track) return;
      sec.classList.add('fx-hscroll');
      const dist = () => Math.max(0, track.scrollWidth - track.clientWidth);
      gsap.to(track, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1 }
      });
      return () => { sec.classList.remove('fx-hscroll'); gsap.set(track, { clearProps: 'transform' }); };
    });

    // ---- Шаги: линия прорисовывается ----
    const steps = document.getElementById('steps-grid');
    if (steps) {
      const line = document.createElement('div'); line.className = 'fx-steps-line';
      steps.parentElement.insertBefore(line, steps);
      gsap.fromTo(line, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: steps, start: 'top 85%', end: 'top 35%', scrub: 0.5 } });
    }

    // ---- Большой салатовый блок раскрывается из полоски ----
    document.querySelectorAll('.cta').forEach((c) => {
      gsap.fromTo(c, { clipPath: 'inset(0% 12% 0% 12% round 32px)', scale: 0.94 }, {
        clipPath: 'inset(0% 0% 0% 0% round 32px)', scale: 1, ease: 'none',
        scrollTrigger: { trigger: c, start: 'top 95%', end: 'top 45%', scrub: 0.6 }
      });
    });

    manifesto();
    if (window.LX) LX.onLang(() => { manifesto(); ScrollTrigger.refresh(); });
    addEventListener('load', () => ScrollTrigger.refresh());
    // высота страницы меняется (таблица, вопросы, язык) — пересчитываем
    let rt; new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(() => ScrollTrigger.refresh(), 150); }).observe(document.querySelector('main'));
    setTimeout(() => ScrollTrigger.refresh(), 1500);
  }
})();
