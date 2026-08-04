import { Routes, Route, Link, useLocation } from "react-router";
import { useEffect } from "react";
import Counter from "./Counter";
import { Roulette } from "./Roulette";
import { Timer } from "./Timer";
import { TicTacToe } from "./TicTacToe";
import { TodoList } from "./TodoList";
import BoutonApi from "./BoutonApi";
import { ThemeProvider } from "./ThemeContext";
import { useTheme } from "./UseTheme";

/*interface ThemeContextType {
  theme: "light" | "dark";
  toggleTheme: () => void;
}

export const ThemeContext = createContext<ThemeContextType>({
  theme: "light",
  toggleTheme: () => {},
});*/

function App() {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  const routeTitleMap: Record<string, string> = {
    "/Counter": "Compteur",
    "/roulette": "Roulette",
    "/tictactoe": "Tic Tac Toe",
    "/timer": "Timer",
    "/todolist": "Todo List",
    "/boutonapi": "Bouton API",
  };

  useEffect(() => {
    document.title = routeTitleMap[location.pathname] || "Accueil";
  }, [location.pathname]);

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <button onClick={toggleTheme} style={{ marginBottom: "15px" }}>
        Changer le thème (Actif : {theme})
      </button>
      <nav style={{ display: "flex", gap: "15px", marginBottom: "30px" }}>
        <Link to="/">Accueil</Link>
        <Link to="/Counter">Counter</Link>
        <Link to="/roulette">Roulette</Link>
        <Link to="/TicTacToe">Tic Tac Toe</Link>
        <Link to="/Timer">Timer</Link>
        <Link to="/TodoList">Todo List</Link>
        <Link to="/BoutonApi">Bouton API</Link>
      </nav>

      <hr />

      <main style={{ marginTop: "20px" }}>
        <Routes>
          <Route path="/Counter" element={<Counter />} />
          <Route
            path="/roulette"
            element={
              <Roulette
                currentValue={0}
                incrementValue={function (): void {
                  throw new Error("Function not implemented.");
                }}
                decrementValue={function (): void {
                  throw new Error("Function not implemented.");
                }}
              />
            }
          />
          <Route path="/TicTacToe" element={<TicTacToe />} />
          <Route path="/Timer" element={<Timer />} />
          <Route path="/TodoList" element={<TodoList />} />
          <Route path="/BoutonApi" element={<BoutonApi />} />
        </Routes>
      </main>
    </div>
  );
}

export default function MainApp() {
  return (
    <ThemeProvider>
      <App />
    </ThemeProvider>
  );
}

/*
route: definit l'association entre une URL et un composant
routes: composant conteneur qui analyse l'URL et rend le composant correspondant à la route
link: il permet de naviger entre les pages sans recharger le navigateur (single page application)
useLocation: hook qui retourne l'objet location actuel (representant l'URL actuelle)
*/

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
