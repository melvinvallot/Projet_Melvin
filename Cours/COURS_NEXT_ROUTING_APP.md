# Cours Next.js - App Router

## 1. C'est quoi l'App Router ?

L'App Router est le systeme de routage moderne de Next.js base sur le dossier `app`.

Il remplace progressivement l'ancien systeme `pages` dans les projets modernes.

## 2. Le principe du routage par dossier

Chaque dossier represente souvent une route.

Exemple:

```txt
app/
  page.tsx
  about/
    page.tsx
  blog/
    page.tsx
```

Cela donne:
- `/` pour `app/page.tsx`
- `/about` pour `app/about/page.tsx`
- `/blog` pour `app/blog/page.tsx`

## 3. La page racine

```tsx
export default function HomePage() {
  return <h1>Accueil</h1>;
}
```

Le fichier `page.tsx` definit le contenu d'une route.

## 4. Les layouts

Le fichier `layout.tsx` permet de partager une structure commune entre plusieurs pages.

```tsx
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <header>Header commun</header>
        {children}
        <footer>Footer commun</footer>
      </body>
    </html>
  );
}
```

Les layouts evitent de dupliquer le meme squelette partout.

## 5. Les routes imbriquees

On peut organiser l'app avec des routes plus profondes.

Exemple:

```txt
app/
  dashboard/
    page.tsx
    settings/
      page.tsx
```

Routes obtenues:
- `/dashboard`
- `/dashboard/settings`

## 6. Les segments dynamiques

On peut creer des routes dynamiques avec des crochets.

```txt
app/posts/[id]/page.tsx
```

Cela represente par exemple:
- `/posts/1`
- `/posts/42`

Exemple:

```tsx
export default function PostPage({ params }: { params: { id: string } }) {
  return <h1>Post {params.id}</h1>;
}
```

## 7. Les routes dynamiques multiples

```txt
app/shop/[category]/[productId]/page.tsx
```

Cela permet de construire des URLs tres structurées.

## 8. Les segments optionnels et catch-all

Next permet aussi des routes plus flexibles.

Exemples:
- `[...slug]` pour capturer plusieurs segments
- `[[...slug]]` pour capturer zero ou plusieurs segments

## 9. Navigation entre les pages

On utilise souvent le composant `Link`.

```tsx
import Link from "next/link";

export default function Menu() {
  return <Link href="/about">A propos</Link>;
}
```

`Link` permet une navigation cote client plus fluide.

## 10. Les fichiers speciaux

### `loading.tsx`

Affiche une interface pendant le chargement.

### `error.tsx`

Gere une erreur de segment.

### `not-found.tsx`

Personnalise la 404.

### `template.tsx`

Similaire au layout mais se re-rend plus souvent.

## 11. Les route handlers

Dans l'App Router, on peut creer des endpoints serveur.

Exemple:

```txt
app/api/products/route.ts
```

On peut y gerer:
- `GET`
- `POST`
- `PUT`
- `DELETE`

## 12. Les composants serveur et client

Par defaut, les composants sont souvent serveur.

Pour un composant client:

```tsx
"use client";
```

On en a besoin pour:
- le state
- les evenements
- les effets
- les interactions navigateur

## 13. Les parametres de route

Dans l'App Router, `params` permet de recuperer la partie dynamique de l'URL.

Exemple:

```tsx
export default function UserPage({ params }: { params: { id: string } }) {
  return <p>User ID: {params.id}</p>;
}
```

## 14. Les avantages de l'App Router

- structure claire par dossier
- layouts imbriques
- rendu flexible
- meilleure integration serveur
- organisation plus moderne

## 15. Les erreurs courantes

- oublier `"use client"` quand on utilise `useState`
- confondre `page.tsx` et `layout.tsx`
- mal organiser les routes imbriquees
- oublier les conventions de nommage de Next

## 16. Exemple de mini-arborescence

```txt
app/
  layout.tsx
  page.tsx
  about/
    page.tsx
  blog/
    page.tsx
    [id]/
      page.tsx
```

## 17. A retenir

L'App Router de Next.js permet de construire des applications bien organisees avec un routage base sur les dossiers, des layouts partages, des routes dynamiques et des composants serveur/client.