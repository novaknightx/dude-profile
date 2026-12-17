document.addEventListener('DOMContentLoaded', () => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const consoleLog = document.getElementById('consoleLog');

  function logEvent(msg) {
    if (consoleLog) consoleLog.textContent = msg;
  }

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
      logEvent(`[FILTER] work.category("${filter}")`);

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

  // Expandable Service Accordion Cards
  document.querySelectorAll('.cap-card').forEach(card => {
    const toggle = () => {
      const expanded = card.classList.toggle('expanded');
      const title = card.querySelector('h3')?.textContent || 'capability';
      logEvent(`[CAPABILITY] ${expanded ? 'expanded' : 'collapsed'}("${title}")`);
    };
    card.addEventListener('click', toggle);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle();
      }
    });
  });

  // Interactive IDE Code Switcher
  const ideSnippets = {
    ai: `# Local Privacy-First AI Pipeline\nfrom cognicore import IntentRouter, HybridMemory\n\nrouter = IntentRouter(model="ollama/llama3")\nmemory = HybridMemory(bm25=True, dense=True)\n\ndef handle_query(prompt: str) -> str:\n    ctx = memory.retrieve(prompt, top_k=5)\n    return router.generate(prompt, context=ctx)`,
    auto: `// Event-Driven Lead & Workflow Automation\nexport async function onLeadCaptured(lead) {\n  const intent = await classifyIntent(lead.message);\n  await routeToWhatsApp({ name: lead.name, intent });\n  return { status: "automated", latencyMs: 140 };\n}`,
    growth: `{\n  "brand": "@aravind.dnd",\n  "funnel": ["Hook Reel (0-3s)", "Saveable Carousel", "DM Keyword"],\n  "goal": "Convert organic attention into booked projects",\n  "stack": ["SEO", "Motion Edits", "AI Content Ops"]\n}`
  };

  const ideCode = document.getElementById('ideCode');
  document.querySelectorAll('.ide-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.ide-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const key = tab.dataset.ide;
      if (ideCode && ideSnippets[key]) {
        ideCode.querySelector('code').textContent = ideSnippets[key];
        logEvent(`[IDE] opened("${tab.textContent.trim()}")`);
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
      logEvent(`[BRIEF] service="${selectedService}"`);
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
      logEvent(`[PACKAGE] selected("${targetService}")`);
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
    logEvent(`[DISPATCH] whatsapp_brief("${selectedService}")`);
    window.open(`https://wa.me/917287844929?text=${text}`, '_blank', 'noopener');
  });

  document.getElementById('emailBtn')?.addEventListener('click', () => {
    const subject = encodeURIComponent(`Project Inquiry: ${selectedService}`);
    const body = encodeURIComponent(buildMessage());
    logEvent(`[DISPATCH] email_brief("${selectedService}")`);
    window.location.href = `mailto:dudearavindsunny@gmail.com?subject=${subject}&body=${body}`;
  });

  // Live Cursor Coordinates & IST Clock
  const cursorCoords = document.getElementById('cursorCoords');
  let mouseX = -999;
  let mouseY = -999;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (cursorCoords) {
      const x = String(Math.round(mouseX)).padStart(4, '0');
      const y = String(Math.round(mouseY)).padStart(4, '0');
      cursorCoords.textContent = `X:${x} Y:${y}`;
    }
  }, { passive: true });

  const istClock = document.getElementById('istClock');
  function updateClock() {
    if (!istClock) return;
    const formatted = new Date().toLocaleTimeString('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
    istClock.textContent = `${formatted} IST`;
  }
  updateClock();
  setInterval(updateClock, 1000);

  // Dark / Paper Editorial Theme Toggle (switches outfit portrait too!)
  const themeToggle = document.getElementById('themeToggle');
  const themeLabel = document.getElementById('themeLabel');
  const outfitIndicator = document.getElementById('outfitIndicator');

  function setTheme(mode) {
    if (mode === 'paper') {
      document.documentElement.setAttribute('data-theme', 'paper');
      if (themeLabel) themeLabel.textContent = 'DARK';
      if (outfitIndicator) outfitIndicator.textContent = 'MODE: PAPER / DPL WHITE HOODIE';
      logEvent('[THEME] mode="paper" · outfit="dpl_white_hoodie"');
    } else {
      document.documentElement.removeAttribute('data-theme');
      if (themeLabel) themeLabel.textContent = 'PAPER';
      if (outfitIndicator) outfitIndicator.textContent = 'MODE: DARK / DPL HOODIE';
      logEvent('[THEME] mode="dark" · outfit="dpl_black_hoodie"');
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
    el.addEventListener('mouseenter', () => {
      scrambleElement(el);
      logEvent(`[KINETIC] scramble("${el.textContent.trim().slice(0, 24)}")`);
    });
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
  }

  // Mouse-Reactive Interactive Grid Canvas (Ethiack-inspired)
  const canvas = document.getElementById('bgCanvas');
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
      const dotColor = styles.getPropertyValue('--canvas-dot').trim() || 'rgba(255,255,255,0.12)';
      const activeColor = styles.getPropertyValue('--canvas-active').trim() || 'rgba(255,255,255,0.55)';
      const step = 44;

      for (let x = step / 2; x < width; x += step) {
        for (let y = step / 2; y < height; y += step) {
          const dx = x - mouseX;
          const dy = y - mouseY;
          const dist = Math.hypot(dx, dy);
          const radius = dist < 130 ? 2.1 - (dist / 130) * 1.1 : 0.9;

          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fillStyle = dist < 130 ? activeColor : dotColor;
          ctx.fill();
        }
      }
      requestAnimationFrame(drawGrid);
    }
    requestAnimationFrame(drawGrid);
  }

  // Ctrl+K Command Palette & Live CLI
  const cmdBackdrop = document.getElementById('cmdBackdrop');
  const cmdTrigger = document.getElementById('cmdTrigger');
  const cmdClose = document.getElementById('cmdClose');
  const cmdForm = document.getElementById('cmdForm');
  const cmdInput = document.getElementById('cmdInput');
  const cmdOutput = document.getElementById('cmdOutput');

  function openCmd() {
    if (!cmdBackdrop) return;
    cmdBackdrop.classList.add('open');
    cmdBackdrop.setAttribute('aria-hidden', 'false');
    logEvent('[CLI] command_palette("open")');
    setTimeout(() => cmdInput?.focus(), 40);
  }

  function closeCmd() {
    if (!cmdBackdrop) return;
    cmdBackdrop.classList.remove('open');
    cmdBackdrop.setAttribute('aria-hidden', 'true');
  }

  function appendLine(html) {
    if (!cmdOutput) return;
    const div = document.createElement('div');
    div.className = 'cmd-line';
    div.innerHTML = html;
    cmdOutput.appendChild(div);
    cmdOutput.scrollTop = cmdOutput.scrollHeight;
  }

  function runCommand(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    appendLine(`<span class="cmd-user">&gt; ${raw.replace(/</g, '&lt;')}</span>`);

    if (cmd === 'help') {
      appendLine(`<span class="cmd-sys">CMD:</span> <code>whoami</code> • <code>services</code> • <code>packages</code> • <code>projects</code> • <code>theme paper</code> • <code>theme dark</code> • <code>hire</code> • <code>clear</code>`);
    } else if (cmd === 'whoami') {
      appendLine(`<span class="cmd-sys">OUT:</span> Dude Aravind — AI Engineer, Workflow Automation Builder, Web Developer &amp; Digital Marketer.`);
    } else if (cmd === 'services') {
      appendLine(`<span class="cmd-sys">OUT:</span> 01. AI Engineering | 02. Automations | 03. Web Dev | 04. Digital Marketing`);
      document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
    } else if (cmd === 'packages') {
      appendLine(`<span class="cmd-sys">OUT:</span> Scrolling to Service Packages (Website Build, AI &amp; Automation, Content &amp; Reels).`);
      closeCmd();
      document.getElementById('packages')?.scrollIntoView({ behavior: 'smooth' });
    } else if (cmd === 'projects') {
      appendLine(`<span class="cmd-sys">OUT:</span> <a href="https://github.com/novaknightx/CogniCore" target="_blank" rel="noopener">CogniCore</a> • <a href="https://github.com/novaknightx/shortcuts-studio" target="_blank" rel="noopener">Shortcuts Studio</a> • <a href="https://github.com/novaknightx/phone-automations" target="_blank" rel="noopener">Phone Automations</a> • <a href="https://github.com/novaknightx/CODE-STROM" target="_blank" rel="noopener">Mitra AI</a>`);
    } else if (cmd === 'theme paper' || cmd === 'paper') {
      setTheme('paper');
      appendLine(`<span class="cmd-sys">SYS:</span> Switched to Light Paper theme + Bone Minimal Tee.`);
    } else if (cmd === 'theme dark' || cmd === 'dark') {
      setTheme('dark');
      appendLine(`<span class="cmd-sys">SYS:</span> Switched to Dark Editorial theme + DPL Black Hoodie.`);
    } else if (cmd === 'theme') {
      const isPaper = document.documentElement.getAttribute('data-theme') === 'paper';
      setTheme(isPaper ? 'dark' : 'paper');
      appendLine(`<span class="cmd-sys">SYS:</span> Theme &amp; outfit toggled.`);
    } else if (cmd === 'hire' || cmd === 'contact') {
      appendLine(`<span class="cmd-sys">OUT:</span> Opening WhatsApp inquiry (+91 72878 44929)...`);
      window.open('https://wa.me/917287844929?text=Hi%20Aravind%2C%20I%20used%20your%20portfolio%20terminal%20and%20want%20to%20work%20together.', '_blank', 'noopener');
    } else if (cmd === 'clear') {
      if (cmdOutput) cmdOutput.innerHTML = '';
    } else {
      appendLine(`<span class="cmd-sys">ERR:</span> Unknown command "${raw.replace(/</g, '&lt;')}". Type <code>help</code>.`);
    }
  }

  cmdTrigger?.addEventListener('click', openCmd);
  cmdClose?.addEventListener('click', closeCmd);
  cmdBackdrop?.addEventListener('click', (e) => {
    if (e.target === cmdBackdrop) closeCmd();
  });

  document.querySelectorAll('.cmd-pill').forEach(pill => {
    pill.addEventListener('click', () => runCommand(pill.dataset.cmd || 'help'));
  });

  cmdForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!cmdInput) return;
    const val = cmdInput.value;
    cmdInput.value = '';
    runCommand(val);
  });

  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdBackdrop?.classList.contains('open')) closeCmd();
      else openCmd();
    } else if (e.key === 'Escape' && cmdBackdrop?.classList.contains('open')) {
      closeCmd();
    }
  });
});
