import { NavLink } from "react-router-dom";

export default function Sidebar() {
  const linkStyle = ({ isActive }) => ({
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "12px",
    color: "white",
    textDecoration: "none",
    background: isActive ? "#334155" : "transparent",
    borderRadius: "6px",
    marginBottom: "8px",
    transition: "0.2s"
  });

  return (
    <div style={{
      width: "230px",
      background: "#0f172a",
      color: "white",
      padding: "20px",
      height: "100vh"
    }}>
      <h2 style={{ marginBottom: "20px" }}>🧠 Productivity</h2>

      <NavLink to="/" style={linkStyle}>📊 Dashboard</NavLink>
      <NavLink to="/tasks" style={linkStyle}>✅ Tasks</NavLink>
      <NavLink to="/notes" style={linkStyle}>📝 Notes</NavLink>
      <NavLink to="/calendar" style={linkStyle}>📅 Calendar</NavLink>
      <NavLink to="/analytics" style={linkStyle}>📈 Analytics</NavLink>
    </div>
  );
}
