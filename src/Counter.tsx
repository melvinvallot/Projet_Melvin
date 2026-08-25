import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { CounterButton } from "./CounterButton";
import { updateCount, resetCount } from "./store/counterSlice";

const UPDATE_VALUES = [1, 3, 5, -1, -3, -5];

function Counter() {
  const count = useSelector((state: any) => state.counter.value);
  const dispatch = useDispatch();

  const getUpdateFunction = (valeur: number) => () => {
    dispatch(updateCount(valeur));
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

      <button onClick={() => dispatch(resetCount())}>reset</button>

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
