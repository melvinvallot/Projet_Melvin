import { useState } from "react";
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
    setSquares(history[history.length - 1].squares);
    setNextPlayerSymbol(history[history.length - 1].playerSymbol);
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
  };

  return (
    <>
      <h1>TicTacToe</h1>
      <h2>Actually player: {nextPlayerSymbol}</h2>
      <h3>
        Score: X:{score.X} | O:{score.O}
      </h3>
      <Square value={squares[0]} onClick={() => squareClick(0)} />
      <Square value={squares[1]} onClick={() => squareClick(1)} />
      <Square value={squares[2]} onClick={() => squareClick(2)} />
      <br />
      <Square value={squares[3]} onClick={() => squareClick(3)} />
      <Square value={squares[4]} onClick={() => squareClick(4)} />
      <Square value={squares[5]} onClick={() => squareClick(5)} />
      <br />
      <Square value={squares[6]} onClick={() => squareClick(6)} />
      <Square value={squares[7]} onClick={() => squareClick(7)} />
      <Square value={squares[8]} onClick={() => squareClick(8)} />
      <br />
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

/*   <ul>
          <li>
            <button onClick={() => jumpTo(0)}>retour au debut</button>
          </li>
          {history.map((_, move) => (
            <li key={move}>
              <button onClick={() => jumpTo(move)}>
                {move === 0 ? "Retour au debut" : `coup #${move}`}
              </button>
            </li>
          ))}
        </ul>  
        
        
        
        
          const jumpTo = (move: number) => {
    if (move === 0) {
      //setHistoryMove(move);
      //setNextPlayerSymbol(move % 2 === 0 ? "X" : "O")
      setSquares(emptySquares());
      setNextPlayerSymbol("X");
      setHistory([]);
      return;
    }

    const target = history[move - 1];
    setSquares(target.squares);
    setNextPlayerSymbol(target.playerSymbol);
    setHistory((h) => h.slice(0, move - 1));
*/
