import { useState, useEffect } from "react";

export default function Tasks() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("todo");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function addTask() {
    if (!title.trim()) return;

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        title,
        status,
      },
    ]);
    setTitle("");
  }

  function moveTask(id, newStatus) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, status: newStatus } : task
      )
    );
  }

  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  const columnStyle = {
    flex: 1,
    background: "#f1f5f9",
    padding: "15px",
    borderRadius: "10px",
  };

  const taskStyle = {
    background: "white",
    padding: "10px",
    borderRadius: "6px",
    marginBottom: "10px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  };

  return (
    <div>
      <h2 style={{ marginBottom: "20px" }}>✅ Tasks Board</h2>

      {/* Add Task */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          placeholder="Enter task..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ flex: 1, padding: "10px" }}
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          style={{ padding: "10px" }}
        >
          <option value="todo">Todo</option>
          <option value="progress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <button onClick={addTask} style={{ padding: "10px 15px" }}>
          Add
        </button>
      </div>

      {/* Board */}
      <div style={{ display: "flex", gap: "20px" }}>
        {/* Todo */}
        <div style={columnStyle}>
          <h3>📝 Todo</h3>
          {tasks
            .filter((t) => t.status === "todo")
            .map((task) => (
              <div key={task.id} style={taskStyle}>
                {task.title}
                <div>
                  <button onClick={() => moveTask(task.id, "progress")}>
                    ▶
                  </button>
                  <button onClick={() => deleteTask(task.id)}>🗑</button>
                </div>
              </div>
            ))}
        </div>

        {/* In Progress */}
        <div style={columnStyle}>
          <h3>⏳ In Progress</h3>
          {tasks
            .filter((t) => t.status === "progress")
            .map((task) => (
              <div key={task.id} style={taskStyle}>
                {task.title}
                <div>
                  <button onClick={() => moveTask(task.id, "done")}>
                    ✔
                  </button>
                  <button onClick={() => deleteTask(task.id)}>🗑</button>
                </div>
              </div>
            ))}
        </div>

        {/* Done */}
        <div style={columnStyle}>
          <h3>✅ Done</h3>
          {tasks
            .filter((t) => t.status === "done")
            .map((task) => (
              <div key={task.id} style={taskStyle}>
                {task.title}
                <button onClick={() => deleteTask(task.id)}>🗑</button>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
