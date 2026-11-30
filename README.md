# Intranet Culture + SP (version Beta, publique)

Site de l'Intranet de l'équipe Culture + SP (Espace Entreprise, Genève), publié avec GitHub Pages.

Adresse du site : https://iulian1955.github.io/intranet-culture-sp-beta/

Cette version est publique. Elle ne contient ni noms, ni e-mails, ni numéros de téléphone, ni liens vers le Drive de l'équipe.

## Fichiers

- `index.html` : toute la page (les 5 rubriques, le style, le script)
- `banniere-culture-sport.png` : la bannière de l'équipe
- `chouettes.js` : le script qui dessine les chouettes (charte graphique de l'équipe)

Les trois fichiers doivent rester dans le même dossier.

## Modifier le contenu

Tout le contenu est dans `index.html`. Chaque rubrique est une balise `<section class="vue">`,
chaque sous-rubrique une balise `<article class="bloc" data-etat="...">`.

États possibles pour `data-etat` : `ok` (prêt), `wip` (en cours), `todo` (à définir).
Il faut aussi changer le texte et la classe de l'étiquette `<span class="etat ...">` dans le même bloc.
La page d'accueil compte les états toute seule.

## Attention

Ce dépôt est public. Ne pas y ajouter d'informations internes (contacts, noms, liens du Drive).
