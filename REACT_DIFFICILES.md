# React: Notions Difficiles

## Objectif
Ce document parle des sujets plus techniques de React, ceux qu'on rencontre quand on veut faire des applications complexes, performantes ou très bien structurées.

## 1. Le rendering mental model
Comprendre React demande de savoir ce qui se passe pendant le rendu.

Points clés :
- un composant est une fonction
- un rendu est une exécution du composant
- quand le state change, le composant est réévalué
- React compare ensuite l'ancien et le nouveau résultat

Ce point est essentiel pour comprendre les re-renders, les optimisations et les bugs liés aux effets.

## 2. Closure et dépendances
Beaucoup de bugs React viennent des closures.

Exemple :
```tsx
useEffect(() => {
  const id = setInterval(() => {
    console.log(count);
  }, 1000);

  return () => clearInterval(id);
}, []);
```

Ici, si `count` change, l'effet ne voit pas forcément la dernière valeur.

Ce qu'il faut comprendre :
- une fonction capture les valeurs présentes au moment où elle est créée
- les dépendances d'un hook doivent refléter les valeurs utilisées
- ignorer les dépendances peut créer des bugs subtils

## 3. Synchronisation avec des systèmes externes
React devient plus difficile dès qu'il faut synchroniser l'UI avec :
- une API
- un websocket
- le local storage
- le DOM natif
- une librairie externe

Il faut alors gérer :
- le cycle de vie
- le nettoyage
- les mises à jour concurrentes
- la cohérence de l'état

## 4. Concurrency et transitions
Les fonctionnalités concurrentes permettent de rendre l'interface plus fluide.

Hooks à connaître :
- `useTransition`
- `useDeferredValue`
- `Suspense`

Ces outils servent à différer des mises à jour non urgentes et améliorer l'expérience utilisateur.

À retenir :
- toutes les mises à jour n'ont pas la même priorité
- certaines interfaces doivent rester réactives pendant qu'un calcul lourd se termine

## 5. Suspense
`Suspense` permet d'attendre une ressource avant d'afficher une partie de l'interface.

C'est utile pour :
- le lazy loading
- le chargement de certaines données
- la gestion de fallback UI

Exemple :
```tsx
import { Suspense, lazy } from "react";

const Dashboard = lazy(() => import("./Dashboard"));

function App() {
  return (
    <Suspense fallback={<p>Chargement...</p>}>
      <Dashboard />
    </Suspense>
  );
}
```

## 6. Error Boundaries
Les error boundaries attrapent certaines erreurs de rendu pour éviter qu'une app entière casse.

Ils sont utiles pour :
- afficher une UI de secours
- limiter l'impact d'un bug
- améliorer la résilience

Important :
- ils se font souvent avec des composants de classe ou des solutions dédiées
- ils ne remplacent pas la gestion classique des erreurs métier

## 7. Rendu conditionnel avancé
Quand les interfaces deviennent complexes, il faut structurer proprement les branches de rendu.

Bonnes approches :
- créer des sous-composants dédiés aux états
- extraire la logique conditionnelle
- éviter les gros blocs `if` imbriqués

## 8. State management à grande échelle
Au-delà du state local, il faut parfois un vrai système de gestion de données.

Options fréquentes :
- Context bien découpé
- `useReducer`
- librairies comme Redux, Zustand ou React Query selon le besoin

À comprendre :
- state UI
- state serveur
- state dérivé
- cache
- invalidation

## 9. Server State vs Client State
C'est un point majeur pour les applications sérieuses.

- Client state : sélection, ouverture de modal, thème, filtres locaux
- Server state : données venant d'une API, cache, synchronisation, refetch

Mélanger les deux mène souvent à du code difficile à maintenir.

## 10. Optimisation fine des performances
Quand une app est grande, il faut comprendre :
- le coût d'un re-render
- la propagation des props
- la stabilité des références
- la virtualisation des listes
- le découpage du code

Sujets à connaître :
- `React.memo`
- `useMemo`
- `useCallback`
- `useDeferredValue`
- lazy loading
- virtualisation

Mais il faut les utiliser avec mesure.

## 11. Portals
Les portals permettent de rendre un composant en dehors de la hiérarchie DOM normale.

Utiles pour :
- modales
- tooltips
- menus flottants

Ils deviennent importants quand le positionnement et les couches d'affichage comptent.

## 12. Composants contrôlés très complexes
Les formulaires avancés demandent souvent :
- validation en temps réel
- gestion des erreurs par champ
- dépendances entre champs
- état de soumission
- restauration de formulaire

Dans ces cas, il vaut mieux structurer le form state avec soin ou utiliser une librairie adaptée.

## 13. Patterns d'architecture difficiles
Tu dois commencer à connaître :
- compound components
- render props
- higher-order components
- inversion de contrôle
- séparation domaine / UI

Ces patterns servent à construire des APIs de composants plus puissantes, mais ils compliquent aussi la lecture si on les utilise trop tôt.

## 14. Les pièges les plus subtils
- effet qui tourne en boucle
- dépendance oubliée dans un hook
- valeur stale dans une closure
- re-renders en cascade
- état dupliqué à plusieurs endroits
- logique métier dans le composant visuel
- cache incohérent entre UI et serveur

## 15. Ce qu'il faut maîtriser à ce niveau
Un développeur avancé doit être capable de :
- analyser le comportement de rendu
- comprendre pourquoi un composant re-render
- gérer les effets et leur nettoyage
- choisir entre state local, contexte, reducer ou librairie
- structurer des features complexes
- optimiser seulement quand c'est nécessaire

## 16. Résumé rapide
Les sujets difficiles servent surtout à :
1. comprendre profondément le fonctionnement de React
2. gérer des cas complexes de données et de synchronisation
3. améliorer les performances sans casser la lisibilité
4. concevoir une architecture robuste pour des projets grands ou durables
