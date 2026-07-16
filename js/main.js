// ===== AYRTON — interactions du site =====

// En-tête : ombre après défilement
const header = document.querySelector('.site-header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 30);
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

// Méga-menu « Nos solutions » : survol sur ordinateur, clic partout
const navItem = document.querySelector('.nav-item.has-menu');
const menuTrigger = navItem.querySelector('.menu-trigger');
const hoverCapable = window.matchMedia('(hover: hover) and (min-width: 1201px)');

function setMenu(open) {
  navItem.classList.toggle('open', open);
  menuTrigger.setAttribute('aria-expanded', String(open));
}

menuTrigger.addEventListener('click', () => setMenu(!navItem.classList.contains('open')));

navItem.addEventListener('mouseenter', () => { if (hoverCapable.matches) setMenu(true); });
navItem.addEventListener('mouseleave', () => { if (hoverCapable.matches) setMenu(false); });

document.addEventListener('click', (e) => {
  if (!navItem.contains(e.target)) setMenu(false);
});

// Fermer le menu mobile après un clic sur un lien
mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    setMenu(false);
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
