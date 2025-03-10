# Angular

version 19.2.1.

## Development server

**Frontend**

To start a local development server, run:

```bash
npm run start
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

**Backend**

To start a local development server, run:

```bash
npm run start:server
```

Once the server is running the following endpoints will be available :

- http://localhost:3000/dishes
- http://localhost:3000/categories
- http://localhost:3000/discounts

---

## Workshop sur les signaux - Angular v19.2 (Français)

1. **Le Contexte**

   - Depuis Angular 16, les **signaux** remplacent progressivement les **observables** pour la réactivité.
   - Angular 19 stabilise plusieurs API basées sur les signaux.
   - Jusqu'à Angular 18, les signaux ne permettaient pas d'exécuter des actions **asynchrones** facilement.
   - De nouvelles API comme **Resource, rxResource, linkedSignal et httpResource** ont été introduites pour combler ces limites.

2. **L'objectif du Workshop**

   - Comprendre **pourquoi** et **comment** utiliser ces nouvelles API.
   - Résoudre des **problèmes concrets** avec les signaux.
   - Implémenter **progressivement** une application Angular en utilisant ces nouvelles API.

3. **Le Projet à Réaliser**

   - Une application de gestion de **plats de restaurant**, permettant :
     - La **consultation** et **filtration** des plats.
     - L'**ajout**, la **modification** et la **suppression** d'un plat.
     - L'affichage des **remises** pour des commandes en grande quantité.

4. **Les Consignes et Tâches à Réaliser**

   - Chaque participant implémente des fonctionnalités en suivant des **TODOs** et des **guides** fournis.
   - L'accent est mis sur l'**utilisation exclusive** des **signaux et nouvelles API Angular**.
   - Les composants doivent respecter le **principe des "Dumb Components"**, évitant d'injecter des services directement dans eux.

   [Suivez les consignes](instructions/instructions.md)

En résumé, c'est un **atelier pratique** qui vise à enseigner l'**utilisation des signaux dans Angular** à travers un projet réel et structuré.
