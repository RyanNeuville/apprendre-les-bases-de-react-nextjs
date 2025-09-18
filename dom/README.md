# 🌐 Comprendre le DOM (Document Object Model)

Bienvenue dans ce dossier **DOM** !  
Ici, nous allons voir **comment fonctionne le DOM en JavaScript pur**, ses **forces**, ses **limites**, et pourquoi des frameworks comme **React** ou **Next.js** existent.

---

## 📌 Qu’est-ce que le DOM ?

Le **DOM (Document Object Model)** est une représentation **arborescente** de ta page web.  
Chaque élément HTML (`<p>`, `<button>`, `<h1>`, etc.) devient un **nœud** que tu peux manipuler avec JavaScript.

➡️ Exemple : changer le texte d’un paragraphe avec JavaScript
```js
document.querySelector("#monParagraphe").textContent = "Nouveau texte";
````

---

## 🧪 Exemple pratique : Un petit compteur

Dans ce dossier, tu trouveras un fichier `index.html` qui contient un petit compteur.

👉 Fonctionnement :

* Un bouton **"Clique moi"** ➝ incrémente le compteur
* Un bouton **"Réinitialiser"** ➝ remet le compteur à 0

```html
<p id="counter">Compteur : 0</p>
<button id="btn">Clique moi</button>
<button id="reset">Réinitialiser</button>
```

Et en JavaScript pur :

```js
let compteur = 0;
const counterDisplay = document.querySelector('#counter');
const btn = document.querySelector('#btn');
const resetBtn = document.querySelector('#reset');

btn.addEventListener('click', () =>{
    compteur++;
    counterDisplay.textContent = `Compteur : ${compteur}`;
})

resetBtn.addEventListener('click', () => {
    compteur = 0;
    counterDisplay.textContent = `Compteur : ${compteur}`;
})
```

---

## ✅ Avantages du DOM classique

* 📖 **Simple à comprendre** : idéal pour apprendre les bases de la manipulation d’une page web.
* ⚡ **Direct** : pas besoin de framework ni d’outils externes.
* 🎯 **Contrôle total** : tu sais exactement ce que tu modifies dans la page.

---

## ❌ Inconvénients du DOM classique

* 😵 **Complexité qui augmente vite** : pour des projets plus gros, gérer beaucoup d’éléments devient difficile.
* 🔄 **Mises à jour manuelles** : tu dois toujours dire "change ce texte ici", "modifie ce bouton là", etc.
* 🐢 **Performance limitée** : quand il y a beaucoup d’interactions, manipuler directement le DOM peut ralentir le site.
* 🧩 **Pas de structure claire** : le code peut vite devenir spaghetti si tu mélanges HTML + JS partout.

---

## 🚀 Pourquoi utiliser React et Next.js ?

Les frameworks modernes comme **React** et **Next.js** ont été créés pour **simplifier et améliorer** la gestion du DOM.

* 🔄 **React utilise le Virtual DOM** : au lieu de modifier directement la page, React calcule les changements nécessaires et met à jour seulement ce qui doit changer ➝ plus rapide et plus optimisé.
* 📦 **Composants réutilisables** : tu crées des petits blocs (boutons, cartes, formulaires) que tu réutilises partout dans ton projet.
* 🛠️ **Meilleure organisation** : ton code est plus lisible et maintenable.
* 🌍 **Next.js** ajoute des super-pouvoirs à React : rendu côté serveur (SEO), génération statique, optimisation des performances, etc.

👉 En gros, **le DOM est la base** ⚙️, mais **React et Next.js sont des outils modernes** qui rendent le développement plus simple, plus rapide et plus puissant 💪.

---

## 🎯 Conclusion

* Le **DOM classique** est parfait pour **apprendre et comprendre** comment fonctionne le web.
* Mais dès que ton projet grandit ➝ il vaut mieux utiliser **React** et **Next.js** pour avoir un code plus **propre, performant et maintenable**.

🚀 Continue dans le dépôt pour découvrir la suite et comparer **DOM vs React vs Next.js** !

---
