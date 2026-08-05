import { Routes, Route, Link, useLocation } from "react-router";
import { useEffect } from "react";
import Counter from "./Counter";
import { Roulette } from "./Roulette";
import { Timer } from "./Timer";
import { TicTacToe } from "./TicTacToe";
import { TodoList } from "./TodoList";
import BoutonApi from "./BoutonApi";
import { ThemeProvider } from "./ThemeContext";
import { useTheme } from "./UseTheme";

function App() {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  const routeTitleMap: Record<string, string> = {
    "/Counter": "Compteur",
    "/roulette": "Roulette",
    "/tictactoe": "Tic Tac Toe",
    "/timer": "Timer",
    "/todolist": "Todo List",
    "/boutonapi": "Bouton API",
  };

  useEffect(() => {
    document.title = routeTitleMap[location.pathname] || "Accueil";
  }, [location.pathname]);

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <button onClick={toggleTheme} style={{ marginBottom: "15px" }}>
        Changer le thème (Actif : {theme})
      </button>
      <nav style={{ display: "flex", gap: "15px", marginBottom: "30px" }}>
        <Link to="/">Accueil</Link>
        <Link to="/Counter">Counter</Link>
        <Link to="/roulette">Roulette</Link>
        <Link to="/TicTacToe">Tic Tac Toe</Link>
        <Link to="/Timer">Timer</Link>
        <Link to="/TodoList">Todo List</Link>
        <Link to="/BoutonApi">Bouton API</Link>
      </nav>

      <hr />

      <main style={{ marginTop: "20px" }}>
        <Routes>
          <Route path="/Counter" element={<Counter />} />
          <Route
            path="/roulette"
            element={
              <Roulette
                currentValue={0}
                incrementValue={() => {}}
                decrementValue={() => {}}
              />
            }
          />
          <Route path="/TicTacToe" element={<TicTacToe />} />
          <Route path="/Timer" element={<Timer />} />
          <Route path="/TodoList" element={<TodoList />} />
          <Route path="/BoutonApi" element={<BoutonApi />} />
        </Routes>
      </main>
    </div>
  );
}

export default function MainApp() {
  return (
    <ThemeProvider>
      <App />
    </ThemeProvider>
  );
}

/*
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





*/
