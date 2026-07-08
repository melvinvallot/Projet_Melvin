# Cours complet : React, Fetch API et JavaScript asynchrone

## Introduction

Dans le développement web moderne, savoir récupérer et envoyer des données est une compétence essentielle. Que ce soit pour afficher une liste d’utilisateurs, charger des posts, ou soumettre un formulaire, il faut comprendre :

1. Comment fonctionne l’asynchrone en JavaScript.
2. Comment faire des requêtes HTTP avec la Fetch API.
3. Comment intégrer ces requêtes dans React sans bloquer l’interface.
4. Comment gérer les erreurs, le chargement et le nettoyage des effets.

Objectif pratique : construire une application React capable de charger une liste de posts, d’en ajouter un nouveau, et de gérer correctement les états de chargement et d’erreur.

---

## Partie 1 : JavaScript asynchrone

### 1.1 Les callbacks

Les callbacks sont l’ancienne manière de gérer des opérations asynchrones.

```js
// Exemple simple de callback
function fetchUser(userId, callback) {
  setTimeout(() => {
    const user = { id: userId, name: "Jean" };
    callback(null, user);
  }, 1000);
}

fetchUser(1, (err, user) => {
  if (err) console.error(err);
  else console.log(user);
});
```

Limites principales :

- Le code devient vite difficile à lire.
- La gestion des erreurs est moins élégante.
- L’imbrication de callbacks peut vite devenir compliquée.

### 1.2 Les Promises

Une Promise représente une opération asynchrone qui réussit ou échoue plus tard.

```js
function fetchUser(userId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (userId === 1) {
        resolve({ id: 1, name: "Jean" });
      } else {
        reject(new Error("Utilisateur non trouvé"));
      }
    }, 1000);
  });
}

fetchUser(1)
  .then(user => console.log(user))
  .catch(err => console.error(err))
  .finally(() => console.log("Terminé"));
```

À retenir :

- `.then()` pour le succès.
- `.catch()` pour l’erreur.
- `.finally()` pour exécuter du code dans tous les cas.

### 1.3 async/await

`async/await` rend le code plus lisible, presque comme du code synchrone.

```js
async function getUser() {
  try {
    const user = await fetchUser(1);
    console.log(user);
  } catch (err) {
    console.error(err);
  }
}

getUser();
```

Règles importantes :

- Une fonction `async` retourne toujours une Promise.
- `await` ne peut être utilisé qu’à l’intérieur d’une fonction `async`.
- `try/catch` permet de gérer proprement les erreurs.

---

## Partie 2 : Fetch API

La Fetch API est l’outil natif du navigateur pour faire des requêtes HTTP.

### 2.1 Structure d’une requête

```js
fetch(url, options)
  .then(response => {
    if (!response.ok) throw new Error("Erreur HTTP : " + response.status);
    return response.json();
  })
  .then(data => console.log(data))
  .catch(err => console.error(err));
```

Points essentiels :

- `response.ok` permet de vérifier si la requête s’est bien passée.
- `response.json()` transforme la réponse en objet JavaScript.
- Une erreur réseau ou HTTP doit être gérée explicitement.

### 2.2 Les méthodes HTTP

| Méthode | Rôle | Exemple |
| --- | --- | --- |
| GET | Récupérer des données | `fetch('/users')` |
| POST | Envoyer des données | `fetch('/users', { method: 'POST' })` |
| PUT | Mettre à jour une ressource | `fetch('/users/1', { method: 'PUT' })` |
| DELETE | Supprimer une ressource | `fetch('/users/1', { method: 'DELETE' })` |

### 2.3 Exemple GET

```js
async function fetchPosts() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const posts = await response.json();
    console.log(posts);
    return posts;
  } catch (err) {
    console.error('Erreur lors de la récupération des posts:', err);
    return [];
  }
}

fetchPosts();
```

### 2.4 Exemple POST

```js
async function createPost(title, body) {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, body, userId: 1 })
    });

    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const newPost = await response.json();
    console.log('Post créé:', newPost);
    return newPost;
  } catch (err) {
    console.error('Erreur lors de la création du post:', err);
    throw err;
  }
}
```

Headers utiles :

- `Content-Type: application/json` pour envoyer du JSON.
- `Authorization: Bearer <token>` pour les APIs protégées.

---

## Partie 3 : Intégration avec React

### 3.1 Charger des données au montage

