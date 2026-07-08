# Cours CSS

## 1. Le role du CSS

CSS signifie Cascading Style Sheets. C'est le langage qui sert a mettre en forme une page HTML.

Avec CSS, on peut:
- changer les couleurs, les tailles et les polices
- placer les elements dans la page
- creer des layouts complexes
- animer des elements
- rendre une interface responsive
- definir des themes et des variables reutilisables

## 2. Les trois facons d'ecrire du CSS

### CSS inline

Le style est ecrit directement dans la balise HTML.

```html
<button style="background: blue; color: white;">Clique</button>
```

### CSS interne

Le style est ecrit dans une balise `style`.

```html
<style>
  button {
    background: blue;
    color: white;
  }
</style>
```

### CSS externe

Le style est dans un fichier `.css` separe.

```html
<link rel="stylesheet" href="style.css" />
```

C'est la methode a privilegier pour les vrais projets.

## 3. Les selecteurs

Les selecteurs servent a cibler les elements HTML.

### Selecteur de balise

```css
p {
  color: #333;
}
```

### Selecteur de classe

```css
.card {
  padding: 16px;
}
```

### Selecteur d'identifiant

```css
#header {
  height: 80px;
}
```

### Selecteur multiple

```css
h1, h2, h3 {
  font-family: sans-serif;
}
```

### Selecteur descendant

```css
.article p {
  line-height: 1.6;
}
```

### Selecteur enfant direct

```css
.menu > li {
  list-style: none;
}
```

### Selecteur d'attribut

```css
input[type="email"] {
  border: 1px solid steelblue;
}
```

## 4. Le modele de boite

Chaque element est compose de:
- contenu
- padding
- border
- margin

```css
.box {
  width: 200px;
  padding: 16px;
  border: 2px solid black;
  margin: 20px;
  box-sizing: border-box;
}
```

### Propriete importante: `box-sizing`

Avec `box-sizing: border-box`, la largeur inclut le padding et la bordure.

## 5. Les couleurs

On peut utiliser differentes syntaxes:
- mots cles: `red`, `black`
- hexadecimal: `#ff0000`
- rgb: `rgb(255, 0, 0)`
- rgba: `rgba(255, 0, 0, 0.5)`
- hsl: `hsl(0, 100%, 50%)`

```css
.title {
  color: hsl(210, 80%, 40%);
  background: rgba(0, 0, 0, 0.08);
}
```

## 6. Les typographies

```css
body {
  font-family: Arial, sans-serif;
  font-size: 16px;
  line-height: 1.5;
  font-weight: 400;
}
```

Proprietes utiles:
- `font-family`
- `font-size`
- `font-weight`
- `line-height`
- `letter-spacing`
- `text-align`
- `text-transform`
- `text-decoration`

## 7. Les dimensions

Les unites les plus courantes:
- `px` pour une taille fixe
- `%` pour une taille relative au parent
- `rem` pour une taille relative a la racine
- `em` pour une taille relative a l'element courant
- `vh` et `vw` pour la fenetre
- `fr` pour la grille CSS Grid

```css
.container {
  width: min(100%, 1200px);
  padding: 2rem;
}
```

## 8. Le positionnement

### `static`

Position par defaut.

### `relative`

L'element reste dans le flux mais peut etre decale.

### `absolute`

L'element sort du flux et se positionne par rapport a son parent positionne.

### `fixed`

L'element reste fixe dans la fenetre.

### `sticky`

L'element se comporte comme `relative` puis comme `fixed` au scroll.

```css
.badge {
  position: absolute;
  top: 8px;
  right: 8px;
}
```

## 9. Les displays

```css
.block {
  display: block;
}
.inline {
  display: inline;
}
.inline-block {
  display: inline-block;
}
.flex {
  display: flex;
}
.grid {
  display: grid;
}
```

Chaque type de display change la facon dont l'element occupe l'espace.

## 10. Flexbox

Flexbox sert a aligner les elements sur un axe principal.

```css
.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
}
```

Proprietes importantes:
- `flex-direction`
- `justify-content`
- `align-items`
- `align-content`
- `gap`
- `flex-wrap`
- `flex-grow`
- `flex-shrink`
- `flex-basis`

### Exemple de colonne

```css
.stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
```

## 11. CSS Grid

Grid sert a construire des layouts en lignes et colonnes.

```css
.gallery {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}
```

Proprietes utiles:
- `grid-template-columns`
- `grid-template-rows`
- `gap`
- `grid-column`
- `grid-row`
- `place-items`
- `justify-items`
- `align-items`

