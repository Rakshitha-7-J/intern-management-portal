import { Link, useLocation } from "react-router-dom";

function Sidebar() {
  const location = useLocation();

  const menu = [
    { name: "Dashboard", path: "/dashboard", icon:   "🏠" },
    { name: "Interns", path: "/interns", icon:       "👨‍🎓" },
    { name: "Attendance", path: "/attendance", icon: "📅" },
    { name: "Tasks", path: "/tasks", icon:           "✅" },
    { name: "Reports", path: "/reports", icon:       "📄" },
    { name: "Profile", path: "/profile", icon:       "👤" },
  ];

  return (
    <div
      style={{
        width: "240px",
        minHeight: "100vh",
        background: "#1e3a8a",
        color: "white",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div>
        <div
          style={{
            textAlign: "center",
            padding: "25px",
            borderBottom: "1px solid rgba(255,255,255,0.2)",
          }}
        >
          <h2>🎓 Intern Portal</h2>
          <p style={{ fontSize: "13px", color: "#dbeafe" }}>
            Admin Dashboard
          </p>
        </div>

        <div style={{ padding: "20px" }}>
          {menu.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              style={{
                display: "block",
                padding: "12px 15px",
                marginBottom: "10px",
                textDecoration: "none",
                borderRadius: "8px",
                color: "white",
                background:
                  location.pathname === item.path
                    ? "#3b82f6"
                    : "transparent",
                transition: "0.3s",
              }}
            >
              {item.icon} {item.name}
            </Link>
          ))}
        </div>
      </div>

      <div style={{ padding: "20px" }}>
        <Link
          to="/"
          style={{
            display: "block",
            textDecoration: "none",
            textAlign: "center",
            padding: "12px",
            borderRadius: "8px",
            background: "#ef4444",
            color: "white",
          }}
        >
          🚪 Logout
        </Link>
      </div>
    </div>
  );
}

export default Sidebar;