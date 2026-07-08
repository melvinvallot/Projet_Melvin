# Cours Tailwind CSS

## 1. C'est quoi Tailwind CSS ?

Tailwind CSS est un framework CSS base sur des classes utilitaires.

Au lieu d'ecrire beaucoup de CSS personnalise, on compose directement l'interface avec des classes comme:
- `p-4`
- `flex`
- `text-lg`
- `bg-blue-500`
- `rounded-xl`

L'idee est de construire rapidement des interfaces coherentes et responsives.

## 2. Pourquoi l'utiliser ?

Avantages:
- tres rapide pour prototyper
- structure visuelle coherente
- facilite le responsive
- evite de chercher des noms de classes
- bon pour creer des composants reutilisables

Limites:
- HTML/JSX plus charge
- demande une discipline de composition
- peut devenir confus sans conventions

## 3. Principe de base

```html
<button class="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700">
  Valider
</button>
```

Chaque classe controle une seule chose:
- `px-4` pour le padding horizontal
- `py-2` pour le padding vertical
- `rounded-lg` pour les coins
- `bg-blue-600` pour la couleur
- `hover:bg-blue-700` pour l'etat au survol

## 4. Les categories de classes

### Espacements

- `p-4`
- `px-6`
- `py-2`
- `m-4`
- `gap-4`
- `space-y-4`

### Couleurs

- `bg-slate-900`
- `text-white`
- `border-gray-200`
- `ring-blue-500`

### Typographie

- `text-sm`
- `text-lg`
- `font-medium`
- `font-bold`
- `leading-relaxed`
- `tracking-tight`

### Layout

- `flex`
- `grid`
- `items-center`
- `justify-between`
- `place-items-center`

### Decoration

- `rounded-md`
- `shadow-lg`
- `border`
- `opacity-80`
- `backdrop-blur`

## 5. Flexbox avec Tailwind

```html
<div class="flex items-center justify-between gap-4">
  <span>Logo</span>
  <nav class="flex gap-3">Menu</nav>
</div>
```

Classes importantes:
- `flex-row`
- `flex-col`
- `items-start`
- `items-center`
- `justify-start`
- `justify-center`
- `justify-between`
- `gap-*`

## 6. Grid avec Tailwind

```html
<div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
  <article class="rounded-xl border p-4">Card</article>
  <article class="rounded-xl border p-4">Card</article>
  <article class="rounded-xl border p-4">Card</article>
</div>
```

## 7. Responsive design

Tailwind utilise des prefixes de breakpoint.

Exemples:
- `sm:`
- `md:`
- `lg:`
- `xl:`
- `2xl:`

```html
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
  ...
</div>
```

Le mobile-first est la logique par defaut: on ecrit les styles de base, puis on les enrichit pour les ecrans plus grands.

## 8. Les etats interactifs

On peut styliser les etats suivants:
- `hover:`
- `focus:`
- `active:`
- `disabled:`
- `visited:`
- `focus-visible:`
- `group-hover:`
- `peer-checked:`

```html
<button class="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-400">
  Envoyer
</button>
```

## 9. Les composants avec une logique de composition

Exemple de carte:

```html
<article class="max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
  <h2 class="text-xl font-semibold text-slate-900">Titre</h2>
  <p class="mt-2 text-slate-600">Description du composant.</p>
  <button class="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-white hover:bg-slate-700">
    Action
  </button>
</article>
```

L'idee est de transformer une composition de classes en composant reutilisable dans React.

## 10. Tailwind dans React

```tsx
export function Card() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold">Hello Tailwind</h2>
      <p className="mt-2 text-slate-600">Une carte simple dans React.</p>
    </div>
  );
}
```

Conseils:
- garder les composants petits
- extraire les morceaux repetes
- utiliser des props pour gerer les variantes

## 11. Les variantes de style

On peut faire varier un composant avec des props ou des classes conditionnelles.

```tsx
type BadgeProps = {
  tone?: "success" | "warning";
};

export function Badge({ tone = "success" }: BadgeProps) {
  const base = "rounded-full px-3 py-1 text-sm font-medium";
  const styles =
    tone === "success"
      ? "bg-emerald-100 text-emerald-800"
      : "bg-amber-100 text-amber-800";

  return <span className={`${base} ${styles}`}>Badge</span>;
}
```

## 12. Les classes utilitaires avancees

### Arbitrary values

Tailwind permet des valeurs personnalisees.

```html
<div class="w-[320px] rounded-[24px] bg-[#0f172a]">
  Custom
</div>
```

