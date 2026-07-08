# Cours Next.js - Generalites

## 1. C'est quoi Next.js ?

Next.js est un framework React qui ajoute des fonctionnalites importantes pour construire des applications web modernes.

Il permet notamment de:
- organiser facilement les pages et les routes
- faire du rendu cote serveur
- optimiser le chargement des pages
- creer des API routes
- gerer les images, les fonts et le SEO plus facilement
- combiner rendu statique, dynamique et hybride

## 2. Pourquoi utiliser Next.js ?

React seul permet de construire des interfaces, mais Next.js ajoute une couche d'architecture et d'optimisation.

Avantages:
- meilleur SEO que beaucoup d'apps React classiques
- meilleur controle du rendu
- routing integre
- architecture plus claire
- bonnes performances par defaut

## 3. La structure generale d'un projet Next

Un projet Next contient souvent:
- un dossier `app` ou `pages`
- des composants reutilisables
- des fichiers de styles
- des fichiers utilitaires
- parfois un dossier `public`

Exemple de structure:

```txt
app/
  page.tsx
  layout.tsx
  about/
    page.tsx
components/
public/
styles/
```

## 4. Les bases a connaitre avant Next.js

Il faut bien comprendre:
- React
- JSX ou TSX
- props
- state
- useEffect
- fetch
- les composants reutilisables

## 5. Les points forts de Next.js

### Routage integre

Plus besoin de configurer React Router pour la plupart des cas simples.

### Rendu flexible

Next peut rendre les pages:
- cote serveur
- cote client
- de facon statique
- de facon dynamique

### Optimisations integrees

Next propose:
- optimisation des images
- chargement des fonts
- code splitting
- prefetch des liens

## 6. Les composants Server et Client

Avec le systeme moderne de Next, certains composants s'executent cote serveur par defaut.

Un composant client est declare avec:

```tsx
"use client";
```

On en a besoin pour:
- `useState`
- `useEffect`
- les handlers d'evenements
- certaines APIs du navigateur

## 7. Le role du serveur dans Next

Le serveur peut:
- preparer les donnees avant affichage
- generer du HTML plus vite
- reduire le travail du navigateur
- proteger certaines logiques

## 8. Les fichiers importants

### `layout.tsx`

Definit la structure commune de l'application.

### `page.tsx`

Definit une page.

### `loading.tsx`

Affiche un etat de chargement pendant le rendu.

### `error.tsx`

Affiche une interface en cas d'erreur.

### `not-found.tsx`

Personnalise la page 404.

## 9. Les API routes

Next permet de creer des routes serveur sans backend separe dans certains cas.

Exemple:
- `app/api/users/route.ts`

C'est utile pour:
- mocker des donnees
- faire de petites APIs
- centraliser de la logique serveur

## 10. Les cas d'usage typiques

Next.js est tres adapte pour:
- dashboards
- sites marketing
- blogs
- e-commerce
- applications hybrides avec front et backend leger

## 11. Quand Next est pertinent

Next est utile quand:
- le SEO compte
- le projet doit etre performant
- on veut une architecture moderne
- on a besoin de rendu serveur ou statique
- on veut un socle React plus complet

## 12. Quand il faut rester simple

Si ton app est une petite SPA sans besoin SEO ni serveur, React seul peut suffire.

Next apporte de la puissance, mais aussi plus de concepts.

## 13. Exemple simple

```tsx
export default function HomePage() {
  return (
    <main>
      <h1>Bonjour Next.js</h1>
      <p>Une page simple rendue avec Next.</p>
    </main>
  );
}
```

## 14. Bonnes pratiques

- bien separer le code serveur et client
- utiliser des composants reutilisables
- garder les pages simples
- exploiter le routing natif
- penser au SEO quand c'est utile
- charger les donnees au bon endroit

## 15. A retenir

Next.js est un framework React qui facilite le routing, le rendu serveur, l'optimisation et l'architecture globale d'une application web moderne.