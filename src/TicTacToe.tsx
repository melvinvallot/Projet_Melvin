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
  [6, 7, 8], // Lignes
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8], // Colonnes
  [0, 4, 8],
  [2, 4, 6], // Diagonales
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

    setHistory((prevHistory) => [
      ...prevHistory,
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
    setHistory((prevHistory) => prevHistory.slice(0, -1));
  };

  const playAgain = () => {
    setSquares([null, null, null, null, null, null, null, null, null]);
    setNextPlayerSymbol("X");
    setHistory([]);
  };

  const goBackToPreviousMove = (moveIndex: number) => {
    setSquares(history[moveIndex].squares);
    setNextPlayerSymbol(history[moveIndex].playerSymbol);
    // On coupe l'histoire pile au moment choisi
    setHistory((prevHistory) => prevHistory.slice(0, moveIndex));
  };

  const buttonStyle = {
    padding: "8px 16px",
    fontSize: "14px",
    fontWeight: "600",
    borderRadius: "6px",
    border: "1px solid #ccc",
    backgroundColor: "#fff",
    cursor: "pointer",
  };

  return (
    <div
      style={{
        fontFamily: "system-ui, sans-serif",
        maxWidth: "320px",
        margin: "40px auto",
        padding: "20px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        borderRadius: "12px",
        backgroundColor: "#fafafa",
      }}
    >
      <h1
        style={{ margin: "0 0 10px 0", textAlign: "center", fontSize: "28px" }}
      >
        TicTacToe
      </h1>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "20px",
          fontSize: "14px",
          color: "#555",
        }}
      >
        <span>
          <strong>Current player:</strong> {nextPlayerSymbol}
        </span>
        <span>
          <strong>Score:</strong> X: {score.X} | O: {score.O}
        </span>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 20,
          marginBottom: 20,
        }}
      >
        {squares.map((value, index) => (
          <Square
            key={index}
            value={value}
            onClick={() => squareClick(index)}
          />
        ))}
      </div>

      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <button
          onClick={replayPreviousMove}
          style={{ ...buttonStyle, flex: 1 }}
          disabled={history.length === 0}
        >
          Undo Move
        </button>
        <button
          onClick={playAgain}
          style={{
            ...buttonStyle,
            flex: 1,
            backgroundColor: "#0070f3",
            color: "#fff",
            border: "none",
          }}
        >
          Reset Game
        </button>
      </div>

      {history.length > 0 && (
        <div>
          <h4 style={{ margin: "0 0 10px 0" }}>History:</h4>
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: 0,
              display: "flex",
              flexWrap: "wrap",
              gap: "6px",
            }}
          >
            {history.map((_, index) => (
              <li key={index}>
                <button
                  onClick={() => goBackToPreviousMove(index)}
                  style={{
                    padding: "4px 8px",
                    fontSize: "12px",
                    borderRadius: "4px",
                    border: "1px solid #ddd",
                    backgroundColor: "#eee",
                    cursor: "pointer",
                  }}
                >
                  Move {index + 1}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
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
