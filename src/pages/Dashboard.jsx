export default function Dashboard() {
  const cardStyle = {
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
    flex: 1,
    textAlign: "center"
  };

  return (
    <div>
      <h2 style={{ marginBottom: "20px" }}>📊 Dashboard</h2>

      {/* Top Stats Cards */}
      <div style={{ display: "flex", gap: "20px", marginBottom: "30px" }}>
        <div style={cardStyle}>
          <h3>Total Tasks</h3>
          <p style={{ fontSize: "24px", fontWeight: "bold" }}>12</p>
        </div>

        <div style={cardStyle}>
          <h3>Notes</h3>
          <p style={{ fontSize: "24px", fontWeight: "bold" }}>5</p>
        </div>

        <div style={cardStyle}>
          <h3>Events</h3>
          <p style={{ fontSize: "24px", fontWeight: "bold" }}>3</p>
        </div>
      </div>

      {/* Activity Section */}
      <div style={{
        background: "white",
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.05)"
      }}>
        <h3>Recent Activity</h3>
        <ul>
          <li>✅ Completed "Frontend Layout"</li>
          <li>📝 Added new note "Project Ideas"</li>
          <li>📅 Created event "Team Meeting"</li>
        </ul>
      </div>
    </div>
  );
}
