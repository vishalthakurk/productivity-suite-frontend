export default function Navbar() {
  return (
    <div style={{
      height: "60px",
      background: "white",
      borderBottom: "1px solid #e2e8f0",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 20px"
    }}>
      <input
        placeholder="Search..."
        style={{
          padding: "8px",
          borderRadius: "6px",
          border: "1px solid #cbd5f5",
          width: "200px"
        }}
      />
      <div style={{ fontSize: "20px" }}>👤</div>
    </div>
  );
}
