import { Routes, Route, Link } from "react-router";
import Counter from "./Counter";
import { Roulette } from "./Roulette";
import { useEffect, useState } from "react";
import { Timer } from "./Timer";
import { TicTacToe } from "./TicTacToe";
import { TodoList } from "./TodoList";

export default function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      {/* 1. La barre de navigation fixe (visible sur toutes les pages) */}
      <nav style={{ display: "flex", gap: "15px", marginBottom: "30px" }}>
        <Link to="/">Accueil (Counter)</Link>
        <Link to="/roulette">Roulette</Link>
        <Link to="/tictactoe">Tic Tac Toe</Link>
        <Link to="/timer">Timer</Link>
        <Link to="/todolist">Todo List</Link>
      </nav>

      <hr />

      <main style={{ marginTop: "20px" }}>
        <Routes>
          <Route path="/" element={<Counter />} />
          <Route path="/roulette" element={<Roulette />} />
          <Route path="/tictactoe" element={<TicTacToe />} />
          <Route path="/timer" element={<Timer />} />
          <Route path="/todolist" element={<TodoList />} />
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
