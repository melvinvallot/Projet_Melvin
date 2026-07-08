# Guide Complet des Hooks React

## Table des matières
1. [Introduction](#introduction)
2. [Hooks fondamentaux](#hooks-fondamentaux)
3. [Hooks supplémentaires](#hooks-supplémentaires)
4. [Règles essentielles](#règles-essentielles)
5. [Bonnes pratiques](#bonnes-pratiques)
6. [Erreurs courantes](#erreurs-courantes)

---

## Introduction

Les **hooks** sont des fonctions spéciales qui permettent d'utiliser l'état et d'autres fonctionnalités de React dans les composants fonctionnels. Introduits en React 16.8, ils remplacent la nécessité des composants de classe.

### Pourquoi les hooks ?
- ✅ Code plus simple et réutilisable
- ✅ Meilleure logique d'organisation
- ✅ Pas besoin de comprendre `this` en JavaScript
- ✅ Sharage de la logique stateful entre composants

---

## Hooks Fondamentaux

### 1. `useState`

Permet d'ajouter un état local à un composant fonctionnel.

#### Syntaxe
```typescript
const [state, setState] = useState<Type>(initialValue);
```

#### Exemple basique
```typescript
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Incrémenter
      </button>
    </div>
  );
}
```

#### Points importants
- La valeur initiale ne s'exécute qu'au premier rendu
- La fonction de mise à jour (setState) peut recevoir une valeur ou une fonction
- Chaque appel à `setState` provoque un re-rendu

#### Mise à jour basée sur l'état précédent
```typescript
// ❌ Mauvais - peut être imprévisible
setCount(count + 1);

// ✅ Bon - utilise toujours la dernière valeur
setCount(prevCount => prevCount + 1);
```

#### État complexe
```typescript
const [user, setUser] = useState({
  name: 'John',
  age: 30
});

// Mise à jour d'une propriété
setUser(prevUser => ({
  ...prevUser,
  age: 31
}));
```

---

### 2. `useEffect`

Permet d'exécuter des effets secondaires (récupération de données, abonnements, modification du DOM, etc.).

#### Syntaxe
```typescript
useEffect(() => {
  // Code à exécuter
  
  return () => {
    // Nettoyage (optionnel)
  };
}, [dependencies]);
```

#### Cas 1 : Effet à chaque rendu
```typescript
useEffect(() => {
  console.log('Le composant s\'est rendu');
});
```

#### Cas 2 : Effet une seule fois (au montage)
```typescript
useEffect(() => {
  console.log('Composant monté');
  
  return () => {
    console.log('Composant démonté (nettoyage)');
  };
}, []); // Tableau vide = une seule exécution
```

#### Cas 3 : Effet quand une dépendance change
```typescript
useEffect(() => {
  console.log('userId a changé:', userId);
}, [userId]); // S'exécute quand userId change
```

#### Exemple complet : Récupération de données
```typescript
function UserProfile({ userId }: { userId: number }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true; // Évite les fuites mémoire

    const fetchUser = async () => {
      try {
        setLoading(true);
        const response = await fetch(`/api/users/${userId}`);
        const data = await response.json();
        
        if (isMounted) {
          setUser(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(err);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchUser();

    return () => {
      isMounted = false; // Nettoyage
    };
  }, [userId]);

  if (loading) return <p>Chargement...</p>;
  if (error) return <p>Erreur: {error.message}</p>;
  
  return <div>{user?.name}</div>;
}
```

#### Points importants sur le tableau de dépendances
```typescript
// Aucune dépendance = s'exécute à chaque rendu ❌
useEffect(() => { ... });

// Tableau vide = s'exécute une seule fois ✅
useEffect(() => { ... }, []);

// Avec dépendances = s'exécute si les dépendances changent ✅
useEffect(() => { ... }, [userId, userName]);
```

#### Nettoyage (Cleanup)
```typescript
useEffect(() => {
  const timer = setInterval(() => {
    console.log('Tick');
  }, 1000);

  // ✅ Important : nettoyer les ressources
  return () => {
    clearInterval(timer);
  };
}, []);
```

---

### 3. `useContext`

Permet d'accéder à une valeur de contexte sans prop drilling.

#### Création du contexte
```typescript
import { createContext, useState } from 'react';

export const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
```

#### Utilisation du contexte
```typescript
import { useContext } from 'react';
import { ThemeContext } from './ThemeProvider';

function MyComponent() {
  const { theme, setTheme } = useContext(ThemeContext);

  return (
    <div className={theme}>
      Thème actuel: {theme}
      <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
        Changer le thème
      </button>
    </div>
  );
}
```

#### Structure complète
```typescript
// App.tsx
import { ThemeProvider } from './ThemeProvider';
import MyComponent from './MyComponent';

function App() {
  return (
    <ThemeProvider>
      <MyComponent />
    </ThemeProvider>
  );
}
```

---

### 4. `useReducer`

Permet de gérer un état complexe avec une logique de réduction.

#### Syntaxe
```typescript
const [state, dispatch] = useReducer(reducer, initialState);
```

#### Exemple
```typescript
interface State {
  count: number;
}

type Action = 
  | { type: 'INCREMENT' }
  | { type: 'DECREMENT' }
  | { type: 'RESET' };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 };
    case 'DECREMENT':
      return { count: state.count - 1 };
    case 'RESET':
      return { count: 0 };
    default:
      return state;
  }
}

function Counter() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });

  return (
    <div>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: 'INCREMENT' })}>+</button>
      <button onClick={() => dispatch({ type: 'DECREMENT' })}>-</button>
      <button onClick={() => dispatch({ type: 'RESET' })}>Reset</button>
    </div>
  );
}
```

#### Quand utiliser useReducer ?
- État complexe avec plusieurs sous-valeurs
- Logique de mise à jour compliquée
- Besoin de passer la dispatch à des composants enfants
- Optimisation des performances (passer dispatch au lieu d'une fonction)

---

## Hooks Supplémentaires

### 5. `useCallback`

Mémorise une fonction pour éviter les re-rendus inutiles.

#### Problème
```typescript
function Parent() {
  const [count, setCount] = useState(0);

  // ❌ La fonction est recréée à chaque rendu
  const handleClick = () => {
    console.log('Cliqué');
  };

  return <Child onClick={handleClick} />;
}
```

#### Solution avec useCallback
```typescript
import { useCallback } from 'react';

function Parent() {
  const [count, setCount] = useState(0);

  // ✅ La fonction est mémorisée
  const handleClick = useCallback(() => {
    console.log('Cliqué');
  }, []); // Les dépendances sont importantes

  return <Child onClick={handleClick} />;
}
```

#### Avec dépendances
```typescript
const handleClick = useCallback(() => {
  console.log('UserId:', userId);
}, [userId]); // Se recréé si userId change
```

---

### 6. `useMemo`

Mémorise une valeur coûteuse en calcul.

#### Exemple
```typescript
import { useMemo } from 'react';

function ExpensiveComponent({ items }) {
  // ❌ Calcul refait à chaque rendu
  const sortedItems = items.sort((a, b) => a - b);

  // ✅ Calcul mémorisé
  const expensiveValue = useMemo(() => {
    return items.sort((a, b) => a - b);
  }, [items]);

  return <div>{expensiveValue.join(', ')}</div>;
}
```

#### Quand l'utiliser ?
- Calculs coûteux (tri, filtrage de listes énormes)
- Créer des objets/tableaux pour comparaison avec === 
- Passer des valeurs à des composants avec React.memo

---

### 7. `useRef`

Crée une référence mutable qui persiste entre les rendus.

#### Cas 1 : Accès au DOM
```typescript
import { useRef } from 'react';

function TextInput() {
  const inputRef = useRef(null);

  const focusInput = () => {
    inputRef.current?.focus();
  };

  return (
    <>
      <input ref={inputRef} />
      <button onClick={focusInput}>Focus</button>
    </>
  );
}
```

#### Cas 2 : Stocker une valeur mutable
```typescript
function Timer() {
  const countRef = useRef(0);

  const handleClick = () => {
    countRef.current++;
    console.log('Clics:', countRef.current); // La valeur persiste
  };

  return <button onClick={handleClick}>Cliquer</button>;
}
```

#### Différence entre useRef et useState
```typescript
// useState = provoque un re-rendu
const [count, setCount] = useState(0);

// useRef = NE provoque PAS de re-rendu
const countRef = useRef(0);
countRef.current++;
```

---

### 8. `useLayoutEffect`

Similaire à `useEffect` mais s'exécute **avant** la peinture du DOM.

```typescript
useLayoutEffect(() => {
  // S'exécute AVANT que le navigateur ne peigne
  // Utile pour mesurer le DOM
}, []);
```

#### Quand l'utiliser ?
- Mesurer la hauteur/largeur d'éléments
- Animations qui doivent être synchronisées avec le DOM
- Modifier le DOM avant que l'utilisateur ne le voit

---

### 9. `useTransition`

Permet de marquer une mise à jour comme non-urgente (Concurrent Features).

```typescript
import { useTransition } from 'react';

function SearchUsers() {
  const [isPending, startTransition] = useTransition();
  const [results, setResults] = useState([]);

  const handleSearch = (query) => {
    startTransition(async () => {
      const data = await fetch(`/api/search?q=${query}`);
      setResults(await data.json());
    });
  };

  return (
    <div>
      <input onChange={(e) => handleSearch(e.target.value)} />
      {isPending && <p>Chargement...</p>}
      <ul>
        {results.map(user => <li key={user.id}>{user.name}</li>)}
      </ul>
    </div>
  );
}
```

---

### 10. `useDeferredValue`

Repousse la mise à jour d'une valeur pour les mises à jour non-urgentes.

```typescript
import { useDeferredValue } from 'react';

function SearchResults({ query }) {
  const deferredQuery = useDeferredValue(query);

  return (
    <div>
      <input value={query} onChange={...} />
      <ul>
        {/* Utilise deferredQuery qui se met à jour plus tard */}
      </ul>
    </div>
  );
}
```

---

## Règles Essentielles

### 1. Les Rules of Hooks

#### ✅ À faire
```typescript
// Appelés au niveau racine du composant
function MyComponent() {
  const [state, setState] = useState(0);
  const value = useContext(Context);
  useEffect(() => { ... }, []);
}
```

#### ❌ À ne pas faire
```typescript
// ❌ Dans une boucle
for (let i = 0; i < 10; i++) {
  const [state, setState] = useState(0);
}

// ❌ Conditionnellement
if (condition) {
  const [state, setState] = useState(0);
}

// ❌ Dans une fonction imbriquée
function MyComponent() {
  function inner() {
    const [state, setState] = useState(0); // ❌
  }
}
```

---

### 2. Les dépendances

```typescript
// ❌ Mauvais : dépendance oubliée
useEffect(() => {
  console.log(userId); // userId n'est pas dans le tableau
}, []);

// ✅ Correct
useEffect(() => {
  console.log(userId);
}, [userId]);

// ✅ Pas de dépendance = une seule exécution
useEffect(() => {
  console.log('Monté');
}, []);
```

---

## Bonnes Pratiques

### 1. Extraction de la logique personnalisée (Custom Hooks)

```typescript
// ❌ Logique répétée
function Component1() {
  const [data, setData] = useState(null);
  
  useEffect(() => {
    fetch('/api/data').then(r => r.json()).then(setData);
  }, []);
  
  return <div>{data}</div>;
}

// ✅ Hook personnalisé
function useFetch(url) {
  const [data, setData] = useState(null);
  
  useEffect(() => {
    fetch(url).then(r => r.json()).then(setData);
  }, [url]);
  
  return data;
}

function Component1() {
  const data = useFetch('/api/data');
  return <div>{data}</div>;
}
```

### 2. Organiser la logique avec useEffect

```typescript
function Component() {
  // ✅ Plusieurs useEffect pour des responsabilités différentes
  useEffect(() => {
    // Initialiser
  }, []);
  
  useEffect(() => {
    // Gérer une dépendance
  }, [dependency]);
  
  useEffect(() => {
    // Nettoyer
    return () => {
      // Nettoyage
    };
  }, []);
}
```

### 3. Performance

```typescript
// ✅ Mémoiser les composants enfants
const ChildComponent = React.memo(({ value }) => {
  return <div>{value}</div>;
});

// ✅ Utiliser useCallback pour les event handlers
const Parent = () => {
  const handleClick = useCallback(() => {
    // ...
  }, []);
  
  return <ChildComponent onClick={handleClick} />;
};
```

---

## Erreurs Courantes

### Erreur 1 : Oublier le tableau de dépendances

```typescript
// ❌ S'exécute à chaque rendu (boucle infinie possible)
useEffect(() => {
  setData(fetchedData);
});

// ✅ S'exécute une seule fois
useEffect(() => {
  setData(fetchedData);
}, []);
```

### Erreur 2 : Ne pas nettoyer les abonnements

```typescript
// ❌ Fuite mémoire
useEffect(() => {
  const unsubscribe = subscribe(data => setData(data));
}, []);

// ✅ Nettoyage approprié
useEffect(() => {
  const unsubscribe = subscribe(data => setData(data));
  return () => unsubscribe();
}, []);
```

### Erreur 3 : Appeler les hooks conditionnellement

```typescript
// ❌ ERREUR !
if (isLoggedIn) {
  const [user, setUser] = useState(null);
}

// ✅ Correct
const [user, setUser] = useState(null);
if (isLoggedIn) {
  // utiliser user
}
```

### Erreur 4 : Oublier des dépendances

```typescript
// ❌ userId n'est pas dans les dépendances
useEffect(() => {
  fetchUser(userId);
}, []); // userId manquante !

// ✅ Correct
useEffect(() => {
  fetchUser(userId);
}, [userId]);
```

### Erreur 5 : Modifier directement l'état

```typescript
// ❌ Mutation directe
const [user, setUser] = useState({ name: 'John' });
user.name = 'Jane'; // ❌ Ne fonctionnera pas

// ✅ Créer un nouvel objet
setUser({ ...user, name: 'Jane' });
```

---

## Résumé Rapide

| Hook | Utilité |
|------|---------|
| `useState` | État local |
| `useEffect` | Effets secondaires |
| `useContext` | Accès au contexte |
| `useReducer` | État complexe |
| `useCallback` | Mémoriser une fonction |
| `useMemo` | Mémoriser une valeur |
| `useRef` | Référence mutable |
| `useLayoutEffect` | Effet avant le rendu |
| `useTransition` | Mises à jour non-urgentes |
| `useDeferredValue` | Reporter une mise à jour |

---

## Ressources

- [Documentation officielle React - Hooks](https://react.dev/reference/react/hooks)
- [Rules of Hooks](https://react.dev/reference/rules/rules-of-hooks)
- [Penser en React](https://react.dev/learn/thinking-in-react)

