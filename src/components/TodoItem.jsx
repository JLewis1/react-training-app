export default function TodoItem({
  todo,
  isEditing,
  draft,
  setDraft,
  onStartEdit,
  onCancel,
  onSave,
  onToggle,
  onRemove
}) {
  return (
    <li style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 0", borderBottom: "1px solid #eee" }}>
      <input type="checkbox" checked={todo.done} onChange={onToggle} />
      {isEditing ? (
        <input
          autoFocus
          value={draft}
          onChange={e => setDraft(e.target.value)}
          onKeyDown={e => {
            if (e.key === "Enter") onSave();
            if (e.key === "Escape") onCancel();
          }}
          onBlur={onSave}
          style={{ flex: 1, padding: 4 }}
          aria-label={`Edit "${todo.text}"`}
        />
      ) : (
        <span
          onDoubleClick={onStartEdit}
          title="Double-click to edit"
          style={{
            flex: 1,
            textDecoration: todo.done ? "line-through" : "none",
            opacity: todo.done ? 0.6 : 1,
            cursor: "text"
          }}
        >
          {todo.text}
        </span>
      )}
      <button onClick={onRemove} aria-label={`Delete "${todo.text}"`}>🗑️</button>
    </li>
  );
}
