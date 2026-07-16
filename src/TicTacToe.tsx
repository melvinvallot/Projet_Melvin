import { useState, useEffect } from "react";
import { Square, type SquareValue } from "./Square";

type Squares = [
  SquareValue,
  SquareValue,
  SquareValue,
  SquareValue,
  SquareValue,
  SquareValue,
  SquareValue,
  SquareValue,
  SquareValue,
];

const LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export type PlayerSymbol = "X" | "O";

type HistoryLine = {
  squares: Squares;
  playerSymbol: PlayerSymbol;
};

const winnerTicTacToe = (squares: Squares): SquareValue => {
  for (const [a, b, c] of LINES) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
};

export const TicTacToe = () => {
  const [squares, setSquares] = useState<Squares>([
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
  ]);

  const [nextPlayerSymbol, setNextPlayerSymbol] = useState<PlayerSymbol>("X");
  const [score, setScore] = useState({ X: 0, O: 0 });
  const [history, setHistory] = useState<HistoryLine[]>([]);

  useEffect(() => {
    const originalTitle = document.title;

    document.title = `TicTacToe - Score: X:${score.X} | O:${score.O}`;

    return () => {
      document.title = originalTitle;
    };
  }, [score]);

  const squareClick = (index: number) => {
    if (squares[index] || winnerTicTacToe(squares)) return;

    setHistory((history) => [
      ...history,
      { squares: [...squares], playerSymbol: nextPlayerSymbol },
    ]);

    setSquares((previousSquares) => {
      const nextSquares = [...previousSquares] as Squares;
      nextSquares[index] = nextPlayerSymbol;
      return nextSquares;
    });

    const nextSquares = [...squares] as Squares;
    nextSquares[index] = nextPlayerSymbol;

    const winner = winnerTicTacToe(nextSquares);
    if (winner) {
      setScore((prev) => ({ ...prev, [winner]: prev[winner] + 1 }));
    }

    setNextPlayerSymbol(nextPlayerSymbol === "X" ? "O" : "X");
  };

  const replayPreviousMove = () => {
    const previousMove = history.at(-1);

    if (!previousMove) return;

    setSquares(previousMove.squares);
    setNextPlayerSymbol(previousMove.playerSymbol);
    setHistory((history) => history.slice(0, -1));
  };

  const playAgain = () => {
    setSquares([null, null, null, null, null, null, null, null, null]);
    setNextPlayerSymbol("X");
    setHistory([]);
  };

  const goBackToPreviousMove = (moveIndex: number) => {
    setSquares(history[moveIndex].squares);
    setNextPlayerSymbol(history[moveIndex].playerSymbol);
    setHistory((history) => history.slice(0, -1));
  };

  return (
    <>
      <h1>TicTacToe</h1>
      <h2>Actually player: {nextPlayerSymbol}</h2>
      <h3>
        Score: X:{score.X} | O:{score.O}
      </h3>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 64px)",
          gap: 8,
          marginBottom: 16,
        }}
      >
        <Square value={squares[0]} onClick={() => squareClick(0)} />
        <Square value={squares[1]} onClick={() => squareClick(1)} />
        <Square value={squares[2]} onClick={() => squareClick(2)} />
        <Square value={squares[3]} onClick={() => squareClick(3)} />
        <Square value={squares[4]} onClick={() => squareClick(4)} />
        <Square value={squares[5]} onClick={() => squareClick(5)} />
        <Square value={squares[6]} onClick={() => squareClick(6)} />
        <Square value={squares[7]} onClick={() => squareClick(7)} />
        <Square value={squares[8]} onClick={() => squareClick(8)} />
      </div>
      <button onClick={replayPreviousMove}>Replay Previous Move</button>
      <br />
      <button onClick={playAgain}>Replay Game</button>
      <ul>
        {history.map((_, index) => (
          <li key={index}>
            <button onClick={() => goBackToPreviousMove(index)}>
              coup {index + 1}
            </button>
          </li>
        ))}
      </ul>
    </>
  );
};

// Exos à suivre :
// 1. bouton qui apparait quand on joue (tour1, tour2 etc ...)

// 2. Créer todolist avec react et typescript (et du css pour rendre ça un peu plus joli)
// Pouvoir ajouter des tâches, les supprimer, les marquer comme terminées
// fonctionnalité de filtrage pour afficher toutes les tâches, uniquement les tâches terminées ou uniquement les tâches en cours

//architecture client serveur
//react fetching api / asynch java script
//CSS
//html
//http
//rest
//algo

//rooting app de next
//ssr
//swr
//redux