### Arbitrary properties

```html
<div class="[mask-image:linear-gradient(black,transparent)]">
  Texte
</div>
```

## 13. Les themes et la configuration

Tailwind se personnalise via le fichier de configuration.

On peut definir:
- des couleurs de marque
- des breakpoints custom
- des fonts
- des ombres
- des plugins

Exemple conceptuel:

```js
export default {
  theme: {
    extend: {
      colors: {
        brand: {
          500: '#2563eb',
          600: '#1d4ed8'
        }
      }
    }
  }
}
```

## 14. Dark mode

```html
<div class="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
  Contenu
</div>
```

Tailwind peut gerer le mode sombre avec une strategie basee sur la classe ou sur le systeme.

## 15. Les layouts courants

### Page centree

```html
<div class="min-h-screen grid place-items-center bg-slate-50 p-6">
  <div class="w-full max-w-lg rounded-2xl bg-white p-8 shadow-lg">Content</div>
</div>
```

### Sidebar + contenu

```html
<div class="flex min-h-screen">
  <aside class="w-64 border-r p-4">Sidebar</aside>
  <main class="flex-1 p-6">Content</main>
</div>
```

### Header, contenu, footer

```html
<div class="min-h-screen flex flex-col">
  <header class="border-b p-4">Header</header>
  <main class="flex-1 p-6">Main</main>
  <footer class="border-t p-4">Footer</footer>
</div>
```

## 16. Forms avec Tailwind

```html
<form class="space-y-4 rounded-2xl border bg-white p-6">
  <div>
    <label class="mb-2 block text-sm font-medium text-slate-700">Email</label>
    <input
      class="w-full rounded-lg border border-slate-300 px-4 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
      type="email"
    />
  </div>
  <button class="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
    Envoyer
  </button>
</form>
```

## 17. Animations et transitions

```html
<div class="transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg">
  Hover me
</div>
```

Classes utiles:
- `transition`
- `transition-colors`
- `duration-150`
- `ease-in-out`
- `animate-pulse`
- `animate-spin`

## 18. Pseudo-elements et groupes

```html
<div class="group rounded-xl border p-4 hover:bg-slate-50">
  <h3 class="text-lg font-semibold group-hover:text-blue-600">Titre</h3>
</div>
```

`group` et `peer` sont tres pratiques pour coordonner plusieurs elements.

## 19. Quand eviter de tout mettre dans le JSX

Tailwind ne veut pas dire qu'on doit garder tout le style inline a l'infini.

Bonnes pratiques:
- factoriser les composants repetes
- creer des variantes propres
- utiliser des helpers de composition si le projet grossit
- garder une convention de classement des classes

## 20. Ordre des classes

Il n'y a pas une obligation stricte, mais il est utile d'adopter un ordre stable:
- layout
- dimension
- espacement
- couleur
- typographie
- effets
- etats

Cela rend les composants plus lisibles.

## 21. Comparaison avec CSS classique

Tailwind est interessant quand:
- on veut aller vite
- on travaille en equipe
- on construit beaucoup de composants UI
- on veut un design system coherent

CSS classique reste utile pour:
- animations complexes
- styles tres specifiques
- bibliotheques existantes
- logique visuelle globale

Souvent, les deux se combinent tres bien.

## 22. Exemple complet en React

```tsx
export function Hero() {
  return (
    <section className="min-h-[60vh] bg-slate-950 px-6 py-20 text-white">
      <div className="mx-auto max-w-4xl">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
          Tailwind CSS
        </p>
        <h1 className="mt-4 text-4xl font-bold leading-tight md:text-6xl">
          Construire une interface rapide et cohérente.
        </h1>
        <p className="mt-6 max-w-2xl text-slate-300">
          Les classes utilitaires permettent de composer un design propre sans ecrire beaucoup de CSS.
        </p>
        <div className="mt-8 flex gap-4">
          <button className="rounded-lg bg-white px-5 py-3 font-medium text-slate-950 hover:bg-slate-200">
            Commencer
          </button>
          <button className="rounded-lg border border-slate-700 px-5 py-3 font-medium text-white hover:bg-slate-900">
            Documentation
          </button>
        </div>
      </div>
    </section>
  );
}
```

## 23. A retenir

Tailwind CSS permet de construire des interfaces tres rapidement avec des classes utilitaires. Bien utilise, il rend les composants faciles a composer, a rendre responsives et a harmoniser dans une application React.
