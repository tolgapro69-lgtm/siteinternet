// ===== AYRTON — interactions du site =====

// En-tête : fond opaque après défilement
const header = document.querySelector('.site-header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// Menu mobile
const navToggle = document.getElementById('nav-toggle');
const mainNav = document.getElementById('main-nav');

navToggle.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  navToggle.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
});

mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Apparition des éléments au défilement
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// Compteurs animés des chiffres clés
function animateCount(el) {
  const target = parseInt(el.dataset.count, 10);
  const suffix = el.dataset.suffix || '';
  const duration = 1600;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.innerHTML = Math.round(target * eased) + suffix;
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      animateCount(entry.target);
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.6 });

document.querySelectorAll('.stat-number').forEach((el) => statsObserver.observe(el));

// Formulaire de contact : ouvre la messagerie avec un e-mail pré-rempli.
// Pour un envoi direct sans messagerie, brancher un service comme Formspree
// ou un script serveur à la place de ce gestionnaire.
const form = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const sujet = encodeURIComponent('Demande de rendez-vous — ' + data.get('sujet'));
  const corps = encodeURIComponent(
    'Nom : ' + data.get('nom') + '\n' +
    'E-mail : ' + data.get('email') + '\n' +
    'Téléphone : ' + (data.get('telephone') || 'non renseigné') + '\n\n' +
    data.get('message')
  );

  formSuccess.hidden = false;
  window.location.href = 'mailto:contact@ayrton-patrimoine.fr?subject=' + sujet + '&body=' + corps;
});
