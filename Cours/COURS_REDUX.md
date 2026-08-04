# Cours Redux

## 1. C'est quoi Redux ?

Redux est une bibliotheque de gestion d'etat previsible pour les applications JavaScript.

Elle permet de centraliser l'etat global d'une application dans un store unique ou structure de store bien organisee.

## 2. Pourquoi utiliser Redux ?

Redux est utile quand:
- plusieurs composants partagent les memes donnees
- l'etat devient complexe
- on veut un flux de donnees clair
- on a besoin de debug plus simple
- on veut des regles explicites pour les modifications d'etat

## 3. Les trois principes de Redux

### 1. Une seule source de verite

L'etat global est centralise dans un store.

### 2. L'etat est en lecture seule

On ne modifie pas le store directement.

### 3. Les changements passent par des actions pures

On decrit ce qui s'est passe, puis Redux calcule le nouvel etat.

## 4. Le flux Redux

Le flux classique est:
1. un composant dispatch une action
2. le reducer recoit l'action
3. le reducer retourne un nouvel etat
4. le store est mis a jour
5. les composants se re-rendent avec les nouvelles donnees

## 5. Les actions

Une action est un objet qui decrit un evenement.

Exemple:

```js
{
  type: "counter/increment"
}
```

Une action peut aussi contenir des donnees:

```js
{
  type: "todos/add",
  payload: "Apprendre Redux"
}
```

## 6. Les reducers

Un reducer est une fonction pure qui calcule le nouvel etat.

```js
function counterReducer(state = { value: 0 }, action) {
  switch (action.type) {
    case "counter/increment":
      return { value: state.value + 1 };
    default:
      return state;
  }
}
```

Un reducer ne doit pas modifier directement le state existant.

## 7. Le store

Le store contient l'etat global et permet:
- de lire l'etat
- de dispatch des actions
- d'ecouter les changements

## 8. Redux moderne avec Redux Toolkit

Aujourd'hui, on utilise tres souvent Redux Toolkit plutot que Redux brut.

Redux Toolkit simplifie:
- la creation du store
- la creation des reducers
- la gestion des actions
- les mises a jour immuables

## 9. Exemple avec `createSlice`

```ts
import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",
  initialState: { value: 0 },
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
    decrement: (state) => {
      state.value -= 1;
    }
  }
});

export const { increment, decrement } = counterSlice.actions;
export default counterSlice.reducer;
```

Avec Redux Toolkit, on ecrit un code plus compact.

## 10. Le store avec Redux Toolkit

```ts
import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./counterSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer
  }
});
```

## 11. Utiliser Redux dans React

On branche souvent Redux avec `react-redux`.

### Lire l'etat

```tsx
import { useSelector } from "react-redux";

export default function Counter() {
  const value = useSelector((state: any) => state.counter.value);

  return <p>{value}</p>;
}
```

### Envoyer une action

```tsx
import { useDispatch } from "react-redux";
import { increment } from "./counterSlice";

export default function CounterButton() {
  const dispatch = useDispatch();

  return <button onClick={() => dispatch(increment())}>+1</button>;
}
```

## 12. Le selector

Un selector sert a lire une partie precise du store.

Exemple:

```ts
const selectCounterValue = (state: any) => state.counter.value;
```

Les selectors rendent le code plus lisible et plus reutilisable.

## 13. Les state slices

On divise souvent l'etat global en tranches.

Exemples:
- `auth`
- `user`
- `cart`
- `counter`
- `products`

Chaque slice gere une partie du state.

## 14. L'immuabilite

Redux fonctionne mieux quand l'etat est mis a jour de facon immuable.

C'est ce qui permet:
- un comportement previsible
- un debug plus simple
- un historique fiable

Redux Toolkit aide beaucoup a respecter ce principe.

## 15. Les cas d'usage de Redux

Redux est tres utile pour:
- panier e-commerce
- authentification
- preferences globales
- dashboards complexes
- etats partages entre beaucoup de composants

## 16. Ce que Redux ne remplace pas

Redux ne remplace pas tout.

Il ne sert pas forcement pour:
- l'etat local simple d'un composant
- un formulaire tres simple
- des valeurs purement visuelles et temporaires

Pour ces cas, `useState` suffit souvent.

## 17. Les middleware

Redux peut utiliser des middleware pour gerer:
- les logs
- les requetes async
- les effets de bord
- certaines validations

## 18. Les requetes asynchrones

Avec Redux Toolkit, on peut gerer l'asynchrone via:
- `createAsyncThunk`
- RTK Query
- middleware personnalises

## 19. Redux et debuggage

Un avantage majeur de Redux est la possibilite de suivre les actions et les changements d'etat de maniere tres claire.

Cela aide a comprendre:
- qui a modifie l'etat
- quand il a change
- pourquoi il a change

## 20. Bonnes pratiques

- garder le state global uniquement pour ce qui doit vraiment etre partage
- utiliser Redux Toolkit
- creer des slices petites et claires
- centraliser les selectors
- eviter de mettre du state inutile dans Redux

## 21. Erreurs frequentes

- mettre tout dans Redux sans besoin
- modifier directement le state en Redux brut
- creer des actions trop nombreuses et peu claires
- confondre state local et state global
- ecrire trop de logique dans les composants

## 22. Exemple mental simple

Redux fonctionne comme un bureau central:
- les composants envoient des demandes
- le store enregistre l'etat courant
- les reducers decident de la mise a jour
- les composants lisent la nouvelle version du state

## 23. A retenir

Redux est une solution solide pour gerer un state global complexe de facon previsible. Avec Redux Toolkit, il devient beaucoup plus simple a utiliser dans les applications React modernes.

RTK (redux toolkit)

npm install @reduxjs/toolkit react-redux
yarn add react-redux