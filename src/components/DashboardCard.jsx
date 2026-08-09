import Sidebar from "../components/Sidebar";

function Dashboard() {
  const cardStyle = {
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    width: "220px",
    textAlign: "center",
  };

  return (
    <div style={{ display: "flex", background: "#f4f7fc" }}>
      <Sidebar />

      <div style={{ flex: 1, padding: "30px" }}>
        <h1>Dashboard</h1>

        <div
          style={{
            display: "flex",
            gap: "20px",
            marginTop: "30px",
            flexWrap: "wrap",
          }}
        >
          <div style={cardStyle}>
            <h2>25</h2>
            <p>Total Interns</p>
          </div>

          <div style={cardStyle}>
            <h2>20</h2>
            <p>Present Today</p>
          </div>

          <div style={cardStyle}>
            <h2>8</h2>
            <p>Pending Tasks</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;