import { useEffect, useState } from "react";
import Stats from "./components/Stats.jsx";
import Filters from "./components/Filters.jsx";
import TodoList from "./components/TodoList.jsx";

const STORAGE_KEY = "react-todo.v1";
const FILTERS = {
  all: () => true,
  active: t => !t.done,
  completed: t => t.done,
};

export default function App() {
  const [todos, setTodos] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all"); // "all" | "active" | "completed"

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  function addTodo(e) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    setTodos(prev => [{ id: crypto.randomUUID(), text: trimmed, done: false }, ...prev]);
    setText("");
  }

  function toggle(id) {
    setTodos(prev => prev.map(t => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function remove(id) {
    setTodos(prev => prev.filter(t => t.id !== id));
  }

  function editText(id, newText) {
    setTodos(prev => prev.map(t => (t.id === id ? { ...t, text: newText } : t)));
  }

  const visibleTodos = todos.filter(FILTERS[filter]);

  return (
    <main style={{ maxWidth: 560, margin: "48px auto", padding: 16 }}>
      <h1>React To-Do</h1>

      <Stats todos={todos} />

      <form onSubmit={addTodo} style={{ display: "flex", gap: 8 }}>
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="What do you need to do?"
          aria-label="New todo text"
          style={{ flex: 1, padding: 8 }}
        />
        <button>Add</button>
      </form>

      <Filters value={filter} onChange={setFilter} />

      <TodoList
        todos={visibleTodos}
        onToggle={toggle}
        onRemove={remove}
        onEdit={editText}
      />
    </main>
  );
}
