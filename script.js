document.addEventListener('DOMContentLoaded', () => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Automatic Device / Phone Theme Detection (Dark <-> Light)
  const lightSchemeQuery = window.matchMedia('(prefers-color-scheme: light)');

  function applySystemTheme(isLight) {
    if (isLight) {
      document.documentElement.setAttribute('data-theme', 'paper');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }

  applySystemTheme(lightSchemeQuery.matches);
  if (typeof lightSchemeQuery.addEventListener === 'function') {
    lightSchemeQuery.addEventListener('change', (e) => applySystemTheme(e.matches));
  } else if (typeof lightSchemeQuery.addListener === 'function') {
    lightSchemeQuery.addListener((e) => applySystemTheme(e.matches));
  }

  // Mobile Menu
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Character-Scramble Kinetic Text
  const scrambleChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_#';

  function scrambleElement(el) {
    if (reduceMotion || el.dataset.scrambling === '1') return;
    const originalHTML = el.dataset.origHtml || el.innerHTML;
    el.dataset.origHtml = originalHTML;
    const textNodes = [];
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (node.nodeValue.trim().length > 0) {
        textNodes.push({ node, text: node.nodeValue });
      }
    }
    if (!textNodes.length) return;

    el.dataset.scrambling = '1';
    let frame = 0;
    const totalFrames = 14;
    const timer = setInterval(() => {
      frame += 1;
      const progress = frame / totalFrames;
      textNodes.forEach(({ node: tNode, text }) => {
        tNode.nodeValue = text.split('').map((ch, idx) => {
          if (ch === ' ' || ch === '\n') return ch;
          if (idx / text.length < progress) return ch;
          return scrambleChars[Math.floor(Math.random() * scrambleChars.length)];
        }).join('');
      });
      if (frame >= totalFrames) {
        clearInterval(timer);
        el.innerHTML = originalHTML;
        el.dataset.scrambling = '0';
      }
    }, 28);
  }

  document.querySelectorAll('[data-scramble]').forEach(el => {
    if (el.tagName === 'H1') setTimeout(() => scrambleElement(el), 160);
    el.addEventListener('mouseenter', () => scrambleElement(el));
  });

  // 3D Perspective Tilt + Layered Depth Parallax on Hero Stage
  const heroStage = document.getElementById('heroStage');
  const portraitAnchor = document.getElementById('portraitAnchor');
  const bgWordmark = document.getElementById('bgWordmark');
  const stageSpotlight = document.getElementById('stageSpotlight');

  if (heroStage && portraitAnchor && !reduceMotion) {
    heroStage.addEventListener('mousemove', (e) => {
      const rect = heroStage.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;

      portraitAnchor.style.transform = `rotateY(${nx * 10}deg) rotateX(${-ny * 7}deg) translate3d(${nx * 12}px, ${ny * 6}px, 0)`;

      if (bgWordmark) {
        bgWordmark.style.transform = `translate3d(${-nx * 18}px, ${-ny * 10}px, 0)`;
      }
      if (stageSpotlight) {
        stageSpotlight.style.transform = `translate3d(${nx * 28}px, ${ny * 18}px, 0)`;
      }
    });

    heroStage.addEventListener('mouseleave', () => {
      portraitAnchor.style.transform = '';
      if (bgWordmark) bgWordmark.style.transform = '';
      if (stageSpotlight) stageSpotlight.style.transform = '';
    });
  }
});
