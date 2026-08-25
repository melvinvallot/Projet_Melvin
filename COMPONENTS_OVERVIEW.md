# Project Component Map — counter

## But du projet
Application React minimal montrant plusieurs composants UI (compteur, jeux, todo, bouton API) et l'utilisation de Redux Toolkit pour l'état, SWR pour le fetch, et un thème global.

---

## Arbre des composants (fichiers et rôle)

- **Entrée & CSS**
  - [src/main.tsx](src/main.tsx) — point d'entrée : importe `index.css` et monte `App`.
  - [src/index.css](src/index.css) — fichier d'entrée CSS (contient les directives Tailwind et des styles fallback pour l'overlay).

- **Top level / routing / providers**
  - [src/App.tsx](src/App.tsx) — composant principal : navigation, routes, titre dynamiquement mis à jour, rend `Overlay1` et encapsule `ThemeProvider` et `Provider` (Redux).
  - [src/Provider.tsx](src/Provider.tsx) — (présent dans le projet) wrapper éventuel autour de l'app / store (vérifier son usage si nécessaire).

- **Context & thème**
  - [src/ThemeContext.tsx](src/ThemeContext.tsx) — `ThemeProvider` : gestion du thème `light | dark` et export du `ThemeContext`.
  - [src/UseTheme.tsx](src/UseTheme.tsx) — hook `useTheme()` consommant le `ThemeContext`.

- **UI généraux / Overlays**
  - [src/Overlay1.tsx](src/Overlay1.tsx) — modal générique connecté au `overlay` slice du store; affiche `title` et `content` et dispatch `closeOverlay` pour fermer.

- **Fonctionnalités principales**
  - [src/BoutonApi.tsx](src/BoutonApi.tsx) — bouton et UI pour appeler l'API (SWR), ajoute/rafraîchit des photos, et dispatch `openOverlay` pour afficher les détails.
  - [src/Counter.tsx](src/Counter.tsx) — affichage du compteur principal (lit `state.counter`).
  - [src/CounterButton.tsx](src/CounterButton.tsx) — bouton utilitaire du compteur (si utilisé par `Counter`).
  - [src/TodoList.tsx](src/TodoList.tsx) — liste de todos connectée au `todolist` slice (ajout, toggle, filtre).

- **Jeux / widgets**
  - [src/Roulette.tsx](src/Roulette.tsx) — composant Roulette (UI/interaction locale).
  - [src/TicTacToe.tsx](src/TicTacToe.tsx) — jeu TicTacToe, utilise `Square.tsx` pour les cases.
  - [src/Square.tsx](src/Square.tsx) — case de TicTacToe.
  - [src/Timer.tsx](src/Timer.tsx) — minuteur/chronomètre.

- **Divers / utilitaires**
  - [src/Drawer.tsx](src/Drawer.tsx) — panneau latéral (UI); boutons associés : `ButtonDrawerTailwind.tsx`, etc.
  - [src/ProductList.tsx](src/ProductList.tsx) — exemple de liste d'items (si présent dans le projet).
  - [src/BoutonApiTailwind.tsx], [src/ButtonDrawerTailwind.tsx] — variantes UI orientées Tailwind.

- **Store (Redux Toolkit)** — dossier [src/store/](src/store/)
  - [src/store/store.ts](src/store/store.ts) / [src/store/store.js](src/store/store.js) — configuration du store et enregistrement des reducers.
  - [src/store/counterSlice.ts](src/store/counterSlice.ts) — slice `counter` (valeur, actions increment/decrement/reset).
  - [src/store/buttonSlice.ts](src/store/buttonSlice.ts) — gère l'état du bouton/API (count, loading, erreurs).
  - [src/store/todolistSlice.ts](src/store/todolistSlice.ts) — slice pour la Todo List (items, filtre, add/toggle/delete).
  - [src/store/overlaySlice.ts](src/store/overlaySlice.ts) — slice `overlay` (openOverlay / closeOverlay) — utilisé par `Overlay1` et `BoutonApi`.
  - [src/store/drawerSlice.ts](src/store/drawerSlice.ts) — état du drawer si utilisé.

---

## Connexions importantes (où et pourquoi)

