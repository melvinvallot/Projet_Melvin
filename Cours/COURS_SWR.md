# Cours SWR

## 1. C'est quoi SWR ?

SWR est une bibliotheque de data fetching pour React. Son nom vient de "Stale-While-Revalidate".

L'idee est simple:
- afficher rapidement une valeur disponible
- revalider ensuite en arriere-plan
- garder l'interface reactive et fraiche

## 2. Le probleme que SWR resout

Quand on recupere des donnees, on veut souvent:
- afficher un resultat rapidement
- eviter les rechargements inutiles
- garder les donnees a jour
- simplifier la gestion du loading et des erreurs

SWR aide a faire cela sans beaucoup de code.

## 3. Le principe stale-while-revalidate

Le comportement peut se resumer ainsi:
1. afficher une donnees cachee si elle existe
2. lancer une nouvelle requete
3. remplacer ensuite l'ancienne valeur par la nouvelle

Cela donne une interface plus rapide et plus agreable.

## 4. Exemple de base

```tsx
import useSWR from "swr";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function Users() {
  const { data, error, isLoading } = useSWR("/api/users", fetcher);

  if (isLoading) return <p>Chargement...</p>;
  if (error) return <p>Erreur de chargement.</p>;

  return (
    <ul>
      {data.map((user: { id: number; name: string }) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

## 5. Les retours de `useSWR`

SWR fournit souvent:
- `data`
- `error`
- `isLoading`
- `mutate`

## 6. Le fetcher

Le fetcher est la fonction qui charge les donnees.

```ts
const fetcher = async (url: string) => {
  const response = await fetch(url);
  if (!response.ok) throw new Error("Erreur HTTP");
  return response.json();
};
```

## 7. Pourquoi SWR est pratique ?

- code court
- cache integre
- revalidation automatique
- bonne experience utilisateur
- facile a utiliser dans React et Next.js

## 8. La mise en cache

SWR memorise les donnees pour eviter de refaire les memes requetes inutilement.

Cela permet:
- de revenir rapidement sur une page
- d'afficher des donnees quasi instantanement
- de reduire les appels reseau

## 9. La revalidation

SWR peut revalider dans plusieurs cas:
- quand on revient sur la fenetre
- quand un composant remonte
- quand on change de cle
- quand on appele `mutate`

## 10. `mutate`

`mutate` sert a rafraichir ou modifier le cache.

```tsx
import useSWR from "swr";

export default function CounterData() {
  const { data, mutate } = useSWR("/api/count", fetcher);

  return (
    <button onClick={() => mutate()}>
      Recharger {data?.value}
    </button>
  );
}
```

## 11. Donnees optimistes

On peut mettre a jour l'interface avant meme la reponse serveur.

C'est utile pour:
- un ressenti plus rapide
- des interactions fluides
- des formulaires ou boutons d'action

## 12. SWR avec POST ou mutation

SWR est surtout centre sur la lecture, mais on peut l'utiliser avec des actions de mise a jour en combinant `mutate` et des requetes `fetch`.

## 13. Les cles

La cle identifie la ressource a charger.

Exemples:
- `"/api/users"`
- `"/api/posts/1"`
- `null` pour desactiver le chargement tant qu'une condition n'est pas remplie

## 14. Le chargement conditionnel

```tsx
const { data } = useSWR(userId ? `/api/users/${userId}` : null, fetcher);
```

Cela evite de lancer une requete avant d'avoir l'identifiant.

## 15. La gestion des erreurs

```tsx
if (error) {
  return <p>Une erreur est survenue</p>;
}
```

SWR simplifie cette logique par rapport a une gestion manuelle du state.

## 16. SWR dans Next.js

SWR est tres utile dans Next:
- pour des donnees cote client
- pour rafraichir des vues deja affichees
- pour combiner rendu serveur et hydratation dynamique

## 17. Quand utiliser SWR ?

SWR est un bon choix pour:
- dashboards
- listes de donnees qui changent souvent
- pages qui doivent rester reactives
- interfaces qui gagnent a avoir du cache

## 18. Quand ne pas l'utiliser seul ?

Si ton besoin inclut beaucoup de logique serveur, mutation complexe, synchronisation avancée ou gestion d'etat global, il peut etre utile de le combiner avec une autre solution.

## 19. Bonnes pratiques

- isoler le fetcher
- utiliser des cles claires
- gerer loading et error proprement
- revalider apres une mutation
- ne pas surcharger le composant de logique reseau

## 20. A retenir

SWR est une solution legere et efficace pour recuperer des donnees dans React avec cache, revalidation et une interface rapide a mettre en place.

yarn add swr