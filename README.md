# Ayrton — Site du cabinet de gestion de patrimoine

Site vitrine en HTML/CSS/JS statique, sans dépendance ni installation : il suffit
d'ouvrir `index.html` dans un navigateur, ou de l'héberger sur n'importe quel
hébergement statique (GitHub Pages, Netlify, OVH, etc.).

## Structure

```
index.html          Page d'accueil (toutes les sections)
css/style.css       Styles (palette or / anthracite du logo)
js/main.js          Menu mobile, animations, compteurs, formulaire
assets/logo-mark.svg  Monogramme « A » recréé en SVG (remplaçable par votre fichier)
```

## À personnaliser avant mise en ligne

- **Coordonnées** : adresse, téléphone et e-mail (sections Contact et pied de page)
  sont des exemples (`12 rue de la Paix`, `01 23 45 67 89`,
  `contact@ayrton-patrimoine.fr`).
- **Chiffres clés** : années d'expérience, familles accompagnées, encours,
  satisfaction (attributs `data-count` dans `index.html`).
- **Mentions légales** : n° ORIAS, RCS, forme juridique et capital dans le pied
  de page sont des espaces réservés à remplacer par vos informations réelles.
- **Témoignages** : les citations sont des exemples à remplacer par de vrais avis.
- **Logo** : `assets/logo-mark.svg` est une recréation vectorielle ; vous pouvez
  déposer votre fichier original à la place (même nom) sans toucher au code.
- **Formulaire** : il ouvre actuellement la messagerie du visiteur (mailto).
  Pour un envoi direct, brancher un service type Formspree dans `js/main.js`.
