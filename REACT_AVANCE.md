# React Avancé

## Objectif
Ce document couvre les notions à connaître pour construire des applications React plus solides, plus propres et plus maintenables.

## 1. Composition avancée
React fonctionne très bien quand on compose plusieurs petits composants simples.

Bon réflexe :
- découper l'interface en blocs réutilisables
- éviter les composants trop gros
- séparer la logique et l'affichage quand c'est possible

## 2. Custom Hooks
Les hooks personnalisés permettent de réutiliser de la logique.

```tsx
import { useEffect, useState } from "react";

function useFetch<T>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;

    async function load() {
      setLoading(true);
      const response = await fetch(url);
      const json = (await response.json()) as T;

      if (alive) {
        setData(json);
        setLoading(false);
      }
    }

    load();

    return () => {
      alive = false;
    };
  }, [url]);

  return { data, loading };
}
```

À retenir :
- un custom hook commence souvent par `use`
- il doit respecter les règles des hooks
- il sert à extraire une logique répétée

## 3. useEffect en pratique
`useEffect` est souvent mal utilisé au début.

Il faut savoir :
- un effet n'est pas fait pour calculer une valeur dérivée
- il sert aux effets secondaires
- il faut gérer le nettoyage si nécessaire

Exemples d'usages :
- appel API
- abonnement à un événement
- synchronisation avec le `document.title`
- timers

## 4. useMemo et useCallback
Ces hooks servent à éviter certains recalculs ou recréations inutiles.

### useMemo
```tsx
const filteredUsers = useMemo(() => {
  return users.filter((user) => user.active);
}, [users]);
```

### useCallback
```tsx
const handleSelect = useCallback((id: number) => {
  setSelectedId(id);
}, []);
```

Important :
- ils ne doivent pas être utilisés partout
- ils sont utiles quand il y a un vrai coût ou des problèmes de re-rendu

## 5. useReducer
`useReducer` devient intéressant quand le state a plusieurs transitions possibles.

```tsx
type State = { count: number };

type Action =
  | { type: "increment" }
  | { type: "decrement" }
  | { type: "reset" };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };
    case "reset":
      return { count: 0 };
  }
}
```

Utile pour :
- formulaires complexes
- logique métier plus riche
- transitions d'état bien définies

## 6. Contexte
`useContext` permet d'éviter le prop drilling.

```tsx
const ThemeContext = createContext("light");
```

Bon usage :
- thème
- utilisateur connecté
- langue
- configuration globale

Attention :
- trop de contexte peut rendre l'architecture confuse
- le contexte ne remplace pas toujours un vrai store

## 7. Formulaires contrôlés
Les inputs contrôlés sont une base importante.

```tsx
function Form() {
  const [email, setEmail] = useState("");

  return (
    <input
      value={email}
      onChange={(event) => setEmail(event.target.value)}
    />
  );
}
```

À savoir :
- la valeur de l'input vient du state
- l'input envoie ses changements via `onChange`
- on contrôle mieux la validation et les erreurs

## 8. Chargement et gestion d'erreurs
Une application sérieuse gère :
- le chargement
- l'erreur
- le succès
- l'état vide

```tsx
if (loading) return <p>Chargement...</p>;
if (error) return <p>Erreur</p>;
if (!data) return <p>Aucune donnée</p>;
```

## 9. Architecture des composants
Tu dois apprendre à penser en couches :
- composants de présentation
- composants conteneurs
- hooks de logique
- services API

Cette séparation rend le code plus simple à faire évoluer.

## 10. Routing
Si l'application grossit, il faut un système de navigation, souvent avec React Router.

À connaître :
- routes publiques et privées
- paramètres d'URL
- navigation programmatique
- pages imbriquées

## 11. Performance de base
Les optimisations utiles sont :
- éviter les rendus inutiles
- bien choisir où stocker le state
- ne pas surutiliser le contexte
- découper les composants lourds

## 12. Ce qu'un développeur intermédiaire doit savoir
- créer des custom hooks
- gérer des formulaires propres
- utiliser `useReducer`
- comprendre le contexte
- structurer une app en plusieurs couches
- gérer chargement et erreurs
- éviter les re-rendus inutiles

## 13. À éviter
- tout mettre dans un seul composant
- utiliser `useEffect` pour calculer des valeurs simples
- mettre du state partout sans raison
- abuser de `useMemo` et `useCallback`
- utiliser le contexte comme un fourre-tout

## 14. Résumé rapide
Le niveau avancé consiste surtout à :
1. mieux structurer le code
2. réutiliser la logique avec des custom hooks
3. gérer des états plus riches
4. mieux organiser les formulaires et les données
5. éviter les pièges de performance et d'architecture
