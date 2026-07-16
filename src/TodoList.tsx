import { useState } from "react";

type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

export const TodoList = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all"); // ✅ État du filtre

  const addTodo = () => {
    if (input.trim()) {
      setTodos([...todos, { id: Date.now(), text: input, completed: false }]);
      setInput("");
    }
  };

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === "all") return true;
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  return (
    <div style={{ maxWidth: "500px", margin: "0 auto", padding: "20px" }}>
      <h1>TodoList</h1>

      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Nouvelle tâche"
          style={{ padding: "8px", marginRight: "8px" }}
        />
        <button onClick={addTodo} style={{ padding: "8px 16px" }}>
          Ajouter
        </button>
      </div>

      <div style={{ marginBottom: "20px" }}>
        <button
          onClick={() => setFilter("all")}
          style={{
            marginRight: "8px",
            padding: "8px 16px",
            backgroundColor: filter === "all" ? "#007bff" : "#f8f9fa",
            color: filter === "all" ? "white" : "black",
          }}
        >
          Tous
        </button>
        <button
          onClick={() => setFilter("active")}
          style={{
            marginRight: "8px",
            padding: "8px 16px",
            backgroundColor: filter === "active" ? "#007bff" : "#f8f9fa",
            color: filter === "active" ? "white" : "black",
          }}
        >
          Actifs
        </button>
        <button
          onClick={() => setFilter("completed")}
          style={{
            padding: "8px 16px",
            backgroundColor: filter === "completed" ? "#007bff" : "#f8f9fa",
            color: filter === "completed" ? "white" : "black",
          }}
        >
          Complétés
        </button>
      </div>

      {/* Liste des todos filtrés */}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {filteredTodos.map((todo) => (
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
              onChange={() => toggleTodo(todo.id)}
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
              onClick={() => deleteTodo(todo.id)}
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

      {/* Affichage du nombre de todos */}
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
