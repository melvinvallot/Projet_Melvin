# Cours REST

## 1. C'est quoi REST ?

REST signifie Representational State Transfer. C'est un style d'architecture pour concevoir des APIs simples, lisibles et coherentes.

REST repose souvent sur HTTP et ses methodes.

## 2. L'idee generale

Dans une API REST, on manipule des ressources.

Exemples de ressources:
- utilisateurs
- articles
- commentaires
- produits
- commandes

Chaque ressource est identifiee par une URL.

```txt
/users
/posts
/comments
```

## 3. Les principes REST

REST est souvent associe a plusieurs idees:
- ressources identifiees par des URLs
- utilisation des methodes HTTP
- stateless
- representation des donnees, souvent en JSON
- interface uniforme

## 4. Le principe stateless

Stateless veut dire que chaque requete contient assez d'informations pour etre traitee sans dependance forte a la requete precedente.

Le serveur ne doit pas dependre d'un contexte cache complexe entre deux requetes.

## 5. Les ressources et collections

On distingue souvent:
- une collection: `/users`
- une ressource precise: `/users/1`

Exemple:
- `GET /users` liste les utilisateurs
- `GET /users/1` recupere l'utilisateur 1

## 6. Les verbes HTTP avec REST

### Lire

```http
GET /posts
GET /posts/1
```

### Creer

```http
POST /posts
```

### Remplacer

```http
PUT /posts/1
```

### Modifier partiellement

```http
PATCH /posts/1
```

### Supprimer

```http
DELETE /posts/1
```

## 7. La convention des URLs

Une API REST utilise souvent des URLs simples et predecibles.

Bonnes pratiques:
- utiliser des noms au pluriel
- eviter les verbes dans l'URL
- garder une structure logique
- organiser les sous-ressources clairement

Exemples:
- `/users`
- `/users/1/posts`
- `/posts/42/comments`

Mieux vaut:
- `POST /posts`

Que:
- `/createPost`

## 8. Les representations

REST ne definit pas un format obligatoire, mais JSON est tres courant.

```json
{
  "id": 1,
  "title": "Apprendre REST",
  "content": "Une ressource simple"
}
```

## 9. Les status codes dans REST

Les APIs REST doivent utiliser des status codes clairs.

Exemples courants:
- `200 OK` pour une lecture reussie
- `201 Created` pour une creation reussie
- `204 No Content` pour une suppression sans corps
- `400 Bad Request` pour une requete invalide
- `401 Unauthorized` pour une authentification manquante
- `403 Forbidden` pour un acces interdit
- `404 Not Found` pour une ressource absente
- `500 Internal Server Error` pour une erreur serveur

## 10. Exemple de flux REST

### Lire la liste

```http
GET /posts
```

Reponse:

```json
[
  { "id": 1, "title": "Premier post" },
  { "id": 2, "title": "Deuxieme post" }
]
```

### Creer une ressource

```http
POST /posts
```

Body:

```json
{
  "title": "Nouveau post",
  "content": "Contenu"
}
```

Reponse:

```json
{
  "id": 3,
  "title": "Nouveau post",
  "content": "Contenu"
}
```

## 11. Les sous-ressources

Une ressource peut contenir d'autres ressources.

Exemple:
- `/posts/1/comments`
- `/users/2/orders`

Cela permet de garder une structure lisible.

## 12. Pagination, tri et filtre

Les APIs REST exposent souvent des query params.

Exemples:
- `/posts?page=2`
- `/posts?limit=20`
- `/posts?sort=createdAt`
- `/posts?tag=react`

## 13. Authentification et autorisation

REST est souvent utilise avec:
- des tokens Bearer
- des cookies de session
- des roles et permissions

Exemple:

```http
Authorization: Bearer token123
```

## 14. Validation des donnees

Le serveur doit verifier les donnees recues.

Exemple de regles:
- un titre ne doit pas etre vide
- un email doit etre valide
- un prix doit etre positif

Si la validation echoue, l'API doit renvoyer une erreur claire.

## 15. Erreurs coherentes

Une API REST propre renvoie des erreurs structurees.

Exemple:

```json
{
  "error": "Validation failed",
  "details": [
    "title is required"
  ]
}
```

## 16. Idempotence et REST

REST s'appuie souvent sur des methodes idempotentes.

- `GET` ne modifie pas la ressource
- `PUT` remplace la ressource de facon deterministe
- `DELETE` peut etre rejoue sans effet different
- `POST` cree souvent une nouvelle ressource et n'est pas idempotent

## 17. REST et bonnes pratiques de design

- garder les endpoints simples
- documenter les schemas de requetes et reponses
- renvoyer des codes de statut pertinents
- versionner l'API si besoin
- garder des noms de ressources coherents
- ne pas surcharger une seule route avec trop de comportements

## 18. Versionnement

Quand une API evolue, on peut versionner.

Exemples:
- `/api/v1/posts`
- `/api/v2/posts`

Cela aide a garder la compatibilite.

## 19. REST en front-end

En React, on consomme souvent une API REST avec `fetch` ou `axios`.

```ts
async function getUsers() {
  const response = await fetch("/api/users");

  if (!response.ok) {
    throw new Error("Impossible de charger les utilisateurs");
  }

  return response.json();
}
```

## 20. REST vs autres approches

REST n'est pas la seule facon de faire une API.

On peut aussi rencontrer:
- GraphQL
- WebSockets
- RPC
- tRPC

REST reste tres courant parce qu'il est simple, compatible avec HTTP et facile a comprendre.

## 21. Erreurs frequentes

- utiliser des verbes dans les URLs
- renvoyer toujours `200 OK` meme en cas d'erreur
- ne pas differencier `PUT` et `PATCH`
- oublier la validation serveur
- faire des endpoints trop specifiques et incoherents

## 22. Exemple d'API REST bien pensee

```txt
GET    /products
GET    /products/1
POST   /products
PUT    /products/1
PATCH  /products/1
DELETE /products/1
```

C'est lisible, previsible et facile a utiliser.

## 23. A retenir

REST est une facon de concevoir des APIs autour des ressources, des URLs simples et des methodes HTTP. Une bonne API REST est claire, coherente, stateless et bien mappee sur les codes de statut HTTP.