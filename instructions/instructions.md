# Description détaillée du workshop (Français)

---

Depuis l'introduction des **signaux** dans la version 16 d'Angular comme **primitives** pour la réactivité, de nombreuses API qui se basaient autrefois sur les **observables** ont été progressivement migrées vers de nouvelles API reposant sur les **signaux**.

Nombre de ces API sont devenues **stables** dans la version 19 d'Angular. Malgré leur aspect réactif, jusqu'à la version 18 d'Angular, les signaux **n'offraient** pas la possibilité de réaliser des actions de façon asynchrone, à moins de passer par l'utilisation des **effects** (ce qui n'était pas recommandé).

L'API fournie par les signaux ne permettait pas, par exemple, de déclencher une requête spécifique lorsque la valeur d'un signal changeait.

De plus, les **signaux dérivés** (**computedSignal**) étant **en lecture seule**, il n'était pas possible de réinitialiser leur valeur lorsque les conditions de dérivation **n'étaient plus pertinentes**. Pour combler ces **lacunes**, de nouvelles API ont vu le jour, telles que **Resource, rxResource, linkedSignal** et, plus récemment, **httpResource**.

L'objectif de ce **workshop** est de nous **mettre en situation** afin de comprendre le **pourquoi** et le **comment** derrière ces nouvelles API, les **problèmes qu'elles permettent de résoudre** et **quand les utiliser**.

### Objectif du workshop

Afin d'atteindre cet objectif, nous réaliserons **l'implémentation progressive** d'une application fictive permettant d'accéder à une **liste de plats** d'un restaurant. Les plats sont organisés par catégories, en fonction de leur pays d'origine.

L'application est constituée essentiellement de :

- **Une page listant les plats** pour les clients, avec la possibilité de les filtrer par catégories.
- **Une page permettant au restaurateur d'ajouter un nouveau plat.**
- **Une page permettant au restaurateur de modifier les informations d'un plat existant** (exemple : prix ou catégorie).
- **Une page permettant aux clients de vérifier les remises ou promotions** sur certains plats pour des commandes en grande quantité.

Dans son **état actuel**, l'application **n'est pas fonctionnelle**. Notre objectif sera donc de la rendre **opérationnelle** en implémentant progressivement différentes fonctionnalités pour répondre aux besoins **du restaurateur et des clients**.

---

### Consignes

Pour chaque composant/page de l'application, vous trouverez des **mentions TODO** pour indiquer les éléments à implémenter.  
Vous serez **guidés par les formateurs** qui vous indiqueront l'ordre d'implémentation.

L'idée est de **réaliser toutes les implémentations en utilisant uniquement les signaux**, ou plutôt les **nouvelles API disponibles** (**httpResource, rxResource, linkedSignal, computedSignal, etc.**).

---

## **À faire :**

### **Liste des plats** (`/dishes`)

<img width="500" src="/instructions/screenshots/list-of-dishes.png">

- Lorsqu'on arrive sur la page **pour la première fois**, récupérer la **liste complète des plats** et l'afficher dans le tableau disponible en utilisant le **service adéquat**.
- Permettre à l'utilisateur de **filtrer** la liste en **choisissant une catégorie** ou en sélectionnant si **seuls les plats disponibles** doivent être affichés.
  > **Note :** Le composant de filtre doit uniquement envoyer les informations nécessaires au **parent**, qui mettra à jour le tableau affichant la liste des plats (filtrage côté frontend).
- Au clic sur le bouton **"Edit"**, rediriger l'utilisateur vers la **page de modification** d'un plat.
  > **Note :** Le tableau est un **Dumb Component** et doit seulement envoyer les informations nécessaires à son parent. **Il ne doit pas injecter de service.**
- Au clic sur le bouton **"Delete"**, après une **confirmation de suppression**, supprimer le plat en appelant le **service adéquat**, puis mettre à jour la liste **tout en respectant les filtres existants**.
  > **Note :** Encore une fois, le tableau étant un **Dumb Component**, il ne doit pas injecter de service.
- Au clic sur **"Add new"**, rediriger l'utilisateur vers la page permettant **d'ajouter un nouveau plat**.

---

### **Ajout d'un nouveau plat** (`/dishes/add`)

<img width="500" src="/instructions/screenshots/add-new-dish.png">

- Après avoir renseigné les informations d'un plat, lorsque l'utilisateur valide le formulaire, **ajouter le plat** via le service adéquat.
- Une fois l'ajout réussi, rediriger l'utilisateur vers **la liste des plats**.

---

### **Mise à jour d'un plat existant** (`/dishes/edit/<ID_Dish>`)

<img width="500" src="/instructions/screenshots/update-existing-dish.png">

- Lorsqu'on accède à la page d'édition d'un plat, utiliser l'**ID du plat** présent dans l'URL pour **récupérer ses informations** via l'API appropriée.
- Pré-remplir le formulaire de mise à jour avec les informations récupérées.
- Lorsque l'utilisateur valide la mise à jour, **envoyer les nouvelles données** via le service adéquat, puis rediriger l'utilisateur vers **la liste des plats**.

---

### **Vérification des remises sur les plats** (`/dishes/discount`)

<img width="500" src="/instructions/screenshots/discounts-check.png">

- Lorsqu'un utilisateur arrive **pour la première fois** sur la page, les valeurs suivantes doivent être définies à **zéro** :
  - **quantity = 0**,
  - **unitPrice = 0**,
  - **discount = 0**,
  - **total = 0**.
- Lorsque l'utilisateur **sélectionne un plat**, le prix unitaire s'affiche **automatiquement**.
  - La **quantité, la réduction et le total** doivent être **réinitialisés à zéro**.
- Lorsque l'utilisateur **modifie la quantité**, les valeurs du **total et de la réduction** doivent être **mises à jour dynamiquement**.
