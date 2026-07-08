# Cours HTTP

## 1. C'est quoi HTTP ?

HTTP signifie HyperText Transfer Protocol. C'est le protocole qui permet a un client, comme un navigateur ou une application, de communiquer avec un serveur.

HTTP sert a:
- demander des ressources
- envoyer des donnees
- mettre a jour des informations
- supprimer des ressources
- echanger des reponses structurees

## 2. Le modele requete-reponse

Le fonctionnement est simple:
- le client envoie une requete
- le serveur traite la demande
- le serveur renvoie une reponse

Exemple:
- le navigateur demande une page
- le serveur renvoie le HTML
- le navigateur affiche la page

## 3. Les elements d'une requete HTTP

Une requete contient souvent:
- une methode
- une URL
- des headers
- un body optionnel

Exemple:

```http
GET /users HTTP/1.1
Host: example.com
Accept: application/json
```

## 4. Les methodes HTTP

### GET
Recuperer des donnees.

```http
GET /posts
```

### POST
Creer une ressource ou envoyer des donnees.

```http
POST /posts
```

### PUT
Remplacer une ressource existante.

```http
PUT /posts/1
```

### PATCH
Modifier partiellement une ressource.

```http
PATCH /posts/1
```

### DELETE
Supprimer une ressource.

```http
DELETE /posts/1
```

### HEAD
Recuperer seulement les headers d'une ressource.

### OPTIONS
Demander quelles methodes sont autorisees.

## 5. Les headers HTTP

Les headers transportent des informations supplementaires.

Exemples courants:
- `Content-Type`
- `Accept`
- `Authorization`
- `Cache-Control`
- `User-Agent`
- `Cookie`

```http
Content-Type: application/json
Authorization: Bearer token123
```

## 6. Le body

Le body contient les donnees envoyees au serveur, souvent en JSON.

```json
{
  "title": "Mon article",
  "content": "Bonjour"
}
```

Le body est surtout utilise avec:
- `POST`
- `PUT`
- `PATCH`

## 7. Les codes de statut

Les status codes indiquent le resultat de la requete.

### 2xx: succes
- `200 OK`
- `201 Created`
- `204 No Content`

### 3xx: redirection
- `301 Moved Permanently`
- `302 Found`

### 4xx: erreur cote client
- `400 Bad Request`
- `401 Unauthorized`
- `403 Forbidden`
- `404 Not Found`
- `409 Conflict`

### 5xx: erreur cote serveur
- `500 Internal Server Error`
- `502 Bad Gateway`
- `503 Service Unavailable`

## 8. HTTP et HTTPS

HTTPS est HTTP avec chiffrement TLS.

Differences principales:
- HTTP n'est pas chiffre
- HTTPS protege les donnees pendant le transport
- HTTPS est indispensable pour la securite moderne

## 9. URL et ressources

Une URL identifie une ressource.

Exemple:

```txt
https://example.com/api/users/42
```

On peut la decouper en:
- protocole: `https`
- domaine: `example.com`
- chemin: `/api/users/42`

## 10. Les query params

Les query params servent a filtrer ou modifier une requete.

```txt
/products?category=shoes&sort=price
```

Exemples d'usage:
- filtrer
- paginer
- trier
- rechercher

## 11. Les routes REST en pratique

Exemple d'API:
- `GET /users` pour lire tous les utilisateurs
- `GET /users/1` pour lire un utilisateur
- `POST /users` pour creer un utilisateur
- `PUT /users/1` pour remplacer un utilisateur
- `DELETE /users/1` pour supprimer un utilisateur

## 12. Fetch API et HTTP

En JavaScript, on utilise souvent `fetch`.

```js
fetch("https://jsonplaceholder.typicode.com/posts")
  .then((response) => response.json())
  .then((data) => console.log(data));
```

Exemple avec gestion du statut:

```js
async function getPosts() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");

  if (!response.ok) {
    throw new Error("Erreur HTTP: " + response.status);
  }

  return response.json();
}
```

## 13. Requete POST en JSON

```js
async function createPost(post) {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(post)
  });

  if (!response.ok) {
    throw new Error("Creation impossible");
  }

  return response.json();
}
```

## 14. Authentification

HTTP est souvent utilise avec de l'authentification.

Formes courantes:
- token dans `Authorization`
- cookies de session
- JWT
- OAuth

Exemple:

```http
Authorization: Bearer eyJhbGciOi...
```

## 15. Caching

Le cache permet d'eviter de retelecharger inutilement des ressources.

Headers utiles:
- `Cache-Control`
- `ETag`
- `If-None-Match`
- `Last-Modified`

## 16. CORS

CORS est un mecanisme de securite du navigateur qui controle les requetes entre origines differentes.

Exemple de probleme courant:
- le front est sur `localhost:5173`
- l'API est sur `api.example.com`
- le navigateur bloque la requete si le serveur n'autorise pas l'origine

## 17. Cookies et sessions

Les cookies peuvent servir a:
- garder une session de connexion
- stocker des preferences
- transmettre des informations au serveur

Headers utiles:
- `Set-Cookie`
- `Cookie`

## 18. idempotence

Une methode est idempotente si la repeter produit le meme resultat logique.

Exemples:
- `GET` est idempotent
- `PUT` est idempotent
- `DELETE` est souvent idempotent
- `POST` ne l'est pas en general

## 19. HTTP en REST

HTTP et REST sont souvent utilises ensemble.

HTTP fournit:
- les methodes
- les codes de statut
- les headers
- le transport

REST utilise ces elements pour construire une API coherente.

## 20. Bonnes pratiques

- utiliser les bons status codes
- renvoyer des messages d'erreur clairs
- preferer JSON pour les APIs modernes
- documenter les routes
- garder des URLs simples et lisibles
- valider les donnees cote serveur

## 21. Erreurs frequentes

- confondre `PUT` et `PATCH`
- oublier de verifier `response.ok`
- envoyer un body sans `Content-Type`
- ignorer les erreurs 4xx et 5xx
- melanger logique front et logique serveur

## 22. Exemple complet de cycle HTTP

1. Le client envoie `GET /posts`
2. Le serveur recoit la requete
3. Le serveur lit la base de donnees
4. Le serveur renvoie `200 OK` avec un JSON
5. Le client affiche les donnees

## 23. A retenir

HTTP est la base des communications web. Comprendre les methodes, les status codes, les headers et le cycle requete-reponse est indispensable pour travailler avec les APIs modernes.