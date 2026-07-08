# Bases de React

## Objectif
Ce document résume ce qu'il faut savoir pour bien débuter avec React.

## 1. C'est quoi React ?
React est une bibliothèque JavaScript pour construire des interfaces utilisateur avec des composants.

Les idées à retenir :
- Une interface est découpée en petits blocs réutilisables.
- L'UI est décrite à partir de l'état de l'application.
- Quand l'état change, React met à jour l'affichage.

## 2. Les composants
Un composant est une fonction qui retourne du JSX.

```tsx
function Welcome() {
  return <h1>Bonjour React</h1>;
}
```

Un composant peut recevoir des props.

```tsx
type ButtonProps = {
  label: string;
};

function Button({ label }: ButtonProps) {
  return <button>{label}</button>;
}
```

## 3. Le JSX
Le JSX ressemble à du HTML, mais c'est du JavaScript.

À savoir :
- `className` remplace `class`
- les expressions JavaScript s'écrivent entre `{}`
- un composant doit retourner un seul bloc racine

```tsx
function Profile() {
  const name = "Maya";

  return (
    <div>
      <h2>{name}</h2>
      <p>Bienvenue sur React</p>
    </div>
  );
}
```

## 4. Les props
Les props servent à passer des données du parent vers l'enfant.

```tsx
function Greeting({ name }: { name: string }) {
  return <p>Salut {name}</p>;
}
```

Points importants :
- Les props sont en lecture seule
- Un enfant ne doit pas modifier ses props directement
- Les props servent à rendre un composant réutilisable

## 5. Le state
Le state permet de stocker une valeur qui peut changer.

```tsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      Compteur : {count}
    </button>
  );
}
```

À retenir :
- `useState` déclenche un re-rendu quand la valeur change
- Il faut éviter de modifier l'état directement
- Pour un calcul basé sur l'ancien état, utiliser la forme fonctionnelle

```tsx
setCount((previous) => previous + 1);
```

## 6. Les événements
On attache des événements avec des fonctions.

```tsx
function Clicker() {
  const handleClick = () => {
    console.log("Clic");
  };

  return <button onClick={handleClick}>Cliquer</button>;
}
```

## 7. Les listes et les clés
Pour afficher une liste, on utilise `map`.

```tsx
function TodoList() {
  const items = ["Apprendre JSX", "Comprendre state", "Faire un projet"];

  return (
    <ul>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
```

La clé `key` doit être unique et stable.

## 8. Le cycle de vie simple
Dans les composants fonctionnels, on pense surtout en termes de :
- rendu
- mise à jour
- nettoyage

Pour les effets secondaires, on utilise `useEffect`.

```tsx
import { useEffect } from "react";

useEffect(() => {
  document.title = "Ma page";
}, []);
```

## 9. Les bases du typage avec TypeScript
Si le projet utilise TypeScript, il faut apprendre à typer :
- les props
- les états
- les fonctions de gestion
- les objets renvoyés par une API

```tsx
type User = {
  id: number;
  name: string;
};

const [user, setUser] = useState<User | null>(null);
```

## 10. Ce qu'il faut bien comprendre avant d'aller plus loin
- Les composants sont des fonctions
- Les props descendent du parent vers l'enfant
- Le state est local au composant
- Un changement de state provoque un nouveau rendu
- `useEffect` sert aux effets secondaires
- Les listes doivent avoir des clés

## 11. Erreurs fréquentes au début
- Modifier directement un state
- Oublier la prop `key` dans une liste
- Mettre de la logique compliquée dans le rendu
- Confondre props et state
- Appeler les hooks dans une condition

## 12. Mini check-list débutant
Avant de passer à un niveau supérieur, il faut savoir :
- créer un composant
- passer des props
- utiliser `useState`
- écouter un événement
- afficher une liste
- utiliser `useEffect` simple
- comprendre la différence entre props et state

## 13. Résumé rapide
Si tu débutes, concentre-toi d'abord sur :
1. JSX
2. Composants
3. Props
4. State
5. `useEffect`
6. Listes et clés
7. TypeScript de base