- `Overlay1` ← `overlaySlice`
  - Où : `Overlay1.tsx` lit `state.overlay` via `useSelector` et dispatch `closeOverlay()`.
  - Pourquoi : centraliser le rendu d'un modal global et permettre à n'importe quel composant d'ouvrir un overlay via `openOverlay`.

- `BoutonApi` → `openOverlay` (dispatch)
  - Où : `BoutonApi.tsx` appelle `dispatch(openOverlay({ title, content }))` dans `handleTest`.
  - Pourquoi : afficher un détail d'image (ou message) dans le modal global.

- `TodoList` ↔ `todolistSlice`
  - Où : `TodoList.tsx` sélectionne `state.todolist` (ou `state.todoList` selon la clef) et dispatch les actions (add/toggle/delete/filter).
  - Pourquoi : garder l'état des todos centralisé et persistant via Redux.

- Composants UI locaux (Counter, Roulette, Timer, TicTacToe)
  - Où : composants autonomes dans `src/`.
  - Pourquoi : exemples/mini-apps pour démontrer le state local vs global.

---

## Définitions & technologies utilisées

- React — bibliothèque UI déclarative. Composants fonctionnels avec hooks (`useState`, `useEffect`, `useContext`).
- TypeScript — typage statique pour JS.
- Vite — bundler/dev server moderne utilisé pour `npm run dev`.
- Redux Toolkit (`@reduxjs/toolkit`) — simplifie la configuration de Redux (slices, createSlice, configureStore).
- react-redux — connecte les composants au store via `Provider`, `useSelector`, `useDispatch`.
- react-router / react-router-dom — routage côté client (gestion des `Routes` et `Link`).
- SWR — fetch data hook (caching, revalidation) utilisé dans `BoutonApi.tsx`.
- Tailwind CSS — utilitaires CSS (dans ce repo l'installation est partielle : `src/index.css` contient les directives, mais la compilation Tailwind peut ne pas être complètement installée). Pour cet ensemble, des classes fallback sont ajoutées afin d'assurer l'affichage sans Tailwind.
- PostCSS / Autoprefixer — pipeline CSS. `postcss.config.cjs` présent (ajusté pour éviter erreur si plugin tailwind absent).
- ESLint / TypeScript ESLint — linting et règles de code.

---

## Recommandations rapides

- Vérifier les clés reducers dans `store` : s'assurer que `Overlay1` lit la même clef (`overlay`) que celle enregistrée dans `store`.
- Tester l'ouverture de l'overlay : lancer le dev server puis sur la page `BoutonApi` cliquer sur "Tester l'overlay" ; vérifier la console pour `etat de l'overlay`.
- Si tu veux, je peux :
  - Générer un diagramme Mermaid de l'arbre des composants,
  - Ajouter des sections détaillées par fichier (export de types, shape des states),
  - Compléter la configuration Tailwind complètement (installer `@tailwindcss/postcss` si nécessaire).

---

Fichier généré automatiquement. Dis‑moi si tu veux que j'ajoute un diagramme visuel ou des détails par fichier (extraits de code, types).

## Diagramme (Mermaid)

```mermaid
graph TD
  App[App]
  App -->|wraps| Provider[Redux Provider]
  App -->|wraps| Theme[ThemeProvider]
  App -->|routing| Router[BrowserRouter]
  App --> Overlay1[Overlay1]

  Router --> Routes[Routes]
  Routes --> Home[Accueil]
  Routes --> CounterComp[Counter]
  Routes --> RouletteComp[Roulette]
  Routes --> TicTacToeComp[TicTacToe]
  Routes --> TimerComp[Timer]
  Routes --> TodoComp[TodoList]
  Routes --> BoutonComp[BoutonApi]

  Provider --> Store[store]
  Store --> counterSlice[counter]
  Store --> buttonSlice[button]
  Store --> todoSlice[todoList]
  Store --> overlaySlice[overlay]
  Store --> drawerSlice[drawer]

  BoutonComp -->|uses| SWR[SWR]
  BoutonComp -->|dispatches| overlaySlice
  Overlay1 -->|reads| overlaySlice

  Theme --> ThemeContext[ThemeContext]
  ThemeContext --> UseTheme[useTheme hook]

  CounterComp -->|reads| counterSlice
  TodoComp -->|reads/writes| todoSlice

``` 
