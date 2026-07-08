import type { PlayerSymbol } from "./TicTacToe";

export type SquareValue = PlayerSymbol | null;

type SquareProps = {
  value: SquareValue;
  onClick: () => void;
};

export const Square = ({ value, onClick }: SquareProps) => {
  return (
    <button
      onClick={onClick}
      style={{
        width: 64,
        height: 64,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "1.5rem",
        fontWeight: 700,
        cursor: "pointer",
        border: "2px solid #222",
        backgroundColor: "white",
        boxSizing: "border-box",
      }}
    >
      {value ?? " "}
    </button>
  );
};
