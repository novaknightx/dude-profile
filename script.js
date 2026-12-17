document.addEventListener('DOMContentLoaded', () => {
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
  const workRows = document.querySelectorAll('.work-row');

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

  // Package CTAs pre-select the corresponding service chip and scroll to contact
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
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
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
