# Ayrton — Conseil en investissement financier à Lyon

Site vitrine statique (HTML / CSS / JS), sans dépendance ni build : ouvrez
`index.html` dans un navigateur, ou hébergez le dossier sur n'importe quel
hébergement statique (GitHub Pages, Netlify, OVH, etc.).

## Parti pris visuel

Minimaliste et élégant, dans l'esprit d'une grande maison moderne :

- **Palette neutre** : blanc et noir. L'**or est réservé au logo** uniquement.
- **Typographie** : Inter (texte) + Julius Sans One (mot-clé « AYRTON » et libellés),
  poids légers, beaucoup de blanc.
- **Responsive, pensé mobile d'abord.**

## Structure

```
index.html             Page unique (toutes les sections)
css/style.css          Styles (tokens, mobile-first, responsive)
js/main.js             Menu mobile, accordéon, apparitions au scroll, formulaire
assets/logo-mark.svg   Monogramme « A » doré (remplaçable par votre fichier)
assets/placeholder.svg Image d'attente neutre (à remplacer par vos visuels)
```

## Sections de la page

1. En-tête (logo + navigation + « Prendre rendez-vous »)
2. Héro — « Décidez de votre avenir en toute simplicité ! »
3. Le parcours en 3 étapes — Se projeter · S'informer · Se faire accompagner
4. Vos projets de vie — 6 objectifs en **accordéon** (retraite, fiscalité,
   études, épargne, famille, épargne durable)
5. Comprendre la gestion de patrimoine (méthode en 4 temps)
6. Prendre rendez-vous (coordonnées Lyon + formulaire)
7. Pied de page (mentions légales à compléter)

## À personnaliser avant mise en ligne

- **Images** : `assets/placeholder.svg` est utilisé dans le héro et la section
  « méthode ». Remplacez les `<img src="assets/placeholder.svg">` par vos visuels.
- **Objectifs** : chaque objectif est un accordéon prêt à recevoir vos futurs
  **menus déroulants détaillés** (contenu dans le bloc `.obj-panel-inner`).
- **Coordonnées** : téléphone, e-mail et adresse Lyon sont des exemples
  (section « Prendre rendez-vous » et pied de page).
- **Mentions légales** : forme juridique, capital, RCS Lyon et n° ORIAS dans le
  pied de page sont à compléter avec vos informations réelles.
- **Logo** : `assets/logo-mark.svg` est une recréation vectorielle ; déposez
  votre fichier original à la place (même nom) sans toucher au code.
- **Formulaire** : il ouvre la messagerie du visiteur (mailto). Pour un envoi
  direct côté serveur, branchez un service type Formspree dans `js/main.js`.