```tsx
import { useEffect, useState } from 'react';

function PostsList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();
        setPosts(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erreur inconnue');
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) return <div>Chargement...</div>;
  if (error) return <div>Erreur: {error}</div>;

  return (
    <div>
      <h1>Liste des posts</h1>
      <ul>
        {posts.map((post: any) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default PostsList;
```

Pourquoi ça marche :

- `useEffect(..., [])` lance le chargement une seule fois au montage.
- `useState` stocke les données, l’état de chargement et l’erreur.
- Le rendu conditionnel affiche le bon contenu selon l’état.

### 3.2 Ajouter un formulaire pour créer un post

```tsx
import { useState } from 'react';

function AddPost({ onPostAdded }: { onPostAdded: (post: any) => void }) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);
      const newPost = await createPost(title, body);
      onPostAdded(newPost);
      setTitle('');
      setBody('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur inconnue');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Titre"
        required
      />
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="Contenu"
      />
      <button type="submit" disabled={loading}>
        {loading ? 'Envoi...' : 'Ajouter'}
      </button>
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </form>
  );
}
```

Dans le composant parent :

```tsx
function PostsList() {
  const handlePostAdded = (newPost: any) => {
    setPosts([newPost, ...posts]);
  };

  return (
    <div>
      <AddPost onPostAdded={handlePostAdded} />
      {/* Liste des posts */}
    </div>
  );
}
```

---

## Partie 4 : Gestion des erreurs

### 4.1 Types d’erreurs à gérer

| Type d’erreur | Exemple | Solution |
| --- | --- | --- |
| Erreur HTTP | 404, 500 | Vérifier `response.ok` |
| Erreur réseau | Pas de connexion | Gérer dans `catch` |
| Erreur de parsing JSON | Réponse invalide | Envelopper `response.json()` dans `try/catch` |
| Timeout | Requête trop longue | Utiliser `AbortController` |

### 4.2 Annuler une requête avec AbortController

```js
function fetchPostsWithAbort() {
  const controller = new AbortController();
  const signal = controller.signal;

  setTimeout(() => {
    controller.abort();
  }, 3000);

  fetch('https://jsonplaceholder.typicode.com/posts', { signal })
    .then(response => {
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return response.json();
    })
    .then(data => console.log(data))
    .catch(err => {
      if (err.name === 'AbortError') {
        console.log('Requête annulée');
      } else {
        console.error(err);
      }
    });
}
```

Quand l’utiliser :

- Pour éviter les fuites mémoire.
- Dans `useEffect`, quand le composant peut être démonté avant la fin de la requête.

---

## Partie 5 : Bonnes pratiques

### 5.1 Créer un custom hook

```tsx
import { useEffect, useState } from 'react';

export function useFetch(url: string) {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;

    async function fetchData() {
      try {
        setLoading(true);
        const response = await fetch(url, { signal });
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const result = await response.json();
        setData(result);
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setError(err instanceof Error ? err.message : 'Erreur inconnue');
      } finally {
        setLoading(false);
      }
    }

    fetchData();
    return () => controller.abort();
  }, [url]);

  return { data, loading, error };
}
```

Utilisation :

```tsx
function PostsList() {
  const { data: posts, loading, error } = useFetch('https://jsonplaceholder.typicode.com/posts');

  if (loading) return <div>Chargement...</div>;
  if (error) return <div>Erreur: {error}</div>;

  return (
    <ul>
      {posts.map((post: any) => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  );
}
```

### 5.2 Mémoïser les dépendances

```tsx
useEffect(() => {
  // fetch ici
}, [url]);
```

Si `url` change, la requête est relancée.

### 5.3 Réduire les re-renders inutiles

```tsx
const PostItem = React.memo(({ post }: { post: any }) => (
  <li>{post.title}</li>
));
```

### 5.4 Gérer les erreurs globalement

```tsx
import { createContext, useContext, useState } from 'react';

const ErrorContext = createContext<any>(null);

export function ErrorProvider({ children }: { children: React.ReactNode }) {
  const [error, setError] = useState<string | null>(null);

  return (
    <ErrorContext.Provider value={{ error, setError }}>
      {children}
    </ErrorContext.Provider>
  );
}

export function useError() {
  return useContext(ErrorContext);
}
```

### 5.5 Sécurité

