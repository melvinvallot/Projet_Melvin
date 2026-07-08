import { useEffect } from "react";

type RouletteProps = {
  currentValue: number;
  incrementValue: () => void;
  decrementValue: () => void;
};

/*

export function Roulette(props: RouletteProps) {
return (
<div>
<button onClick={props.incrementValue}>+</button>
<span>{props.currentValue}</span>
<button onClick={props.decrementValue}>-</button>
)}
*/
export function Roulette({
  currentValue,
  incrementValue,
  decrementValue,
}: RouletteProps) {
  useEffect(() => {
    console.log(currentValue);
  }, []);
  return (
    <div>
      <button onClick={incrementValue}>+</button>
      <span>{currentValue}</span>
      <button onClick={decrementValue}>-</button>
    </div>
  );
}
