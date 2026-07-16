# Ayrton — Site du cabinet de gestion de patrimoine

Site vitrine en HTML/CSS/JS statique, sans dépendance ni installation : il suffit
d'ouvrir `index.html` dans un navigateur, ou de l'héberger sur n'importe quel
hébergement statique (GitHub Pages, Netlify, OVH, etc.).

La maquette reprend la structure du site inovea-group.com (héro en deux colonnes,
chiffres clés, parcours en 3 étapes, projets de vie, espace client, partenaires),
adaptée à l'identité or / marine du logo Ayrton.

## Structure

```
index.html            Page d'accueil (toutes les sections)
css/style.css         Styles (palette or #b3945c / marine #1d3049 / ivoire)
js/main.js            Méga-menu, menu mobile, animations, formulaire
assets/logo-mark.svg  Monogramme « A » recréé en SVG (remplaçable par votre fichier)
```

## Sections de la page

1. Barre supérieure (téléphone, e-mail, espace client)
2. Héro « Décidez de votre avenir en toute simplicité ! » + pastilles flottantes
3. Chiffres clés (850+ familles, 120 M€, 4,9/5)
4. Une solution pensée pour concrétiser vos objectifs (3 étapes)
5. Une approche adaptée à vos projets de vie (6 objectifs)
6. Comprendre la gestion de patrimoine + notre méthode
7. Un Conseiller disponible près de chez vous (villes)
8. Les derniers articles (6 articles du blog)
9. Découvrir l'application Ayrton (maquette téléphone)
10. Partenaires
11. Contact (formulaire) et pied de page

## À personnaliser avant mise en ligne

- **Coordonnées** : adresse, téléphone et e-mail (barre supérieure, section
  Contact, pied de page) sont des exemples.
- **Chiffres clés** : 850+ familles / 120 M€ / 4,9-5 sont des espaces réservés
  (section `stats-row` de `index.html`).
- **Villes** : la liste de la section « près de chez vous » est indicative.
- **Partenaires** : les noms affichés (Meridian AM, Cap&Vie…) sont fictifs —
  remplacez-les par les logos de vos vrais partenaires.
- **Articles** : les 3 articles du blog sont des exemples.
- **Réseaux sociaux** : les icônes pointent vers `#`, mettez vos vrais liens.
- **Mentions légales** : n° ORIAS, RCS, forme juridique et capital dans le pied
  de page sont des espaces réservés à remplacer par vos informations réelles.
- **Logo** : `assets/logo-mark.svg` est une recréation vectorielle ; vous pouvez
  déposer votre fichier original à la place (même nom) sans toucher au code.
- **Formulaire** : il ouvre la messagerie du visiteur (mailto). Pour un envoi
  direct, brancher un service type Formspree dans `js/main.js`.
