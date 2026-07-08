// POUR LA PROCHAINE FOIS :
// REFAIRE LE CODE DU CADENAS TOUT SEUL
// FAIRE EN SORTE QU'IL N'Y AI PAS DE SOUCIS DE MAJ DES ÉTATS AVEC L'ASYNCHRONISME (VOIR DOC USESTATE SI NÉCESSAI)

import Counter from "./Counter";
import { Roulette } from "./Roulette";
import { useEffect, useState } from "react";
import { Timer } from "./Timer";
import { TicTacToe } from "./TicTacToe";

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
  return (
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
    </div>
  );
}

export default App;
