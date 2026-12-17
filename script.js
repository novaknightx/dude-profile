document.addEventListener('DOMContentLoaded', () => {
  // Scroll progress bar
  const scrollProgress = document.getElementById('scrollProgress');
  window.addEventListener('scroll', () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    if (scrollProgress) scrollProgress.style.width = `${scrolled}%`;
  }, { passive: true });

  // Mobile menu toggle
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Project filter tabs
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      projectCards.forEach(card => {
        const categories = (card.dataset.category || '').split(' ');
        if (filter === 'all' || categories.includes(filter)) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // Reveal on scroll
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('visible'));
  }

  // Interactive Inquiry Builder (WhatsApp + Email)
  const chips = document.querySelectorAll('#serviceChips .chip');
  let selectedService = 'Website Development';

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      selectedService = chip.dataset.service || 'Project Inquiry';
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

  const inquiryForm = document.getElementById('inquiryForm');
  if (inquiryForm) {
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = encodeURIComponent(buildMessage());
      window.open(`https://wa.me/917287844929?text=${text}`, '_blank', 'noopener');
    });
  }

  const emailBtn = document.getElementById('emailBtn');
  if (emailBtn) {
    emailBtn.addEventListener('click', () => {
      const subject = encodeURIComponent(`Project Inquiry: ${selectedService}`);
      const body = encodeURIComponent(buildMessage());
      window.location.href = `mailto:dudearavindsunny@gmail.com?subject=${subject}&body=${body}`;
    });
  }
});
