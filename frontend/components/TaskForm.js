import { useState } from "react";

export default function TaskForm({ onTaskAdded }) {
  const [title, setTitle] = useState("");
  const [deadline, setDeadline] = useState("");
  const [hours, setHours] = useState("");
  const [priority, setPriority] = useState(3);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    await fetch("http://127.0.0.1:8000/api/task", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title,
        deadline,
        estimated_hours: parseFloat(hours),
        priority: parseInt(priority),
      }),
    });

    setTitle("");
    setDeadline("");
    setHours("");
    setPriority(3);

    // 🔥 Immediate fetch (may be stale)
    onTaskAdded();

    // 🔥 Poll again after Celery likely finished
    setTimeout(() => {
      onTaskAdded();
      setLoading(false);
    }, 1200);
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <input
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <input
        type="datetime-local"
        value={deadline}
        onChange={(e) => setDeadline(e.target.value)}
        required
      />

      <input
        type="number"
        placeholder="Estimated hours"
        value={hours}
        onChange={(e) => setHours(e.target.value)}
        required
      />

      <select value={priority} onChange={(e) => setPriority(e.target.value)}>
        <option value="1">Low Priority</option>
        <option value="3">Medium Priority</option>
        <option value="5">High Priority</option>
      </select>

      <button type="submit" disabled={loading}>
        {loading ? "Scheduling..." : "Add Task"}
      </button>
    </form>
  );
}
