import { useState } from "react";
import TodoItem from "./TodoItem.jsx";

export default function TodoList({ todos, onToggle, onRemove, onEdit }) {
  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState("");

  function startEdit(todo) {
    setEditingId(todo.id);
    setDraft(todo.text);
  }

  function saveEdit(id, commit) {
    if (commit) {
      const newText = draft.trim();
      if (newText) onEdit(id, newText);
    }
    setEditingId(null);
    setDraft("");
  }

  return (
    <ul style={{ marginTop: 16, padding: 0, listStyle: "none" }}>
      {todos.map(t => (
        <TodoItem
          key={t.id}
          todo={t}
          isEditing={editingId === t.id}
          draft={draft}
          setDraft={setDraft}
          onStartEdit={() => startEdit(t)}
          onCancel={() => saveEdit(t.id, false)}
          onSave={() => saveEdit(t.id, true)}
          onToggle={() => onToggle(t.id)}
          onRemove={() => onRemove(t.id)}
        />
      ))}
    </ul>
  );
}
