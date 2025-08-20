export default function Stats({ todos }) {
  const total = todos.length;
  const done = todos.filter(t => t.done).length;
  return <p style={{ color: "#555" }}>{done} / {total} complete</p>;
}