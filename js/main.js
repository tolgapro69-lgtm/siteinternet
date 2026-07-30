/* =========================================================
   AYRTON — interactions
   Menu mobile · accordéon objectifs · header au scroll ·
   animations d'apparition · formulaire de contact
   ========================================================= */
(function () {
  'use strict';

  /* ---------- Menu mobile ---------- */
  var toggle = document.getElementById('nav-toggle');
  var menu = document.getElementById('mobile-menu');

  function closeMenu() {
    if (!toggle || !menu) return;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Ouvrir le menu');
    menu.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
  }

  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      if (open) {
        closeMenu();
      } else {
        toggle.setAttribute('aria-expanded', 'true');
        toggle.setAttribute('aria-label', 'Fermer le menu');
        menu.classList.add('is-open');
        document.body.classList.add('no-scroll');
      }
    });
    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });
    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
  }

  /* ---------- Header : filet au scroll ---------- */
  var header = document.getElementById('header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Accordéon des objectifs ---------- */
  var triggers = document.querySelectorAll('.obj-trigger');

  triggers.forEach(function (btn) {
    var panel = document.getElementById(btn.getAttribute('aria-controls'));
    if (!panel) return;

    btn.addEventListener('click', function () {
      var isOpen = btn.getAttribute('aria-expanded') === 'true';

      // Ferme les autres panneaux (comportement un-à-la-fois)
      triggers.forEach(function (other) {
        if (other === btn) return;
        var otherPanel = document.getElementById(other.getAttribute('aria-controls'));
        if (otherPanel && other.getAttribute('aria-expanded') === 'true') {
          other.setAttribute('aria-expanded', 'false');
          otherPanel.style.height = '0px';
        }
      });

      if (isOpen) {
        btn.setAttribute('aria-expanded', 'false');
        panel.style.height = '0px';
      } else {
        btn.setAttribute('aria-expanded', 'true');
        panel.style.height = panel.firstElementChild.offsetHeight + 'px';
      }
    });
  });

  // Recalcule la hauteur du panneau ouvert au redimensionnement
  window.addEventListener('resize', function () {
    document.querySelectorAll('.obj-trigger[aria-expanded="true"]').forEach(function (btn) {
      var panel = document.getElementById(btn.getAttribute('aria-controls'));
      if (panel) panel.style.height = panel.firstElementChild.offsetHeight + 'px';
    });
  });

  /* ---------- Animations d'apparition ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Formulaire de contact (mailto) ---------- */
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var data = new FormData(form);
      var sujet = 'Demande de contact — ' + (data.get('projet') || 'Ayrton');
      var corps =
        'Nom : ' + (data.get('nom') || '') + '\n' +
        'E-mail : ' + (data.get('email') || '') + '\n' +
        'Téléphone : ' + (data.get('telephone') || '') + '\n' +
        'Projet : ' + (data.get('projet') || '') + '\n\n' +
        (data.get('message') || '');

      var success = document.getElementById('form-success');
      if (success) success.hidden = false;

      window.location.href =
        'mailto:contact@ayrton-conseil.fr' +
        '?subject=' + encodeURIComponent(sujet) +
        '&body=' + encodeURIComponent(corps);
    });
  }
})();
