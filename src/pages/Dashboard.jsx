import Sidebar from "../components/Sidebar";

function Dashboard() {
  const interns = JSON.parse(localStorage.getItem("interns")) || [];

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const cardStyle = {
    background: "white",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    width: "250px",
    transition: "0.3s",
  };

  return (
    <div
      style={{
        display: "flex",
        background: "#f4f7fc",
        minHeight: "100vh",
      }}
    >
      <Sidebar />

      <div style={{ flex: 1, padding: "30px" }}>
        <h1 style={{ color: "#2563eb" }}>
          Welcome Admin 👋
        </h1>

        <p style={{ color: "gray", marginBottom: "30px" }}>
          {today}
        </p>

        <div
          style={{
            display: "flex",
            gap: "25px",
            flexWrap: "wrap",
          }}
        >
          <div style={cardStyle}>
            <h2>👨‍🎓 {interns.length}</h2>
            <p>Total Interns</p>
          </div>

          <div style={cardStyle}>
            <h2>📅 95%</h2>
            <p>Attendance</p>
          </div>

          <div style={cardStyle}>
            <h2>✅ 12</h2>
            <p>Completed Tasks</p>
          </div>

          <div style={cardStyle}>
            <h2>📄 18</h2>
            <p>Reports Submitted</p>
          </div>
        </div>

        <div
          style={{
            background: "white",
            marginTop: "40px",
            padding: "25px",
            borderRadius: "12px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          }}
        >
          <h2>Quick Actions</h2>

          <div
            style={{
              display: "flex",
              gap: "20px",
              flexWrap: "wrap",
              marginTop: "20px",
            }}
          >
            <button style={buttonStyle}>➕ Add Intern</button>
            <button style={buttonStyle}>📅 Attendance</button>
            <button style={buttonStyle}>📄 Reports</button>
            <button style={buttonStyle}>✅ Tasks</button>
          </div>
        </div>

        <div
          style={{
            marginTop: "50px",
            color: "gray",
            textAlign: "center",
          }}
        >
          Intern Management Portal • Version 1.0
          <br />
          Developed by Rakshitha J
        </div>
      </div>
    </div>
  );
}

const buttonStyle = {
  background: "#2563eb",
  color: "white",
  border: "none",
  padding: "12px 20px",
  borderRadius: "8px",
  cursor: "pointer",
  fontSize: "15px",
};

export default Dashboard;