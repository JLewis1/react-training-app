export default function Filters({ value, onChange }) {
  return (
    <div style={{ display: "flex", gap: 8, margin: "8px 0" }} role="tablist" aria-label="Filter todos">
      <button onClick={() => onChange("all")} aria-selected={value === "all"}>All</button>
      <button onClick={() => onChange("active")} aria-selected={value === "active"}>Active</button>
      <button onClick={() => onChange("completed")} aria-selected={value === "completed"}>Completed</button>
    </div>
  );
}