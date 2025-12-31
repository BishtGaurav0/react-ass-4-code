import { useState } from "react";

export default function TodoForm({ onAdd }) {
  const [text, setText] = useState("");
  const [priority, setPriority] = useState("Low");

  const handleAdd = () => {
    if (!text.trim()) return;

    onAdd({
      id: Date.now().toString(), // stable unique id
      text,
      priority,
      completed: false,
    });

    setText("");
    setPriority("Low");
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Enter todo..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>

      <button onClick={handleAdd}>Add</button>
    </div>
  );
}
