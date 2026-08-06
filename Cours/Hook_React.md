
useEffect: Appel d'une API 
--modification manuelle du DOM
--abonnement a un evenement (windows.AddEventListener)
--gestion de compteur ou minuteur (setInterval, setTimeout)
--le return sert de fonction cleanup




useEffectEvent: isoler de la logique non reactive (ex: fonction de callback pour un event listener)
tout en conservant l'acces aux dernier props et state

exemple:

import { useEffect, useEffectEvent } from 'react';

function CartAnalytics({ cartId, items }) {
  // 1. Déclaration de l'événement d'effet
  // Il lit 'items.length' à jour au moment de son exécution
  const onVisit = useEffectEvent((id) => {
    logVisit(id, items.length);
  });

  // 2. L'effet ne dépend STRICTEMENT que de cartId
  useEffect(() => {
    onVisit(cartId);
  }, [cartId]);





  useId: générer un identifiant unique et stable pour chaque instance d'un composant, utile pour les éléments de formulaire et l'accessibilité.
  --garantit une coherence coter serveur (SSR) et client (hydration)
  --evite les erreurs de decalage d'HTML lors du rendu initial (hydration mismatch)
 exemple:

import { useId } from 'react';

function CustomInput({ label }) {
  // Génère un ID unique et stable
  const id = useId();

  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <input id={id} type="text" />
    </div>
  );
}

exemple 2 pour formulaire:

import { useId } from 'react';

function LoginForm() {
  // Ces ID servent UNIQUEment au DOM et au navigateur
  const emailId = useId();
  const passwordId = useId();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Pour l'authentification/connexion, tu envoies les VALEURS saisies,
    // pas les ID HTML générés par useId.
    const emailValue = e.target.elements[emailId].value;
    const passwordValue = e.target.elements[passwordId].value;

    apiLogin({ email: emailValue, password: passwordValue });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        {/* 'htmlFor' et 'id' sont liés grâce à useId */}
        <label htmlFor={emailId}>Adresse e-mail :</label>
        <input id={emailId} name="email" type="email" />
      </div>

      <div>
        <label htmlFor={passwordId}>Mot de passe :</label>
        <input id={passwordId} name="password" type="password" />
      </div>

      <button type="submit">Se connecter</button>
    </form>
  );
}





creatContext: creer l'objet contexte qui est le reservoir de données





provider: le composant react fourni par createContext(<context.provider>)
il enveloppe les composants qui doivent acceder aux données et inject la propriété value.




react hooks: ce sont des functions speciales parce qu'elle fait partie de l'API interne de react
--permet d'extraire la logique avec l'etat d'un composant pour la reutiliser ailleurs
--evite la compléxité des classes (comme .this)
















