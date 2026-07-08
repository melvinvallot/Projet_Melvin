import type { PlayerSymbol } from "./TicTacToe";

export type SquareValue = PlayerSymbol | null;

type SquareProps = {
  value: SquareValue;
  onClick: () => void;
};

export const Square = ({ value, onClick }: SquareProps) => {
  return <button onClick={onClick}>{value ?? " "}</button>;
};
