// Menu mobile
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Scroll reveal
const revealTargets = document.querySelectorAll(
  '.about-text, .about-metrics, .services-grid, .works-grid, .virtues-grid, .contact-form, .social-links'
);
revealTargets.forEach((el) => el.classList.add('reveal'));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealTargets.forEach((el) => observer.observe(el));

// Formulário de contato (placeholder — sem backend ainda)
// Para receber os envios de verdade, plugue um serviço como Formspree,
// EmailJS ou uma função serverless (Vercel/Netlify Functions).
const contactForm = document.getElementById('contactForm');
const formConfirmation = document.getElementById('formConfirmation');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    formConfirmation.hidden = false;
    contactForm.reset();
  });
}