- Ne jamais exposer de clé API sensible dans le front-end.
- Valider les données côté serveur.
- Utiliser HTTPS.
- Préférer un backend proxy pour les secrets.

Exemple d’environnement :

```env
REACT_APP_API_URL=https://api.example.com
REACT_APP_API_KEY=ma_cle_secrete
```

Exemple d’appel :

```js
fetch(process.env.REACT_APP_API_URL + '/posts', {
  headers: { Authorization: `Bearer ${process.env.REACT_APP_API_KEY}` }
});
```

---

## Partie 6 : Exercices pratiques

### Exercice 1 : Liste d’utilisateurs

Objectif :

1. Afficher la liste des utilisateurs depuis JSONPlaceholder.
2. Ajouter une recherche.
3. Afficher les détails d’un utilisateur au clic.

Idée de solution : utiliser `useFetch`, filtrer le tableau avec `Array.filter`, puis gérer un état `selectedUser`.

### Exercice 2 : Todo list avec API

Objectif :

1. Charger les todos.
2. Ajouter un todo.
3. Marquer un todo comme terminé.
4. Sauvegarder localement avec `localStorage`.

Exemple :

```js
localStorage.setItem('todos', JSON.stringify(todos));
const savedTodos = JSON.parse(localStorage.getItem('todos') || '[]');
```

### Exercice 3 : Authentification basique

Objectif :

1. Simuler un login avec une API mock.
2. Stocker un token dans `localStorage` ou un cookie.
3. Protéger certaines routes.

Exemple :

```js
async function login(email, password) {
  const response = await fetch('https://votre-api.com/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
    headers: { 'Content-Type': 'application/json' }
  });

  const { token } = await response.json();
  localStorage.setItem('token', token);
}

function isAuthenticated() {
  return !!localStorage.getItem('token');
}
```

---

## Partie 7 : Aller plus loin

### 7.1 Axios

Axios est une alternative populaire à Fetch.

```bash
npm install axios
```

```js
import axios from 'axios';

async function fetchPosts() {
  try {
    const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
    return response.data;
  } catch (err) {
    console.error(err);
    throw err;
  }
}
```

Avantages :

- Syntaxe simple.
- Gestion d’erreur plus directe.
- Support du timeout et d’options avancées.

### 7.2 React Query

React Query facilite la gestion des données serveur.

```bash
npm install @tanstack/react-query
```

```tsx
import { useQuery } from '@tanstack/react-query';

function PostsList() {
  const { data: posts, isLoading, error } = useQuery({
    queryKey: ['posts'],
    queryFn: () => fetch('https://jsonplaceholder.typicode.com/posts').then(res => res.json())
  });

  if (isLoading) return <div>Chargement...</div>;
  if (error) return <div>Erreur: {error.message}</div>;

  return (
    <ul>
      {posts.map((post: any) => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  );
}
```

### 7.3 SSR avec Next.js

Avec Next.js, le chargement des données peut se faire côté serveur.

```js
export async function getServerSideProps() {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts');
  const posts = await res.json();

  return { props: { posts } };
}
```

---

## Conclusion

Vous savez maintenant :

- Gérer l’asynchrone avec callbacks, Promises et `async/await`.
- Faire des requêtes HTTP avec Fetch ou Axios.
- Intégrer le fetching dans React avec `useEffect` et `useState`.
- Gérer proprement les erreurs, le chargement et le nettoyage.
- Aller plus loin avec custom hooks, React Query et Next.js.

---

## À vous de jouer

### Défi final : application météo

Créez une application qui :

1. Affiche la météo d’une ville avec une API comme OpenWeatherMap.
2. Permet de rechercher une ville.
3. Sauvegarde l’historique des recherches avec `localStorage`.
4. Ajoute éventuellement un thème clair/sombre.
5. Utilise React Query pour gérer les données.

Exemple d’URL :

```js
const API_KEY = 'votre_cle_api';
const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=fr`;
```

---

## Ressources utiles

- Documentation Fetch API sur MDN
- Axios
- TanStack Query
- JSONPlaceholder
- MockAPI

---

## Astuce pratique

Le meilleur moyen d’apprendre ce sujet est de faire un petit projet réel :

- une liste de posts,
- une recherche d’utilisateurs,
- ou une app météo.

C’est en enchaînant `loading`, `error`, `data`, `refresh` et `cleanup` que les réflexes deviennent naturels.
