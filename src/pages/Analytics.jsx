import { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar, Pie } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
);

export default function Analytics() {
  const [tasks, setTasks] = useState([]);
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    const savedNotes = JSON.parse(localStorage.getItem("notes")) || [];
    setTasks(savedTasks);
    setNotes(savedNotes);
  }, []);

  const todoCount = tasks.filter((t) => t.status === "todo").length;
  const progressCount = tasks.filter((t) => t.status === "progress").length;
  const doneCount = tasks.filter((t) => t.status === "done").length;

  const barData = {
    labels: ["Todo", "In Progress", "Done"],
    datasets: [
      {
        label: "Tasks Status",
        data: [todoCount, progressCount, doneCount],
        backgroundColor: ["#f87171", "#facc15", "#4ade80"],
      },
    ],
  };

  const pieData = {
    labels: ["Tasks", "Notes"],
    datasets: [
      {
        label: "Productivity Data",
        data: [tasks.length, notes.length],
        backgroundColor: ["#60a5fa", "#a78bfa"],
      },
    ],
  };

  return (
    <div>
      <h2 style={{ marginBottom: "20px" }}>📈 Analytics</h2>

      <div style={{ display: "flex", gap: "30px", flexWrap: "wrap" }}>
        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "10px",
            width: "400px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
          }}
        >
          <h3>Tasks Status</h3>
          <Bar data={barData} />
        </div>

        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "10px",
            width: "400px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
          }}
        >
          <h3>Tasks vs Notes</h3>
          <Pie data={pieData} />
        </div>
      </div>
    </div>
  );
}
