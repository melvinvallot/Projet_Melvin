# Cours HTML

## 1. C'est quoi HTML ?

HTML signifie HyperText Markup Language. C'est le langage qui sert a structurer le contenu d'une page web.

HTML ne sert pas a faire le style visuel. Il sert a dire au navigateur ce que represente chaque element:
- un titre
- un paragraphe
- une image
- un lien
- un formulaire
- une section de contenu

## 2. La structure de base d'une page

```html
<!doctype html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Ma page</title>
  </head>
  <body>
    <h1>Hello HTML</h1>
  </body>
</html>
```

Les parties importantes:
- `<!doctype html>` indique au navigateur qu'on utilise le HTML moderne
- `<html>` contient toute la page
- `<head>` contient les metadonnees
- `<body>` contient le contenu visible

## 3. Les balises de texte

### Titres

```html
<h1>Titre principal</h1>
<h2>Sous-titre</h2>
<h3>Sous-partie</h3>
```

Il existe de `h1` a `h6`. On les utilise dans un ordre logique.

### Paragraphes et texte

```html
<p>Voici un paragraphe.</p>
<strong>Texte important</strong>
<em>Texte mis en valeur</em>
<br />
```

### Citations et code

```html
<blockquote>Une citation importante.</blockquote>
<code>console.log('hello')</code>
<pre>
  function test() {
    return true;
  }
</pre>
```

## 4. Les liens

```html
<a href="https://example.com">Visiter le site</a>
```

Attributs utiles:
- `href` pour la destination
- `target="_blank"` pour ouvrir dans un nouvel onglet
- `rel="noreferrer noopener"` pour la securite

```html
<a href="https://example.com" target="_blank" rel="noreferrer noopener">
  Ouvrir le site
</a>
```

## 5. Les images

```html
<img src="photo.jpg" alt="Photo de montagne" />
```

Points essentiels:
- `src` indique le chemin vers l'image
- `alt` decrit l'image pour l'accessibilite et en cas de probleme de chargement

## 6. Les listes

### Liste non ordonnee

```html
<ul>
  <li>Premier element</li>
  <li>Deuxieme element</li>
</ul>
```

### Liste ordonnee

```html
<ol>
  <li>Premiere etape</li>
  <li>Deuxieme etape</li>
</ol>
```

### Liste de definitions

```html
<dl>
  <dt>HTML</dt>
  <dd>Langage de structure.</dd>
</dl>
```

## 7. Les conteneurs

```html
<div>Bloc generique</div>
<span>Element inline</span>
```

- `div` sert a regrouper des blocs
- `span` sert a cibler une partie de texte

Ils n'ont pas de sens semantique particulier.

## 8. Les balises semantiques

Les balises semantiques donnent du sens a la structure.

```html
<header>En-tete</header>
<nav>Navigation</nav>
<main>Contenu principal</main>
<section>Section</section>
<article>Article autonome</article>
<aside>Contenu lateral</aside>
<footer>Pied de page</footer>
```

Pourquoi c'est important:
- meilleur accesibilite
- meilleure lisibilite du code
- meilleur referencement
- structure plus claire pour les lecteurs d'ecran

## 9. Les tableaux

```html
<table>
  <thead>
    <tr>
      <th>Nom</th>
      <th>Age</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Anna</td>
      <td>25</td>
    </tr>
  </tbody>
</table>
```

Balises principales:
- `table`
- `thead`
- `tbody`
- `tr`
- `th`
- `td`

## 10. Les formulaires

Les formulaires servent a envoyer des donnees.

```html
<form action="/contact" method="post">
  <label for="name">Nom</label>
  <input id="name" name="name" type="text" />

  <label for="email">Email</label>
  <input id="email" name="email" type="email" />

  <button type="submit">Envoyer</button>
</form>
```

### Champs courants

- `input type="text"`
- `input type="email"`
- `input type="password"`
- `input type="number"`
- `input type="date"`
- `textarea`
- `select`
- `option`
- `checkbox`
- `radio`

### Attributs importants

- `name` pour envoyer la valeur
- `value` pour la valeur courante
- `placeholder` pour un texte d'aide
- `required` pour rendre le champ obligatoire
- `disabled` pour desactiver
- `readonly` pour lecture seule

## 11. Les attributs HTML

Les attributs ajoutent des informations aux balises.

Exemples:
- `id`
- `class`
- `title`
- `data-*`
- `aria-*`

```html
<button id="save-btn" class="btn primary" title="Sauvegarder">
  Save
</button>
```

## 12. Accessibilite

HTML doit etre bien structure pour etre accessible.

Bonnes pratiques:
- utiliser un `alt` pertinent pour les images
- associer les `label` aux champs de formulaire
- garder une hierarchie de titres logique
- utiliser les bonnes balises semantiques
- ne pas utiliser des `div` partout quand une balise semantique existe

Exemple:

```html
<label for="message">Message</label>
<textarea id="message" name="message"></textarea>
```

## 13. Metadonnees utiles dans le `head`

```html
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="description" content="Description de la page" />
```

On peut aussi ajouter:
- la favicon
- le titre de page
- les balises Open Graph pour le partage

## 14. Elements multimedia

```html
<audio controls src="audio.mp3"></audio>
<video controls src="video.mp4"></video>
```

Tu peux aussi utiliser `source` pour proposer plusieurs formats.

## 15. Les balises utiles en pratique

Quelques balises frequemment utilisees:
- `main`
- `section`
- `article`
- `button`
- `label`
- `input`
- `form`
- `figure`
- `figcaption`
- `small`
- `mark`

## 16. Comment penser une page HTML

Une page propre suit souvent cette logique:
- un `header` pour le haut
- un `main` pour le contenu principal
- des `section` pour organiser les blocs
- des `article` pour les contenus autonomes
- un `footer` pour le bas

## 17. Erreurs frequentes

- mettre du contenu sans structure semantique
- oublier `alt` sur les images
- oublier les `label` dans les formulaires
- sauter des niveaux de titres sans logique
- utiliser HTML pour le style au lieu du sens

## 18. Mini exemple complet

```html
<!doctype html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Page exemple</title>
  </head>
  <body>
    <header>
      <h1>Mon site</h1>
      <nav>
        <a href="#apropos">A propos</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>

    <main>
      <section id="apropos">
        <h2>A propos</h2>
        <p>HTML structure le contenu de la page.</p>
      </section>

      <section id="contact">
        <h2>Contact</h2>
        <form>
          <label for="email">Email</label>
          <input id="email" type="email" />
          <button type="submit">Envoyer</button>
        </form>
      </section>
    </main>

    <footer>
      <p>&copy; 2026</p>
    </footer>
  </body>
</html>
```

## 19. A retenir

HTML sert a structurer le contenu de maniere semantique. Plus ta structure est claire, plus ton site sera lisible, accessible et facile a styliser ensuite avec CSS ou Tailwind.