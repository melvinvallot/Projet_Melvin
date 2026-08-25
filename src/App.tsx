import { Routes, Route, Link, useLocation, BrowserRouter } from "react-router";
import { useEffect } from "react";
import Counter from "./Counter";
import { Roulette } from "./Roulette";
import { Timer } from "./Timer";
import { TicTacToe } from "./TicTacToe";
import { TodoList } from "./TodoList";
import BoutonApi from "./BoutonApi";
import { ThemeProvider } from "./ThemeContext";
import { useTheme } from "./UseTheme";
//import Overlay1 from "./Overlay1";
import { useDispatch, Provider, useSelector } from "react-redux";
import { type AppDispatch, store, type RootState } from "./store/store";
import { openDrawer } from "./store/drawerSlice";
import Drawer from "./Drawer";
import { handleClick } from "./store/buttonSlice";
import ProductList from "./ProductList";

function App() {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  const dispatch = useDispatch<AppDispatch>();
  const count = useSelector((state: RootState) => state.button.count);

  const routeTitleMap: Record<string, string> = {
    "/Counter": "Compteur",
    "/roulette": "Roulette",
    "/tictactoe": "Tic Tac Toe",
    "/timer": "Timer",
    "/todolist": "Todo List",
    "/boutonapi": "Bouton API",
    "/productlist": "Liste de produits",
  };

  useEffect(() => {
    document.title = routeTitleMap[location.pathname] || "Accueil";
  }, [location.pathname]);

  return (
    /*<div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <button onClick={toggleTheme} style={{ marginBottom: "15px" }}>
        Changer le thème (Actif : {theme})
      </button>*/
    <div className="p-5 font-sans">
      <div className="flex gap-3 mb-4">
        <button
          type="button"
          onClick={toggleTheme}
          className="px-3.5 py-1.5 bg-gray-100 hover:bg-gray-200  rounded-md text-sm font-medium shadow-sm text-black transition cursor-pointer"
        >
          Changer le thème (Actif : {theme})
        </button>

        <button
          type="button"
          onClick={() => {
            dispatch(openDrawer());
            dispatch(handleClick());
          }}
          className="px-3.5 py-1.5 bg-gray-100 hover:bg-gray-200 text-black rounded-md text-sm font-medium shadow-sm transition cursor-pointer"
        >
          Ouvrir l'overlay ({count})
        </button>
      </div>

      {/* <button onClick={() => dispatch(openDrawer())}>ouvrir l'overlay</button> */}

      {/* <nav style={{ display: "flex", gap: "15px", marginBottom: "30px" }}>*/}
      <nav className="flex gap-4 mb-6 text-sm font-medium">
        <Link className="text-blue-600 hover:underline" to="/">
          Accueil
        </Link>
        <Link className="text-blue-600 hover:underline" to="/Counter">
          Counter
        </Link>
        <Link className="text-blue-600 hover:underline" to="/roulette">
          Roulette
        </Link>
        <Link className="text-blue-600 hover:underline" to="/TicTacToe">
          Tic Tac Toe
        </Link>
        <Link className="text-blue-600 hover:underline" to="/Timer">
          Timer
        </Link>
        <Link className="text-blue-600 hover:underline" to="/TodoList">
          Todo List
        </Link>
        <Link className="text-blue-600 hover:underline" to="/BoutonApi">
          Bouton API
        </Link>
        <Link className="text-blue-600 hover:underline" to="/ProductList">
          Liste de produits
        </Link>
      </nav>

      <hr className="border-gray-200" />

      {/*<main style={{ marginTop: "20px" }}>*/}
      <main className="mt-5">
        <Routes>
          <Route path="/" element={<div>Bienvenue sur l'accueil</div>} />
          <Route path="/Counter" element={<Counter />} />
          <Route
            path="/roulette"
            element={
              <Roulette
                currentValue={0}
                incrementValue={() => {}}
                decrementValue={() => {}}
              />
            }
          />
          <Route path="/TicTacToe" element={<TicTacToe />} />
          <Route path="/Timer" element={<Timer />} />
          <Route path="/TodoList" element={<TodoList />} />
          <Route path="/BoutonApi" element={<BoutonApi />} />
          <Route path="/ProductList" element={<ProductList />} />
        </Routes>
      </main>
    </div>
  );
}

export default function MainApp() {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <BrowserRouter>
          <App />
          <Drawer />
        </BrowserRouter>
      </ThemeProvider>
    </Provider>
  );
}
