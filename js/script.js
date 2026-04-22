/* =========================================================
   Hélène de Varax — Portfolio
   Interactions : menu mobile, scroll reveal, année dynamique
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Année dynamique ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Menu mobile ---------- */
  const toggle = document.querySelector('.nav-toggle');
  const menu   = document.querySelector('.nav-menu');

  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('open');
      toggle.classList.toggle('open', isOpen);
      toggle.setAttribute('aria-expanded', isOpen);
      toggle.setAttribute(
        'aria-label',
        isOpen ? 'Fermer le menu' : 'Ouvrir le menu'
      );
    });

    // Ferme le menu au clic sur un lien
    menu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menu.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Apparition au scroll ---------- */
  const revealTargets = document.querySelectorAll(
    '.section-head, .about-grid, .skill-card, .tl-item, .project-card, .edu-card, .contact-card'
  );
  revealTargets.forEach(el => el.classList.add('reveal'));

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    revealTargets.forEach(el => io.observe(el));
  } else {
    revealTargets.forEach(el => el.classList.add('visible'));
  }

  /* ---------- Lien actif selon la section visible ---------- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-menu a');

  const highlight = () => {
    const scrollY = window.scrollY + 120;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(link => {
          link.classList.toggle(
            'active',
            link.getAttribute('href') === `#${id}`
          );
        });
      }
    });
  };

  window.addEventListener('scroll', highlight, { passive: true });
  highlight();

  /* ---------- Modale étude de cas ---------- */
  const openCase = (id) => {
    const modal = document.getElementById(`case-${id}`);
    if (!modal) return;
    modal.hidden = false;
    document.body.classList.add('case-open');
    modal.querySelector('.case-close')?.focus();
  };

  const closeCase = (modal) => {
    modal.hidden = true;
    document.body.classList.remove('case-open');
  };

  document.querySelectorAll('[data-open-case]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openCase(btn.dataset.openCase);
    });
  });

  document.querySelectorAll('.case-modal').forEach(modal => {
    modal.querySelectorAll('[data-close-case]').forEach(el => {
      el.addEventListener('click', () => closeCase(modal));
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    document.querySelectorAll('.case-modal').forEach(modal => {
      if (!modal.hidden) closeCase(modal);
    });
  });
});
