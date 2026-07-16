import { Routes, Route, Link, useLocation } from "react-router";
import Counter from "./Counter";
import { Roulette } from "./Roulette";
import { Timer } from "./Timer";
import { TicTacToe } from "./TicTacToe";
import { TodoList } from "./TodoList";
import BoutonApi from "./BoutonApi";
import { useState, useEffect } from "react";

function App() {
  const location = useLocation();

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
      <nav style={{ display: "flex", gap: "15px", marginBottom: "30px" }}>
        <Link to="/">Accueil</Link>
        <Link to="/Counter">Counter</Link>
        <Link to="/roulette">Roulette</Link>
        <Link to="/tictactoe">Tic Tac Toe</Link>
        <Link to="/timer">Timer</Link>
        <Link to="/todolist">Todo List</Link>
        <Link to="/boutonapi">Bouton API</Link>
      </nav>

      <hr />

      <main style={{ marginTop: "20px" }}>
        <Routes>
          <Route path="/Counter" element={<Counter />} />
          <Route path="/roulette" element={<Roulette />} />
          <Route path="/tictactoe" element={<TicTacToe />} />
          <Route path="/timer" element={<Timer />} />
          <Route path="/todolist" element={<TodoList />} />
          <Route path="/boutonapi" element={<BoutonApi />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;

/*

const INCREMENT_DIRECTIONS_MAP = {
  INCREASING: 1,
  DECREASING: -1,
} as const;

type INCREMENT_STEP =
  (typeof INCREMENT_DIRECTIONS_MAP)[keyof typeof INCREMENT_DIRECTIONS_MAP];

function App() {
  const [show, setShow] = useState(true);
  const [values, setValues] = useState([0, 1, 2, 3]);
  const getUpdateFunctionForIndex =
    (index: number, step: INCREMENT_STEP) => () => {
      setValues((prevValues) => {
        return prevValues.map(
          (value, i) =>
            i === index ? (((value + step) % 10) + 10) % 10 : value,
          //i === index
          // ? next = value + step, next > 9 ? 0 : next < 0 ? 9 : next
          //: value
          //ou alors
          //const next = value + step
          //return next > 9 ? 0 : next < 0 ? 9 : next
        );
      });
    };

<div>
      <h1>Timer</h1>
      <Timer />
      <h2>Cadenas</h2>
      {values.map((value, index) => (
        <Roulette
          key={index}
          currentValue={value}
          incrementValue={getUpdateFunctionForIndex(
            index,
            INCREMENT_DIRECTIONS_MAP.INCREASING,
          )}
          decrementValue={getUpdateFunctionForIndex(
            index,
            INCREMENT_DIRECTIONS_MAP.DECREASING,
          )}
        />
      ))}
      <span>{values}</span>
      <button onClick={() => setShow(!show)}>Toggle</button>
      {show && <Counter />}
      <TicTacToe />
    </div>*/