### Grille responsive simple

```css
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 20px;
}
```

## 12. Les espacements

```css
.panel {
  padding: 24px;
  margin-bottom: 16px;
}
```

On utilise souvent `padding` pour l'espace interieur et `margin` pour l'espace exterieur.

## 13. Les bordures et ombres

```css
.card {
  border: 1px solid #e5e7eb;
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
}
```

On peut aussi utiliser:
- `border-top`, `border-right`, `border-bottom`, `border-left`
- `outline`
- `box-shadow`
- `text-shadow`

## 14. Les pseudo-classes

Les pseudo-classes permettent de reagir a un etat.

```css
button:hover {
  transform: translateY(-1px);
}

button:active {
  transform: translateY(0);
}

input:focus {
  outline: 2px solid royalblue;
}
```

Autres pseudo-classes utiles:
- `:visited`
- `:checked`
- `:disabled`
- `:first-child`
- `:last-child`
- `:nth-child()`
- `:not()`

## 15. Les pseudo-elements

```css
.title::before {
  content: "";
  display: block;
  width: 40px;
  height: 4px;
  background: tomato;
}
```

Les plus connus:
- `::before`
- `::after`
- `::placeholder`
- `::selection`

## 16. Les transformations

```css
.card:hover {
  transform: scale(1.02) translateY(-4px);
}
```

On peut transformer un element avec:
- `translate`
- `scale`
- `rotate`
- `skew`

## 17. Les transitions

```css
.button {
  transition: transform 0.2s ease, background-color 0.2s ease;
}
```

Les transitions permettent de rendre les changements plus fluides.

## 18. Les animations

```css
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.modal {
  animation: fadeIn 0.3s ease-out;
}
```

## 19. Les variables CSS

Les variables CSS servent a centraliser les valeurs reutilisables.

```css
:root {
  --primary: #2563eb;
  --surface: #ffffff;
  --text: #111827;
}

.button {
  background: var(--primary);
  color: var(--surface);
}
```

Elles sont tres utiles pour:
- les themes
- la maintenance
- les variants visuels

## 20. Les media queries

Les media queries rendent le site responsive.

```css
.container {
  padding: 24px;
}

@media (max-width: 768px) {
  .container {
    padding: 16px;
  }
}
```

## 21. Les layouts responsives modernes

On peut combiner:
- `flex-wrap`
- `grid-template-columns: repeat(auto-fit, minmax(...))`
- `clamp()` pour des tailles fluides
- `min()` et `max()`

```css
h1 {
  font-size: clamp(2rem, 4vw, 4rem);
}
```

## 22. Les forms

```css
input,
textarea,
select {
  width: 100%;
  padding: 12px 14px;
  border: 1px solid #d1d5db;
  border-radius: 12px;
}

input:focus {
  border-color: #2563eb;
}
```

On peut styliser:
- les placeholders
- les etats focus, valid, invalid
- les checkbox et radio
- les file inputs

## 23. Les backgrounds

```css
.hero {
  background: linear-gradient(135deg, #111827, #374151);
  background-image: url("image.jpg");
  background-size: cover;
  background-position: center;
}
```

## 24. Le z-index et les couches

```css
.overlay {
  position: fixed;
  inset: 0;
  z-index: 1000;
}
```

Le `z-index` fonctionne avec les elements positionnes.

## 25. Les bonnes pratiques

- utiliser des classes claires et reutilisables
- eviter les selecteurs trop longs
- centraliser les couleurs et espacements
- preferer des layouts flex ou grid plutot que des astuces de positionnement
- verifier le responsive sur mobile
- garder une hierarchie visuelle simple

## 26. Mini exemple complet

```html
<div class="card">
  <h2>Carte CSS</h2>
  <p>Un exemple simple de mise en forme.</p>
  <button>Action</button>
</div>
```

```css
:root {
  --primary: #2563eb;
  --surface: #ffffff;
  --text: #111827;
}

body {
  font-family: Arial, sans-serif;
  background: #f3f4f6;
  color: var(--text);
}

.card {
  max-width: 360px;
  margin: 40px auto;
  padding: 24px;
  background: var(--surface);
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
}

button {
  margin-top: 16px;
  padding: 12px 16px;
  border: none;
  border-radius: 12px;
  background: var(--primary);
  color: white;
  cursor: pointer;
}
```

## 27. A retenir

Le CSS permet de controler presque tous les aspects visuels d'une interface: disposition, couleurs, typo, espacements, animations, responsivite et themes. La cle est de combiner de bonnes bases avec des choix simples et coherents.
