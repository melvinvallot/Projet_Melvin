# Cours Next.js - SSR

## 1. C'est quoi le SSR ?

SSR signifie Server-Side Rendering. Cela veut dire que la page est generee cote serveur avant d'etre envoyee au navigateur.

Au lieu d'envoyer un HTML vide puis de tout construire cote client, le serveur renvoie deja une page pre-rendue.

## 2. Pourquoi utiliser le SSR ?

Le SSR est utile pour:
- ameliorer le SEO
- afficher plus vite du contenu visible
- partager une page deja pre-remplie
- recuperer des donnees avant l'affichage

## 3. Comment ca fonctionne ?

Le flux general est:
1. le navigateur demande une page
2. le serveur execute le rendu
3. le serveur recupere les donnees si besoin
4. le serveur renvoie du HTML pret a afficher
5. React prend ensuite le relais cote client si necessaire

## 4. SSR et hydratation

Apres le rendu serveur, React hydrate la page.

L'hydratation permet de rendre la page interactive sans reconstruire tout le HTML depuis zero.

## 5. SSR dans Next.js

Next.js sait gerer le SSR naturellement.

Selon la configuration et le type de composant, une page peut etre rendue:
- cote serveur
- cote client
- de maniere statique
- de maniere hybride

## 6. Exemple conceptuel

```tsx
async function getData() {
  const response = await fetch("https://api.example.com/posts");
  return response.json();
}

export default async function Page() {
  const posts = await getData();

  return (
    <ul>
      {posts.map((post: { id: number; title: string }) => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  );
}
```

Ici, les donnees sont chargees avant le rendu final.

## 7. SSR et SEO

Le SSR est tres interessant pour les pages qui doivent etre indexees par les moteurs de recherche.

Exemples:
- pages produit
- articles de blog
- pages de contenu
- landing pages

## 8. Avantages du SSR

- premiere impression plus rapide
- HTML visible tout de suite
- meilleur SEO
- partage plus simple du contenu initial

## 9. Limites du SSR

- plus de charge cote serveur
- rendu potentiellement plus lent si le serveur est surcharge
- complexite superieure a une SPA simple
- besoin de bien gerer le cache et les donnees

## 10. SSR vs CSR

### CSR
Le Client-Side Rendering affiche d'abord peu de contenu puis construit l'interface dans le navigateur.

### SSR
Le Server-Side Rendering fournit directement une page generee.

Le SSR est souvent meilleur pour les pages publiques et indexables.

## 11. SSR vs SSG

### SSG
Static Site Generation genere la page a l'avance au build.

### SSR
Le serveur genere la page a chaque requete ou selon une strategie serveur.

SSG est excellent pour du contenu tres stable.
SSR est utile quand le contenu change souvent.

## 12. Cas d'usage typiques

Le SSR convient bien pour:
- pages dynamiques
- contenus personnalises
- pages de recherche
- tableaux de bord publics
- e-commerce

## 13. Cache et performance

Le SSR peut etre optimise avec:
- le cache serveur
- des reponses mises en cache
- la segmentation des donnees
- la recuperation de donnees selective

## 14. Gestion des erreurs

Si le serveur ne peut pas charger les donnees, il doit renvoyer une interface claire ou un message d'erreur propre.

```tsx
try {
  const response = await fetch("/api/data");
  if (!response.ok) throw new Error("Erreur serveur");
} catch (error) {
  return <p>Impossible de charger les donnees.</p>;
}
```

## 15. Bonnes pratiques

- ne charger au serveur que ce qui est utile
- utiliser le cache quand c'est pertinent
- rendre le contenu critique le plus tot possible
- garder les composants simples
- eviter de melanger abusivement logique serveur et logique client

## 16. Exemple de parcours utilisateur

1. L'utilisateur ouvre `/products/1`
2. Next charge les donnees du produit
3. Le serveur construit le HTML
4. Le navigateur affiche la page tres vite
5. L'interaction React est ensuite activee

## 17. A retenir

Le SSR permet de generer le HTML cote serveur avant affichage. C'est une strategie tres utile pour le SEO, la performance percue et les pages dynamiques dans Next.js.