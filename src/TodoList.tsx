import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  addTodo,
  toggleTodo,
  deleteTodo,
  filterTodos,
  type FilterStatus,
} from "./store/todolistSlice";

export const TodoList = () => {
  const [input, setInput] = useState("");

  // Récupération des données du store
  // (remplace state: any par RootState si ton store est typé)
  const todos = useSelector((state: any) => state.todoList.items);
  const filter = useSelector((state: any) => state.todoList.filter);
  const dispatch = useDispatch();

  const handleAddTodo = () => {
    if (input.trim()) {
      dispatch(addTodo(input));
      setInput("");
    }
  };

  const filteredTodos = todos.filter((todo: any) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  return (
    <div style={{ maxWidth: "500px", margin: "0 auto", padding: "20px" }}>
      <h1>TodoList</h1>

      {/* Formulaire d'ajout */}
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Nouvelle tâche"
          style={{ padding: "8px", marginRight: "8px" }}
        />
        <button onClick={handleAddTodo} style={{ padding: "8px 16px" }}>
          Ajouter
        </button>
      </div>

      {/* Boutons de filtre */}
      <div style={{ marginBottom: "20px" }}>
        {(["all", "active", "completed"] as FilterStatus[]).map((status) => (
          <button
            key={status}
            onClick={() => dispatch(filterTodos(status))}
            style={{
              marginRight: "8px",
              padding: "8px 16px",
              backgroundColor: filter === status ? "#007bff" : "#f8f9fa",
              color: filter === status ? "white" : "black",
              textTransform: "capitalize",
            }}
          >
            {status === "all"
              ? "Tous"
              : status === "active"
                ? "Actifs"
                : "Complétés"}
          </button>
        ))}
      </div>

      {/* Liste des tâches */}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {filteredTodos.map((todo: any) => (
          <li
            key={todo.id}
            style={{
              display: "flex",
              alignItems: "center",
              padding: "12px",
              marginBottom: "8px",
              backgroundColor: "#f8f9fa",
              borderRadius: "4px",
            }}
          >
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => dispatch(toggleTodo(todo.id))}
              style={{ marginRight: "12px" }}
            />
            <span
              style={{
                textDecoration: todo.completed ? "line-through" : "none",
                flexGrow: 1,
              }}
            >
              {todo.text}
            </span>
            <button
              onClick={() => dispatch(deleteTodo(todo.id))}
              style={{
                padding: "6px 12px",
                backgroundColor: "#dc3545",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Supprimer
            </button>
          </li>
        ))}
      </ul>

      <div style={{ marginTop: "20px", fontSize: "14px", color: "#6c757d" }}>
        {filteredTodos.length} tâche(s){" "}
        {filter === "active"
          ? "active(s)"
          : filter === "completed"
            ? "complétée(s)"
            : "au total"}
      </div>
    </div>
  );
};
