document.addEventListener('DOMContentLoaded', () => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Mobile menu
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

  // Filter work rows
  const filterBtns = document.querySelectorAll('.filter-btn');
  const workRows = document.querySelectorAll('.work-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      workRows.forEach(row => {
        const categories = (row.dataset.category || '').split(' ');
        if (filter === 'all' || categories.includes(filter)) {
          row.classList.remove('hidden');
        } else {
          row.classList.add('hidden');
        }
      });
    });
  });

  // Expandable Capability Cards
  document.querySelectorAll('.cap-card').forEach(card => {
    const toggle = () => card.classList.toggle('expanded');
    card.addEventListener('click', toggle);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle();
      }
    });
  });

  // Scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('visible'));
  }

  // Inquiry builder (WhatsApp + Email)
  const chips = document.querySelectorAll('#serviceChips .chip');
  let selectedService = 'Website Development';

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      selectedService = chip.dataset.service || 'Project Inquiry';
    });
  });

  // Package CTAs pre-select service chip & scroll
  const packageCtas = document.querySelectorAll('.package-cta');
  const contactSection = document.getElementById('contact');

  packageCtas.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetService = btn.dataset.selectService;
      chips.forEach(c => {
        const match = c.dataset.service === targetService;
        c.classList.toggle('active', match);
        if (match) selectedService = targetService;
      });
      if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => document.getElementById('clientName')?.focus(), 450);
    });
  });

  function buildMessage() {
    const name = (document.getElementById('clientName')?.value || '').trim();
    const note = (document.getElementById('projectNote')?.value || '').trim();
    const intro = name ? `Hi Aravind, I'm ${name}.` : 'Hi Aravind,';
    const body = note
      ? `I'm looking for help with ${selectedService}. Details: ${note}`
      : `I'm interested in your ${selectedService} services.`;
    return `${intro} ${body}`;
  }

  document.getElementById('inquiryForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = encodeURIComponent(buildMessage());
    window.open(`https://wa.me/917287844929?text=${text}`, '_blank', 'noopener');
  });

  document.getElementById('emailBtn')?.addEventListener('click', () => {
    const subject = encodeURIComponent(`Project Inquiry: ${selectedService}`);
    const body = encodeURIComponent(buildMessage());
    window.location.href = `mailto:dudearavindsunny@gmail.com?subject=${subject}&body=${body}`;
  });

  // Dark / Paper Theme Toggle (swaps Black & White DPL Hoodie cutouts)
  const themeToggle = document.getElementById('themeToggle');
  const themeLabel = document.getElementById('themeLabel');

  function setTheme(mode) {
    if (mode === 'paper') {
      document.documentElement.setAttribute('data-theme', 'paper');
      if (themeLabel) themeLabel.textContent = 'DARK';
    } else {
      document.documentElement.removeAttribute('data-theme');
      if (themeLabel) themeLabel.textContent = 'PAPER';
    }
    try { localStorage.setItem('dude-theme', mode); } catch (_) {}
  }

  try {
    const savedTheme = localStorage.getItem('dude-theme');
    if (savedTheme === 'paper') setTheme('paper');
  } catch (_) {}

  themeToggle?.addEventListener('click', () => {
    const isPaper = document.documentElement.getAttribute('data-theme') === 'paper';
    setTheme(isPaper ? 'dark' : 'paper');
  });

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
    if (el.tagName === 'H1') setTimeout(() => scrambleElement(el), 180);
    el.addEventListener('mouseenter', () => scrambleElement(el));
  });

  // Subtle Magnetic Buttons
  if (!reduceMotion) {
    document.querySelectorAll('.magnetic').forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - rect.left - rect.width / 2) * 0.14;
        const dy = (e.clientY - rect.top - rect.height / 2) * 0.18;
        btn.style.transform = `translate(${dx}px, ${dy}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });

    // Subtle Dynamic Mouse Parallax on Hero Cutout
    const heroVisual = document.getElementById('heroVisual');
    const portraitWrap = document.getElementById('portraitWrap');
    if (heroVisual && portraitWrap) {
      heroVisual.addEventListener('mousemove', (e) => {
        const rect = heroVisual.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
        portraitWrap.style.transform = `translate(${x}px, ${y}px)`;
      });
      heroVisual.addEventListener('mouseleave', () => {
        portraitWrap.style.transform = '';
      });
    }
  }

  // Mouse-Reactive Interactive Grid Canvas
  const canvas = document.getElementById('bgCanvas');
  let mouseX = -999;
  let mouseY = -999;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  }, { passive: true });

  if (canvas && !reduceMotion) {
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;

    function resizeCanvas() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    function drawGrid() {
      ctx.clearRect(0, 0, width, height);
      const styles = getComputedStyle(document.documentElement);
      const dotColor = styles.getPropertyValue('--canvas-dot').trim() || 'rgba(255,255,255,0.08)';
      const activeColor = styles.getPropertyValue('--canvas-active').trim() || 'rgba(255,255,255,0.44)';
      const step = 46;

      for (let x = step / 2; x < width; x += step) {
        for (let y = step / 2; y < height; y += step) {
          const dist = Math.hypot(x - mouseX, y - mouseY);
          const radius = dist < 120 ? 2.0 - (dist / 120) * 1.0 : 0.85;

          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fillStyle = dist < 120 ? activeColor : dotColor;
          ctx.fill();
        }
      }
      requestAnimationFrame(drawGrid);
    }
    requestAnimationFrame(drawGrid);
  }
});
