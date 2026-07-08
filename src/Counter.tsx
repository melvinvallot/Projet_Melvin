import { useState, useEffect } from "react";
import { CounterButton } from "./CounterButton";

const UPDATE_VALUES = [1, 3, 5, -1, -3, -5];
const MAX_VALUE = 99;
const COUNT_DEFAULT_VALUE = 0;

function Counter() {
  const [count, setCount] = useState(COUNT_DEFAULT_VALUE);

  const getUpdateFunction = (valeur: number) => () => {
    if (count + valeur < 0) {
      setCount(MAX_VALUE);
      return;
    }
    if (count + valeur > MAX_VALUE) {
      setCount(COUNT_DEFAULT_VALUE);
      return;
    }
    setCount((prevCount) => prevCount + valeur);
  };
  useEffect(() => {
    console.log("useEffect");
    console.log(count);
    console.log("title", document.title);

    return () => {
      console.log("cleanup");
    };
  }, [count]);

  return (
    <>
      <h2>Compteur : {count}</h2>

      {UPDATE_VALUES.map((value) => (
        <CounterButton
          key={value}
          value={value}
          getChangeFunction={getUpdateFunction}
        />
      ))}

      <button onClick={() => setCount(COUNT_DEFAULT_VALUE)}>reset</button>

      <div>
        {UPDATE_VALUES.filter((value) => value > 0).map((value) => (
          <CounterButton
            key={value}
            value={value}
            getChangeFunction={getUpdateFunction}
          />
        ))}
      </div>
      <div>
        {UPDATE_VALUES.filter((value) => value < 0).map((value) => (
          <CounterButton
            key={value}
            value={value}
            getChangeFunction={getUpdateFunction}
          />
        ))}
      </div>
    </>
  );
}

export default Counter;
