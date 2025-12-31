export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li
      style={{
        margin: "10px 0",
        padding: "10px",
        border: "1px solid #ccc",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />

        <span
          style={{
            marginLeft: "8px",
            textDecoration: todo.completed ? "line-through" : "none",
          }}
        >
          {todo.text}
        </span>

        <span
          style={{
            marginLeft: "10px",
            padding: "2px 8px",
            borderRadius: "5px",
            color: "white",
            backgroundColor:
              todo.priority === "High"
                ? "red"
                : todo.priority === "Medium"
                ? "orange"
                : "green",
          }}
        >
          {todo.priority}
        </span>
      </div>

      <button onClick={() => onDelete(todo.id)}>❌</button>
    </li>
  );
}
