import Sidebar from "../components/Sidebar";

function Attendance() {
  const attendance = [
    { name: "Rahul", status: "Present" },
    { name: "Priya", status: "Absent" },
    { name: "Arun", status: "Present" },
  ];

  return (
    <div style={{ display: "flex", background: "#f4f7fc", minHeight: "100vh" }}>
      <Sidebar />

      <div style={{ flex: 1, padding: "30px" }}>
        <h1>Attendance</h1>

        <table
          style={{
            width: "100%",
            background: "white",
            borderCollapse: "collapse",
            marginTop: "20px",
          }}
        >
          <thead style={{ background: "#2563eb", color: "white" }}>
            <tr>
              <th style={{ padding: "12px" }}>Intern Name</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {attendance.map((item, index) => (
              <tr key={index}>
                <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>
                  {item.name}
                </td>
                <td style={{ borderBottom: "1px solid #ddd" }}>
                  {item.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Attendance;