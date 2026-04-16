import { useEffect, useState } from "react";

export default function TaskList({ refresh }) {
  const [tasks, setTasks] = useState([]);
  const [editing, setEditing] = useState(null);
  const [newTitle, setNewTitle] = useState("");

  const fetchTasks = async () => {
    const res = await fetch("http://127.0.0.1:8000/api/tasks");
    const data = await res.json();
    setTasks(data);
  };

  useEffect(() => {
    fetchTasks();
  }, [refresh]);

  const deleteTask = async (id) => {
    if (!confirm("Delete this task?")) return;

    await fetch(`http://127.0.0.1:8000/api/task/${id}/delete`, {
      method: "DELETE",
    });

    fetchTasks();
  };

  const saveEdit = async () => {
    await fetch(`http://127.0.0.1:8000/api/task/${editing.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTitle }),
    });

    setEditing(null);
    fetchTasks();
  };

  return (
    <div style={{ marginTop: "30px" }}>
      <h2>Your Tasks</h2>

      {tasks.map((task) => (
        <div key={task.id} className="calendar-event">
          <span>{task.title}</span>

          <div>
            <button
              onClick={() => {
                setEditing(task);
                setNewTitle(task.title);
              }}
            >
              Edit
            </button>

            <button onClick={() => deleteTask(task.id)}>Delete</button>
          </div>
        </div>
      ))}

      {editing && (
        <div className="modal">
          <div className="modal-content">
            <h3>Edit Task</h3>

            <input
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
            />

            <button onClick={saveEdit}>Save</button>
            <button onClick={() => setEditing(null)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}
